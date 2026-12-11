-- Console promoters: what each source cost, and whether it pays back.
-- Staff log spend per promoter (optionally per link tag); the console shows cost per household,
-- cost per paying household and return (revenue / cost), overall and per tag.

create table if not exists public.promo_costs (
  id bigint generated always as identity primary key,
  promoter_id uuid not null references public.promoters (id) on delete cascade,
  campaign text,
  amount numeric(12, 2) not null check (amount >= 0),
  currency text not null default 'USD',
  spent_on date not null default current_date,
  note text,
  created_at timestamptz not null default now()
);
alter table public.promo_costs enable row level security;
create index if not exists promo_costs_promoter on public.promo_costs (promoter_id);

create or replace function public.console_promo_cost_add(
  p_code text, p_amount numeric, p_campaign text default null, p_spent_on date default null, p_note text default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  p public.promoters;
  v_campaign text := nullif(lower(trim(coalesce(p_campaign, ''))), '');
begin
  if not public.is_console_staff() then raise exception 'not allowed' using errcode = '42501'; end if;
  select * into p from promoters where code = lower(trim(p_code));
  if not found then raise exception 'Unknown promoter.'; end if;
  if p_amount is null or p_amount < 0 then raise exception 'Enter an amount.'; end if;
  insert into promo_costs (promoter_id, campaign, amount, spent_on, note)
  values (p.id, v_campaign, round(p_amount, 2), coalesce(p_spent_on, current_date), nullif(trim(p_note), ''));
  insert into console_audit (action, target) values ('promo_cost_add', p.code);
  return jsonb_build_object('ok', true);
end;
$$;
revoke all on function public.console_promo_cost_add(text, numeric, text, date, text) from public;
grant execute on function public.console_promo_cost_add(text, numeric, text, date, text) to authenticated;

create or replace function public.console_promo_cost_delete(p_id bigint)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.is_console_staff() then raise exception 'not allowed' using errcode = '42501'; end if;
  delete from promo_costs where id = p_id;
  insert into console_audit (action, target) values ('promo_cost_delete', p_id::text);
  return jsonb_build_object('ok', true);
end;
$$;
revoke all on function public.console_promo_cost_delete(bigint) from public;
grant execute on function public.console_promo_cost_delete(bigint) to authenticated;

create or replace function public.console_promoters()
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not public.is_console_staff() then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  return coalesce((
    select jsonb_agg(row_to_json(x) order by x.created_at)
    from (
      select
        p.id, p.code, p.name, p.contact, p.apple_offer_code, p.notes, p.active, p.created_at,
        (select count(*) from promo_clicks c where c.promoter_id = p.id) as clicks,
        (select count(*) from promo_clicks c where c.promoter_id = p.id and c.at > now() - interval '7 days') as clicks_7d,
        (select count(*) from promo_events e where e.promoter_id = p.id and e.level = 'joined') as joined,
        (select count(*) from promo_events e where e.promoter_id = p.id and e.level = 'trial') as trials,
        (select count(distinct coalesce(e.household_id::text, e.ref)) from promo_events e where e.promoter_id = p.id and e.level = 'subscribed') as subscribers,
        (select count(*) from promo_events e where e.promoter_id = p.id and e.level = 'renewed') as renewals,
        (select count(*) from promo_events e where e.promoter_id = p.id and e.level = 'credits') as credit_packs,
        (select count(*) from promo_events e where e.promoter_id = p.id and e.level = 'refund') as refunds,
        (select coalesce(sum(e.amount), 0) from promo_events e where e.promoter_id = p.id and e.level in ('subscribed', 'renewed', 'credits', 'refund')
           and coalesce(e.environment, 'Production') = 'Production') as revenue,
        (select coalesce(sum(k.amount), 0) from promo_costs k where k.promoter_id = p.id) as cost,
        (select coalesce(jsonb_agg(jsonb_build_object('id', k.id, 'campaign', k.campaign, 'amount', k.amount, 'currency', k.currency, 'spent_on', k.spent_on, 'note', k.note) order by k.spent_on desc, k.id desc), '[]'::jsonb)
           from promo_costs k where k.promoter_id = p.id) as costs,
        (select count(*) from households h where h.promoter_id = p.id and h.promoter_source = 'apple_offer_code') as via_offer_code,
        (select coalesce(jsonb_object_agg(src, n), '{}'::jsonb) from (
           select coalesce(h.promoter_source, 'other') as src, count(*) as n
           from households h where h.promoter_id = p.id group by 1
         ) s) as by_source,
        -- Per link tag: clicks, households, paying households, revenue and what was spent on it.
        (select coalesce(jsonb_agg(t order by t.clicks desc, t.campaign), '[]'::jsonb) from (
           select tg.campaign,
             (select count(*) from promo_clicks c where c.promoter_id = p.id and coalesce(c.campaign, '') = tg.campaign) as clicks,
             (select count(*) from households h where h.promoter_id = p.id and coalesce(h.promoter_campaign, '') = tg.campaign) as joined,
             (select count(distinct e.household_id) from promo_events e join households h on h.id = e.household_id
               where e.promoter_id = p.id and e.level = 'subscribed' and coalesce(h.promoter_campaign, '') = tg.campaign) as paying,
             (select coalesce(sum(e.amount), 0) from promo_events e join households h on h.id = e.household_id
               where e.promoter_id = p.id and e.level in ('subscribed', 'renewed', 'credits', 'refund')
                 and coalesce(e.environment, 'Production') = 'Production' and coalesce(h.promoter_campaign, '') = tg.campaign) as revenue,
             (select coalesce(sum(k.amount), 0) from promo_costs k where k.promoter_id = p.id and coalesce(k.campaign, '') = tg.campaign) as cost
           from (
             select coalesce(campaign, '') as campaign from promo_clicks where promoter_id = p.id
             union select coalesce(promoter_campaign, '') from households where promoter_id = p.id
             union select coalesce(campaign, '') from promo_costs where promoter_id = p.id
           ) tg
         ) t) as by_campaign,
        (select coalesce(jsonb_agg(ev order by ev.at desc), '[]'::jsonb) from (
           select e.level, e.product, e.amount, e.currency, e.environment, e.at,
                  case when e.household_id is null then null else public.household_code(e.household_id) end as household_code
           from promo_events e where e.promoter_id = p.id order by e.at desc limit 40
         ) ev) as recent,
        (select coalesce(jsonb_agg(d order by d.day), '[]'::jsonb) from (
           select g.day::date as day,
                  (select count(*) from promo_clicks c where c.promoter_id = p.id and c.at >= g.day and c.at < g.day + interval '1 day') as clicks,
                  (select count(*) from promo_events e where e.promoter_id = p.id and e.level = 'joined' and e.at >= g.day and e.at < g.day + interval '1 day') as joined
           from generate_series(date_trunc('day', now()) - interval '13 days', date_trunc('day', now()), interval '1 day') g(day)
         ) d) as per_day
      from promoters p
    ) x
  ), '[]'::jsonb);
end;
$$;
revoke all on function public.console_promoters() from public;
grant execute on function public.console_promoters() to authenticated;
