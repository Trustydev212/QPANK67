-- QPAN Quiz: question error reports. Run once in Supabase > SQL Editor (after supabase.sql).
-- Reports are write-only for players; read them in Table Editor > reports.

create table if not exists public.reports (
  id         bigint generated always as identity primary key,
  qid        text        not null check (char_length(qid) between 1 and 20),
  reason     text        not null check (reason in ('answer', 'typo', 'unclear', 'other')),
  detail     text        not null default '' check (char_length(detail) <= 500),
  pid        text        not null check (pid ~ '^p[a-z0-9]{6,24}$'),
  name       text        not null default '' check (char_length(name) <= 24),
  question   text        not null default '' check (char_length(question) <= 600),
  status     text        not null default 'new',
  created_at timestamptz not null default now()
);
create index if not exists reports_qid_idx on public.reports (qid);

alter table public.reports enable row level security;
revoke all on public.reports from anon, authenticated;

create or replace function public.submit_report(
  p_qid text, p_reason text, p_detail text, p_pid text, p_name text, p_question text
) returns json
language plpgsql
security definer
set search_path = public
as $$
declare
  n int;
begin
  if p_pid !~ '^p[a-z0-9]{6,24}$' then raise exception 'bad player id'; end if;
  if p_reason not in ('answer', 'typo', 'unclear', 'other') then raise exception 'bad reason'; end if;
  if coalesce(p_qid, '') = '' then raise exception 'bad question id'; end if;
  select count(*) into n from public.reports where pid = p_pid and created_at > now() - interval '1 hour';
  if n >= 20 then raise exception 'too many reports'; end if;
  select count(*) into n from public.reports where created_at > now() - interval '1 hour';
  if n >= 500 then raise exception 'too many reports'; end if;
  insert into public.reports (qid, reason, detail, pid, name, question)
  values (left(p_qid, 20), p_reason,
          left(regexp_replace(coalesce(p_detail, ''), '[[:cntrl:]]', ' ', 'g'), 500),
          p_pid, left(coalesce(p_name, ''), 24), left(coalesce(p_question, ''), 600));
  return json_build_object('ok', true);
end;
$$;

revoke all on function public.submit_report(text, text, text, text, text, text) from public;
grant execute on function public.submit_report(text, text, text, text, text, text) to anon, authenticated;
