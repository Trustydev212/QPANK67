-- QPAN Quiz: "Chiến sĩ chăm chỉ" board, and Thi thử with 25 questions.
-- Run once in Supabase > SQL Editor (after supabase.sql). Safe to run again.

-- 1) Thi thử now has 25 questions (30-question papers from older app versions are still accepted).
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

-- 2) Study points per player: total, this week (Monday start, Vietnam time), today, and days in a row.
create table if not exists public.duty (
  pid        text        primary key check (pid ~ '^p[a-z0-9]{6,24}$'),
  name       text        not null check (char_length(name) between 2 and 24),
  xp         integer     not null default 0 check (xp >= 0),
  wxp        integer     not null default 0 check (wxp >= 0),
  wk         date        not null,
  dxp        integer     not null default 0 check (dxp >= 0),
  day        date        not null,
  days       integer     not null default 1,
  answered   integer     not null default 0,
  updated_at timestamptz not null default now()
);
create index if not exists duty_xp_idx on public.duty (xp desc, updated_at);
create index if not exists duty_wk_idx on public.duty (wk, wxp desc, updated_at);

alter table public.duty enable row level security;
drop policy if exists "read duty" on public.duty;
create policy "read duty" on public.duty for select to anon, authenticated using (true);
revoke insert, update, delete on public.duty from anon, authenticated;

create or replace function public.add_xp(
  p_pid text, p_name text, p_xp int, p_answered int, p_dur int
) returns json
language plpgsql
security definer
set search_path = public
as $$
declare
  v_name  text;
  v_today date := (now() at time zone 'Asia/Ho_Chi_Minh')::date;
  v_week  date := date_trunc('week', (now() at time zone 'Asia/Ho_Chi_Minh'))::date;
  v_prev  public.duty%rowtype;
  v_add   int;
  v_xp    int;
  v_rank  int;
begin
  v_name := btrim(regexp_replace(regexp_replace(coalesce(p_name, ''), '[[:cntrl:]<>]', '', 'g'), '\s+', ' ', 'g'));
  if p_pid !~ '^p[a-z0-9]{6,24}$' then raise exception 'bad player id'; end if;
  if char_length(v_name) not between 2 and 24 then raise exception 'bad name'; end if;
  -- 1 point per answer, +2 when right, +5 when a question is newly mastered: at most 8 per answer.
  if p_answered < 1 or p_answered > 600 or p_xp < 1 or p_xp > p_answered * 8 then raise exception 'bad numbers'; end if;
  -- At least one second per answer.
  if p_dur < p_answered then raise exception 'implausible pace'; end if;

  select * into v_prev from public.duty where pid = p_pid for update;
  if found then
    if v_prev.updated_at > now() - interval '5 seconds' then raise exception 'too many requests'; end if;
    -- At most 3000 points a day, so the board rewards steady study, not farming.
    v_add := least(p_xp, greatest(0, 3000 - case when v_prev.day = v_today then v_prev.dxp else 0 end));
    update public.duty set
      name = v_name,
      xp = xp + v_add,
      wxp = case when wk = v_week then wxp + v_add else v_add end,
      wk = v_week,
      dxp = case when day = v_today then dxp + v_add else v_add end,
      days = case when day = v_today then days when day = v_today - 1 then days + 1 else 1 end,
      day = v_today,
      answered = answered + p_answered,
      updated_at = now()
    where pid = p_pid
    returning xp into v_xp;
  else
    v_add := least(p_xp, 3000);
    insert into public.duty (pid, name, xp, wxp, wk, dxp, day, days, answered)
    values (p_pid, v_name, v_add, v_add, v_week, v_add, v_today, 1, p_answered);
    v_xp := v_add;
  end if;

  select count(*) + 1 into v_rank from public.duty where xp > v_xp;
  return json_build_object('xp', v_xp, 'added', v_add, 'rank', v_rank);
end;
$$;

revoke all on function public.add_xp(text, text, int, int, int) from public;
grant execute on function public.add_xp(text, text, int, int, int) to anon, authenticated;
