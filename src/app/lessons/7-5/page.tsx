import type { Metadata } from "next";
import Link from "next/link";
import CoursePageHero from "@/components/CoursePageHero";
import DistributionPractice from "./DistributionPractice";
import GridWorksheet from "./GridWorksheet";

const title = "강제·비강제분포와 격자 설계 실습";
const description = "같은 진술문 8장을 두 방식으로 배열하고, 7-4의 지시문을 바탕으로 내 연구의 격자와 배치 규칙을 작성합니다.";

export const metadata: Metadata = {
  title: `7-5. ${title} | Q방법론 온라인 강의`,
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

export default function LessonSevenFivePage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
      <CoursePageHero
        breadcrumbs={[{ label: "강의 목차", href: "/outline" }, { label: "4부" }, { label: `7-5. ${title}` }]}
        statusLabel="공개"
        versionLabel="v1.0 · 2026-12-31"
        title={title}
        description={description}
      />
      <div className="mx-auto max-w-[720px]">
        <LessonCard num={1} title="같은 지시문으로 한 점수에 몇 장을 놓을까요?">
          <p>7-4에서는 참여자에게 재난대응 현장에서 지휘했거나 지시를 받았던 경험을 떠올리게 했습니다. 그 경험을 바탕으로 바람직한 현장 지휘에 관한 진술들을 동의하는 정도에 따라 비교했죠. 두 진술에 똑같이 동의하는 참여자가 둘 다 맨 오른쪽에 놓고 싶어 한다고 해 봅시다. 두 장을 모두 그 자리에 놓을 수 있을까요?</p>
          <p><strong>강제분포(forced distribution)</strong>에서는 연구자가 점수별 카드 수를 미리 정합니다. 가장 오른쪽 열에 한 칸만 있으면 참여자는 두 진술을 다시 비교해 어느 쪽을 그곳에 놓을지 정합니다. (Watts &amp; Stenner, 2012)</p>
          <p><strong>비강제분포(free distribution)</strong>에서는 점수별 카드 수를 정해 두지 않습니다. 같은 점수에 여러 장을 놓거나 열을 비워 둘 수 있습니다. 두 방식 모두 참여자가 모든 카드를 서로 비교하고, 전체 배열을 검토하며 필요한 카드의 위치를 바꿀 수 있습니다. (Meehan et al., 2022, 86쪽)</p>
          <p>류승훈(2023)의 연구에서는 종이카드 36장을 먼저 동의·중립·비동의로 나눈 뒤, −4에서 +4까지 정해진 칸에 양끝부터 놓도록 했습니다. 분류를 마치면 전체 배열을 다시 살펴봤습니다. 여기서는 카드 여덟 장과 −2에서 +2까지의 점수로 두 가지 배치 규칙을 시험해 봅니다. (108–110쪽, 그림 2)</p>
        </LessonCard>
        <LessonCard num={2} title="현장 지휘 카드 여덟 장을 두 번 배열해 보기">
          <blockquote className="border-l-2 border-blue-300 pl-4 text-slate-700">
            “재난대응 현장에서 지휘했거나 지시를 받았던 경험을 떠올려 주세요. 화재진압, 인명구조, 구급 상황을 포함합니다. 여러분이 바람직하다고 생각하는 현장 지휘를 기준으로, 각 진술에 얼마나 동의하는지 비교해 배열해 주세요.”
          </blockquote>
          <p>왼쪽 끝(−2)은 ‘가장 동의하지 않음’, 오른쪽 끝(+2)은 ‘가장 동의함’입니다. 6-5에서 사용한 아래 카드를 모두 읽고, 어느 카드가 양끝에 갈 만한지부터 살펴보세요. 점수를 선택하면 해당 열에 카드 번호가 놓입니다. 강제분포와 비강제분포에서 각각 여덟 장을 모두 놓고 전체 배열을 검토하세요.</p>
          <DistributionPractice />
        </LessonCard>
        <LessonCard num={3} title="두 번째 배열에서 어떤 선택이 달라졌나요?">
          <details className="rounded-md border border-slate-300 p-4">
            <summary className="cursor-pointer font-semibold">두 배열의 가상 예시 보기</summary>
            <table className="mt-3 w-full table-fixed border-collapse text-center text-sm leading-6">
              <caption className="mb-2 text-left text-sm">가상 응답의 카드 번호</caption>
              <thead className="bg-slate-100">
                <tr>
                  {["방식", "−2", "−1", "0", "+1", "+2"].map((heading) => (
                    <th key={heading} scope="col" className="border border-slate-300 p-1 first:w-[27%]">{heading}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row" className="border border-slate-300 p-1">강제분포</th>
                  {["03", "01, 04", "07, 08", "02, 06", "05"].map((value) => <td key={value} className="border border-slate-300 p-1">{value}</td>)}
                </tr>
                <tr>
                  <th scope="row" className="border border-slate-300 p-1">비강제분포</th>
                  {["03", "비움", "01, 04", "06, 07, 08", "02, 05"].map((value) => <td key={value} className="border border-slate-300 p-1">{value}</td>)}
                </tr>
              </tbody>
            </table>
            <p className="mt-4">가상 응답자는 비강제분포에서 ‘위험정보를 들은 뒤 진입을 결정한다’(02)와 ‘피로를 고려해 임무를 교대한다’(05)를 모두 +2에 놓았습니다. 강제분포에서는 +2가 한 자리여서 05를 남기고 02를 +1에 놓았습니다. 이때 “두 진술에 모두 동의하면서도 05를 더 오른쪽에 둔 이유가 무엇인가요?”라고 물을 수 있습니다.</p>
          </details>
          <p>강제분포 격자에서 0에 카드가 두 장 놓이는 것은 그 점수에 두 칸을 배정했기 때문입니다. 참여자의 판단은 주어진 자리 가운데 <strong>어떤 진술을 어디에 놓았는지</strong>에 드러납니다. 격자의 모양을 보고 참여자의 태도가 가운데에 몰렸다고 해석하면 연구자가 정한 칸 수를 참여자의 응답으로 읽게 됩니다.</p>
          <p>가장 동의하는 두 진술 가운데 하나를 고르는 과정이 연구질문에 답하는 데 도움이 된다면 끝자리가 좁은 강제분포를 검토해 보세요. 두 진술을 같은 정도로 지지한다는 판단도 표현하게 하려면 끝자리를 늘리거나 열별 카드 수를 정하지 않는 방식을 검토해 보세요. 강제분포에서 끝자리를 늘릴 때는 전체 칸 수가 카드 수와 같도록 다른 열도 조정하세요.</p>
        </LessonCard>
        <LessonCard num={4} title="내 연구의 격자와 배치 규칙 만들기">
          <ol className="list-decimal space-y-2 pl-6">
            <li>7-4에서 쓴 지시문과 양끝 문구를 불러오세요. 지시문의 판단 기준이 양끝 문구에도 반영됐는지 살펴보세요.</li>
            <li>Q표본(Q-set)의 진술문 수와 점수 범위를 정하세요. 진술문을 다 고르지 않았다면 잠정 수량을 적으세요.</li>
            <li>분포 방식을 선택하세요. 강제분포는 열별 칸 수를 입력하고, 그 합이 진술문 수와 같은지 확인하세요.</li>
            <li>참여자가 읽을 배치 안내를 쓰세요. 모든 카드를 한 번씩 사용하고, 마지막에 전체 배열을 검토하도록 안내하세요.</li>
            <li>어떤 비교를 하게 하려고 이 방식을 골랐는지 한 문장으로 적으세요. 예비 시행에서 확인할 질문도 하나 남기세요.</li>
          </ol>
          <GridWorksheet />
          <p>7-6에서는 이 지시문, 격자, 배치 규칙으로 온라인 Q분류를 모의 시행합니다. 참여자가 안내대로 배열을 마칠 수 있는지 확인하고, 최종 카드 위치가 내보낸 자료에 어떻게 기록되는지 살펴봅니다.</p>
        </LessonCard>
        <section className="mt-16 border-t pt-8">
          <h2 className="mb-5 text-2xl font-semibold">참고문헌</h2>
          <ul className="space-y-3 text-sm leading-7">
            <li>류승훈. (2023). 재난대응상황에서 부산광역시 A 소방서 소방공무원의 리더십에 대한 주관성 연구 [박사학위논문, 동아대학교].</li>
            <li>Watts, S., &amp; Stenner, P. (2012). <em>Doing Q Methodological Research: Theory, Method and Interpretation</em>. SAGE Publications Ltd. <a href="https://doi.org/10.4135/9781446251911" className="underline">DOI</a></li>
            <li>Meehan, K., Ginart, L., &amp; Ormerod, K. J. (2022). Short take: Sorting at a distance: Q methodology online. <em>Field Methods, 34</em>(1), 82–88. <a href="https://doi.org/10.1177/1525822X211069657" className="underline">DOI</a></li>
          </ul>
        </section>
        <nav aria-label="강의 이동" className="mt-12 flex flex-wrap justify-between gap-4 border-t pt-8 text-sm">
          <Link href="/lessons/7-4">← 7-4. Q분류 지시문과 과제 설계 실습</Link>
          <span className="text-gray-500">7-6. 온라인 Q분류 모의 시행과 데이터 내보내기 · 예정</span>
        </nav>
      </div>
    </div>
  );
}
