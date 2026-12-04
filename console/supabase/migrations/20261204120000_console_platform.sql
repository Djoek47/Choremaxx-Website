-- ChoreMaxx console: which store each household pays through (Apple or Google Play).
--
-- The app records Google Play purchases with an original_transaction_id of 'play:<order>' or
-- 'play-token:<token>'; Apple ones are Apple's own ids; a trial started inside the app (before any
-- store purchase) is 'app-trial:<id>'. That is enough to tell the stores apart without a new column.
--
-- Run after 20261018023000_console_staff_auth.sql. Apple-only households keep working unchanged:
-- they simply report platform = 'ios'.

-- The return shape changes (one more column), so the old function has to go first.
drop function if exists public.console_households();

create or replace function public.console_households()
returns table (
  code text,
  household_name text,
  status text,               -- paid | trial | cancel | grace | lapsed | never
  product_id text,
  in_trial boolean,
  expires_at timestamptz,
  will_renew boolean,
  environment text,
  platform text,             -- ios | android | app (trial started in the app, no store yet) | null
  days_left integer,
  members integer,
  shared_devices integer,
  bought_actions integer,
  spent_bought_actions integer,
  actions_this_month integer,
  last_active timestamptz,
  created_at timestamptz
)
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not public.is_console_staff() then
    raise exception 'not allowed';
  end if;
  return query
  select
    public.household_code(h.id),
    h.name,
    case
      when h.premium_expires_at is null then 'never'
      when h.premium_expires_at < now() then 'lapsed'
      when h.premium_in_trial then 'trial'
      when h.premium_will_renew = false then 'cancel'
      else 'paid'
    end,
    h.premium_product_id,
    coalesce(h.premium_in_trial, false),
    h.premium_expires_at,
    h.premium_will_renew,
    h.premium_environment,
    case
      when h.premium_original_transaction_id is null then null
      when h.premium_original_transaction_id like 'play:%'
        or h.premium_original_transaction_id like 'play-token:%' then 'android'
      when h.premium_original_transaction_id like 'app-trial:%' then 'app'
      else 'ios'
    end,
    case when h.premium_expires_at is null then null
         else floor(extract(epoch from (h.premium_expires_at - now())) / 86400)::int end,
    (select count(*)::int from household_members m where m.household_id = h.id
       and m.role <> 'shared-device' and m.status in ('active', 'invited')),
    (select count(*)::int from household_members m where m.household_id = h.id
       and m.role = 'shared-device' and m.status = 'active'),
    (select coalesce(sum(g.tokens), 0)::int from token_grants g where g.household_id = h.id and g.pack <> 'mock'),
    (select coalesce(sum(g.consumed), 0)::int from token_grants g where g.household_id = h.id and g.pack <> 'mock'),
    (select coalesce(sum(a.tokens), 0)::int from act_events a where a.household_id = h.id
       and a.occurred_at >= date_trunc('month', now())),
    (select max(m.last_seen_at) from household_members m where m.household_id = h.id),
    h.created_at
  from households h;
end;
$$;
revoke all on function public.console_households() from public;
grant execute on function public.console_households() to authenticated;
