/*
 * 만족도 조사 문항 정의 (신청 페이지 index.html 과 운영자 화면 admin.html 이 함께 사용)
 *
 * 문항을 추가·수정하려면 이 파일만 고치면 됩니다.
 *   k      : 저장 키 (영문, 한 번 응답을 받은 뒤에는 바꾸지 마세요)
 *   type   : 'scale'    1~5점 (필수)
 *            'scale_na' 1~5점 + '참여 안 함' (필수, '참여 안 함'은 빈 값으로 저장)
 *            'choice'   선택형 (opts 중 하나, 필수)
 *            'text'     서술형 (선택 입력, req: true 면 필수)
 *   show   : 조건부 표시 — 'parent'(학부모) / 'community'(교육공동체 일원) / 'studylab'(스터디랩 참관자)
 *   legend : 해당 묶음의 1~5점 의미
 */
(function () {
  const AGREE = ['전혀 아니다', '매우 그렇다'];
  const SATISFY = ['매우 불만족', '매우 만족'];
  const REVISIT = ['예', '잘 모르겠음', '아니오'];

  window.SURVEY_DEF = {
    /* ====================== 발표 참여 학생 (성찰) ====================== */
    student: {
      label: '발표 참여 학생',
      desc: '탐구 과정과 발표를 스스로 돌아보는 성찰 설문',
      sections: [
        {
          title: '탐구 과정 자기 성찰',
          legend: AGREE,
          items: [
            { k: 'topic',      type: 'scale', q: '내 관심과 진로에 맞는 탐구 주제를 스스로 정했다.' },
            { k: 'question',   type: 'scale', q: '탐구 질문이 구체적이고 답을 찾을 수 있는 형태였다.' },
            { k: 'research',   type: 'scale', q: '신뢰할 수 있는 자료(논문·통계·공식 자료 등)를 충분히 찾아 활용했다.' },
            { k: 'source',     type: 'scale', q: '참고한 자료의 출처를 정확히 밝혔다.' },
            { k: 'method',     type: 'scale', q: '탐구 질문에 맞는 방법(실험·설문·문헌 분석 등)을 골라 계획대로 진행했다.' },
            { k: 'analysis',   type: 'scale', q: '자료를 근거로 결과를 논리적으로 분석했다.' },
            { k: 'conclusion', type: 'scale', q: '결론이 탐구 질문에 대한 답이 되었고, 탐구의 한계도 인식했다.' },
            { k: 'schedule',   type: 'scale', q: '계획한 일정에 맞춰 탐구를 진행했다.' }
          ]
        },
        {
          title: '발표 자기 성찰',
          legend: AGREE,
          items: [
            { k: 'poster',   type: 'scale', q: 'A1 포스터에 핵심 내용을 알아보기 쉽게 정리했다.' },
            { k: 'oral',     type: 'scale', q: '구술 발표에서 탐구 과정과 결과를 명확하게 설명했다.' },
            { k: 'qa',       type: 'scale', q: '질의응답에서 질문의 의도를 파악하고 근거를 들어 답했다.' },
            { k: 'metacog',  type: 'scale', q: '발표를 하면서 내 사고 과정의 부족한 점을 발견했다.' }
          ]
        },
        {
          title: '배움과 성장',
          legend: AGREE,
          items: [
            { k: 'understanding', type: 'scale', q: '탐구 주제에 대한 학문적 이해가 깊어졌다.' },
            { k: 'peer',          type: 'scale', q: '다른 학생의 부스를 보며 새로운 탐구 관점이나 방법을 알게 되었다.' },
            { k: 'feedback',      type: 'scale', q: '관람객의 질문과 피드백이 내 탐구를 돌아보는 데 도움이 되었다.' },
            { k: 'motivation',    type: 'scale', q: '다음 탐구에 도전하고 싶은 마음이 생겼다.' }
          ]
        },
        {
          title: '서술형 성찰',
          items: [
            { k: 'w_difficulty', type: 'text', q: '탐구 과정에서 가장 어려웠던 점과, 그것을 어떻게 해결했는지 적어 주세요.' },
            { k: 'w_question',   type: 'text', q: '관람객에게 받은 질문 중 가장 기억에 남는 질문과 그 이유는 무엇인가요?' },
            { k: 'w_change',     type: 'text', q: '다시 탐구한다면 바꾸고 싶은 점은 무엇인가요? (주제, 자료 조사, 방법 등)' },
            { k: 'w_peer',       type: 'text', q: '다른 학생의 부스 중 가장 인상 깊었던 탐구와 그 탐구에서 배운 점을 적어 주세요.' },
            { k: 'w_career',     type: 'text', q: '이번 탐구가 나의 진로나 앞으로의 학습에 어떤 영향을 주었나요?' }
          ]
        },
        {
          title: '행사 운영',
          legend: AGREE,
          items: [
            { k: 'support', type: 'scale',  q: '탐구 준비 기간과 지원(지도교사 피드백 등)이 충분했다.' },
            { k: 'space',   type: 'scale',  q: '부스 공간과 발표 환경이 적절했다.' },
            { k: 'revisit', type: 'choice', q: '다음에도 학술주제탐구 발표회에 참여하고 싶나요?', opts: REVISIT },
            { k: 'w_wish',  type: 'text',   q: '행사 운영에 바라는 점이 있다면 적어 주세요.' }
          ]
        }
      ]
    },

    /* ====================== 관람 학생 ======================
     * 관람이 나의 탐구와 배움·성장에 도움이 되었는지 조사
     */
    viewer: {
      label: '관람 학생',
      desc: '발표를 관람한 학생 대상 — 나의 탐구와 배움·성장에 도움이 되었는지 조사',
      sections: [
        {
          title: '설문 문항',
          legend: AGREE,
          items: [
            { k: 'topic',      type: 'scale', q: '다양한 탐구 사례를 보며 나의 탐구 주제를 찾거나 구체화하는 데 도움이 되었다.' },
            { k: 'method',     type: 'scale', q: '발표 학생들의 탐구 방법(자료 조사·실험·분석 등)을 보며 나의 탐구에 적용할 점을 얻었다.' },
            { k: 'question',   type: 'scale', q: '발표를 듣고 질문하며 생각을 나누는 과정에서 나의 질문하는 힘을 기를 수 있었다.' },
            { k: 'critical',   type: 'scale', q: '발표 내용을 근거와 논리의 관점에서 비판적으로 생각해 보는 기회가 되었다.' },
            { k: 'growth',     type: 'scale', q: '또래 학생들의 탐구 과정과 결과를 통해 배움과 성장의 기회를 얻었다.' },
            { k: 'motivation', type: 'scale', q: '나도 관심 있는 주제로 학술주제탐구에 도전해 보고 싶어졌다.' },
            { k: 'overall',    type: 'scale', q: '이번 학생주도 학술주제탐구 프로젝트 발표회에 전반적으로 만족한다.' }
          ]
        }
      ]
    },

    /* ====================== 내빈 ======================
     * 참여 유형(학부모 / 관내 교육공동체 일원)은 인적사항의 '구분'으로 받음
     */
    visitor: {
      label: '내빈',
      desc: '내빈(학부모 · 관내 교육공동체 일원) 대상 만족도 조사',
      sections: [
        {
          title: '설문 문항',
          legend: AGREE,
          items: [
            { k: 'selfdirected', type: 'scale', q: '이번 프로젝트는 학생 스스로 질문하고 탐구하는 자기주도학습 역량 강화에 도움이 되었다.' },
            { k: 'career',       type: 'scale', q: '교과와 진로를 연계한 탐구 활동은 학생의 진로·학업설계 역량 강화에 도움이 되었다.' },
            { k: 'gap',          type: 'scale', q: '지역 단위 학술주제탐구 프로젝트는 학교 간 심화 학습 기회 격차 해소에 도움이 되었다.' },
            { k: 'exchange',     type: 'scale', q: '학교 간 학술 발표·전시 및 질의응답을 통해 다양한 배움과 성장의 기회를 얻을 수 있었다.' },
            { k: 'overall',      type: 'scale', q: '이번 학생주도 학술주제탐구 프로젝트 발표회에 전반적으로 만족한다.' },
            { k: 'expand',       type: 'scale', q: '학생주도 학술주제탐구 프로젝트가 앞으로도 지속·확대되기를 희망한다.' }
          ]
        }
      ]
    }
  };
})();
