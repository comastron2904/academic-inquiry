-- =====================================================================
-- 관람 학생 만족도 조사 테이블 (viewer_surveys)
-- Supabase 대시보드 > SQL Editor 에 붙여넣고 Run 하세요. (여러 번 실행해도 안전)
-- =====================================================================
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

notify pgrst, 'reload schema';
