-- =====================================================================
-- 만족도 조사 v2: 참여 학생 / 참관자 테이블
-- Supabase 대시보드 > SQL Editor 에 붙여넣고 Run 하세요. (여러 번 실행해도 안전)
-- 문항별 응답은 answers(jsonb)에 저장되므로, 문항을 바꿔도 DB는 수정할 필요가 없습니다.
-- (예전 migration_03 으로 만든 public.surveys 테이블은 더 이상 쓰지 않습니다)
-- =====================================================================

-- 참관자 ---------------------------------------------------------------
create table if not exists public.visitor_surveys (
  id          bigint generated always as identity primary key,
  name        text        not null check (char_length(name) between 1 and 20),
  role        text        not null check (role in ('학부모', '관내 교육공동체 일원')),
  position    text        check (position is null or char_length(position) <= 20),
  org         text        check (org is null or char_length(org) <= 40),
  phone       text        not null unique check (phone ~ '^01[016789]-[0-9]{3,4}-[0-9]{4}$'),
  studylab    boolean     not null default false,
  overall     smallint    not null check (overall between 1 and 5),
  answers     jsonb       not null default '{}'::jsonb,
  consent     boolean     not null check (consent = true),
  created_at  timestamptz not null default now(),
  constraint visitor_answers_size check (pg_column_size(answers) < 20000)
);

-- 참여 학생 ------------------------------------------------------------
create table if not exists public.student_surveys (
  id          bigint generated always as identity primary key,
  student_id  text        not null unique check (student_id ~ '^[0-9]{5}$'),
  name        text        not null check (char_length(name) between 1 and 20),
  venue       text        not null check (venue in ('체육관', '홈베이스', '온책마루', '시청각실', '스터디랩')),
  topic       text        check (topic is null or char_length(topic) <= 400),
  answers     jsonb       not null default '{}'::jsonb,
  consent     boolean     not null check (consent = true),
  created_at  timestamptz not null default now(),
  constraint student_answers_size check (pg_column_size(answers) < 20000)
);

-- 보안 규칙: 누구나 제출만 / 조회·삭제는 운영자만 ------------------------
alter table public.visitor_surveys enable row level security;
alter table public.student_surveys enable row level security;

drop policy if exists "anyone can answer"  on public.visitor_surveys;
drop policy if exists "admins can read"    on public.visitor_surveys;
drop policy if exists "admins can delete"  on public.visitor_surveys;
drop policy if exists "anyone can answer"  on public.student_surveys;
drop policy if exists "admins can read"    on public.student_surveys;
drop policy if exists "admins can delete"  on public.student_surveys;

-- 공개 시각을 DB에서도 막으려면 with check 에  and now() >= timestamptz '2026-12-21 16:00:00+09'  를 추가
create policy "anyone can answer" on public.visitor_surveys for insert to anon, authenticated with check (consent = true);
create policy "admins can read"   on public.visitor_surveys for select to authenticated using (public.is_admin());
create policy "admins can delete" on public.visitor_surveys for delete to authenticated using (public.is_admin());
create policy "anyone can answer" on public.student_surveys for insert to anon, authenticated with check (consent = true);
create policy "admins can read"   on public.student_surveys for select to authenticated using (public.is_admin());
create policy "admins can delete" on public.student_surveys for delete to authenticated using (public.is_admin());

revoke all on public.visitor_surveys from anon, authenticated;
revoke all on public.student_surveys from anon, authenticated;
grant insert         on public.visitor_surveys to anon, authenticated;
grant insert         on public.student_surveys to anon, authenticated;
grant select, delete on public.visitor_surveys to authenticated;
grant select, delete on public.student_surveys to authenticated;

notify pgrst, 'reload schema';
