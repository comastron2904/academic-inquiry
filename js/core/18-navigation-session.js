// --- 4. 메인/하위 탭 카테고리 데이터 구조 ---
const dashboardContents = {
    '심화탐구': {
        '프로젝트': {
            icon: 'fa-diagram-project',
            desc: '자신만의 학술적 호기심을 바탕으로 깊이 있는 주제 탐구를 진행하는 공간입니다.',
            placeholder: '등록된 프로젝트가 없습니다. 새로운 탐구를 등록해 보세요!'
        },
        '독서활동': {
            icon: 'fa-book-open-reader',
            desc: '전공 및 관심 분야 연계 추천 도서를 읽고 감상 및 탐구록을 기록합니다.',
            placeholder: '기록된 독서활동 내역이 없습니다. 첫 번째 책을 추가해 보세요!'
        },
        '연구노트': {
            // 저장소 키는 기존 데이터 호환을 위해 '연구노트'를 그대로 쓰고, 화면에는 label('자유노트')로 표시합니다.
            label: '자유노트',
            icon: 'fa-note-sticky',
            desc: '떠오른 생각, 해야 할 일, 기억해 두고 싶은 것까지 — 형식 없이 편하게 기록하고 메모하는 나만의 공간입니다.',
            placeholder: '아직 작성한 메모가 없어요. 떠오르는 생각을 가볍게 적어 보세요!'
        }
    },
    '학습성장': {
        '교과학습 성찰': {
            icon: 'fa-pen-to-square',
            desc: '학습 후 부족했던 부분이나 헷갈렸던 내용을 기록해 두고, 나중에 다시 공부할 때 참고합니다.',
            placeholder: '작성된 교과학습 성찰 기록이 없습니다. 오늘 배운 내용을 돌아보고 기록해 보세요!'
        },
        '교과 질문': {
            icon: 'fa-comments',
            desc: '교과 선생님께 궁금한 점을 질문하고, 선생님의 답변을 확인합니다.',
            placeholder: '등록된 교과 질문이 없습니다. 궁금한 점을 질문해 보세요!'
        },
        '수행평가': {
            icon: 'fa-clipboard-check',
            desc: '교과별 수행평가 일정 및 준비 상태, 제출 결과를 관리합니다.',
            placeholder: '진행 중인 수행평가 과제가 없습니다.'
        },
        '자료 관리': {
            icon: 'fa-folder-open',
            desc: '학습에 활용한 자료, 요약본, 참고 문헌 등을 정리하고 관리합니다.',
            placeholder: '등록된 학습 자료가 없습니다. 새로운 자료를 추가해 보세요!'
        }
    },
    '공동체': {
        '학급활동': {
            icon: 'fa-users-line',
            desc: '학급 자치 활동, 모둠 협동 과제 및 역할 수행 기록입니다.',
            placeholder: '등록된 학급활동 기록이 없습니다.'
        },
        '동아리 활동': {
            icon: 'fa-people-group',
            desc: '동아리에서 진행한 활동과 역할, 성과를 기록합니다.',
            placeholder: '등록된 동아리 활동 기록이 없습니다.'
        },
        '학교 스포츠클럽': {
            icon: 'fa-medal',
            desc: '학년·학기마다 들어간 학교 스포츠클럽을 등록하고, 활동과 성장 과정을 기록합니다.',
            placeholder: '등록된 스포츠클럽 기록이 없습니다.'
        },
        '학교행사': {
            icon: 'fa-calendar-day',
            desc: '축제, 체육대회, 창의적 체험활동 등 학교 주요 행사 참여 기록입니다.',
            placeholder: '참여한 학교 행사 기록이 없습니다.'
        }
    },
    '자기관리': {
        '목표관리': {
            icon: 'fa-bullseye',
            desc: '단기/장기 성장 목표를 설정하고 달성률을 지속적으로 체크합니다.',
            placeholder: '설정된 목표가 없습니다. 새로운 목표를 등록해 보세요!'
        },
        '플래너': {
            icon: 'fa-calendar-check',
            desc: '하루 및 주간 학습·생활 계획을 세우고 실천 여부를 관리합니다.',
            placeholder: '작성된 플래너 기록이 없습니다. 오늘의 계획을 세워보세요!'
        },
        '정서성장': {
            icon: 'fa-face-smile',
            desc: '원하는 날짜를 골라 그날 있었던 일과 마음을 일기로 남겨요. 일기는 나만 볼 수 있어요.',
            placeholder: '아직 쓴 일기가 없어요.'
        }
    }
};

