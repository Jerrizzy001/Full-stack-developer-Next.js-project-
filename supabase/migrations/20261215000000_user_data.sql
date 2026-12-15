-- One row per signed-in user, holding their favourites and search history (Met object IDs / query strings).
create table if not exists public.user_data (
  user_id uuid primary key references auth.users (id) on delete cascade,
  favourites text[] not null default '{}',
  history text[] not null default '{}',
  updated_at timestamptz not null default now(),
  constraint favourites_max_50 check (cardinality(favourites) <= 50),
  constraint history_max_50 check (cardinality(history) <= 50)
);

-- Row level security: each user can only see and change their own row.
alter table public.user_data enable row level security;

create policy "user_data_select_own" on public.user_data
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "user_data_insert_own" on public.user_data
  for insert to authenticated with check ((select auth.uid()) = user_id);
create policy "user_data_update_own" on public.user_data
  for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
create policy "user_data_delete_own" on public.user_data
  for delete to authenticated using ((select auth.uid()) = user_id);
