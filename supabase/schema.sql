-- =====================================================================
-- 2026 학생주도 학술주제탐구 프로젝트 발표회 · 관람 신청 DB
-- Supabase 대시보드 > SQL Editor 에 통째로 붙여넣고 Run 하세요.
-- 맨 아래 운영자 이메일만 실제 주소로 바꾸면 됩니다.
-- =====================================================================

-- 1) 신청자 테이블 ------------------------------------------------------
create table if not exists public.applicants (
  id          bigint generated always as identity primary key,
  name        text        not null check (char_length(name) between 1 and 20),
  role        text        not null check (role in ('학부모', '관내 교육공동체 일원')),
  position    text        check (position is null or char_length(position) <= 20),
  org         text        check (org is null or char_length(org) <= 40),
  phone       text        not null unique check (phone ~ '^01[016789]-[0-9]{3,4}-[0-9]{4}$'),
  purpose     text        not null check (char_length(purpose) between 1 and 200),
  studylab    boolean     not null default false,   -- 스터디랩 참관 신청 여부
  consent     boolean     not null check (consent = true),
  created_at  timestamptz not null default now(),
  -- 교육공동체 일원은 소속 필수
  constraint org_required check (
    role <> '관내 교육공동체 일원' or (org is not null and char_length(org) > 0)
  ),
  -- 교육공동체 일원은 직급 필수 (교사 / 교감 / 교장 / 장학사 / 기타 직접 입력)
  constraint position_required check (
    role <> '관내 교육공동체 일원' or (position is not null and char_length(position) > 0)
  )
);

-- 2) 운영자 명단 --------------------------------------------------------
create table if not exists public.admins (
  email text primary key
);

-- 3) 운영자 여부 확인 함수 ----------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.admins where email = (auth.jwt() ->> 'email')
  );
$$;

-- 4) 보안 규칙(RLS) -----------------------------------------------------
--    누구나 신청(INSERT)만 가능 / 목록 조회·삭제는 운영자만 가능
alter table public.applicants enable row level security;
alter table public.admins     enable row level security;

drop policy if exists "anyone can apply"  on public.applicants;
drop policy if exists "admins can read"   on public.applicants;
drop policy if exists "admins can delete" on public.applicants;
drop policy if exists "admin reads self"  on public.admins;

create policy "anyone can apply"
  on public.applicants for insert
  to anon, authenticated
  with check (consent = true and now() < timestamptz '2026-12-16 09:00:00+09');   -- 신청 마감

create policy "admins can read"
  on public.applicants for select
  to authenticated
  using (public.is_admin());

create policy "admins can delete"
  on public.applicants for delete
  to authenticated
  using (public.is_admin());

create policy "admin reads self"
  on public.admins for select
  to authenticated
  using (email = (auth.jwt() ->> 'email'));

-- 5) 권한 ---------------------------------------------------------------
revoke all on public.applicants from anon, authenticated;
grant insert          on public.applicants to anon, authenticated;
grant select, delete  on public.applicants to authenticated;
revoke all on public.admins from anon, authenticated;
grant select          on public.admins     to authenticated;
grant execute on function public.is_admin() to authenticated;

-- 6) 운영자 이메일 등록 (실제 주소로 바꾸세요. 여러 명이면 줄을 추가) ----
insert into public.admins (email) values
  ('teacher@example.com')
on conflict do nothing;

-- 만족도 조사 (참여 학생 / 참관자) -------------------------------------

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

-- 관람 학생 만족도 조사 -----------------------------------------------
create table if not exists public.viewer_surveys (
  id          bigint generated always as identity primary key,
  student_id  text        not null unique check (student_id ~ '^[0-9]{5}$'),
  name        text        not null check (char_length(name) between 1 and 20),
  overall     smallint    not null check (overall between 1 and 5),
  answers     jsonb       not null default '{}'::jsonb,
  consent     boolean     not null check (consent = true),
  created_at  timestamptz not null default now(),
  constraint viewer_answers_size check (pg_column_size(answers) < 20000)
);

alter table public.viewer_surveys enable row level security;

drop policy if exists "anyone can answer"  on public.viewer_surveys;
drop policy if exists "admins can read"    on public.viewer_surveys;
drop policy if exists "admins can delete"  on public.viewer_surveys;

create policy "anyone can answer" on public.viewer_surveys for insert to anon, authenticated with check (consent = true);
create policy "admins can read"   on public.viewer_surveys for select to authenticated using (public.is_admin());
create policy "admins can delete" on public.viewer_surveys for delete to authenticated using (public.is_admin());

revoke all on public.viewer_surveys from anon, authenticated;
grant insert         on public.viewer_surveys to anon, authenticated;
grant select, delete on public.viewer_surveys to authenticated;

