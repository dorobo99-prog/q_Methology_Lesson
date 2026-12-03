import type { Metadata } from "next";
import Link from "next/link";
import CoursePageHero from "@/components/CoursePageHero";

export const metadata: Metadata = {
  title: "7-1. 연구질문에서 P표본의 참여 조건 정하기 | Q방법론 온라인 강의",
  description: "류승훈의 연구에서 지휘받는 대원이 참여한 이유를 살펴보고, 자기 연구질문에 맞는 참여 조건과 선정 근거를 한 문장씩 씁니다.",
};

function LessonCard({ num, title, children }: { num: number; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={`card-${num}`} className="mb-14 space-y-5 leading-8">
      <h2 id={`card-${num}`} className="text-2xl font-semibold">{title}</h2>
      {children}
    </section>
  );
}

export default function LessonSevenOnePage() {
  return (
    <div className="max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
      <CoursePageHero
        breadcrumbs={[{ label: "강의 목차", href: "/outline" }, { label: "4부" }, { label: "7-1. 연구질문에서 P표본의 참여 조건 정하기" }]}
        statusLabel="공개"
        versionLabel="v1.0 · 2026-12-03"
        title="연구질문에서 P표본의 참여 조건 정하기"
        description="류승훈의 연구에서 지휘받는 대원이 참여한 이유를 살펴보고, 자기 연구질문에 맞는 참여 조건과 선정 근거를 한 문장씩 씁니다."
      />
      <div className="mx-auto max-w-[720px]">
        <LessonCard num={1} title="지휘 경험이 없는 대원에게도 카드를 건넬까요?">
          <p>지난 시간에는 류승훈(2023)이 재난대응 리더십에 관한 진술문 36개를 어떻게 골랐는지 살펴봤습니다. 이제 그 카드를 부산 A 소방서에 가져갔다고 생각해 보세요. 한 대원이 “저는 현장에서 팀을 지휘해 본 적이 없는데요”라고 말합니다. 이 대원에게도 카드를 건네시겠습니까?</p>
          <p>결정하기 전에 연구질문을 다시 읽어 봅시다. 류승훈은 일선 소방서의 소방공무원들이 재난대응 상황에서 어떤 리더십을 바람직하다고 보는지, 그 관점에는 어떤 유형이 있는지 물었습니다. 발견한 유형과 기존 리더십 이론의 관계는 그다음 질문이었습니다. 첫 질문에서 판단을 내리는 사람은 ‘일선 소방서의 소방공무원’입니다. 이들이 자신의 관점에 따라 진술문을 배열하는 Q분류(Q-sort)에 참여하면, 이 참여자들이 연구의 P표본(P-set)을 이룹니다. (류승훈, 2023, 70–71, 98–101, 108–110쪽)</p>
        </LessonCard>
        <LessonCard num={2} title="지휘를 받은 경험으로도 답할 수 있는 질문">
          <p>류승훈은 참여자를 선정한 이유를 설명하면서 지휘가 대원에게 전달되는 과정에 주목했습니다. 대원은 현장을 총괄하는 지휘조사담당보다 119안전센터장이나 구조대장, 팀장에게서 더 구체적인 지휘를 받기도 합니다. 어떤 지휘가 바람직했는지는 지시를 받아 현장에서 움직인 사람에게도 물을 수 있습니다. 연구자는 지휘를 받는 입장의 판단까지 담기 위해 A 소방서의 모든 계급과 업무 분야를 참여자 선정 범위에 넣었습니다. (104–107쪽)</p>
          <p>실제로 카드를 분류한 23명 중 리더 경험이 있는 사람은 10명, 없는 사람은 13명이었습니다. 연구자는 리더 경험이 있는 참여자에게 자신이 지휘했던 경험과 상급자의 지휘를 받았던 경험을 함께 떠올리게 했습니다. 리더 경험이 없는 대원은 자신이 받아 본 지휘를 떠올리며 같은 카드를 분류했습니다. 첫 장면의 대원에게 카드를 건넬 수 있는 이유도 여기에 있습니다. 그 대원은 현장에서 받은 지휘를 바탕으로 어떤 리더십에 동의하는지 판단할 수 있습니다. (108–110쪽)</p>
        </LessonCard>
        <LessonCard num={3} title="내 연구의 참여 조건과 선정 근거 쓰기">
          <p>류승훈의 설계를 두 문장으로 옮겨 봅시다. 아래는 논문의 선정 이유와 분류 안내를 바탕으로 쓴 수업용 예시입니다.</p>
          <dl className="rounded-lg bg-gray-50 p-5">
            <dt className="font-semibold">참여 조건</dt>
            <dd className="mb-2">부산 A 소방서 소방공무원 가운데 재난대응 현장에서 지휘를 했거나 지휘를 받은 경험이 있는 사람을 포함한다.</dd>
            <dt className="font-semibold">선정 근거</dt>
            <dd className="mb-2">지휘한 사람과 지휘받은 대원은 각자 겪은 현장 상황에 비추어 어떤 지휘가 바람직했는지 판단할 수 있다.</dd>
          </dl>
          <p>이제 자신의 연구질문을 한 줄 적으세요. 그 질문에서 참여자가 판단할 대상을 짚어 보세요. 그 대상에 관해 자기 생각을 말할 수 있는 사람을 한 명 떠올려 보세요. 그 사람은 어떤 상황을 어떤 입장에서 경험했습니까?</p>
          <p>두 문장을 쓴 뒤에는 첫 문장의 조건을 동료에게 읽어 주세요. “이 조건 때문에 빠지는 사람 중에도 내 질문에 답할 수 있는 사람이 있을까요?” 류승훈 사례에서 ‘팀장 이상’이라고 쓰면, 지휘를 받아 본 대원이 빠집니다. 동료가 떠올린 사람의 경험이 내 질문과 관련되는지 살펴보고, 필요한 부분을 고쳐 아래 두 문장을 완성하세요.</p>
          <div>
            <label htmlFor="question" className="block font-semibold">내 연구질문</label>
            <textarea id="question" rows={3} placeholder="누구의 어떤 판단을 알아보고 싶습니까?"
              className="mt-1 block w-full rounded-lg border border-gray-400 p-3 leading-6 focus:outline-2 focus:outline-blue-700" />
          </div>
          <div>
            <label htmlFor="criteria" className="block font-semibold">참여 조건 한 문장</label>
            <textarea id="criteria" rows={3} placeholder="내 연구에는 … 사람을 포함한다."
              className="mt-1 block w-full rounded-lg border border-gray-400 p-3 leading-6 focus:outline-2 focus:outline-blue-700" />
          </div>
          <div>
            <label htmlFor="reason" className="block font-semibold">선정 근거 한 문장</label>
            <textarea id="reason" rows={3} placeholder="이들은 … 경험을 바탕으로 …에 대해 자기 관점에서 판단할 수 있다."
              className="mt-1 block w-full rounded-lg border border-gray-400 p-3 leading-6 focus:outline-2 focus:outline-blue-700" />
          </div>
        </LessonCard>
        <section className="mt-16 border-t pt-8">
          <h2 className="text-2xl font-semibold mb-5">참고문헌</h2>
          <p className="text-sm leading-7">류승훈. (2023). 재난대응상황에서 부산광역시 A 소방서 소방공무원의 리더십에 대한 주관성 연구 [박사학위논문, 동아대학교].</p>
        </section>
        <nav aria-label="강의 이동" className="mt-12 pt-8 border-t flex flex-wrap justify-between gap-4 text-sm">
          <Link href="/lessons/6-6">← 6-6. Q표본 개발 과정 기록과 방법 문단 작성</Link>
          <span className="text-gray-500">7-2. 관점 다양성을 위한 참여자 선정표 만들기 · 예정</span>
        </nav>
      </div>
    </div>
  );
}
