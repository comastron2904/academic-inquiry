-- =====================================================================
-- [이미 schema.sql을 실행한 경우에만] 스터디랩 참관 신청 여부 칸 추가
-- Supabase 대시보드 > SQL Editor 에 붙여넣고 Run 하세요.
-- (처음 설치라면 실행하지 않아도 됩니다. schema.sql에 이미 포함)
-- =====================================================================
alter table public.applicants
  add column if not exists studylab boolean not null default false;
