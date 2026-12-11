-- Console: promoters (affiliate links). Staff only. Reads what the app's promoter tracking records
-- (orbit migration 20261210170000_promoters.sql): clicks on choremaxx.app/r/<code>, and per household
-- joined / trial / subscribed / renewed / credits / refund. Households appear by code only.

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
        (select count(*) from households h where h.promoter_id = p.id and h.promoter_source = 'apple_offer_code') as via_offer_code,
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

create or replace function public.console_promoter_save(
  p_code text, p_name text, p_contact text default null, p_apple_offer_code text default null,
  p_notes text default null, p_active boolean default true
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_code text := lower(trim(p_code));
  v_id uuid;
begin
  if not public.is_console_staff() then
    raise exception 'not allowed' using errcode = '42501';
  end if;
  if v_code !~ '^[a-z0-9][a-z0-9-]{1,30}$' then
    raise exception 'Code must be 2–31 lowercase letters, digits or dashes.';
  end if;
  if coalesce(trim(p_name), '') = '' then
    raise exception 'Name is required.';
  end if;
  insert into promoters (code, name, contact, apple_offer_code, notes, active)
  values (v_code, trim(p_name), nullif(trim(p_contact), ''), nullif(trim(p_apple_offer_code), ''), nullif(trim(p_notes), ''), coalesce(p_active, true))
  on conflict (code) do update set
    name = excluded.name,
    contact = excluded.contact,
    apple_offer_code = excluded.apple_offer_code,
    notes = excluded.notes,
    active = excluded.active
  returning id into v_id;
  insert into console_audit (action, target) values ('promoter_save', v_code);
  return jsonb_build_object('ok', true, 'id', v_id, 'code', v_code);
end;
$$;
revoke all on function public.console_promoter_save(text, text, text, text, text, boolean) from public;
grant execute on function public.console_promoter_save(text, text, text, text, text, boolean) to authenticated;
