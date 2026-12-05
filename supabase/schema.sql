create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text not null unique check (username ~ '^[a-z0-9_]{3,24}$'),
  display_name text not null check (char_length(trim(display_name)) between 1 and 60),
  location text not null default '' check (char_length(location) <= 80),
  bio text not null default '' check (char_length(bio) <= 240),
  avatar_url text check (avatar_url is null or avatar_url ~ '^https://'),
  is_public boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.travel_entries (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  country text not null check (char_length(trim(country)) between 1 and 80),
  status text not null check (status in ('visited', 'wishlist')),
  created_at timestamptz not null default now(),
  unique (user_id, country, status)
);

create unique index if not exists travel_entries_user_country_status_ci_key
  on public.travel_entries (user_id, lower(country), status);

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
