create table if not exists public.daily_champion_scores (
  user_id uuid not null references auth.users(id) on delete cascade,
  period_type text not null check (period_type in ('week','month')),
  period_key text not null,
  display_name text not null default 'متعلم' check (char_length(display_name) between 1 and 24),
  level text not null check (level in ('A1','A2','B1','B2','C1','C2')),
  score integer not null default 0 check (score >= 0),
  challenges_completed integer not null default 0 check (challenges_completed >= 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, period_type, period_key)
);
alter table public.daily_champion_scores enable row level security;
drop policy if exists "Authenticated users can read champion leaderboard" on public.daily_champion_scores;
create policy "Authenticated users can read champion leaderboard"
on public.daily_champion_scores for select to authenticated using (true);
drop policy if exists "Users can insert their own champion scores" on public.daily_champion_scores;
create policy "Users can insert their own champion scores"
on public.daily_champion_scores for insert to authenticated with check (auth.uid() = user_id);
drop policy if exists "Users can update their own champion scores" on public.daily_champion_scores;
create policy "Users can update their own champion scores"
on public.daily_champion_scores for update to authenticated
using (auth.uid() = user_id) with check (auth.uid() = user_id);
grant select, insert, update on public.daily_champion_scores to authenticated;
