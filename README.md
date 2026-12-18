# 2026 학생주도 학술주제탐구 프로젝트 발표회

행사 안내 · 프로젝트 부스 · 관람 신청 페이지 (GitHub + Vercel + Supabase)

## 파일 구성

| 파일 | 설명 |
|---|---|
| `index.html` | 메인 페이지 (행사 안내 / 프로젝트 부스 / 관람 신청) |
| `day.html` | 행사 당일(12/21) 안내 사이트 — 본 사이트 복사본, `/day` 주소 |
| `admin.html` | 운영자 전용 신청자 목록 (`/admin` 주소로 접속) |
| `config.js` | Supabase 주소와 anon key 입력 |
| `supabase/schema.sql` | DB 테이블과 보안 규칙 (처음 한 번만 실행) |
| `supabase/migration_01_add_position.sql` | 직급 칸 추가 (schema.sql을 이미 실행한 경우에만) |
| `supabase/migration_04_surveys_v2.sql` | 만족도 조사(참여 학생·참관자) 테이블 추가 (schema.sql을 이미 실행한 경우에만) |
| `survey-questions.js` | 만족도 조사 문항 정의 (이 파일만 고치면 문항이 바뀜) |
| `supabase/migration_06_viewer_surveys.sql` | 관람 학생 만족도 조사 테이블 추가 (schema.sql을 이미 실행한 경우에만) |
| `supabase/fix_all.sql` | 신청이 안 될 때 한 번에 맞추기 (여러 번 실행해도 안전) |
| `supabase/migration_02_add_studylab.sql` | 스터디랩 참관 여부 칸 추가 (schema.sql을 이미 실행한 경우에만) |
| `leaflet.pdf` | 참가 안내 리플릿 다운로드 파일 |
| `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | 파비콘 |
| `logo.png` | 교육지원청 로고 (기존 파일을 이 폴더에 넣어 주세요) |
| `vercel.json` | 화면별 주소 연결, `/admin` 짧은 주소, 검색 노출 차단 |
| `404.html` | 없는 주소 → 홈으로 이동 |

## 설정 순서

### 1. Supabase
1. [supabase.com](https://supabase.com)에서 새 프로젝트를 만듭니다.
2. `supabase/schema.sql` 맨 아래 `teacher@example.com`을 **운영자 이메일**로 바꿉니다.
3. **SQL Editor**에 파일 내용을 통째로 붙여넣고 **Run** 합니다.
4. **Authentication → Users → Add user**에서 같은 이메일로 계정을 만듭니다. (Auto Confirm 체크)
5. **Authentication → Sign In / Providers**에서 **Allow new users to sign up**을 끕니다.
   (운영자 외에 누구도 계정을 만들지 못하게 하는 설정입니다.)
6. **Project Settings → API**에서 `Project URL`과 `anon public` 키를 복사합니다.

### 2. config.js
```js
window.APP_CONFIG = {
  SUPABASE_URL: 'https://xxxx.supabase.co',
  SUPABASE_ANON_KEY: 'eyJhbGciOi...'
};
```
> anon key는 공개되어도 괜찮습니다. **service_role key는 절대 넣지 마세요.**

### 3. GitHub → Vercel
1. 이 폴더를 GitHub 저장소에 올립니다.
2. Vercel에서 **Add New → Project → 저장소 선택 → Deploy** (Framework: Other, 빌드 설정 없음)
3. 배포 주소에서 신청이 되는지, `/admin`에서 목록이 보이는지 확인합니다.

## 주소 목록 (QR·링크 공유용)

배포 주소가 `https://example.vercel.app`이라면:

| 주소 | 열리는 화면 |
|---|---|
| `/` | 홈 (일시·장소·관람자·운영 내용) |
| `/info` | 행사 안내 |
| `/booth` | 프로젝트 부스 전체 |
| `/booth/gym` | 체육관 부스 (공학, 생명&보건, 교육) |
| `/booth/home` | 홈베이스 부스 (인문, 예술) |
| `/booth/book` | 온책마루 부스 (사회, 역사, 경영) |
| `/booth/av` | 시청각실 (영화 작품 상영) |
| `/apply` | 관람 신청 팝업 |
| `/leaflet` | 참가 안내 리플릿 팝업 |
| `/floor-map` | 공간 배치도 확대 팝업 |
| `/goal/1` ~ `/goal/4` | 추진 목적 상세 팝업 |
| `/survey` | 만족도 조사 대상 선택 |
| `/survey/student` | 발표 참여 학생 성찰 |
| `/survey/viewer` | 관람 학생 만족도 조사 |
| `/survey/visitor` | 내빈 만족도 조사 |
| `/admin` | 운영자 신청자 목록 |

없는 주소로 들어오면 홈으로 이동합니다. 주소를 추가하려면 `vercel.json`의 `rewrites`와 `index.html`의 `render()`를 함께 수정하세요.

## 보안 구조
- 누구나 **신청(저장)만** 할 수 있고, 다른 사람의 신청 내용은 볼 수 없습니다.
- 목록 조회·삭제는 `admins` 테이블에 등록된 이메일로 로그인한 운영자만 가능합니다.
- 같은 연락처로는 한 번만 신청됩니다.
- 운영자를 추가하려면 SQL Editor에서:
  ```sql
  insert into public.admins (email) values ('another@school.kr');
  ```
  그리고 Authentication에서 같은 이메일로 계정을 만듭니다.

