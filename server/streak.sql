-- QPAN Quiz: "Top chuỗi đúng" board (longest run of correct answers in a row, any mode).
-- Run once in Supabase > SQL Editor, after duty.sql. Safe to run again.

alter table public.duty add column if not exists best_streak integer not null default 0 check (best_streak >= 0);
alter table public.duty add column if not exists streak_at timestamptz;
create index if not exists duty_streak_idx on public.duty (best_streak desc, streak_at);

-- Raise a player's record. A record can only go up, and never beyond the answers that player has sent.
create or replace function public.set_streak(p_pid text, p_streak int)
returns json
language plpgsql
security definer
set search_path = public
as $$
declare
  v_prev public.duty%rowtype;
  v_rank int;
begin
  if p_pid !~ '^p[a-z0-9]{6,24}$' then raise exception 'bad player id'; end if;
  if p_streak < 1 or p_streak > 2000 then raise exception 'bad numbers'; end if;
  select * into v_prev from public.duty where pid = p_pid for update;
  if not found then raise exception 'no study points yet'; end if;
  if p_streak > v_prev.answered then raise exception 'implausible streak'; end if;
  if v_prev.streak_at is not null and v_prev.streak_at > now() - interval '5 seconds' then raise exception 'too many requests'; end if;
  if p_streak > v_prev.best_streak then
    update public.duty set best_streak = p_streak, streak_at = now() where pid = p_pid;
  end if;
  select count(*) + 1 into v_rank from public.duty where best_streak > greatest(p_streak, v_prev.best_streak);
  return json_build_object('best', greatest(p_streak, v_prev.best_streak), 'rank', v_rank);
end;
$$;

revoke all on function public.set_streak(text, int) from public;
grant execute on function public.set_streak(text, int) to anon, authenticated;
