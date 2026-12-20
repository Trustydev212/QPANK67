-- QPAN Quiz: shared leaderboard for Supabase.
-- Paste all of this into Supabase > SQL Editor > New query, then press Run.

create table if not exists public.scores (
  mode       text        not null check (mode in ('exam', 'survival')),
  pid        text        not null check (pid ~ '^p[a-z0-9]{6,24}$'),
  name       text        not null check (char_length(name) between 2 and 24),
  score      integer     not null check (score >= 0),
  correct    integer     not null check (correct >= 0),
  total      integer     not null check (total >= correct),
  streak     integer     not null default 0,
  dur        integer     not null default 0,
  updated_at timestamptz not null default now(),
  primary key (mode, pid)
);
create index if not exists scores_rank_idx on public.scores (mode, score desc, updated_at);

-- Anyone may read; nobody may write directly (only through submit_score below).
alter table public.scores enable row level security;
drop policy if exists "read scores" on public.scores;
create policy "read scores" on public.scores for select to anon, authenticated using (true);
revoke insert, update, delete on public.scores from anon, authenticated;

create or replace function public.submit_score(
  p_mode text, p_pid text, p_name text, p_score int, p_correct int,
  p_total int, p_streak int, p_dur int
) returns json
language plpgsql
security definer
set search_path = public
as $$
declare
  v_name text;
  v_max  int;
  v_prev public.scores%rowtype;
  v_best boolean := false;
  v_rank int;
begin
  v_name := btrim(regexp_replace(regexp_replace(coalesce(p_name, ''), '[[:cntrl:]<>]', '', 'g'), '\s+', ' ', 'g'));
  if p_mode not in ('exam', 'survival') then raise exception 'bad mode'; end if;
  if p_pid !~ '^p[a-z0-9]{6,24}$' then raise exception 'bad player id'; end if;
  if char_length(v_name) not between 2 and 24 then raise exception 'bad name'; end if;
  if p_mode = 'exam' and p_total not in (25, 30) then raise exception 'bad total'; end if;
  if p_correct < 0 or p_total < p_correct or p_total > 1000 or p_score < 0 or p_dur < 0 then raise exception 'bad numbers'; end if;
  -- 100 base + 50 speed + 50 combo per correct answer; survival has two x2 power-ups.
  v_max := p_correct * 200 + case when p_mode = 'survival' then 400 else 0 end;
  if p_score > v_max or (p_correct > 0 and p_score < 100) or p_streak > p_correct then raise exception 'implausible score'; end if;
  if p_dur < p_correct then raise exception 'too fast'; end if;

  select * into v_prev from public.scores where mode = p_mode and pid = p_pid for update;
  if found then
    if v_prev.updated_at > now() - interval '8 seconds' then raise exception 'too many requests'; end if;
    if p_score > v_prev.score then
      update public.scores set name = v_name, score = p_score, correct = p_correct, total = p_total,
        streak = p_streak, dur = p_dur, updated_at = now()
      where mode = p_mode and pid = p_pid;
      v_best := true;
    else
      update public.scores set name = v_name where mode = p_mode and pid = p_pid;
    end if;
  else
    insert into public.scores (mode, pid, name, score, correct, total, streak, dur)
    values (p_mode, p_pid, v_name, p_score, p_correct, p_total, p_streak, p_dur);
  end if;

  select count(*) + 1 into v_rank from public.scores s, public.scores me
  where me.mode = p_mode and me.pid = p_pid and s.mode = p_mode
    and (s.score > me.score or (s.score = me.score and s.updated_at < me.updated_at));
  return json_build_object('rank', v_rank, 'best', v_best);
end;
$$;

revoke all on function public.submit_score(text, text, text, int, int, int, int, int) from public;
grant execute on function public.submit_score(text, text, text, int, int, int, int, int) to anon, authenticated;