## 행사 후
개인정보 보유 기간에 맞춰 `/admin`에서 CSV로 백업한 뒤 데이터를 파기합니다.
```sql
delete from public.applicants;
```

## 신청이 안 될 때
신청 버튼을 누르면 빨간 글씨로 오류 코드가 나옵니다.

| 화면 문구 / 오류 코드 | 원인 | 해결 |
|---|---|---|
| 신청 서버가 아직 연결되지 않았습니다 | `config.js` 미입력 | URL·anon key 입력 후 재배포 |
| `PGRST204`, `42703` | DB에 직급·스터디랩 칸이 없음 | `supabase/fix_all.sql` 실행 |
| `42501` | 권한(RLS·grant) 문제 | `supabase/fix_all.sql` 실행 |
| `PGRST205`, `42P01` | 테이블이 없음 | `supabase/fix_all.sql` 실행 |
| `23514` | 입력값이 DB 규칙과 다름 | `supabase/fix_all.sql` 실행 |
| `network` | 주소 오타 또는 Supabase 프로젝트 일시정지 | `config.js` 주소 확인, 대시보드에서 프로젝트 Restore |

## 만족도 조사
- **대상 3종:** 발표 참여 학생(성찰) `/survey/student` · 관람 학생(행사 만족도) `/survey/viewer` · 내빈 `/survey/visitor`. 당일 사이트에서는 `/day/survey/...` 주소입니다.
- **문항 수정:** `survey-questions.js`만 고치면 신청 페이지와 운영자 화면에 함께 반영됩니다. 응답은 `answers`(jsonb)에 저장되어 DB 수정이 필요 없습니다. 단, 응답을 받기 시작한 뒤에는 문항의 `k`(저장 키)를 바꾸지 마세요.
- **참여 학생:** 학번을 입력하면 부스(장소·주제)가 자동으로 연결됩니다. 학번당 1회 제출됩니다.
- **참관자:** 관람 신청을 한 기기에는 성함·구분·직급·소속·연락처·관람 방식이 자동으로 채워집니다. 구분(학부모 / 교육공동체)과 스터디랩 참관 여부에 따라 문항이 달라집니다. 연락처당 1회 제출됩니다.
- **공개 시각:** 현재는 항상 공개입니다. 시각을 정하려면:
  1. `index.html`의 `SURVEY_OPEN_AT = null` 을 `'2026-12-21T16:00:00+09:00'` 처럼 바꿉니다. 그 전에는 버튼이 숨고, `/survey`로 들어와도 홈으로 안내됩니다.
  2. DB에서도 막으려면 `migration_04_surveys_v2.sql`의 정책 주석을 참고해 시각 조건을 추가합니다.
- **미리보기:** 공개 시각을 정한 뒤에도 주소 끝에 `?survey-preview`를 붙이면 화면을 볼 수 있습니다.
- **결과 확인:** `/admin` → "만족도 조사" 탭 → 발표 참여 학생 / 관람 학생 / 내빈. 문항별 평균, 응답별 상세(서술형 포함), CSV를 볼 수 있습니다.

## 행사 당일 안내 사이트 (/day)
- `day.html`은 당일 안내용 사이트입니다. 섹션 5개로 구성되어 있고 각각 주소가 있습니다.

| 주소 | 섹션 |
|---|---|
| `/day/overview` | 01 행사 개요 및 행사 취지 (개요 · 추진 목적 · 운영 일정) |
| `/day/greeting` | 02 행사 주최 인사말씀 |
| `/day/place` | 03 장소 안내 (공간 배치도 · 행사장별 운영 · 오시는 길) |
| `/day/topics` (`/day/topics/gym` 등) | 04 발표 주제 리스트 |
| `/day/survey` (`/survey/student`, `/survey/visitor`) | 05 만족도 조사 |

- **인사말씀 수정:** `day.html`에서 `[2] 행사 주최 인사말씀` 부분의 `[ ]` 안 내용을 바꾸세요. 사진은 같은 폴더에 `greeting.jpg`를 넣으면 자동으로 표시됩니다.
- **자동 이동:** 2026-12-21 00:00 ~ 23:59에는 원래 주소로 들어오면 당일 사이트로 이동합니다. (`/` → `/day`, `/booth/gym` → `/day/topics/gym`, `/survey` → `/day/survey`, `/info` → `/day/overview`)
- **운영자 화면** `/admin`은 이동하지 않습니다.
- **당일에 원래 사이트 확인:** 주소 끝에 `?stay`를 붙이세요.
- **날짜 바꾸기:** `index.html` 맨 위 `DAY-REDIRECT` 부분의 `DAY_FROM`, `DAY_TO`를 수정합니다.
- **만족도 조사:** 당일 사이트에서는 공개(`SURVEY_ENABLED = true`)되어 있습니다. 원래 사이트(`index.html`)는 숨김 상태입니다.
- `day.html`을 고칠 때 `ROUTE_BASE = '/day'` 줄은 그대로 두세요.
