-- QPAN Quiz: anonymous per-question statistics ("Câu cả khóa hay sai", "Bẫy hay gặp").
-- Run once in Supabase > SQL Editor, after duty.sql. Safe to run again.
-- Only counters per question are stored: how many answers, how many right, and how often each
-- original option (A-F) was picked. No name or player id is kept with them.

create table if not exists public.qstat (
  qid        text        primary key check (qid ~ '^[a-z0-9]{1,12}-[0-9]{1,4}$'),
  n          integer     not null default 0 check (n >= 0),
  ok         integer     not null default 0 check (ok >= 0),
  picks      integer[]   not null default '{0,0,0,0,0,0}',
  updated_at timestamptz not null default now()
);

alter table public.qstat enable row level security;
drop policy if exists "read qstat" on public.qstat;
create policy "read qstat" on public.qstat for select to anon, authenticated using (true);
revoke insert, update, delete on public.qstat from anon, authenticated;

-- Per player bookkeeping for the rate limit and the plausibility check (never shown).
alter table public.duty add column if not exists qlog_n integer not null default 0;
alter table public.duty add column if not exists qlog_at timestamptz;

-- p_items: [{"q":"cd1-3","ok":1,"p":2}, ...]; p is the original option index, -1 for a timeout.
-- A player can only log as many answers as the study points they have sent (plus a small margin).
create or replace function public.log_answers(p_pid text, p_items jsonb)
returns int
language plpgsql
security definer
set search_path = public
as $$
declare
  v_prev public.duty%rowtype;
  v_cnt int;
begin
  if p_pid !~ '^p[a-z0-9]{6,24}$' then raise exception 'bad player id'; end if;
  if jsonb_typeof(p_items) <> 'array' then raise exception 'bad items'; end if;
  v_cnt := jsonb_array_length(p_items);
  if v_cnt < 1 or v_cnt > 60 then raise exception 'bad items'; end if;
  if exists (
    select 1 from jsonb_array_elements(p_items) e
    where jsonb_typeof(e) <> 'object'
       or coalesce(e->>'q', '') !~ '^[a-z0-9]{1,12}-[0-9]{1,4}$'
       or coalesce(e->>'ok', '') not in ('0', '1')
       or coalesce(e->>'p', '') !~ '^-?[0-5]$'
  ) then raise exception 'bad items'; end if;

  select * into v_prev from public.duty where pid = p_pid for update;
  if not found then raise exception 'no study points yet'; end if;
  if v_prev.qlog_at is not null and v_prev.qlog_at > now() - interval '5 seconds' then raise exception 'too many requests'; end if;
  if v_prev.qlog_n + v_cnt > v_prev.answered + 30 then raise exception 'implausible count'; end if;
  update public.duty set qlog_n = qlog_n + v_cnt, qlog_at = now() where pid = p_pid;

  insert into public.qstat as s (qid, n, ok, picks, updated_at)
  select q, count(*)::int, sum(ok)::int,
         array[sum((p = 0)::int), sum((p = 1)::int), sum((p = 2)::int), sum((p = 3)::int), sum((p = 4)::int), sum((p = 5)::int)]::int[],
         now()
  from (
    select e->>'q' as q, (e->>'ok')::int as ok, (e->>'p')::int as p
    from jsonb_array_elements(p_items) e
  ) it
  group by q
  on conflict (qid) do update set
    n = s.n + excluded.n,
    ok = s.ok + excluded.ok,
    picks = array[s.picks[1] + excluded.picks[1], s.picks[2] + excluded.picks[2], s.picks[3] + excluded.picks[3],
                  s.picks[4] + excluded.picks[4], s.picks[5] + excluded.picks[5], s.picks[6] + excluded.picks[6]],
    updated_at = now();
  return v_cnt;
end;
$$;

revoke all on function public.log_answers(text, jsonb) from public;
grant execute on function public.log_answers(text, jsonb) to anon, authenticated;
