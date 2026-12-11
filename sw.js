// 경기창조고 학생교육과정 운영체제 - 최소 서비스 워커
// 목적: PWA 설치 가능 조건 충족 + 오프라인일 때 앱 껍데기(index.html)만 최소 보장
// 앱 자체는 Supabase 실시간 동기화에 의존하므로, 캐시는 "네트워크 우선"으로 두어
// 데이터가 오래된 캐시로 인해 꼬이지 않도록 함.

// [2026.11 바뀜] 파일을 받을 때마다 서버에 '바뀌었는지' 먼저 확인(no-cache)하므로
//   · 기존 파일을 고쳤을 때: 그 파일만 올리면 끝 (index.html의 ?v= 숫자, 이 파일의 숫자를 바꿀 필요 없음)
//   · 새 파일을 추가했을 때: 그 파일 + index.html(불러오는 줄 추가)만 올리면 끝
//   · 한 번 받은 파일은 자동으로 저장돼 오프라인에서도 쓰임 (아래 CORE_ASSETS에 일일이 적지 않아도 됨)
const CACHE_NAME = 'growth-os-shell-v116';
const CORE_ASSETS = [
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  // 기능별로 나눈 스타일·스크립트 (오프라인에서도 앱 화면이 뜨도록)
  './js/boot/theme-init.js',
  './js/boot/cloud-sync.js',
  './js/boot/splash-progress.js',
  './css/01-base.css',
  './css/02-layout.css',
  './css/03-student-dashboard.css',
  './css/04-modals-common.css',
  './css/05-fullscreen-popups.css',
  './css/06-project-shared.css',
  './css/07-records-announcements.css',
  './css/08-timetable-project.css',
  './css/09-learning.css',
  './css/10-self-care-settings.css',
  './css/11-ai-mobile.css',
  './css/12-subjects-materials.css',
  './css/13-header-extras.css',
  './css/14-event-album.css',
  './css/15-class-tools.css',
  './css/16-dropdowns.css',
  './css/17-logout-card.css',
  './css/18-class-tools-ext.css',
  './css/20-today-profile.css',
  './css/21-teacher-planner.css',
  './css/22-seat-chart.css',
  './css/23-st-class.css',
  './css/24-device-guard.css',
  './css/25-transitions.css',
  './css/26-sync-drafts.css',
  './css/27-timetable-import.css',
  './js/boot/update-check.js',
  './js/core/00-boot-gate.js',
  './js/core/01-dialogs-drawer.js',
  './js/core/02-auth-qr-ui.js',
  './js/core/03-header-admin.js',
  './js/features/04-popup-notice.js',
  './js/features/05-school-schedule.js',
  './js/features/06-event-album.js',
  './js/features/07-meal-school-settings.js',
  './js/teacher/08-teacher-dashboard.js',
  './js/shared/09-chat.js',
  './js/teacher/10-subject-classes.js',
  './js/teacher/11-class-tools.js',
  './js/teacher/12-live-poll.js',
  './js/teacher/13-class-tools-ext.js',
  './js/core/14-settings.js',
  './js/core/15-database.js',
  './js/core/16-qr-login.js',
  './js/shared/17-friend-view-chime.js',
  './js/core/18-navigation-session.js',
  './js/student/19-records-timetable.js',
  './js/shared/20-announcements.js',
  './js/shared/21-record-share.js',
  './js/shared/22-comments-reactions.js',
  './js/project/23-project-types-form.js',
  './js/shared/24-attachments-viewer.js',
  './js/project/25-project-notices.js',
  './js/project/26-project-apply.js',
  './js/teacher/27-teacher-inboxes.js',
  './js/core/28-grade-promotion.js',
  './js/project/29-project-chat.js',
  './js/project/30-project-progress.js',
  './js/project/31-project-record-editor.js',
  './js/student/32-activity-records.js',
  './js/student/33-reading-notes.js',
  './js/student/34-planner.js',
  './js/student/35-emotion-counseling.js',
  './js/student/36-goals.js',
  './js/student/37-materials.js',
  './js/student/38-exam.js',
  './js/shared/39-subject-catalog.js',
  './js/student/40-reflection.js',
  './js/student/41-qna.js',
  './js/student/42-ai-career.js',
  './js/core/43-performance-boot.js',
  './js/student/45-today-card.js',
  './js/student/46-profile.js',
  './js/teacher/47-teacher-planner.js',
  './js/teacher/48-seat-chart.js',
  './js/student/49-st-class.js',
  './js/core/50-device-guard.js',
  './js/student/51-timetable-import.js',
  './js/teacher/52-subject-import.js',
  './js/core/53-readonly-guard.js',
  './js/teacher/54-team-chat.js',
  './css/28-team-chat.css',
  './js/shared/55-whiteboard.js',
  './css/29-whiteboard.css',
  './js/teacher/56-wb-share.js',
  './js/ui/fab-row.js',
  './js/teacher/57-focus-mode.js',
  './js/shared/59-photo-text.js',
  './css/30-photo-text.css',
  './css/32-polish.css',
    './css/33-class-activity.css',
    './css/34-login-extras.css',
    './js/features/63-login-extras.js',
    './js/shared/61-class-approval.js',
    './js/shared/62-club-open.js',
  './js/ui/polish.js',
  './js/student/52-term-filter.js',
  './js/core/99-boot-finish.js',
  './js/boot/sw-register.js',
  './js/ui/dropdown.js',
  './js/ui/datetime.js',
  './js/ui/transitions.js',
  './js/ui/sync-status.js',
  './js/ui/drafts.js',
  './js/core/86-settings-extra.js',
  './js/shared/90-teacher-picker.js',
  './css/56-teacher-picker.css',
  './js/teacher/91-bulk-approve.js',
  './js/teacher/92-year-cleanup.js',
  './css/57-bulk-year.css',
  './js/shared/93-project-board.js',
  './css/58-project-board.css',
  './js/student/94-st-goal.js',
  './js/student/95-home-widgets.js',
  './css/53-settings-extra.css',
  './js/shared/88-activity-chat.js',
  './css/54-activity-chat.css',
  './js/project/89-project-feedback-req.js',
  './css/55-project-feedback-req.css',
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => Promise.all(CORE_ASSETS.map((u) => cache.add(u).catch(() => null))))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;

  // 같은 출처(same-origin)의 GET 요청만 다룸. Supabase 등 외부 API 호출은 그대로 네트워크로 보냄.
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) {
    return;
  }

  // 브라우저 자체 캐시에 남은 옛 파일을 쓰지 않도록, 매번 서버에 바뀌었는지 확인 (안 바뀌었으면 304로 아주 가볍게 끝남)
  let netReq = req;
  try { netReq = new Request(req, { cache: 'no-cache' }); } catch (e) {}
  event.respondWith(
    fetch(netReq)
      .then((res) => {
        if (res && res.ok) {
          const resClone = res.clone();
          // ?v= 숫자와 상관없이 같은 파일은 한 칸에만 저장 (캐시가 버전마다 쌓이지 않게)
          const key = new URL(req.url); key.search = '';
          caches.open(CACHE_NAME).then((cache) => cache.put(key.href, resClone)).catch(() => {});
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }).then((cached) => cached || (req.mode === 'navigate' ? caches.match('./index.html') : Response.error())))
  );
});
