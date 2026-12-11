import type { Metadata } from "next";
import Link from "next/link";
import CoursePageHero from "@/components/CoursePageHero";
import InstructionWorksheet from "./InstructionWorksheet";

const title = "Q분류 지시문과 과제 설계 실습";
const description = "7-3의 모집계획에서 확보할 경험을 가져와 Q분류 지시문, 과제 순서, 예비 시행 질문을 작성합니다.";

export const metadata: Metadata = {
  title: `7-4. ${title} | Q방법론 온라인 강의`,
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

export default function LessonSevenFourPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-12 sm:px-8 sm:py-16">
      <CoursePageHero
        breadcrumbs={[{ label: "강의 목차", href: "/outline" }, { label: "4부" }, { label: `7-4. ${title}` }]}
        statusLabel="공개"
        versionLabel="v1.0 · 2026-12-11"
        title={title}
        description={description}
      />
      <div className="mx-auto max-w-[720px]">
        <LessonCard num={1} title="모집계획에 적은 경험을 어떻게 떠올리게 할까요?">
          <p>7-3강의 소방서 모집계획에는 화재 현장에서 지휘한 경험, 지시를 받고 움직인 경험, 환자를 처치하고 이송할 때 지시를 받은 경험이 들어 있었습니다. 이 사람들을 모집한 뒤에는 같은 연구질문에 답할 수 있도록 어떤 상황을 떠올리고 무슨 기준으로 진술문을 배열할지 알려줘야 합니다. 이를 <strong>Q분류 지시문(condition of instruction)</strong>이라고 합니다. 같은 진술문을 읽어도 ‘내가 바람직하다고 보는 지휘’와 ‘우리 조직에서 흔히 보는 지휘’를 기준으로 삼으면 배열의 의미가 달라집니다. (Watts &amp; Stenner, 2012)</p>
          <p>류승훈(2023)은 재난대응에서 바람직한 리더십을 자신의 생각에 따라 분류하도록 안내했습니다. 지휘 경험이 있는 참여자는 지휘한 경험과 지휘받은 경험을 함께 떠올릴 수 있었고, 지휘 경험이 없는 참여자는 지휘받은 경험을 바탕으로 분류했습니다. 연구는 대규모 재난과 함께 화재진압·구조·구급 등 일상적인 현장 경험도 다뤘습니다. (108–110쪽)</p>
          <p><strong>수업용 초안.</strong> “화재진압 현장에서 직접 지휘한 경험을 떠올려 주세요.” 이 문장을 7-3의 모집계획과 대조해 보세요. 환자를 이송하며 지시를 받은 구급 대원은 어떤 경험을 떠올려야 할까요?</p>
          <p><strong>수업용 수정안.</strong> “재난대응 현장에서 지휘했거나 지시를 받았던 경험을 떠올려 주세요. 화재진압, 인명구조, 구급 상황을 포함합니다. 여러분이 바람직하다고 생각하는 현장 지휘를 기준으로, 각 진술에 얼마나 동의하는지 비교해 배열해 주세요.” 이 지시문에서는 떠올리는 경험이 달라도 참여자 모두가 자기 생각에 따라 바람직한 지휘를 판단합니다.</p>
        </LessonCard>
        <LessonCard num={2} title="지시문을 읽은 뒤 참여자는 무엇을 할까요?">
          <p>류승훈(2023)의 연구에서 참여자는 진술문 카드를 동의·중립·비동의로 먼저 나눴습니다. 그런 다음 배열의 양끝부터 카드를 놓고 전체 배치를 다시 확인했습니다. (108–110쪽) 여러분의 연구에서도 참여자가 지시문을 읽고 바로 수행할 수 있도록, 행동 순서와 양끝의 뜻을 함께 안내해 보세요.</p>
          <ol className="list-decimal space-y-2 pl-6">
            <li>카드의 진술문을 모두 읽어 주세요.</li>
            <li>앞에서 정한 기준으로 각 카드를 동의, 중립, 비동의 중 한 곳에 놓아 주세요.</li>
            <li>카드끼리 비교하면서, 가장 동의하는 진술문과 가장 동의하지 않는 진술문을 양끝에 놓아 주세요. 나머지 카드는 동의하는 정도를 비교해 그 사이에 놓아 주세요.</li>
            <li>전체 배열을 살펴보고, 자신의 생각을 더 잘 드러내도록 필요한 카드의 위치를 바꿔 주세요.</li>
          </ol>
          <p>위의 동의·비동의는 소방서 수업 예시의 판단 기준입니다. 연구질문이 ‘무엇이 가장 중요한가’를 묻는다면 순서와 양끝의 표현도 중요도에 맞춰 쓰세요. 참여자가 어떤 기준으로 두 카드를 비교할지 한 가지로 정해 두면, 후속 과제인 격자 설계에서도 같은 표현을 사용할 수 있습니다.</p>
        </LessonCard>
        <LessonCard num={3} title="내 연구의 지시문을 쓰고 읽어 보기">
          <ol className="list-decimal space-y-2 pl-6">
            <li>7-3 모집계획에서 확보할 경험을 옮겨 적으세요. 연구질문에 필요한 경험이 지시문에서 빠지지 않았는지 확인하세요.</li>
            <li>참여자가 떠올릴 상황과 누구의 관점에서 무엇을 판단할지 정하세요. 참여자에게 그대로 읽어 줄 문장으로 쓰세요.</li>
            <li>참여자가 카드를 읽고, 나누고, 비교해 배치하고, 마지막에 살펴볼 순서를 적으세요. 양끝의 표현을 같은 판단 기준으로 맞추세요.</li>
            <li>예비 시행에서 참여 조건과 비슷한 사람에게 지시문을 읽게 하세요. “어떤 경험을 떠올렸나요?”와 “무엇을 기준으로 두 카드를 비교했나요?”라고 물어보세요. 답에서 의도와 어긋난 표현을 찾아 수정하세요.</li>
          </ol>
          <InstructionWorksheet />
          <p>다음 시간에는 여기서 정한 배열 양끝의 문구를 가지고, 각 위치에 놓을 카드 수를 정할지와 격자를 어떻게 구성할지 살펴봅니다.</p>
        </LessonCard>
        <section className="mt-16 border-t pt-8">
          <h2 className="mb-5 text-2xl font-semibold">참고문헌</h2>
          <ul className="space-y-3 text-sm leading-7">
            <li>류승훈. (2023). 재난대응상황에서 부산광역시 A 소방서 소방공무원의 리더십에 대한 주관성 연구 [박사학위논문, 동아대학교].</li>
            <li>Watts, S., &amp; Stenner, P. (2012). <em>Doing Q Methodological Research: Theory, Method and Interpretation</em>. SAGE Publications Ltd. <a href="https://doi.org/10.4135/9781446251911" className="underline">DOI</a></li>
          </ul>
        </section>
        <nav aria-label="강의 이동" className="mt-12 flex flex-wrap justify-between gap-4 border-t pt-8 text-sm">
          <Link href="/lessons/7-3">← 7-3. P표본 규모와 모집계획 정당화</Link>
          <span className="text-gray-500">7-5. 강제·비강제분포와 격자 설계 실습 · 예정</span>
        </nav>
      </div>
    </div>
  );
}