// ============================================================
// 효과음 재생 유틸 (외부 음원 파일 없이 Web Audio API로 즉석 생성)
// - 별도 mp3/wav 파일이 필요 없어 로딩 지연이나 404 걱정이 없습니다.
// - 브라우저 자동재생 정책상, 사용자 클릭(로그인 버튼 등) 직후에 호출해야
//   확실히 소리가 납니다. 페이지 최초 진입(스플래시)처럼 사용자 조작이
//   없던 시점에는 브라우저가 소리를 막을 수 있습니다.
// ============================================================
function growthOsPlayChime(kind) {
    try {
        if (typeof getSoundEffectPref === 'function' && !getSoundEffectPref()) return;
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        if (!window.__growthOsAudioCtx) {
            window.__growthOsAudioCtx = new AudioCtx();
        }
        const ctx = window.__growthOsAudioCtx;
        if (ctx.state === 'suspended') ctx.resume();

        const now = ctx.currentTime;
        // ---- 소리 디자인: 한 가지 음색(맑은 유리 종 같은 소리) · 같은 음계(C장조 오음) · 세 가지 몸짓 ----
        //  ① 올라감 = 잘 됐어요   (save · send · ok)      — 짧은 두 음
        //  ② 펼쳐짐 = 반가워요    (welcome · notify · alarm) — 세 음이 차례로
        //  ③ 내려감 = 치웠어요    (delete · logout)         — 두 음이 내려감
        const VOL = 0.06;
        if (!window.__growthOsSfxOut) { // 모든 효과음이 지나가는 길: 날카로움을 깎고 음량을 고르게
            const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 5200; lp.Q.value = 0.4;
            const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -18; comp.ratio.value = 3; comp.attack.value = 0.003; comp.release.value = 0.2;
            lp.connect(comp); comp.connect(ctx.destination); window.__growthOsSfxOut = lp;
        }
        const out = window.__growthOsSfxOut;
        // 음 하나: 기본음 + 옅은 배음 2개 → 맑은 종소리. 빠르게 울리고 자연스럽게 사라짐
        function bell(freq, start, dur, peak) {
            [[1, 1], [2, 0.22], [3, 0.06]].forEach(([mul, lvl]) => {
                const osc = ctx.createOscillator(), gain = ctx.createGain();
                osc.type = 'sine'; osc.frequency.value = freq * mul;
                const d = dur / (mul === 1 ? 1 : mul * 0.8); // 높은 배음은 더 빨리 사라짐
                gain.gain.setValueAtTime(0.0001, start);
                gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak * lvl), start + 0.008);
                gain.gain.exponentialRampToValueAtTime(0.0001, start + d);
                osc.connect(gain); gain.connect(out);
                osc.start(start); osc.stop(start + d + 0.03);
            });
        }
        const N = { G5: 783.99, A5: 880, C6: 1046.5, D6: 1174.66, E6: 1318.51, G6: 1567.98 };
        const play = (notes, gap, dur, peak) => notes.forEach((f, k) => bell(f, now + k * gap, dur, peak));
        if (kind === 'save' || kind === 'ok') play([N.C6, N.G6], 0.07, 0.32, VOL * 0.75);           // ① 짧게 '띵딩'
        else if (kind === 'send') play([N.D6, N.G6], 0.09, 0.42, VOL * 0.85);                      // ① 조금 더 멀리 가는 느낌
        else if (kind === 'welcome' || kind === 'notify') play([N.C6, N.E6, N.G6], 0.11, 0.6, VOL); // ② 세 음 펼침
        else if (kind === 'alarm') { play([N.C6, N.E6, N.G6], 0.11, 0.6, VOL * 3.6); [N.C6, N.E6, N.G6].forEach((f, k) => bell(f, now + 0.9 + k * 0.11, 0.6, VOL * 3.6)); } // ② 타이머 끝: 두 번
        else if (kind === 'delete') play([N.G6, N.C6], 0.08, 0.34, VOL * 0.7);                     // ③ 짧게 내려감
        else if (kind === 'logout') play([N.G6, N.E6, N.C6], 0.11, 0.55, VOL * 0.85);              // ③ 세 음 내려감 (welcome 의 반대)
        else bell(N.C6, now, 0.4, VOL * 0.8);
    } catch (e) {}
}

// --- 4-1. 로그인 완료 -> 대시보드 전환 연출 (로딩 화면과 같은 디자인) ---
// 학생: 학사모가 톡 떨어지고 술이 흔들림 / 교사: 칠판이 그려지고 체크 표시
const LT_ICONS = {
    student: '<polygon class="lt-cap" points="32,13 59,24.5 32,36 5,24.5"/><path class="lt-base" d="M16 29.5 V40 C16 44.5 23.5 47.5 32 47.5 S48 44.5 48 40 V29.5 L32 36.5 Z"/><path class="lt-tassel" d="M32 24.5 L51 29 V41"/><circle class="lt-knot" cx="51" cy="43" r="2.6"/>',
    teacher: '<rect class="lt-board" x="9" y="12" width="46" height="31" rx="4"/><path class="lt-legs" d="M20 43 L16 54 M44 43 L48 54 M32 43 V50"/><path class="lt-check" d="M21 28 L28.5 35 L43 20.5"/>'
};
// 로그인 인사: 시간대별 문구 + 언제든 어울리는 문구 중에서 매번 랜덤으로
const LT_GREETINGS = {
    morning: ['좋은 아침이에요 ☀️', '오늘도 상쾌하게 시작해요 🌅', '아침밥은 챙겨 먹었나요? 🍞', '새로운 하루, 새로운 기록 ✏️'],
    afternoon: ['좋은 오후예요 🌤️', '점심 먹고 힘내 봐요 🍀', '오후도 차근차근 해 봐요 📚', '잠깐 기지개 한 번 켜요 🙆'],
    evening: ['좋은 저녁이에요 🌆', '오늘 하루도 고생 많았어요 🍵', '오늘 배운 걸 기록해 볼까요? 📝', '하루 마무리, 잘하고 있어요 ✨'],
    night: ['늦은 시간까지 수고 많아요 🌙', '너무 무리하지 말아요 💤', '조용한 밤, 집중하기 좋아요 🌌', '오늘도 끝까지 해냈어요 ⭐'],
    any: ['오늘도 한 뼘 자라는 하루 🌱', '혼자가 아닌, 함께 자라는 중 🤝', '작은 기록이 큰 성장이 돼요 📈', '다시 만나서 반가워요 👋']
};
function ltGreeting(kind) {
    const h = new Date().getHours();
    const slot = h >= 5 && h < 11 ? 'morning' : h >= 11 && h < 17 ? 'afternoon' : h >= 17 && h < 22 ? 'evening' : 'night';
    const pool = LT_GREETINGS[slot].concat(LT_GREETINGS.any);
    if (kind === 'teacher') pool.push('오늘도 학생들과 좋은 하루 보내세요 🍎', '선생님 덕분에 함께 자라요 🌿');
    return pool[Math.floor(Math.random() * pool.length)];
}
function ltShow(kind, title, subtitle, MIN_DISPLAY_MS, statusText) {
    const el = document.getElementById('loginTransitionScreen');
    if (!el) return null;
    el.classList.remove('ready', 'hide');
    el.dataset.kind = kind;
    const icon = document.getElementById('ltIcon');
    if (icon) icon.innerHTML = kind === 'go' ? '' : (LT_ICONS[kind] || LT_ICONS.student); // 매번 다시 넣어 애니메이션을 처음부터
    // 바로가기(go)는 누른 항목의 아이콘·색으로 (goLoadingShow가 넣음). 다른 화면에선 치움
    if (kind !== 'go') { el.querySelectorAll('.go-ic').forEach(n => n.remove()); el.style.removeProperty('--go-c1'); el.style.removeProperty('--go-c2'); }
    document.getElementById('ltTitle').innerHTML = title;
    document.getElementById('loginTransitionSubtitle').innerHTML = subtitle;
    const bar = document.getElementById('ltBar'), status = document.getElementById('ltStatus');
    bar.style.transition = 'none'; bar.style.width = '4%';
    status.textContent = statusText || (kind === 'teacher' ? '교사 대시보드 준비 중…' : '내 화면 준비 중…');
    el.style.display = 'flex';
    void bar.offsetWidth;
    bar.style.transition = `width ${(MIN_DISPLAY_MS - 300) / 1000}s cubic-bezier(.25,.6,.3,1)`;
    bar.style.width = '100%';
    setTimeout(() => {
        el.classList.add('ready');
        status.classList.remove('swap'); void status.offsetWidth; status.classList.add('swap');
        status.textContent = '준비 완료!';
    }, MIN_DISPLAY_MS - 450);
    return el;
}
function ltHide(el, MIN_DISPLAY_MS) {
    if (!el) return;
    setTimeout(() => {
        el.classList.add('hide');
        setTimeout(() => { el.style.display = 'none'; }, 520);
    }, MIN_DISPLAY_MS);
}
function showLoginTransition(student) {
    const MIN_DISPLAY_MS = 2000; // 전환 화면 최소 노출 시간
    growthOsPlayChime('welcome');
    const el = ltShow('student', `${escapeHtml(student.name)} 학생, 환영해요!`, `${formatStudentGradeLabel(student)} · ${ltGreeting('student')}`, MIN_DISPLAY_MS);
    // 전환 화면이 화면을 덮고 있는 동안 실제 대시보드 화면 전환/렌더링을 미리 마쳐 둠
    enterStudentDashboard(student);
    ltHide(el, MIN_DISPLAY_MS);
}

