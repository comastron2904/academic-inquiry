-- =====================================================================
-- [이미 schema.sql을 실행한 경우에만] 직급(position) 칸 추가
-- Supabase 대시보드 > SQL Editor 에 붙여넣고 Run 하세요.
-- (처음 설치라면 이 파일은 실행하지 않아도 됩니다. schema.sql에 이미 포함)
-- =====================================================================
alter table public.applicants
  add column if not exists position text
  check (position is null or char_length(position) <= 20);

-- 새로 들어오는 교육공동체 일원 신청부터 직급 필수
-- (not valid: 이미 들어와 있는 신청 내역은 검사하지 않음)
alter table public.applicants drop constraint if exists position_required;
alter table public.applicants
  add constraint position_required check (
    role <> '관내 교육공동체 일원' or (position is not null and char_length(position) > 0)
  ) not valid;
