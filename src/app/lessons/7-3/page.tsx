import type { Metadata } from "next";
import Link from "next/link";
import CoursePageHero from "@/components/CoursePageHero";
import RecruitmentWorksheet from "./RecruitmentWorksheet";

const title = "P표본 규모와 모집계획 정당화";
const description = "7-2의 선정표를 바탕으로 목표 유효 Q분류 수, 초대 경로, 추가 모집 기준을 정하고 모집계획을 작성합니다.";

export const metadata: Metadata = {
  title: `7-3. ${title} | Q방법론 온라인 강의`,
  description,
};

function LessonCard({ num, title, children }: { num: number; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={`card-${num}`} className="mb-14 space-y-5 leading-8">
      <h2 id={`card-${num}`} className="text-2xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export default function LessonSevenThreePage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
      <CoursePageHero
        breadcrumbs={[{ label: "강의 목차", href: "/outline" }, { label: "4부" }, { label: `7-3. ${title}` }]}
        statusLabel="공개"
        versionLabel="v1.0 · 2026-12-10"
        title={title}
        description={description}
      />
      <div className="mx-auto max-w-[720px]">
        <LessonCard num={1} title="목표 인원을 정할 때 어떤 경험을 살필까요?">
          <p>7-2에서 만든 참여자 선정표를 다시 펼쳐 보세요. 부산 A 소방서 사례에서는 화재 현장에서 지휘한 경험과 지시를 받아 움직인 경험을 적었습니다. 표를 점검하면서 환자를 처치하고 이송할 때 지시를 받은 경험도 살펴보기로 했지요. 이번에는 이런 경험을 가진 사람들을 어디서 만날 수 있고, 몇 명의 Q분류(Q-sort)를 받아 검토할 수 있는지 정해 봅시다.</p>
          <p>Dieteren et al.(2023)이 검토한 Q방법론 연구의 참여자 수는 3~302명으로, 평균은 41.1명이었습니다. 이 수치는 기존 연구의 규모가 얼마나 다양했는지 보여줍니다. 내 연구의 목표를 정할 때는 선정표에서 연구질문에 필요한 경험을 확인하세요. 그 경험을 한 사람에게 연락할 수 있는지, 모집 기간에 Q분류와 사후 면담을 진행하고 검토할 시간이 있는지도 함께 살피세요.</p>
          <p><strong>수업용 예시.</strong> 연구자가 모집 기간에 Q분류와 사후 면담을 최대 16건 진행할 수 있다고 가정합시다. 선정표의 각 경험에 해당하는 후보에게 연락할 수 있는지 확인한 뒤, 유효 Q분류 12건을 초기 목표로 두었습니다. 남은 일정은 유효 기준을 충족하지 못한 분류가 나오거나 필요한 경험이 빠졌을 때 추가 모집에 씁니다. 같은 사람이 둘 이상의 경험을 갖고 있다면 경험은 각각 기록하고 그 사람의 Q분류는 한 건으로 셉니다. 모집 뒤 공유 관점은 Q분류 결과로 살펴봅니다.</p>
        </LessonCard>
        <LessonCard num={2} title="몇 명에게 어떻게 연락할까요?">
          <p>Gorichanaz(2025)는 미국에서 활동하는 UX 전문가를 모집하기 위해 LinkedIn에서 180명에게 참여를 요청했습니다. 유효 응답은 14건으로 약 8%였습니다. 이 연구처럼 초대 수와 유효 응답 수를 함께 적어 두면, 어느 경로로 연락했고 실제 분석에 사용할 자료가 얼마나 모였는지 설명할 수 있습니다. 내 연구의 초대 규모는 참여 조건에 맞는 후보에게 닿을 수 있는 경로와 모집 기간을 기준으로 잡으세요. 예상 완료율을 쓴다면 그 수치가 어떤 자료나 가정에 기댔는지도 적으세요.</p>
          <p>소방서 수업용 예시로 돌아가 봅시다. 근무조별 안내로 참여 신청을 받고, 초대한 사람 수와 Q분류를 완료한 사람 수, 미리 정한 기준을 충족한 유효 Q분류 수를 따로 기록한다고 가정합니다. 중간 점검에서 유효 Q분류가 12건에 도달했더라도 환자 처치·이송 경험이 빠져 있다면, 그 경험을 가진 대원에게 닿는 경로로 안내를 보완합니다. 추가 진행이 어렵거나 후보를 찾지 못하면 어떤 경험이 빠졌고 그 공백이 결과 해석에 어떤 제한을 주는지 적습니다.</p>
        </LessonCard>
        <LessonCard num={3} title="내 연구의 모집계획을 한 문단으로 쓰기">
          <ol className="list-decimal space-y-2 pl-6">
            <li>7-2의 선정표와 누락 점검 메모에서 이번 모집으로 확보해야 할 경험을 옮겨 적으세요.</li>
            <li>유효 Q분류 목표와 그 규모를 정한 이유를 쓰세요. 모집 기간과 Q분류·사후 면담을 진행할 수 있는 여건을 함께 살피세요.</li>
            <li>누가 어느 경로에서 언제 참여 요청을 받을지 적으세요. 모집 중에는 초대, 완료, 유효 Q분류 건수를 확인하세요.</li>
            <li>모집을 언제 점검할지 정하세요. 목표에 못 미치거나 필요한 경험이 비어 있으면 어느 경로로 누구에게 추가 안내할지 쓰세요. 끝까지 확보하기 어려운 경험은 해석 범위에 반영하세요.</li>
          </ol>
          <RecruitmentWorksheet />
          <p>다음 시간에는 선정표와 모집계획을 옆에 두고, 참여자에게 어떤 상황을 떠올리며 진술문을 분류하도록 안내할지 정합니다.</p>
        </LessonCard>
        <section className="mt-16 border-t pt-8">
          <h2 className="mb-5 text-2xl font-semibold">참고문헌</h2>
          <ul className="space-y-3 text-sm leading-7">
            <li>Dieteren, C. M., Patty, N. J. S., Reckers-Droog, V. T., &amp; Van Exel, J. (2023). Methodological choices in applications of Q methodology: A systematic literature review. <em>Social Sciences &amp; Humanities Open, 7</em>(1), 100404. <a href="https://doi.org/10.1016/j.ssaho.2023.100404" className="underline">DOI</a></li>
            <li>Gorichanaz, T. (2025). Identifying the barriers to human-centered design in the workplace: Perspectives from UX professionals. <em>Proceedings of the ACM on Human-Computer Interaction, 9</em>(2), Article CSCW110, 1–25. <a href="https://doi.org/10.1145/3711008" className="underline">DOI</a></li>
          </ul>
        </section>
        <nav aria-label="강의 이동" className="mt-12 flex flex-wrap justify-between gap-4 border-t pt-8 text-sm">
          <Link href="/lessons/7-2">← 7-2. 관점 다양성을 위한 참여자 선정표 만들기</Link>
          <span className="text-gray-500">7-4. Q분류 지시문과 과제 설계 실습 · 예정</span>
        </nav>
      </div>
    </div>
  );
}
