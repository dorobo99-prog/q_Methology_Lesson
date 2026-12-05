"use client";

import { useEffect, useState } from "react";

const storageKey = "q-course:7-2:selection:v1";
const field = "mt-1 block w-full rounded-md border border-slate-400 bg-white p-2 text-base leading-6 focus:outline-2 focus:outline-blue-700";

const contextFields = [
  { name: "question", label: "연구질문" },
  { name: "criteria", label: "참여 조건 한 문장" },
  { name: "rationale", label: "선정 근거 한 문장" },
] as const;

const rowFields = [
  { name: "candidate", label: "참여 후보" },
  { name: "experience", label: "연구질문과 관련된 경험" },
  { name: "reason", label: "이 후보에게 물을 이유" },
] as const;

const blankRow = { candidate: "", experience: "", reason: "" };
const blankDraft = {
  question: "",
  criteria: "",
  rationale: "",
  rows: [blankRow, blankRow],
  memo: "",
};

export default function SelectionWorksheet() {
  const [draft, setDraft] = useState(blankDraft);
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) setDraft(JSON.parse(saved));
    } catch {
      setStorageError(true);
    }
  }, []);

  function updateDraft(next: typeof blankDraft) {
    setDraft(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }

  return (
    <div className="space-y-6 rounded-lg border border-slate-300 bg-slate-50 p-4 sm:p-6">
      <div className="space-y-3">
        {contextFields.map(({ name, label }) => (
          <label key={name} className="block text-sm font-semibold">
            {label}
            <textarea className={`${field} font-normal`} rows={2} value={draft[name]}
              onChange={(event) => updateDraft({ ...draft, [name]: event.target.value })} />
          </label>
        ))}
      </div>
      <section aria-labelledby="selection-worksheet-title">
        <h3 id="selection-worksheet-title" className="mb-3 text-lg font-semibold">참여자 선정표</h3>
        <div className="space-y-3">
          {draft.rows.map((row, index) => (
            <fieldset key={index} className="min-w-0 rounded-md border border-slate-300 bg-white p-3">
              <legend className="px-1 text-sm font-semibold">후보 {index + 1}</legend>
              <div className="grid gap-3 sm:grid-cols-3">
                {rowFields.map(({ name, label }) => (
                  <label key={name} className="block min-w-0 text-sm leading-5">
                    {label}
                    <textarea className={field} rows={3} value={row[name]}
                      onChange={(event) => updateDraft({
                        ...draft,
                        rows: draft.rows.map((current, position) =>
                          position === index ? { ...current, [name]: event.target.value } : current),
                      })} />
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
        </div>
        <button type="button" className="mt-3 cursor-pointer rounded-md border border-slate-400 bg-white px-3 py-1 text-sm font-semibold hover:bg-slate-100 focus:outline-2 focus:outline-blue-700"
          onClick={() => updateDraft({ ...draft, rows: [...draft.rows, blankRow] })}>
          후보 행 추가
        </button>
      </section>
      <div>
        <label htmlFor="selection-memo" className="block font-semibold">누락 점검 메모</label>
        <p id="selection-memo-help" className="text-sm leading-6">
          확인한 경험과 내린 결정을 한 문장으로 적으세요. 첫 카드 사례라면 “화재진압팀 두 사람에게서는 환자를 처치하고 이송할 때 받은 지휘를 듣기 어려워, 현장 지휘를 받은 A 소방서 구급 대원을 후보에 추가했다”라고 쓸 수 있습니다. 후보를 더 찾기로 했거나 현재 구성을 유지하기로 했다면 그 이유를 적으세요.
        </p>
        <textarea id="selection-memo" className={field} aria-describedby="selection-memo-help" rows={4} value={draft.memo}
          onChange={(event) => updateDraft({ ...draft, memo: event.target.value })} />
        <p className="mt-2 text-sm leading-6 text-slate-600" role="status">
          {storageError ? "브라우저에 저장할 수 없습니다. 페이지를 닫기 전에 작성 내용을 복사하세요." :
            "작성 내용은 이 브라우저에 자동으로 저장됩니다."}
        </p>
      </div>
    </div>
  );
}
