import type { Metadata } from "next";
import Link from "next/link";
import CoursePageHero from "@/components/CoursePageHero";
import SelectionWorksheet from "./SelectionWorksheet";

const title = "관점 다양성을 위한 참여자 선정표 만들기";
const description = "류승훈과 Govender et al.의 사례를 살펴보고, 7-1에서 정한 참여 조건으로 선정표와 누락 점검 메모를 작성합니다.";

export const metadata: Metadata = {
  title: `7-2. ${title} | Q방법론 온라인 강의`,
  description,
};

const exampleRows = [
  ["화재진압팀 팀장", "화재 현장에서 대원에게 진입·철수 지시를 내림", "위험이 달라질 때 대원에게 무엇을 언제 알려야 한다고 보는지 들을 수 있다."],
  ["화재진압팀 대원", "진입·철수 지시를 받고 움직임", "지시를 받고 움직이는 동안 어떤 설명이 판단에 도움이 됐는지 들을 수 있다."],
  ["구급 대원 · 점검 후 추가", "현장 지시를 받아 환자 처치와 이송을 수행함", "처치와 이송이 이어지는 상황에서 어떤 지시가 업무에 도움이 됐는지 들을 수 있다."],
];

function LessonCard({ num, title, children }: { num: number; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={`card-${num}`} className="mb-14 space-y-5 leading-8">
      <h2 id={`card-${num}`} className="text-2xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export default function LessonSevenTwoPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
      <CoursePageHero
        breadcrumbs={[{ label: "강의 목차", href: "/outline" }, { label: "4부" }, { label: `7-2. ${title}` }]}
        statusLabel="공개"
        versionLabel="v1.0 · 2026-12-05"
        title={title}
        description={description}
      />
      <div className="mx-auto max-w-[720px]">
        <LessonCard num={1} title="참여 조건을 충족하는 사람 중 누구에게 물을까요?">
          <p>지난 시간에는 “일선 소방공무원은 재난대응에서 어떤 리더십을 바람직하다고 보는가?”라는 질문을 살폈습니다. 수업에서는 부산 A 소방서에서 현장 지휘를 했거나 받은 경험을 참여 조건으로 정리했습니다. 그 조건을 충족하는 화재진압팀의 팀장과 대원을 먼저 떠올렸다고 해 봅시다. 두 사람에게 물으면 어떤 경험을 들을 수 있을까요?</p>
          <p>류승훈(2023)은 재직 중 주로 맡았던 업무를 기준으로 화재진압 7명, 인명구조 6명, 구급 5명, 지휘조사 5명을 포함했습니다. 23명 중 리더 경험이 있는 사람은 10명, 없는 사람은 13명이었습니다. 연구자는 리더 경험이 있는 사람에게 자신이 지휘한 경험과 지휘를 받은 경험을 함께 떠올리도록 안내했습니다. 리더 경험이 없는 사람에게는 자신이 받은 지휘를 바탕으로 진술문을 분류하도록 안내했습니다. (104–108쪽, 표 21)</p>
          <p>아래 표는 류승훈의 연구질문에 맞춰 만든 <strong>수업용 선정표</strong>입니다. 처음 두 행에는 화재진압 현장에서 지휘를 내린 사람과 지시를 받아 움직인 사람을 적었습니다. 각 행에서 그 사람이 겪은 상황과 그 경험으로 답할 수 있는 질문을 짝지어 보세요.</p>
          <div className="overflow-hidden rounded-lg border border-slate-300">
            <table className="w-full table-fixed break-words text-left text-sm leading-6">
              <caption className="sr-only">류승훈 연구를 바탕으로 만든 수업용 선정표</caption>
              <thead className="bg-slate-100">
                <tr>
                  <th scope="col" className="w-1/4 px-2 py-3 sm:px-4">참여 후보</th>
                  <th scope="col" className="w-1/3 px-2 py-3 sm:px-4">연구질문과 관련된 경험</th>
                  <th scope="col" className="px-2 py-3 sm:px-4">이 후보에게 물을 이유</th>
                </tr>
              </thead>
              <tbody>
                {exampleRows.map(([candidate, experience, reason]) => (
                  <tr key={candidate} className="border-t border-slate-200 align-top last:bg-blue-50">
                    <th scope="row" className="px-2 py-3 font-semibold sm:px-4">{candidate}</th>
                    <td className="px-2 py-3 sm:px-4">{experience}</td>
                    <td className="px-2 py-3 sm:px-4">{reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p>처음 두 행에는 화재진압 경험만 있습니다. 참여 조건에 맞는 구급 대원을 추가하면, 지시를 받아 환자를 처치하고 이송한 경험도 들을 수 있습니다. 표에 있는 팀장과 대원이 바람직한 지휘를 똑같이 판단할 수도 있습니다. 후보를 고를 때는 어떤 경험을 들을 수 있는지 따져 보고, 공유 관점은 진술문을 배열한 Q분류(Q-sort) 결과에서 확인합니다.</p>
        </LessonCard>
        <LessonCard num={2} title="기존 참여자에 누구를 더했을까요?">
          <p>Govender et al.(2025)은 스리랑카 남부에서 바다거북 보전을 둘러싼 관점을 살폈습니다. Q분류에는 사회연결망분석(Social Network Analysis)에 참여한 29명이 들어갔습니다. 이들에는 정부 기관 관계자, 비정부기구 관계자, 바다거북 부화장 운영자가 있었습니다.</p>
          <p>연구진은 부화장 운영 외의 방식으로 바다거북 관광에 관여하는 사람의 의견도 듣기 위해 6명을 포함했습니다. 스쿠버다이빙 교육업체 관계자와 리조트 운영자도 그중에 있었습니다. 이렇게 총 35명이 Q분류에 참여했습니다. (12쪽, 방법절)</p>
          <p>여러분의 표도 같은 질문으로 읽어 보세요. <strong>지금 적은 사람들만 만나면 어떤 경험을 듣기 어려울까요?</strong> 첫 카드에서 다른 소방서의 구급 대원을 떠올렸다면, 그 대원이 겪은 일은 주제와 관련되더라도 수업에서 정한 ‘부산 A 소방서’의 참여 조건 밖에 있습니다. A 소방서에서 그 경험을 한 대원을 찾고, 다른 소방서의 경험까지 살펴야 할 이유가 있다면 7-1의 연구질문과 참여 조건을 함께 다시 살펴보세요.</p>
        </LessonCard>
        <LessonCard num={3} title="내 연구의 참여자 선정표 만들기">
          <p>7-1에서 쓴 <strong>연구질문, 참여 조건 한 문장, 선정 근거 한 문장</strong>을 표 위에 옮겨 적으세요.</p>
          <ol className="list-decimal space-y-2 pl-6">
            <li>참여 조건에 맞는 후보부터 적으세요. 사람 이름 대신 어떤 역할을 맡았거나 어떤 일을 겪은 사람인지 쓰세요.</li>
            <li>각 후보가 겪은 구체적인 상황을 둘째 칸에 적으세요. 셋째 칸에는 그 경험으로 연구질문의 어떤 부분에 답할 수 있는지 쓰세요. 두 행에서 들을 수 있는 경험이 비슷하다면, 두 후보에게 각각 물을 이유가 있는지 확인하세요.</li>
            <li>지금 표로는 듣기 어려운 경험을 하나 적으세요. 그 경험이 연구질문과 관련 있는지 확인하세요. 그 경험을 한 사람이 참여 조건에도 맞으면 행을 추가하세요. 아직 그런 후보를 찾지 못했다면, 어떤 경험을 한 사람을 찾아야 하는지 메모에 남기세요.</li>
          </ol>
          <SelectionWorksheet />
          <p>다음 시간에는 이 표를 펼쳐 놓고, 각 후보에게 어떻게 연락할지와 몇 명을 모집할지 정합니다.</p>
        </LessonCard>
        <section className="mt-16 border-t pt-8">
          <h2 className="mb-5 text-2xl font-semibold">참고문헌</h2>
          <ul className="space-y-3 text-sm leading-7">
            <li>류승훈. (2023). 재난대응상황에서 부산광역시 A 소방서 소방공무원의 리더십에 대한 주관성 연구 [박사학위논문, 동아대학교].</li>
            <li>Govender, M., Poti, M., Nijamdeen, T. W. G. F. M., Sunanda Kodikara, K. A., Dahdouh-Guebas, F., &amp; Hugé, J. (2025). Mapping conservation conflicts by integrating social network analysis and Q methodology: A sea turtle case from Sri Lanka. <em>Scientific Reports, 15</em>, 16658. <a href="https://doi.org/10.1038/s41598-025-99926-5" className="underline">DOI</a></li>
          </ul>
        </section>
        <nav aria-label="강의 이동" className="mt-12 flex flex-wrap justify-between gap-4 border-t pt-8 text-sm">
          <Link href="/lessons/7-1">← 7-1. 연구질문에서 P표본의 참여 조건 정하기</Link>
          <span className="text-gray-500">7-3. P표본 규모와 모집계획 정당화 · 예정</span>
        </nav>
      </div>
    </div>
  );
}
