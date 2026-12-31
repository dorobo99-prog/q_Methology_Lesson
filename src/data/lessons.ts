/**
 * lessons.ts — 강의 데이터 단일 소스
 *
 * 새 강의를 추가할 때 이 파일만 수정하면 됩니다.
 * - outline/page.tsx (강의 목차) 자동 반영
 * - page.tsx (랜딩 히어로 이미지 / "지금 읽을 수 있는 강의들") 자동 반영
 *
 * 공개 강의로 전환할 때:
 *   status: "locked" → "open"
 *   href, description, image, publishedAt 채우기
 */

export type LessonStatus = "open" | "draft" | "locked";

export interface Lesson {
  id: string;
  /** 정렬 키 — 부번호 × 100 + 장번호 (예: 1-3 → 103, 2-4 → 204) */
  order: number;
  title: string;
  status: LessonStatus;
  /** 공개 강의만 — 강의 페이지 경로 */
  href?: string;
  /** 공개 강의만 — 랜딩 카드 설명 */
  description?: string;
  /** 공개 강의만 — 랜딩 카드 + 히어로 풀 이미지 */
  image?: string;
  /** 공개 강의만 — 업로드 날짜 (YYYY-MM-DD) */
  publishedAt?: string;
}

export interface Chapter {
  num: string;
  title: string;
  lessons: Lesson[];
}

export interface Part {
  num: string;
  title: string;
  chapters: Chapter[];
}

/* ════════════════════════════════════════════════════════════════
   강의 목차 전체 — 여기만 수정하면 모든 페이지에 반영됩니다
   ════════════════════════════════════════════════════════════════ */
