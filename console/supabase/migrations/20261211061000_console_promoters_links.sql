-- Console promoters: how each household was linked (source) and which link tag (campaign).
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
        (select coalesce(jsonb_object_agg(src, n), '{}'::jsonb) from (
           select coalesce(h.promoter_source, 'other') as src, count(*) as n
           from households h where h.promoter_id = p.id group by 1
         ) s) as by_source,
        (select coalesce(jsonb_agg(t order by t.clicks desc), '[]'::jsonb) from (
           select coalesce(c.campaign, '') as campaign, count(*) as clicks,
                  (select count(*) from households h where h.promoter_id = p.id and coalesce(h.promoter_campaign, '') = coalesce(c.campaign, '')) as joined
           from promo_clicks c where c.promoter_id = p.id group by 1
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

