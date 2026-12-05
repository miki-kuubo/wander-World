create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null unique check (username ~ '^[a-z0-9_]{3,24}$'),
  display_name text not null check (char_length(trim(display_name)) between 1 and 60),
  home_country text not null default '' check (char_length(home_country) <= 80),
  location text not null default '' check (char_length(location) <= 80),
  bio text not null default '' check (char_length(bio) <= 240),
  avatar_url text check (avatar_url is null or avatar_url ~ '^https://'),
  is_public boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.profiles
  add column if not exists home_country text not null default '' check (char_length(home_country) <= 80);

create table if not exists public.travel_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  country text not null check (char_length(trim(country)) between 1 and 80),
  status text not null check (status in ('visited', 'wishlist')),
  is_latest boolean not null default false,
  food_recommendation text not null default '' check (char_length(food_recommendation) <= 120),
  place_recommendation text not null default '' check (char_length(place_recommendation) <= 120),
  activity_recommendation text not null default '' check (char_length(activity_recommendation) <= 120),
  created_at timestamptz not null default now(),
  unique (user_id, country, status)
);

alter table public.travel_entries
  add column if not exists is_latest boolean not null default false;

alter table public.travel_entries
  add column if not exists food_recommendation text not null default '' check (char_length(food_recommendation) <= 120),
  add column if not exists place_recommendation text not null default '' check (char_length(place_recommendation) <= 120),
  add column if not exists activity_recommendation text not null default '' check (char_length(activity_recommendation) <= 120);

create unique index if not exists travel_entries_user_country_status_ci_key
  on public.travel_entries (user_id, lower(country), status);

create unique index if not exists travel_entries_one_latest_visited_per_user_key
  on public.travel_entries (user_id)
  where status = 'visited' and is_latest;

create or replace function public.keep_one_latest_visited_entry()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  if new.status = 'visited' and new.is_latest then
    update public.travel_entries
    set is_latest = false
    where user_id = new.user_id
      and status = 'visited'
      and is_latest
      and id is distinct from new.id;
  end if;
  return new;
end;
$$;

drop trigger if exists travel_entries_keep_one_latest_visited on public.travel_entries;
create trigger travel_entries_keep_one_latest_visited
  before insert or update of is_latest on public.travel_entries
  for each row execute function public.keep_one_latest_visited_entry();

with most_recent_entries as (
  select id, user_id,
    row_number() over (partition by user_id order by created_at desc, id desc) as position
  from public.travel_entries
  where status = 'visited'
)
update public.travel_entries as entry
set is_latest = true
from most_recent_entries
where most_recent_entries.id = entry.id
  and most_recent_entries.position = 1
  and not exists (
    select 1
    from public.travel_entries as selected
    where selected.user_id = entry.user_id
      and selected.status = 'visited'
      and selected.is_latest
  );

alter table public.profiles enable row level security;
alter table public.travel_entries enable row level security;

revoke all on public.profiles from anon, authenticated;
revoke all on public.travel_entries from anon, authenticated;
grant select on public.profiles to anon, authenticated;
grant insert, update on public.profiles to authenticated;
grant select on public.travel_entries to anon, authenticated;
grant insert, update, delete on public.travel_entries to authenticated;

drop policy if exists "Public profiles and own profile are readable" on public.profiles;
create policy "Public profiles and own profile are readable"
  on public.profiles for select
  to anon, authenticated
  using (is_public or id = (select auth.uid()));

drop policy if exists "Users create their own profile" on public.profiles;
create policy "Users create their own profile"
  on public.profiles for insert
  to authenticated
  with check (id = (select auth.uid()));

drop policy if exists "Users update their own profile" on public.profiles;
create policy "Users update their own profile"
  on public.profiles for update
  to authenticated
  using (id = (select auth.uid()))
  with check (id = (select auth.uid()));

drop policy if exists "Users read own entries and public visited places" on public.travel_entries;
create policy "Users read own entries and public visited places"
  on public.travel_entries for select
  to anon, authenticated
  using (
    user_id = (select auth.uid())
    or (
      status = 'visited'
      and exists (
        select 1
        from public.profiles
        where profiles.id = travel_entries.user_id
          and profiles.is_public
      )
    )
  );

drop policy if exists "Users add their own travel entries" on public.travel_entries;
create policy "Users add their own travel entries"
  on public.travel_entries for insert
  to authenticated
  with check (user_id = (select auth.uid()));

drop policy if exists "Users update their own travel entries" on public.travel_entries;
create policy "Users update their own travel entries"
  on public.travel_entries for update
  to authenticated
  using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

drop policy if exists "Users delete their own travel entries" on public.travel_entries;
create policy "Users delete their own travel entries"
  on public.travel_entries for delete
  to authenticated
  using (user_id = (select auth.uid()));

create or replace function public.create_profile_for_new_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
begin
  insert into public.profiles (id, username, display_name)
  values (
    new.id,
    lower(trim(new.raw_user_meta_data ->> 'username')),
    trim(new.raw_user_meta_data ->> 'display_name')
  );
  return new;
end;
$$;

revoke all on function public.create_profile_for_new_user() from public, anon, authenticated;

drop trigger if exists on_auth_user_created_profile on auth.users;
create trigger on_auth_user_created_profile
  after insert on auth.users
  for each row execute function public.create_profile_for_new_user();