export const CURRICULUM: Part[] = [
  {
    num: "1부",
    title: "Q방법론 입문",
    chapters: [
      {
        num: "1장",
        title: "Q방법론이란 무엇인가",
        lessons: [
          {
            id: "1-1", order: 101, status: "open",
            title: "Q방법론의 정의와 연구문제",
            href: "/lessons/1-1",
            description: "Q방법론이 어떤 연구문제에 맞고, 무엇을 연구 대상으로 삼는지부터 시작합니다.",
            image: "/images/1-1-card-01-definition.webp",
            publishedAt: "2026-04-25",
          },
          {
            id: "1-2", order: 102, status: "open",
            title: "Q방법론의 핵심 개념과 필요한 이유",
            href: "/lessons/1-2",
            description: "주관성, concourse, Q-set, P-set, Q-sort가 어떻게 연결되는지 핵심 구조를 잡습니다.",
            image: "/images/1-2-card-01-subjectivity.webp",
            publishedAt: "2026-04-26",
          },
          {
            id: "1-3", order: 103, status: "open",
            title: "Q방법론에 대한 흔한 오해와 한계",
            href: "/lessons/1-3",
            description: "소표본 오해, 설문 혼동, 한계까지 솔직하게 정리합니다.",
            image: "/images/1-3-hero-misunderstanding-and-limitations.webp",
            publishedAt: "2026-04-27",
          },
        ],
      },
    ],
  },
  {
    num: "2부",
    title: "Q방법론의 등장과 발전",
    chapters: [
      {
        num: "2장",
        title: "Q방법론이 등장한 이유",
        lessons: [
          {
            id: "2-1", order: 201, status: "open",
            title: "기존 사회과학 방법론의 한계",
            href: "/lessons/2-1",
            description: "변수 중심 사고가 사람의 주관성을 어떻게 밀어냈는지 따라갑니다.",
            image: "/images/2-1-card-00-r-methodology-limits.webp",
            publishedAt: "2026-04-28",
          },
          {
            id: "2-2", order: 202, status: "open",
            title: "Stephenson의 문제의식",
            href: "/lessons/2-2",
            description: "왜 사람이 아니라 변수가 중심이 되었는지, Stephenson이 어디서 방향을 틀었는지 따라갑니다.",
            image: "/images/2-2-card-00-stephenson-problematic.webp",
            publishedAt: "2026-04-28",
          },
          {
            id: "2-3", order: 203, status: "open",
            title: "주관성의 과학적 탐구",
            href: "/lessons/2-3",
            description: "조작적 주관성, 개인내 유의성, 심리적 유의성을 연결해 Q방법론의 핵심을 설명합니다.",
            image: "/images/2-3-card-01-subjectivity-as-organization.webp",
            publishedAt: "2026-04-29",
          },
          {
            id: "2-4", order: 204, status: "open",
            title: "Q와 R의 분리",
            href: "/lessons/2-4",
            description: "Q와 R은 같은 통계 언어를 일부 공유하지만, 자료 구조·상관의 의미·요인 해석이 근본적으로 다릅니다.",
            image: "/images/2-4-card-00-separation-of-q-and-r.webp",
            publishedAt: "2026-04-30",
          },
        ],
      },
      {
        num: "3장",
        title: "Q방법론의 역사와 현대적 발전",
        lessons: [
          {
            id: "3-1", order: 301, status: "open",
            title: "Stephenson 이후 Q방법론의 전개",
            href: "/lessons/3-1",
            description: "Stephenson의 주관성의 과학이 Brown, Q 커뮤니티, 현대 절차화, 응용 연구, 보고 기준을 거쳐 어떻게 독자적 연구 전통으로 축적되었는지 본다.",
            image: "/images/3-1-hero-after-stephenson-development.webp",
            publishedAt: "2026-05-01",
          },
          {
            id: "3-2", order: 302, status: "open",
            title: "Brown과 정치적 주관성 연구",
            href: "/lessons/3-2",
            description: "Brown(1980)을 통해 Q방법론이 정치적 주관성, 조작적 주관성, 개인내 유의성의 사회과학 방법론으로 재정식화되는 과정을 살핀다.",
            image: "/images/3-2-hero-brown-political-subjectivity.webp",
            publishedAt: "2026-05-03",
          },
          {
            id: "3-3", order: 303, status: "open",
            title: "Watts & Stenner와 현대 Q 연구 절차",
            href: "/lessons/3-3",
            description: "Brown(1980)의 주관성 이론이 Watts & Stenner(2012)의 현대 Q 연구 절차로 어떻게 번역되는지 살핀다.",
            image: "/images/3-3-hero-watts-stenner-modern-q-procedure.webp",
            publishedAt: "2026-05-04",
          },
          {
            id: "3-4", order: 304, status: "open",
            title: "최근 Q방법론의 보고 기준과 재현가능성 논의",
            href: "/lessons/3-4",
            description: "Q방법론이 여러 분야로 확산된 이후, 연구자가 무엇을 어떻게 보고해야 독자가 설계와 해석 과정을 따라갈 수 있는지 살핀다.",
            image: "/images/3-4-hero-reporting-standards-and-reproducibility.webp",
            publishedAt: "2026-05-07",
          },
        ],
      },
    ],
  },
  {
    num: "3부",
    title: "Q와 R의 차이",
    chapters: [
      {
        num: "4장",
        title: "Q와 R은 무엇이 다른가",
        lessons: [
          {
            id: "4-1", order: 401, status: "open",
            title: "변수 중심 분석과 사람 중심 분석",
            href: "/lessons/4-1",
            description: "Q와 R의 차이를 계산 방향이 아니라 무엇을 분석의 중심에 놓는가의 차이로 살핀다.",
            image: "/images/4-1-hero-variable-centered-person-centered.webp",
            publishedAt: "2026-05-11",
          },
          {
            id: "4-2", order: 402, status: "open",
            title: "R방법론의 논리",
            href: "/lessons/4-2",
            description: "R방법론이 변수값, 상관, 잠재 차원을 어떻게 분석하는지 공정하게 살펴봅니다.",
            image: "/images/4-2-hero-r-methodology-logic.webp",
            publishedAt: "2026-05-17",
          },
          {
            id: "4-3", order: 403, status: "open",
            title: "Q방법론의 논리",
            href: "/lessons/4-3",
            description: "Q방법론이 전체 Q-sort 배열을 자료로 삼고, 공유된 관점 구조를 어떻게 해석하는지 살펴봅니다.",
            image: "/images/4-3-hero-q-methodology-logic.webp",
            publishedAt: "2026-05-21",
          },
          {
            id: "4-4", order: 404, status: "open",
            title: "표본 개념의 차이",
            href: "/lessons/4-4",
            description: "R방법론의 표본은 모집단 추정 논리와 연결되고, Q방법론의 P-set은 의미 있는 관점 다양성을 드러내기 위한 참여자 구성과 연결됩니다.",
            image: "/images/4-4-hero-sampling-concepts.webp",
            publishedAt: "2026-05-24",
          },
          {
            id: "4-5", order: 405, status: "open",
            title: "상관과 요인분석 대상의 차이",
            href: "/lessons/4-5",
            description: "R방법론은 변수들이 함께 움직이는 방식을 분석하고, Q방법론은 사람들이 만든 Q-sort 배열이 서로 얼마나 닮았는지를 분석합니다.",
            image: "/images/4-5-hero-correlation-factor-analysis-targets.webp",
            publishedAt: "2026-06-01",
          },
          {
            id: "4-6", order: 406, status: "open",
            title: "Q와 R 중 무엇을 선택할 것인가",
            href: "/lessons/4-6",
            description: "연구질문, 자료 단위, 표본 논리, 분석 방식, 해석 언어의 정합성을 기준으로 Q방법론과 R방법론을 선택합니다.",
            image: "/images/4-6-hero-choosing-between-q-and-r.webp",
            publishedAt: "2026-06-06",
          },
        ],
      },
    ],
  },
  {
    num: "4부",
    title: "Q 연구 절차",
    chapters: [
      {
        num: "5장",
        title: "사례로 따라가는 Q 연구의 전체 과정",
        lessons: [
          {
            id: "5-1", order: 501, status: "open",
            title: "Q 연구의 전체 흐름",
            href: "/lessons/5-1",
            description: "Q방법론 연구 절차의 5단계(준비-설계-시행-분석-보고)가 유기적으로 연동되는 전체 흐름을 개괄적으로 살펴봅니다.",
            image: "/images/5-1-hero-overall-flow.webp",
            publishedAt: "2026-06-16",
          },
          {
            id: "5-2", order: 502, status: "open",
            title: "Q에 맞는 연구문제 설정",
            href: "/lessons/5-2",
            description: "Q방법론 연구는 어떤 연구문제에서 시작해야 하는가. 비율 추정이 아니라 관점 구조를 탐색하는 Q형 연구문제를 설계하는 원칙과 방법을 다룹니다.",
            image: "/images/5-2-hero-research-question.webp",
            publishedAt: "2026-06-19",
          },
          {
            id: "5-3", order: 503, status: "open",
            title: "Concourse 수집",
            href: "/lessons/5-3",
            description: "Q방법론 연구에서 진술문 모집단(concourse)을 어떻게 넓고 균형 있게 수집하고, Q-set 후보로 정리하며, 논문 보고가 가능한 기록으로 남길지 다룹니다.",
            image: "/images/5-3-hero-concourse-collection.webp",
            publishedAt: "2026-06-19",
          },
          {
            id: "5-4", order: 504, status: "open",
            title: "Q-set 구성",
            href: "/lessons/5-4",
            description: "Q-set 구성 강의입니다.",
            image: "/images/5-4-hero-q-set-construction.webp",
            publishedAt: "2026-06-26",
          },
          {
            id: "5-5", order: 505, status: "open",
            title: "P-set 선정",
            href: "/lessons/5-5",
            description: "P-set을 모집단의 축소판이 아니라 관점 다양성을 드러내는 전략적 참여자 구성으로 설계하는 법을 배웁니다.",
            image: "/images/5-5-hero-p-set-selection.webp",
            publishedAt: "2026-07-02",
          },
          {
            id: "5-6", order: 506, status: "open",
            title: "Q-sort 시행",
            href: "/lessons/5-6",
            description: "강제분포 그리드, 시행 지시문, 온라인 Q-sort, 사후 인터뷰까지—Q-sort 시행의 전 과정을 설계합니다.",
            image: "/images/5-6-hero-q-sort-administration.webp",
            publishedAt: "2026-07-05",
          },
          {
            id: "5-7", order: 507, status: "open",
            title: "요인분석에서 해석까지의 흐름",
            href: "/lessons/5-7",
            description: "Q분류의 유사성이 어떻게 후보 요인, 요인배열, 그리고 공유된 관점의 해석으로 이어지는지 살펴봅니다.",
            image: "/images/5-7-hero-factor-analysis-to-interpretation.webp",
            publishedAt: "2026-07-11",
          },
          {
            id: "5-8", order: 508, status: "open",
            title: "Q 연구를 논문으로 옮기는 흐름",
            href: "/lessons/5-8",
            description: "Q분석 결과를 학술 논문의 논증 구조(서론-방법-결과-논의)로 전환하고, 20개 항목 보고 체크리스트로 최종 점검하는 방법을 배웁니다.",
            image: "/images/5-8-hero-from-analysis-to-manuscript.webp",
            publishedAt: "2026-07-21",
          },
        ],
      },
      {
        num: "6장",
        title: "Concourse 수집과 Q표본 개발 실습",
        lessons: [
          { id: "6-1", order: 601, status: "open", title: "연구질문에서 Concourse의 범위 정하기",
            href: "/lessons/6-1",
            description: "류승훈 연구의 자료 선택을 먼저 예측하고 대조한 뒤 내 연구의 Concourse 범위를 정합니다.",
            image: "/images/6-1-hero-concourse-scope.webp",
            publishedAt: "2026-09-18",
},
          { id: "6-2", order: 602, status: "open", title: "Concourse 수집원과 출처 기록",
            href: "/lessons/6-2",
            description: "6-1 범위표에서 수집 방법의 역할을 설계하고 실제 연구와 대조한 뒤 수집원 지도와 출처 기록을 만듭니다.",
            image: "/images/6-2-hero-source-provenance.webp",
            publishedAt: "2026-09-19",
},
          { id: "6-3", order: 603, status: "open", title: "구조화·비구조화 Q표본과 표집틀 설계",
            href: "/lessons/6-3",
            description: "같은 후보 진술문에 구조화·비구조화 접근을 적용하고 범주, 잠정 선정, 공백을 비교합니다.",
            image: "/images/6-3-hero-q-sampling-frame.webp",
            publishedAt: "2026-11-14",
},
          {
            id: "6-4", order: 604, status: "open",
            title: "좋은 진술문과 나쁜 진술문: 선별·수정 실습",
            href: "/lessons/6-4",
            description: "류승훈의 실제 수정 전후를 읽고, 6-3의 후보 여덟 개를 유지·수정·제외한 이유를 기록합니다.",
            image: "/images/6-4-hero-statement-review.webp",
            publishedAt: "2026-11-22",
          },
          {
            id: "6-5", order: 605, status: "open",
            title: "Q표본 검토와 파일럿: 수정 근거 남기기",
            href: "/lessons/6-5",
            description: "류승훈의 두 차례 사전검사를 살펴보고, 아홉 장을 직접 분류한 뒤 05와 변형 B의 배치 이유와 수정 결정을 기록합니다.",
            image: "/images/6-5-hero-pilot-review.webp",
            publishedAt: "2026-11-22",
          },
          {
            id: "6-6", order: 606, status: "open",
            title: "Q표본 개발 과정 기록과 방법 문단 작성",
            href: "/lessons/6-6",
            description: "류승훈의 두 수집 경로를 흐름도와 방법 문단으로 읽고, 앞선 다섯 회차의 기록으로 자기 연구의 Q표본 개발 과정을 씁니다.",
            image: "/images/6-6-hero-q-set-flow.webp",
            publishedAt: "2026-11-22",
          },
        ],
      },
      {
        num: "7장",
        title: "P표본 선정과 Q분류 시행 실습",
        lessons: [
          {
            id: "7-1", order: 701, status: "open",
            title: "연구질문에서 P표본의 참여 조건 정하기",
            href: "/lessons/7-1",
            description: "류승훈의 연구에서 지휘받는 대원이 참여한 이유를 살펴보고, 자기 연구질문에 맞는 참여 조건과 선정 근거를 한 문장씩 씁니다.",
            image: "/images/4-4-card-05-p-set-from-research-question.webp",
            publishedAt: "2026-12-03",
          },
          {
            id: "7-2", order: 702, status: "open",
            title: "관점 다양성을 위한 참여자 선정표 만들기",
            href: "/lessons/7-2",
            description: "류승훈과 Govender et al.의 사례를 살펴보고, 7-1에서 정한 참여 조건으로 선정표와 누락 점검 메모를 작성합니다.",
            image: "/images/4-4-card-03-p-set-viewpoint-diversity.webp",
            publishedAt: "2026-12-05",
          },
          {
            id: "7-3", order: 703, status: "open",
            title: "P표본 규모와 모집계획 정당화",
            href: "/lessons/7-3",
            description: "7-2의 선정표를 바탕으로 목표 유효 Q분류 수, 초대 경로, 추가 모집 기준을 정하고 모집계획을 작성합니다.",
            image: "/images/5-5-hero-p-set-selection.webp",
            publishedAt: "2026-12-10",
          },
          {
            id: "7-4", order: 704, status: "open",
            title: "Q분류 지시문과 과제 설계 실습",
            href: "/lessons/7-4",
            description: "7-3의 모집계획에서 확보할 경험을 가져와 Q분류 지시문, 과제 순서, 예비 시행 질문을 작성합니다.",
            image: "/images/3-3-card-03-p-set-condition-of-instruction.webp",
            publishedAt: "2026-12-11",
          },
          {
            id: "7-5", order: 705, status: "open",
            title: "강제·비강제분포와 격자 설계 실습",
            href: "/lessons/7-5",
            description: "같은 진술문 8장을 두 방식으로 배열하고, 7-4의 지시문을 바탕으로 내 연구의 격자와 배치 규칙을 작성합니다.",
            image: "/images/5-6-hero-q-sort-administration.webp",
            publishedAt: "2026-12-31",
          },
          { id: "7-6", order: 706, status: "locked", title: "온라인 Q분류 모의 시행과 데이터 내보내기" },
          { id: "7-7", order: 707, status: "locked", title: "사후 인터뷰 질문지와 해석 자료 기록" },
          { id: "7-8", order: 708, status: "locked", title: "연구윤리와 자료관리" },
        ],
      },
    ],
  },
  {
    num: "5부",
    title: "Q 분석의 원리",
    chapters: [
      {
        num: "8장",
        title: "Q 데이터와 상관행렬 읽기",
        lessons: [
          { id: "8-1", order: 801, status: "locked", title: "Q 데이터의 구조" },
          { id: "8-2", order: 802, status: "locked", title: "Q-sort 상관행렬 만들기와 읽기" },
          { id: "8-3", order: 803, status: "locked", title: "Q에서 요인분석이 의미하는 것" },
          { id: "8-4", order: 804, status: "locked", title: "분석 전 데이터 점검" },
        ],
      },
      {
        num: "9장",
        title: "요인추출과 회전",
        lessons: [
          { id: "9-1", order: 901, status: "locked", title: "PCA의 기본 원리" },
          { id: "9-2", order: 902, status: "locked", title: "Centroid의 기본 원리" },
          { id: "9-3", order: 903, status: "locked", title: "PCA와 centroid의 차이" },
          { id: "9-4", order: 904, status: "locked", title: "Varimax 회전" },
          { id: "9-5", order: 905, status: "locked", title: "수동회전" },
          { id: "9-6", order: 906, status: "locked", title: "회전이 해석에 미치는 영향" },
        ],
      },
      {
        num: "10장",
        title: "요인 수 결정과 대안 요인해 비교",
        lessons: [
          { id: "10-1", order: 1001, status: "locked", title: "요인 수 결정의 중요성" },
          { id: "10-2", order: 1002, status: "locked", title: "통계적 기준: 고유값, Scree, 유의 적재자" },
          { id: "10-3", order: 1003, status: "locked", title: "설명분산 기준" },
          { id: "10-4", order: 1004, status: "locked", title: "해석가능성 기준" },
          { id: "10-5", order: 1005, status: "locked", title: "대안 요인해 비교와 최종 선택 기록" },
        ],
      },
    ],
  },
  {
    num: "6부",
    title: "요인배열 구성과 해석",
    chapters: [
      {
        num: "11장",
        title: "요인적재치와 정의 Q분류 판정",
        lessons: [
          { id: "11-1", order: 1101, status: "locked", title: "요인적재치의 의미" },
          { id: "11-2", order: 1102, status: "locked", title: "유의수준 계산" },
          { id: "11-3", order: 1103, status: "locked", title: "요인을 정의하는 Q분류: Defining sort" },
          { id: "11-4", order: 1104, status: "locked", title: "혼합적재 Q분류: Confounded sort" },
          { id: "11-5", order: 1105, status: "locked", title: "비유의 적재 Q분류: Non-significant sort" },
          { id: "11-6", order: 1106, status: "locked", title: "자동 flagging과 수동 판단" },
          { id: "11-7", order: 1107, status: "locked", title: "양극 요인과 부적 적재 해석" },
        ],
      },
      {
        num: "12장",
        title: "요인배열 산출과 근거 기반 해석",
        lessons: [
          { id: "12-1", order: 1201, status: "locked", title: "Z점수와 요인배열 산출: 정의 Q분류의 가중 결합" },
          { id: "12-2", order: 1202, status: "locked", title: "요인배열 전체 읽기와 상대적 위치 해석" },
          { id: "12-3", order: 1203, status: "locked", title: "극단 진술문 해석" },
          { id: "12-4", order: 1204, status: "locked", title: "구별 진술문: Distinguishing statements" },
          { id: "12-5", order: 1205, status: "locked", title: "공통 진술문: Consensus statements" },
          { id: "12-6", order: 1206, status: "locked", title: "요인 명명과 유형 서사" },
          { id: "12-7", order: 1207, status: "locked", title: "크립시트와 사후 인터뷰를 결합한 요인해석" },
          { id: "12-8", order: 1208, status: "locked", title: "요인 간 비교와 연구질문에 답하기" },
        ],
      },
    ],
  },
  {
    num: "7부",
    title: "소프트웨어 실습",
    chapters: [
      {
        num: "13장",
        title: "PQMethod 분석 실습",
        lessons: [
          { id: "13-1", order: 1301, status: "locked", title: "PQMethod란 무엇인가" },
          { id: "13-2", order: 1302, status: "locked", title: "설치와 기본 구조" },
          { id: "13-3", order: 1303, status: "locked", title: "데이터 입력" },
          { id: "13-4", order: 1304, status: "locked", title: "상관행렬 확인" },
          { id: "13-5", order: 1305, status: "locked", title: "요인추출" },
          { id: "13-6", order: 1306, status: "locked", title: "회전" },
          { id: "13-7", order: 1307, status: "locked", title: "결과표 읽기" },
          { id: "13-8", order: 1308, status: "locked", title: "PQMethod 전체 분석과 결과문단 연결 실습" },
        ],
      },
      {
        num: "14장",
        title: "R qmethod 분석 실습",
        lessons: [
          { id: "14-1", order: 1401, status: "locked", title: "R qmethod란 무엇인가" },
          { id: "14-2", order: 1402, status: "locked", title: "RStudio와 패키지 설치" },
          { id: "14-3", order: 1403, status: "locked", title: "데이터 구조" },
          { id: "14-4", order: 1404, status: "locked", title: "기본 분석 실행" },
          { id: "14-5", order: 1405, status: "locked", title: "추출법 설정과 지원 범위 확인" },
          { id: "14-6", order: 1406, status: "locked", title: "회전 설정과 요인해 비교" },
          { id: "14-7", order: 1407, status: "locked", title: "결과 추출과 저장" },
          { id: "14-8", order: 1408, status: "locked", title: "R 전체 분석과 결과문단 연결 실습" },
        ],
      },
      {
        num: "15장",
        title: "분석 결과 비교와 재현 점검",
        lessons: [
          { id: "15-1", order: 1501, status: "locked", title: "공통 데이터와 분석 설정 맞추기" },
          { id: "15-2", order: 1502, status: "locked", title: "입력 변환과 진술문·Q분류 번호 대조" },
          { id: "15-3", order: 1503, status: "locked", title: "적재치·요인배열·구별 진술문 결과 비교" },
          { id: "15-4", order: 1504, status: "locked", title: "환경·설정·판단 기록으로 분석 재현하기" },
          { id: "15-5", order: 1505, status: "locked", title: "어떤 상황에서 무엇을 쓸 것인가" },
        ],
      },
    ],
  },
  {
    num: "8부",
    title: "논문에 싣기",
    chapters: [
      {
        num: "16장",
        title: "Q 논문 작성 실습",
        lessons: [
          { id: "16-1", order: 1601, status: "locked", title: "서론에서 Q방법론을 제시하는 법" },
          { id: "16-2", order: 1602, status: "locked", title: "이론적 배경과 연구설계의 역할 구분" },
          { id: "16-3", order: 1603, status: "locked", title: "연구설계 파트 쓰는 법" },
          { id: "16-4", order: 1604, status: "locked", title: "분석결과 파트 쓰는 법" },
          { id: "16-5", order: 1605, status: "locked", title: "결론 및 시사점 쓰는 법" },
        ],
      },
      {
        num: "17장",
        title: "Q방법론 보고 체크리스트",
        lessons: [
          { id: "17-1", order: 1701, status: "locked", title: "Concourse 보고" },
          { id: "17-2", order: 1702, status: "locked", title: "Q-set 보고" },
          { id: "17-3", order: 1703, status: "locked", title: "P-set 보고" },
          { id: "17-4", order: 1704, status: "locked", title: "Q-sort 보고" },
          { id: "17-5", order: 1705, status: "locked", title: "요인추출과 회전 보고" },
          { id: "17-6", order: 1706, status: "locked", title: "요인해석 보고" },
          { id: "17-7", order: 1707, status: "locked", title: "표와 부록 구성" },
        ],
      },
      {
        num: "18장",
        title: "Q 논문 오류 진단과 수정 실습",
        lessons: [
          { id: "18-1", order: 1801, status: "locked", title: "Q-set 개발 과정이 불투명한 경우" },
          { id: "18-2", order: 1802, status: "locked", title: "P-set 선정 근거가 약한 경우" },
          { id: "18-3", order: 1803, status: "locked", title: "요인 수 결정 근거가 부족한 경우" },
          { id: "18-4", order: 1804, status: "locked", title: "유형 이름이 피상적인 경우" },
          { id: "18-5", order: 1805, status: "locked", title: "결과와 결론이 연결되지 않는 경우" },
          { id: "18-6", order: 1806, status: "locked", title: "Q를 단순 유형분류로만 사용하는 경우" },
        ],
      },
    ],
  },
  {
    num: "9부",
    title: "응용과 확장",
    chapters: [
      {
        num: "19장",
        title: "정책연구에서의 Q방법론",
        lessons: [
          { id: "19-1", order: 1901, status: "locked", title: "정책판단과 가치갈등" },
          { id: "19-2", order: 1902, status: "locked", title: "이해관계자 유형화" },
          { id: "19-3", order: 1903, status: "locked", title: "정책수용성 연구" },
          { id: "19-4", order: 1904, status: "locked", title: "의사결정 논리 분석" },
        ],
      },
      {
        num: "20장",
        title: "재난·위험연구에서의 Q방법론",
        lessons: [
          { id: "20-1", order: 2001, status: "locked", title: "위험인식 연구" },
          { id: "20-2", order: 2002, status: "locked", title: "재난대응 조직 연구" },
          { id: "20-3", order: 2003, status: "locked", title: "소방·재난 예산 인식 연구" },
          { id: "20-4", order: 2004, status: "locked", title: "실무자와 관리자의 인식 차이" },
        ],
      },
      {
        num: "21장",
        title: "혼합방법과 Q방법론",
        lessons: [
          { id: "21-1", order: 2101, status: "locked", title: "Q와 인터뷰" },
          { id: "21-2", order: 2102, status: "locked", title: "Q와 설문조사" },
          { id: "21-3", order: 2103, status: "locked", title: "Q와 사례연구" },
          { id: "21-4", order: 2104, status: "locked", title: "Q와 텍스트분석" },
          { id: "21-5", order: 2105, status: "locked", title: "Q와 네트워크 분석 가능성" },
        ],
      },
    ],
  },
  {
    num: "10부",
    title: "자료실",
    chapters: [
      {
        num: "22장",
        title: "체크리스트·템플릿·공통 실습자료",
        lessons: [
          { id: "22-1", order: 2201, status: "locked", title: "Q 연구 전체 체크리스트" },
          { id: "22-2", order: 2202, status: "locked", title: "Concourse 수집 템플릿" },
          { id: "22-3", order: 2203, status: "locked", title: "Q-set 개발 템플릿" },
          { id: "22-4", order: 2204, status: "locked", title: "P-set 선정 템플릿" },
          { id: "22-5", order: 2205, status: "locked", title: "Q-sort 안내문 템플릿" },
          { id: "22-6", order: 2206, status: "locked", title: "Post-sort interview 질문지" },
          { id: "22-7", order: 2207, status: "locked", title: "논문작성 템플릿" },
          { id: "22-8", order: 2208, status: "locked", title: "공통 실습 데이터와 설정·출력 예시" },
          { id: "22-9", order: 2209, status: "locked", title: "분석 결정 기록표와 요인해석표" },
        ],
      },
    ],
  },
];

/* ── 자동 파생 — 아래는 수정하지 않아도 됩니다 ─────────────────── */

/** 공개된 강의 목록 (order 순) */
export const openLessons = CURRICULUM
  .flatMap((part) => part.chapters.flatMap((ch) => ch.lessons))
  .filter((l): l is Required<Lesson> => l.status === "open" && !!l.href)
  .sort((a, b) => a.order - b.order);

/** 히어로 이미지 풀 (공개 강의의 image에서 자동 생성) */
export const heroImages = openLessons
  .filter((l) => !!l.image)
  .map((l) => ({ src: l.image, alt: l.title }));
