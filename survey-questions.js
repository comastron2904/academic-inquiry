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

    /* ====================== 관람 학생 (행사 만족도) ====================== */
    viewer: {
      label: '관람 학생',
      desc: '발표를 관람한 학생 대상 행사 만족도 조사',
      sections: [
        {
          title: '전반적 만족도',
          legend: SATISFY,
          items: [
            { k: 'overall', type: 'scale', q: '이번 발표회 관람에 전반적으로 만족했나요?' }
          ]
        },
        {
          title: '관람 경험',
          legend: AGREE,
          items: [
            { k: 'interest',   type: 'scale', q: '다양한 탐구 주제를 접할 수 있어 흥미로웠다.' },
            { k: 'understand', type: 'scale', q: '발표 학생들의 설명이 이해하기 쉬웠다.' },
            { k: 'engage',     type: 'scale', q: '부스에서 질문하거나 의견을 나누는 데 적극적으로 참여했다.' },
            { k: 'method',     type: 'scale', q: '탐구 주제를 정하는 방법이나 자료를 활용하는 방법에 대해 배운 점이 있다.' },
            { k: 'career',     type: 'scale', q: '나의 관심 분야나 진로를 생각해 보는 데 도움이 되었다.' },
            { k: 'motivation', type: 'scale', q: '나도 관심 있는 주제로 탐구해 보고 싶어졌다.' }
          ]
        },
        {
          title: '프로그램별 만족도',
          legend: SATISFY,
          items: [
            { k: 'p_booth',    type: 'scale_na', q: '전시 및 부스형 발표 (온책마루 · 체육관 · 홈베이스)' },
            { k: 'p_screen',   type: 'scale_na', q: '영화 제작 프로젝트 작품 상영 (시청각실)' },
            { k: 'p_studylab', type: 'scale_na', q: '학교별 대표 프레젠테이션 발표 (스터디랩)' }
          ]
        },
        {
          title: '행사 운영',
          legend: SATISFY,
          items: [
            { k: 'o_time',  type: 'scale',    q: '관람 시간 (학년별 관람 시간 배정)' },
            { k: 'o_venue', type: 'scale',    q: '장소 및 동선 (공간 배치 · 이동 편의)' },
            { k: 'o_stamp', type: 'scale_na', q: '스탬프 투어 운영' }
          ]
        },
        {
          title: '의견',
          items: [
            { k: 'w_best',    type: 'text',   q: '가장 인상 깊었던 부스나 발표와 그 이유를 적어 주세요.' },
            { k: 'w_cheer',   type: 'text',   q: '발표한 친구·선배에게 하고 싶은 말이나 질문을 남겨 주세요.' },
            { k: 'w_topic',   type: 'text',   q: '내가 탐구해 보고 싶은 주제가 있다면 적어 주세요.' },
            { k: 'w_improve', type: 'text',   q: '개선이 필요한 점을 적어 주세요.' },
            { k: 'presenter', type: 'choice', q: '다음 발표회에는 발표자로 참여해 보고 싶나요?', opts: REVISIT }
          ]
        }
      ]
    },

    /* ====================== 내빈 ====================== */
    visitor: {
      label: '내빈',
      desc: '내빈(학부모 · 관내 교육공동체 일원) 대상 만족도 조사',
      sections: [
        {
          title: '전반적 만족도',
          legend: SATISFY,
          items: [
            { k: 'overall', type: 'scale', q: '발표회에 전반적으로 만족하셨나요?' }
          ]
        },
        {
          title: '학생 탐구 · 발표 평가',
          legend: AGREE,
          items: [
            { k: 'topic',      type: 'scale', q: '학생들의 탐구 주제가 흥미롭고 수준이 적절했다.' },
            { k: 'explain',    type: 'scale', q: '학생들이 탐구 과정과 결과를 잘 설명했다.' },
            { k: 'answer',     type: 'scale', q: '질문에 대한 학생들의 답변이 성실하고 논리적이었다.' },
            { k: 'initiative', type: 'scale', q: '스스로 묻고 찾고 정리한 학생 주도성이 잘 드러났다.' }
          ]
        },
        {
          title: '프로그램별 만족도',
          legend: SATISFY,
          items: [
            { k: 'p_booth',    type: 'scale_na', q: '전시 및 부스형 발표 (온책마루 · 체육관 · 홈베이스)' },
            { k: 'p_screen',   type: 'scale_na', q: '영화 제작 프로젝트 작품 상영 (시청각실)' },
            { k: 'p_studylab', type: 'scale_na', q: '학교별 대표 프레젠테이션 발표 (스터디랩)', show: 'studylab' }
          ]
        },
        {
          title: '대상별 문항',
          legend: AGREE,
          items: [
            { k: 'parent_understand', type: 'scale', q: '학교 교육활동(학생 주도 프로젝트)을 더 잘 이해하게 되었다.', show: 'parent' },
            { k: 'parent_empathy',    type: 'scale', q: '학교의 교육 방향에 공감하게 되었다.', show: 'parent' },
            { k: 'parent_talk',       type: 'scale', q: '자녀의 탐구 활동에 관심을 갖고 대화하는 계기가 되었다.', show: 'parent' },
            { k: 'comm_share',   type: 'scale', q: '다른 학교의 탐구 관점과 방법을 공유하는 기회가 되었다.', show: 'community' },
            { k: 'comm_apply',   type: 'scale', q: '우리 학교(기관)에 적용해 볼 만한 사례를 얻었다.', show: 'community' },
            { k: 'comm_culture', type: 'scale', q: '이러한 학교 간 학술 교류가 지역 탐구 문화 확산에 도움이 된다.', show: 'community' }
          ]
        },
        {
          title: '행사 운영',
          legend: SATISFY,
          items: [
            { k: 'o_notice',   type: 'scale',    q: '사전 안내 (리플릿 · 홈페이지 · 신청 절차)' },
            { k: 'o_register', type: 'scale',    q: '내빈 등록 및 현장 안내' },
            { k: 'o_venue',    type: 'scale',    q: '장소 및 동선 (공간 배치 · 이동 편의)' },
            { k: 'o_stamp',    type: 'scale_na', q: '스탬프 투어 운영' }
          ]
        },
        {
          title: '의견',
          items: [
            { k: 'w_best',    type: 'text',   q: '가장 인상 깊었던 부스나 발표와 그 이유를 적어 주세요.' },
            { k: 'w_cheer',   type: 'text',   q: '학생들에게 해주고 싶은 격려나 조언을 남겨 주세요. (학생들에게 전달될 수 있어요)' },
            { k: 'w_improve', type: 'text',   q: '개선이 필요한 점을 적어 주세요.' },
            { k: 'revisit',   type: 'choice', q: '앞으로도 이런 발표회에 참여하고 싶으신가요?', opts: REVISIT }
          ]
        }
      ]
    }
  };
})();