// 교사 로그인 시에도 같은 전환 화면을 잠시 보여줌
function showTeacherLoginTransition(teacher) {
    const MIN_DISPLAY_MS = 2000;
    growthOsPlayChime('welcome');
    const el = ltShow('teacher', `${escapeHtml(teacher.name)} 선생님, 환영해요!`, `${teacher.isAdmin ? '관리자 계정' : '교사 계정'} · ${ltGreeting('teacher')}`, MIN_DISPLAY_MS);
    // 전환 화면이 화면을 덮고 있는 동안 실제 대시보드 화면 전환/렌더링을 미리 마쳐 둠
    loginAsTeacher(teacher);
    ltHide(el, MIN_DISPLAY_MS);
}

// --- 4-2. 바로가기 메뉴로 기능·사이트에 들어갈 때도 첫 접속과 같은 로딩 화면을 잠깐 ---
//   · 앱 안 기능(독서실 예약, 교육과정 안내 …): 로딩 화면이 덮은 채로 뒤에서 창을 열고 잠시 뒤 걷힘
//   · 바깥 사이트(도서관): 새 탭에 같은 로딩 화면을 먼저 띄우고 잠시 뒤 그 사이트로 넘어감
//     (홈 화면에 설치한 앱처럼 새 탭을 쓸 수 없는 경우엔 원래대로 바로 열고, 앱 쪽에만 잠깐 보여 줌)
const GO_LOADING_MS = 1100;
// 메뉴 항목의 동그란 아이콘에서 아이콘 이름과 두 가지 색을 읽어 옴
function goLoadingLook(a) {
    const ico = a.querySelector('.hl-ico');
    const fa = ico && ico.querySelector('i');
    const icon = fa ? (Array.from(fa.classList).find(c => /^fa-[a-z0-9-]+$/.test(c) && !/^fa-(solid|regular|brands|fw)$/.test(c)) || '') : '';
    const brands = fa && fa.classList.contains('fa-brands');
    const cols = ico ? (getComputedStyle(ico).backgroundImage.match(/rgba?\([^)]*\)/g) || []) : [];
    return { icon, brands, c1: cols[0] || '#818cf8', c2: cols[cols.length - 1] || '#6366f1' };
}
function goLoadingShow(name, statusText, look) {
    look = look || {};
    const el = document.getElementById('loginTransitionScreen');
    if (!el) return null;
    ltShow('go', escapeHtml(name), '바로가기 · 경기창조고 학생교육과정 운영체제', GO_LOADING_MS, statusText);
    el.style.setProperty('--go-c1', look.c1 || '#818cf8');
    el.style.setProperty('--go-c2', look.c2 || '#6366f1');
    const logo = el.querySelector('.sp-logo');
    if (logo) {
        logo.querySelectorAll('.go-ic').forEach(n => n.remove());
        const i = document.createElement('i');
        i.className = 'go-ic ' + (look.brands ? 'fa-brands ' : 'fa-solid ') + (look.icon || 'fa-compass');
        i.setAttribute('aria-hidden', 'true');
        logo.appendChild(i);
    }
    ltHide(el, GO_LOADING_MS);
    return el;
}
function goLoadingIsStandalone() {
    try { return navigator.standalone === true || window.matchMedia('(display-mode: standalone)').matches; } catch (e) { return false; }
}
// 바깥 사이트: 앱 폴더의 go.html(같은 로딩 화면, 그 항목 아이콘·색)을 새 탭으로 열고, go.html이 잠시 뒤 그 사이트로 넘김
//   (go.html은 허용된 사이트로만 이동함 — 바로가기에 바깥 사이트를 추가하면 go.html의 ALLOWED_HOSTS에도 추가)
function goLoadingOpenExternal(url, name, look) {
    if (goLoadingIsStandalone()) return false;
    const q = new URLSearchParams({ u: url, n: name, i: look.icon || '', c1: look.c1 || '', c2: look.c2 || '' });
    let w = null;
    try { w = window.open('go.html?' + q.toString(), '_blank'); } catch (e) { w = null; }
    if (!w) return false;
    try { w.opener = null; } catch (e) {}
    return true;
}
// 바로가기 메뉴의 링크 클릭을 먼저 받아 로딩 화면을 띄움 (캡처 단계라 각 링크의 원래 동작보다 앞섬)
function setupGoLoading() {
    const menu = document.getElementById('headerExtMenu');
    if (!menu || menu.dataset.goLoading) return;
    menu.dataset.goLoading = '1';
    menu.addEventListener('click', e => {
        const a = e.target.closest && e.target.closest('a.ext-link');
        if (!a || !menu.contains(a)) return;
        if (e.button > 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return; // 새 탭으로 열기 등은 그대로
        const name = ((a.querySelector('.hl-txt b') || a).textContent || '').trim() || '바로가기';
        const look = goLoadingLook(a);
        if (a.classList.contains('ext-in')) {
            // 앱 안 기능: 화면을 먼저 덮고, 원래 onclick이 뒤에서 창을 엶
            goLoadingShow(name, name + ' 여는 중…', look);
            return;
        }
        const href = a.getAttribute('href');
        if (!href || href === '#') return;
        if (goLoadingOpenExternal(a.href, name, look)) {
            e.preventDefault();
            if (typeof closeHeaderExt === 'function') closeHeaderExt();
        } else {
            goLoadingShow(name, name + ' 여는 중…', look); // 기본 동작(새 창 열기)은 그대로
        }
    }, true);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setupGoLoading); else setupGoLoading();

// --- 5. 학생 화면 전환 및 탭/드롭다운 제어 ---
function enterStudentDashboard(student) {
    setTimeout(() => { try { renderOngoingProjectDock(); } catch (e) {} }, 50);
    // 시간표에 있는 과목 → 과목 선택·성찰·질문·자료 관리에 자동 반영 (과목 선택을 따로 저장하지 않아도)
    setTimeout(() => { try { if (typeof syncTimetableSubjects === 'function') syncTimetableSubjects(); } catch (e) {} }, 1500);
    // 교사 열람 모드에서 남아있을 수 있는 상태 초기화 (학생 본인 로그인 시)
    teacherReadonlyMode = false;
    document.body.classList.remove('teacher-readonly');

    // 친구 화면 열람 모드에서 남아있을 수 있는 상태도 함께 초기화
    friendViewActive = false;
    friendViewOriginalStudent = null;
    friendViewScope = null;
    applyFriendViewScope(null);
    if (friendViewTimerInterval) { clearInterval(friendViewTimerInterval); friendViewTimerInterval = null; }
    document.body.classList.remove('friend-view-mode');
    const friendBannerEl2 = document.getElementById('friendViewBanner');
    if (friendBannerEl2) friendBannerEl2.style.display = 'none';
    hideBeingViewedBanner();

    const logoutLabelEl = document.querySelector('#drawerLogoutItem span');
    if (logoutLabelEl) logoutLabelEl.textContent = '로그아웃';

    document.getElementById('loginView').style.display = 'none';
    document.getElementById('teacherView').style.display = 'none';
    document.getElementById('studentView').style.display = 'flex';

    // 활동 기록(프로젝트 등) 저장/조회를 위해 현재 로그인 학생 정보 보관
    currentLoggedInStudent = student;

    // 새로고침해도 로그인이 풀리지 않도록 로그인 상태를 이 기기에 보관
    saveLoginSession({ type: 'student', id: student.studentId || '', y: student.y, g: student.g, c: student.c, n: student.n, name: student.name });
    
    // 로그인 상태일 때 사이드 메뉴에 로그아웃 버튼 노출
    document.getElementById('drawerLogoutItem').style.display = 'block';

    document.getElementById('studentWelcomeName').innerHTML = 
        `${studentBadgeIconHtml(student)} ${formatStudentGradeLabel(student)} ${escapeHtml(student.name)} 학생`;
    
    const curriculumBtn = document.getElementById('headerCurriculumGuideBtn');
    if (curriculumBtn) curriculumBtn.style.display = 'flex';
    showHeaderNoticeLogBtn();

    // 첫 화면: 학생은 홈(할 수 있는 일 모아 보기) · 선생님 열람·친구 화면 보기에서는 시간표
    if (!teacherReadonlyMode && !(typeof friendViewActive !== 'undefined' && friendViewActive)) selectTab('홈'); else selectTab('시간표');
    applyInitialRouteOnce();
    refreshStudentAnnouncementOverlay();
    updateStudentProfileUnreadBadge();

    updateDrawerMenuForState();
}

// --- 뒤로가기(브라우저 ← 버튼 / 태블릿 back 버튼) 처리 ---
// 기본적으로는 탭을 아무리 이동해도 브라우저 히스토리에 기록이 남지 않아,
// 뒤로가기를 누르면 곧바로 이 사이트를 벗어나 버린다.
// 탭을 이동할 때마다 히스토리에 한 단계씩 쌓아두고, popstate(뒤로/앞으로가기) 이벤트가 오면
// 그 기록에 맞는 탭을 다시 그려주는 방식으로, 뒤로가기가 "이 프로그램 안의 이전 화면"으로
// 이동하도록 만든다. 같은 화면을 다시 그리는 경우(저장 후 같은 목록으로 돌아오는 경우 등)에는
// 새로 쌓지 않고 현재 기록을 덮어써서, 뒤로가기 한 번에 여러 번 눌러야 하는 일이 없게 한다.
let suppressTabHistoryPush = false;

function pushTabHistoryState(mainTab, subTab) {
    routeCurrentTab = { mainTab, subTab: subTab || null };
    if (suppressTabHistoryPush) { syncRouteUrl(); return; }
    const state = { growthOsTab: true, mainTab, subTab: subTab || null };
    const cur = history.state;
    if (cur && cur.growthOsTab && cur.mainTab === mainTab && cur.subTab === (subTab || null)) {
        history.replaceState(state, '', buildRouteUrl());
    } else {
        history.pushState(state, '', buildRouteUrl());
    }
}

// ================= 화면별 주소(URL) =================
// 탭·대시보드·팝업마다 서로 다른 주소(#/...)를 갖도록 합니다.
//  예) #/student/deep-inquiry/reading
//      #/student/deep-inquiry/reading/popup/reading-record/view/book_123
//      #/teacher/popup/teacher-project-inbox
// 탭 이동은 히스토리에 쌓이고(뒤로가기로 이전 탭), 팝업 열기/닫기는 현재 주소만 바꿉니다.
let routeCurrentTab = null; // { mainTab, subTab }
const ROUTE_MAIN_SLUGS = { '홈': 'home', '시간표': 'timetable', 'AI분석': 'ai-analysis', '심화탐구': 'deep-inquiry', '학습성장': 'learning', '공동체': 'community', '자기관리': 'self-care' };
const ROUTE_SUB_SLUGS = {
    '프로젝트': 'project', '독서활동': 'reading', '연구노트': 'free-note',
    '교과학습 성찰': 'reflection', '교과 질문': 'questions', '수행평가': 'assessment', '자료 관리': 'materials',
    '학급활동': 'class', '동아리 활동': 'club', '학교 스포츠클럽': 'sports-club', '학교행사': 'school-events',
    '목표관리': 'goals', '플래너': 'planner', '정서성장': 'emotion'
};
const routeSlugToKey = (map, slug) => Object.keys(map).find(k => map[k] === slug) || null;

// 팝업 id → 주소 조각 (readingRecordModal → reading-record)
function modalIdToSlug(id) {
    return id.replace(/Modal$/, '').replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}

// 기록 상세/작성 팝업: 지금 보고 있는 기록 id와 보기/작성 상태를 주소에 포함
const ROUTE_RECORD_MODALS = {
    recordModal: { view: 'record', getId: () => typeof editingRecordId !== 'undefined' ? editingRecordId : null, open: 'openRecordDetail' },
    readingRecordModal: { view: 'reading', getId: () => typeof editingReadingId !== 'undefined' ? editingReadingId : null, open: 'openReadingRecordDetail' },
    classActivityModal: { view: 'classActivity', getId: () => typeof editingClassActivityId !== 'undefined' ? editingClassActivityId : null, open: 'openClassActivityDetail' },
    sportsClubModal: { view: 'sportsClub', getId: () => typeof editingSportsClubId !== 'undefined' ? editingSportsClubId : null, open: 'openSportsClubDetail' },
    clubActivityModal: { view: 'clubActivity', getId: () => typeof editingClubActivityId !== 'undefined' ? editingClubActivityId : null, open: 'openClubActivityDetail' },
    schoolEventModal: { view: 'schoolEvent', getId: () => typeof editingSchoolEventId !== 'undefined' ? editingSchoolEventId : null, open: 'openSchoolEventDetail' },
    reflectionRecordModal: { view: 'reflection', getId: () => typeof editingReflectionId !== 'undefined' ? editingReflectionId : null, open: 'openReflectionDetail' },
    qnaRecordModal: { view: 'qna', getId: () => typeof editingQnaId !== 'undefined' ? editingQnaId : null, open: 'openQnaDetail' },
    goalRecordModal: { view: 'goal', getId: () => typeof editingGoalId !== 'undefined' ? editingGoalId : null, open: 'openGoalRecordDetail' },
    examRecordModal: { view: 'exam', getId: () => typeof editingExamId !== 'undefined' ? editingExamId : null, open: 'openExamDetail' },
    researchNoteModal: { view: null, getId: () => typeof editingResearchNoteId !== 'undefined' ? editingResearchNoteId : null, open: 'openResearchNoteDetail' },
    projectChatModal: { view: null, getId: () => typeof currentChatAppId !== 'undefined' ? currentChatAppId : null, open: 'openProjectChat' }
};

function isShown(el) {
    return !!el && el.style.display !== 'none' && getComputedStyle(el).display !== 'none';
}

function buildRouteBase() {
    const tabPart = () => {
        if (!routeCurrentTab) return '';
        const m = ROUTE_MAIN_SLUGS[routeCurrentTab.mainTab] || encodeURIComponent(routeCurrentTab.mainTab);
        const sub = routeCurrentTab.subTab ? '/' + (ROUTE_SUB_SLUGS[routeCurrentTab.subTab] || encodeURIComponent(routeCurrentTab.subTab)) : '';
        return '/' + m + sub;
    };
    // 독서실 · 특별실 화면
    if (typeof facIsOpen === 'function' && facIsOpen()) return facRoute();
    const studentView = document.getElementById('studentView');
    const teacherView = document.getElementById('teacherView');
    if (typeof friendViewActive !== 'undefined' && friendViewActive) return '#/friend-view' + tabPart();
    if (typeof teacherPreview !== 'undefined' && teacherPreview && currentLoggedInTeacher) return '#/teacher';
    if (typeof teacherReadonlyMode !== 'undefined' && teacherReadonlyMode && currentLoggedInStudent) return '#/teacher/student-view' + tabPart();
    if (currentLoggedInStudent && isShown(studentView)) return '#/student' + tabPart();
    if (currentLoggedInTeacher && isShown(teacherView)) return '#/teacher';
    return '#/home';
}

function buildRouteUrl() {
    let url = buildRouteBase();
    // 가장 위에 열린 팝업(나중에 열린 것 = 문서에서 뒤쪽) 기준
    const open = Array.from(document.querySelectorAll('.modal-overlay.show[id]'));
    const top = open[open.length - 1];
    if (top) {
        url += '/popup/' + modalIdToSlug(top.id);
        const rm = ROUTE_RECORD_MODALS[top.id];
        if (rm) {
            let mode = '';
            if (rm.view) {
                const form = document.getElementById(rm.view + 'FormView');
                const detail = document.getElementById(rm.view + 'DetailView');
                if (detail && isShown(detail)) mode = 'view';
                else if (form && isShown(form)) mode = 'write';
            }
            let id = null;
            try { id = rm.getId(); } catch (e) {}
            if (mode) url += '/' + mode;
            if (id) url += (mode ? '' : '/view') + '/' + encodeURIComponent(id);
            else if (mode === 'write') url += '/new';
        }
    }
    return url;
}

// 팝업 열기/닫기, 화면 전환 등은 히스토리를 쌓지 않고 현재 주소만 바꿈
function syncRouteUrl() {
    const url = buildRouteUrl();
    if (location.hash !== url) {
        try { history.replaceState(history.state, '', url); } catch (e) {}
    }
}

(function setupRouteObserver() {
    let scheduled = false;
    const run = () => {
        scheduled = false;
        if (typeof checkTeacherPreviewClosed === 'function') checkTeacherPreviewClosed();
        syncRouteUrl();
        // 학생이 보던 기록 상세를 닫으면, 보는 동안 새로 온 코멘트·반응까지 확인한 것으로 처리
        if (typeof seenTarget !== 'undefined' && seenTarget) {
            const wrap = document.getElementById(`commentBodyWrap_${seenTarget.recordId}`) || document.getElementById(`reactionRowWrap_${seenTarget.recordId}`);
            if (!wrap || !wrap.offsetParent) {
                const t = seenTarget; seenTarget = null;
                markRecordSeen(t.mainTab, t.subTab, t.recordId);
                seenTarget = null;
            }
        }
    };
    const obs = new MutationObserver(() => {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(run);
    });
    const start = () => obs.observe(document.body, { subtree: true, attributes: true, attributeFilter: ['class', 'style'] });
    if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();

// 주소를 직접 열거나 새로고침했을 때: 로그인 후 그 탭(과 기록 상세 팝업)으로 이동
const initialRouteHash = location.hash || '';
let initialRouteApplied = false;
// 선생님 화면: #/teacher/popup/project-chat/view/<신청 id> 로 열면 로그인 후 그 프로젝트 화면을 바로 엶
let initialTeacherRouteApplied = false;
function applyInitialTeacherRouteOnce() {
    if (initialTeacherRouteApplied) return;
    initialTeacherRouteApplied = true;
    const m = /^#\/teacher\/popup\/project-chat\/view\/([^/]+)/.exec(initialRouteHash);
    if (m && typeof openProjectChat === 'function') {
        try { openProjectChat(decodeURIComponent(m[1])); } catch (e) {}
    }
}

function applyInitialRouteOnce() {
    if (initialRouteApplied) return;
    initialRouteApplied = true;
    const m = /^#\/student\/([^/]+)(?:\/([^/]+))?(?:\/popup\/([^/]+)(?:\/(view|write))?(?:\/([^/]+))?)?/.exec(initialRouteHash);
    if (!m) return;
    const mainTab = routeSlugToKey(ROUTE_MAIN_SLUGS, m[1]) || decodeURIComponent(m[1]);
    let subTab = m[2] ? (routeSlugToKey(ROUTE_SUB_SLUGS, m[2]) || decodeURIComponent(m[2])) : null;
    if (mainTab !== '시간표' && mainTab !== 'AI분석' && !(dashboardContents[mainTab])) return;
    if (subTab && mainTab !== '시간표' && mainTab !== 'AI분석' && !(dashboardContents[mainTab] && dashboardContents[mainTab][subTab])) subTab = null;
    selectTab(mainTab, subTab);
    // 기록 상세 팝업 주소였다면 그 기록을 다시 엶 (존재하는 기록만)
    if (m[3] && m[5] && m[4] !== 'write') {
        const modalId = Object.keys(ROUTE_RECORD_MODALS).find(id => modalIdToSlug(id) === m[3]);
        const fnName = modalId && ROUTE_RECORD_MODALS[modalId].open;
        if (fnName && typeof window[fnName] === 'function') {
            try { window[fnName](decodeURIComponent(m[5])); } catch (e) {}
        }
    } else if (m[3] === 'project-type-guide' && typeof openProjectTypeGuide === 'function') {
        openProjectTypeGuide();
    }
}

// 교사가 학생 화면을 열람 모드로 들어갈 때, 그 아래에 "교사 대시보드"가 있음을 히스토리에 남겨둔다.
// 이후 학생 화면 안에서 탭을 이동하며 쌓인 기록을 뒤로가기로 모두 빠져나오면,
// 이 기록을 만나 자동으로 교사 대시보드로 돌아가게 된다.
function pushTeacherReadonlyEntryHistory() {
    history.pushState({ growthOsTeacherReadonly: true }, '', buildRouteUrl());
}

window.addEventListener('popstate', (event) => {
    const state = event.state;
    // 로그인된 상태에서, 우리가 기록해둔 탭 상태로 되돌아가는 경우에만 해당 탭을 다시 그린다.
    if (state && state.growthOsTab && currentLoggedInStudent) {
        suppressTabHistoryPush = true;
        selectTab(state.mainTab, state.subTab);
        suppressTabHistoryPush = false;
        return;
    }
    // 친구 화면 열람 모드에서 탭 기록을 모두 빠져나온 경우 → 내 화면으로 복귀
    if (friendViewActive) {
        exitFriendView();
        return;
    }
    // 교사 열람 모드에서 탭 기록을 모두 빠져나와 "교사 대시보드" 지점으로 돌아온 경우
    if (teacherReadonlyMode) {
        returnToTeacherStudentList();
    }
});

// 페이지가 처음 열렸을 때 히스토리 항목을 하나 표시해 두어,
// 이후 탭 이동 기록들이 이 위에 정상적으로 쌓이도록 한다.
if (!history.state) {
    history.replaceState({ growthOsTab: false }, '');
}
// 첫 화면(로그인 전)의 주소 표시 — 직접 연 주소(initialRouteHash)는 로그인 후 적용
setTimeout(syncRouteUrl, 0);

// --- 새로고침해도 로그인이 풀리지 않도록 로그인 상태를 기기(브라우저)에 보관 ---
// (다른 기기와 동기화되면 안 되는 값이라 LOCAL_ONLY_KEYS 에 등록되어 있습니다.)
const LOGIN_SESSION_KEY = 'growth_os_login_session';

// 이 기기에서 마지막으로 접속한 때로부터 30일 동안 한 번도 들어오지 않으면 자동 로그아웃
const LOGIN_IDLE_LIMIT_MS = 30 * 24 * 60 * 60 * 1000;
let loginSessionExpiredOnLoad = false;
let loginSessionExpiredWho = null;
function saveLoginSession(session) {
    try {
        // srv: 서버 로그인(gos-auth)으로 들어온 세션인지 — 새로 고침 때 서버 세션까지 확인
        const srv = !!(window.__growthOsAuthUser && window.__growthOsIsAuthed && window.__growthOsIsAuthed());
        // 새로 고침으로 같은 계정이 되살아날 때는 처음 로그인한 시각을 그대로 둠 ('다른 기기 모두 로그아웃' 판단에 씀)
        let prevAt = 0;
        try { const prev = JSON.parse(localStorage.getItem(LOGIN_SESSION_KEY) || 'null'); if (prev && prev.type === session.type && String(prev.id || '') === String(session.id || '') && prev.loginAt) prevAt = prev.loginAt; } catch (e) {}
        localStorage.setItem(LOGIN_SESSION_KEY, JSON.stringify({ ...session, srv, loginAt: session.loginAt || prevAt || Date.now(), lastActive: Date.now() }));
    } catch (e) {}
}

function clearLoginSession() {
    try {
        localStorage.removeItem(LOGIN_SESSION_KEY);
    } catch (e) {}
}

function loadLoginSession() {
    try {
        const raw = localStorage.getItem(LOGIN_SESSION_KEY);
        const session = raw ? JSON.parse(raw) : null;
        if (!session) return null;
        if (!session.lastActive) {
            // 이 기능이 생기기 전에 로그인해 둔 기기는 지금부터 30일을 셉니다
            session.lastActive = Date.now();
            localStorage.setItem(LOGIN_SESSION_KEY, JSON.stringify(session));
        } else if (Date.now() - session.lastActive > LOGIN_IDLE_LIMIT_MS) {
            loginSessionExpiredWho = { type: session.type, name: session.name || '', lastActive: session.lastActive };
            clearLoginSession();
            loginSessionExpiredOnLoad = true;
            return null;
        }
        return session;
    } catch (e) {
        return null;
    }
}
// 접속해 있는 동안 '마지막 접속 시각'을 갱신 (화면을 다시 볼 때 + 10분마다, 1분 안의 중복 저장은 생략)
function touchLoginSession() {
    try {
        const raw = localStorage.getItem(LOGIN_SESSION_KEY);
        if (!raw) return;
        const session = JSON.parse(raw);
        if (session.lastActive && Date.now() - session.lastActive < 60 * 1000) return;
        session.lastActive = Date.now();
        localStorage.setItem(LOGIN_SESSION_KEY, JSON.stringify(session));
    } catch (e) {}
}
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') touchLoginSession(); });
setInterval(touchLoginSession, 10 * 60 * 1000);

// 새로고침 직후, 저장된 로그인 정보가 있다면 로그인 연출(팝업)이나 강제 안내 없이
// 조용히 원래 보고 있던 화면(학생/교사 대시보드)으로 바로 복원한다.
// 클라우드 동기화가 아직 끝나지 않았을 수 있으므로, 하이드레이션이 끝난 뒤에 시도한다.
(function restoreLoginSessionOnLoad() {
    const session = loadLoginSession();
    if (!session) {
        if (loginSessionExpiredOnLoad) {
            Promise.resolve(window.__growthOsReady).then(() => setTimeout(() => showLogoutCard(loginSessionExpiredWho, 'expired'), 600));
        }
        return;
    }
    touchLoginSession();

    const ready = window.__growthOsReady || Promise.resolve();
    // 모든 기능 파일이 다 읽힌 뒤에 로그인 화면을 복원
    Promise.resolve(ready).then(() => new Promise(r => window.__whenAppReady(r))).then(function () {
        // 서버 로그인이 있는 환경: 서버 세션이 살아 있고, 같은 계정일 때만 되살림
        //  (분실 처리된 계정 · 만료된 세션은 여기서 끊김)
        const au = window.__growthOsAuthUser || null;
        const authOn = !!window.__growthOsHasAuth && !!session.srv;
        const authOk = !authOn || (window.__growthOsIsAuthed && window.__growthOsIsAuthed());
        const giveUp = () => { clearLoginSession(); if (authOn && authOk && typeof window.__growthOsSignOut === 'function') window.__growthOsSignOut(); };
        if (!authOk) { clearLoginSession(); return; }
        // 서버 로그인 기능을 설치하기 전에 로그인한 기기: 예전처럼 (저장도 예전처럼 서버로 올림)
        if (!session.srv && typeof window.__growthOsLegacyMode === 'function') window.__growthOsLegacyMode();
        if (session.type === 'teacher' && session.admin && session.id === ADMIN_ACCOUNT_ID) {
            if (authOn && !(au && au.role === 'admin')) { giveUp(); return; }
            loginAsTeacher(adminTeacherAccount());
            return;
        }
        if (session.type === 'teacher') {
            const db = getTeacherDB();
            const teacher = db.find(t => t.id === session.id);
            if (teacher && !teacher.revoked && (!authOn || (au && au.acct === 'tch:' + teacher.id))) {
                loginAsTeacher(teacher);
            } else {
                giveUp();
            }
            return;
        }

        if (session.type === 'student') {
            const db = getStudentDB();
            let student = (session.id && db.find(s => s.studentId === session.id)) || db.find(s =>
                s.y === session.y && s.g === session.g &&
                s.c === session.c && s.n === session.n && s.name === session.name
            );
            if (!student) {
                student = db.find(s => (s.history || []).some(h =>
                    h.y === session.y && h.g === session.g &&
                    h.c === session.c && h.n === session.n && h.name === session.name
                ));
            }

            if (student && authOn && !(au && au.acct === 'stu:' + student.studentId)) { giveUp(); return; }
            if (student && needsGradePromotion(student)) {
                // 로그인 유지 상태라도 새 학년도가 시작됐으면 학적 변동부터 입력
                openGradePromotionModal(student);
                return;
            }
            if (student) {
                enterStudentDashboard(student);
                // 새로고침 전에 보고 있던 탭이 남아있다면(같은 브라우저 히스토리 항목) 그대로 복원
                const st = history.state;
                if (st && st.growthOsTab && st.mainTab) {
                    suppressTabHistoryPush = true;
                    selectTab(st.mainTab, st.subTab);
                    suppressTabHistoryPush = false;
                }
            } else {
                clearLoginSession();
            }
        }
    });
})();

// 화면 표시용 메인 탭 이름 — 기존 기록·코멘트·알림 호환을 위해 저장 키는 '심화탐구' 그대로 두고 화면에만 '탐구 확장'으로 표시
const MAIN_TAB_LABELS = { '심화탐구': '탐구 확장' };
function getMainTabLabel(mainTab) {
    return MAIN_TAB_LABELS[mainTab] || mainTab;
}

// 화면 표시용 하위 탭 이름 (저장소 키와 표시 이름이 다른 탭은 dashboardContents의 label 사용)
function getSubTabLabel(mainTab, subTab) {
    const d = dashboardContents[mainTab] && dashboardContents[mainTab][subTab];
    return (d && d.label) || subTab;
}

function selectTab(mainTab, subTab = null) {
    if (typeof projectTypeFocus !== 'undefined' && projectTypeFocus && !(mainTab === '심화탐구' && subTab === '프로젝트')) projectTypeFocus = ''; // 홈에서 고른 프로젝트 유형 정렬은 프로젝트 화면에서만 유지
    if (mainTab === '공동체' && subTab === '봉사활동') subTab = '학급활동'; // 봉사활동 메뉴는 없앰 (예전 주소·시작 화면 설정 대비)
    if (mainTab === '홈' && typeof friendViewActive !== 'undefined' && friendViewActive) mainTab = '시간표'; // 친구 화면 보기에는 홈 없음
    updateHeaderFeedbackLogBadge();

    // 홈: 할 수 있는 일을 버튼으로 모아 둔 학생 메인 화면
    if (mainTab === '홈') {
        pushTabHistoryState('홈', null);
        document.getElementById('currentLocationText').innerHTML = `<span style="color:var(--primary); font-weight:800;">홈</span>`;
        document.querySelectorAll('.nav-tab-item .nav-tab-btn').forEach(btn => btn.classList.toggle('active', btn.closest('.nav-tab-item').dataset.main === '홈'));
        document.querySelectorAll('.dropdown-item').forEach(btn => btn.classList.remove('active'));
        renderStudentHome(document.getElementById('tabContentArea'));
        return;
    }
    // 공유 가능 범위 제한: 친구 화면 열람 중 스코프에 없는 탭으로는 이동할 수 없도록 방어
    if (friendViewActive && friendViewScope && mainTab !== 'AI분석' && !friendViewScope.includes(mainTab)) {
        showAlert('친구가 공유를 허용한 범위에 포함되지 않은 탭입니다.', 'warning');
        return;
    }

    // 시간표 탭도 dashboardContents 체계를 쓰지 않는 별도 화면이므로 분기 처리
    if (mainTab === '시간표') {
        pushTabHistoryState('시간표', null);
        document.getElementById('currentLocationText').innerHTML = `<span style="color:var(--primary); font-weight:800;">시간표</span>`;
        document.querySelectorAll('.nav-tab-item .nav-tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.dropdown-item').forEach(btn => btn.classList.remove('active'));
        const aiTopBtn = document.getElementById('aiAnalysisTopBtn');
        if (aiTopBtn) aiTopBtn.classList.remove('active');
        const timetableNavBtn = document.querySelector('.nav-tab-item[data-main="시간표"] .nav-tab-btn');
        if (timetableNavBtn) timetableNavBtn.classList.add('active');
        const ttItem = document.querySelector('.dropdown-item[data-main="시간표"][data-sub="시간표"]'); if (ttItem) ttItem.classList.add('active');
        renderTimetableTab(document.getElementById('tabContentArea'));
        return;
    }

    // AI 분석 탭은 dashboardContents 체계를 쓰지 않는 별도 화면이므로 먼저 분기 처리
    if (mainTab === 'AI분석') {
        pushTabHistoryState('AI분석', null);
        document.getElementById('currentLocationText').innerHTML = `<span style="color:var(--primary); font-weight:800;">AI 분석</span>`;
        document.querySelectorAll('.nav-tab-item .nav-tab-btn').forEach(btn => btn.classList.remove('active'));
        document.querySelectorAll('.dropdown-item').forEach(btn => btn.classList.remove('active'));
        const topBtn = document.getElementById('aiAnalysisTopBtn');
        if (topBtn) topBtn.classList.add('active');
        renderAiAnalysisTab(document.getElementById('tabContentArea'));
        return;
    }

    const topBtn = document.getElementById('aiAnalysisTopBtn');
    if (topBtn) topBtn.classList.remove('active');

    if (!subTab) {
        subTab = Object.keys(dashboardContents[mainTab])[0];
    }

    pushTabHistoryState(mainTab, subTab);

    // 플래너는 메뉴에서 '시간표' 묶음 안에 있음 (저장 위치는 그대로 자기관리 > 플래너)
    const navMain = (mainTab === '자기관리' && subTab === '플래너') ? '시간표' : mainTab;
    // 1. 현재 위치 표시 업데이트
    document.getElementById('currentLocationText').innerHTML = `
        <span>${getMainTabLabel(navMain)}</span>
        <i class="fa-solid fa-chevron-right" style="font-size:0.75rem; color:var(--text-faint); margin:0 6px;"></i>
        <span style="color:var(--primary); font-weight:800;">${getSubTabLabel(mainTab, subTab)}</span>
    `;

    // 2. 메인 탭 버튼 활성화 스타일 적용
    document.querySelectorAll('.nav-tab-item').forEach(item => {
        const btn = item.querySelector('.nav-tab-btn');
        if (item.dataset.main === navMain) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // 3. 드롭다운 하위 항목 활성화 스타일 적용
    document.querySelectorAll('.dropdown-item').forEach(btn => {
        if (btn.dataset.main === mainTab && btn.dataset.sub === subTab) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // 4. 콘텐츠 영역 동적 업데이트
    const contentData = dashboardContents[mainTab][subTab];
    const contentArea = document.getElementById('tabContentArea');

    // 심화탐구 > 프로젝트: 누적 기록 목록 UI로 렌더링
    if (mainTab === '심화탐구' && subTab === '프로젝트') {
        renderProjectTab(contentArea, contentData);
        return;
    }

    // 심화탐구 > 독서활동: 누적 기록 목록 UI로 렌더링
    if (mainTab === '심화탐구' && subTab === '독서활동') {
        renderReadingTab(contentArea, contentData);
        return;
    }

    // 심화탐구 > 연구노트: 포스트잇 스타일 메모 UI로 렌더링
    if (mainTab === '심화탐구' && subTab === '연구노트') {
        renderResearchNoteTab(contentArea, contentData);
        return;
    }

    // 공동체 > 학급활동: 누적 기록 목록 UI로 렌더링
    if (mainTab === '공동체' && subTab === '학급활동') {
        renderClassActivityTab(contentArea, contentData);
        return;
    }

    // 공동체 > 동아리 활동: 누적 기록 목록 UI로 렌더링
    if (mainTab === '공동체' && subTab === '동아리 활동') {
        renderClubActivityTab(contentArea, contentData);
        return;
    }

    // 공동체 > 학교 스포츠클럽: 학년·학기별 클럽 + 기록 목록
    if (mainTab === '공동체' && subTab === '학교 스포츠클럽') {
        renderSportsClubTab(contentArea, contentData);
        return;
    }

    // 공동체 > 학교행사: 누적 기록 목록 UI로 렌더링
    if (mainTab === '공동체' && subTab === '학교행사') {
        renderSchoolEventTab(contentArea, contentData);
        return;
    }

    // 자기관리 > 플래너: 달력(월간) UI로 렌더링
    if (mainTab === '자기관리' && subTab === '플래너') {
        renderPlannerTab(contentArea, contentData);
        return;
    }

    // 자기관리 > 정서성장: 달력(월간) + 하루 기분 기록 + 상담 요청 UI로 렌더링
    if (mainTab === '자기관리' && subTab === '정서성장') {
        renderEmotionTab(contentArea, contentData);
        return;
    }

    // 자기관리 > 목표관리: 목표 카드 + 달성도 원 그래프 UI로 렌더링
    if (mainTab === '자기관리' && subTab === '목표관리') {
        renderGoalTab(contentArea, contentData);
        return;
    }

    // 학습성장 > 교과학습 성찰: 누적 기록 목록 UI로 렌더링
    if (mainTab === '학습성장' && subTab === '교과학습 성찰') {
        renderReflectionTab(contentArea, contentData);
        return;
    }

    // 학습성장 > 교과 질문: 질문/답변 상태 뱃지 목록 UI로 렌더링
    if (mainTab === '학습성장' && subTab === '교과 질문') {
        renderQnaTab(contentArea, contentData);
        return;
    }

    // 학습성장 > 자료 관리: 파일 종류별 업로드/목록 UI로 렌더링
    if (mainTab === '학습성장' && subTab === '자료 관리') {
        renderMaterialTab(contentArea, contentData);
        return;
    }

    // 학습성장 > 수행평가: 일정 목록 + 상태(평가 전/당일/종료) 뱃지 UI로 렌더링
    if (mainTab === '학습성장' && subTab === '수행평가') {
        renderExamTab(contentArea, contentData);
        return;
    }

    contentArea.innerHTML = `
        <div class="content-header">
            <h2><i class="fa-solid ${contentData.icon}" style="color:var(--primary);"></i> ${subTab}</h2>
            <p>${contentData.desc}</p>
        </div>
        <div style="background:var(--surface-soft); border:1px dashed var(--border-light); padding:50px 20px; border-radius:16px; text-align:center; color:var(--text-muted); margin-top:20px;">
            <i class="fa-solid fa-folder-open" style="font-size:2.8rem; color:var(--border-light); margin-bottom:12px; display:block;"></i>
            ${contentData.placeholder}
        </div>
    `;
}
