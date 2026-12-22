-- QPAN Quiz: chặn tên tục / phản cảm trên bảng xếp hạng và bảng trực nhật.
-- Chạy một lần trong Supabase > SQL Editor (sau supabase.sql và duty.sql). Chạy lại nhiều lần vẫn an toàn.
-- Danh sách từ giống js/app.js (BAD_WORDS, BAD_PHRASES, BAD_INSIDE): sửa một bên thì sửa cả bên kia.
-- Tên bị chặn được đổi thành "Chiến sĩ XXXX" (4 ký tự cuối mã người chơi); điểm và tiến độ giữ nguyên.

create or replace function public.bad_name_text(t text) returns boolean
language plpgsql immutable
set search_path = public
as $$
declare
  plain text; sq text; psq text; w text;
  v_from constant text := 'àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ';
  v_to   constant text := 'aaaaaaaaaaaaaaaaaeeeeeeeeeeeiiiiiooooooooooooooooouuuuuuuuuuuyyyyyd';
  bad_words text[] := array['lồn','lìn','loz','buồi','cặc','cặk','địt','đjt','djt','dit','đụ','đĩ','đéo','dái','cứt','nứng',
    'đm','đmm','dm','dmm','đcm','dcm','đkm','dkm','cđm','cdm','vcl','vkl','vl','cl','clm','cmm','dume','ditme','djtme',
    'fuck','fck','fuk','shit','bitch','dick','pussy','cunt','porn','sex','xxx','nigga','nigger','hitler','epstein','kimochi','yamete','yamate'];
  bad_phrases text[] := array['mẹ mày','má mày','chó đẻ','óc chó','bú cu','đụ má','địt mẹ','cái lồn','con cặc',
    'dit me','du ma','oc cho','cho de','bu cu','cai lon','a sục','trứng dái'];
  bad_inside text[] := array['lồn','buồi','cặc','địt','fuck','shit','bitch','pussy','nigg','hitler','epstein','ditme','djtme','cailon','occho'];
begin
  plain := translate(t, v_from, v_to);
  sq := replace(t, ' ', ''); psq := replace(plain, ' ', '');
  foreach w in array bad_words loop
    if w = any(string_to_array(t, ' ')) then return true; end if;
    if w = translate(w, v_from, v_to) and w = any(string_to_array(plain, ' ')) then return true; end if;
  end loop;
  foreach w in array bad_phrases loop
    if position(' ' || w || ' ' in ' ' || t || ' ') > 0 then return true; end if;
    if w = translate(w, v_from, v_to) and position(' ' || w || ' ' in ' ' || plain || ' ') > 0 then return true; end if;
  end loop;
  foreach w in array bad_inside loop
    if position(w in sq) > 0 then return true; end if;
    if w = translate(w, v_from, v_to) and position(w in psq) > 0 then return true; end if;
  end loop;
  return false;
end $$;

create or replace function public.is_bad_name(p_name text) returns boolean
language plpgsql immutable
set search_path = public
as $$
declare t text;
begin
  if p_name is null then return false; end if;
  -- Bỏ ký tự chèn để lách (l.ồ.n), đổi số thành chữ (sh1t, l0n) — giống app.
  -- Xét cả bản gốc lẫn bản gộp chữ lặp (lồnnn), vì gộp làm mất từ có sẵn chữ đôi (nigg, xxx).
  t := translate(normalize(lower(p_name), NFC), '0@13$', 'ooies');
  t := regexp_replace(t, '[._*+,;:!?''"`~^|/\\()\[\]{}#%&=<>-]', '', 'g');
  t := btrim(regexp_replace(t, '\s+', ' ', 'g'));
  return public.bad_name_text(t) or public.bad_name_text(regexp_replace(t, '(.)\1+', '\1', 'g'));
end $$;

create or replace function public.clean_player_name() returns trigger
language plpgsql
set search_path = public
as $$
begin
  if public.is_bad_name(new.name) then
    new.name := 'Chiến sĩ ' || upper(right(new.pid, 4));
  end if;
  return new;
end $$;

drop trigger if exists scores_clean_name on public.scores;
create trigger scores_clean_name before insert or update of name on public.scores
  for each row execute function public.clean_player_name();

drop trigger if exists duty_clean_name on public.duty;
create trigger duty_clean_name before insert or update of name on public.duty
  for each row execute function public.clean_player_name();

-- Đổi luôn các tên tục đã có (trigger ở trên sẽ thay tên).
update public.scores set name = name where public.is_bad_name(name);
update public.duty   set name = name where public.is_bad_name(name);

-- Xem lại các tên vừa đổi:
select 'duty' as bang, pid, name from public.duty where name like 'Chiến sĩ %'
union all
select 'scores', pid, name from public.scores where name like 'Chiến sĩ %';
