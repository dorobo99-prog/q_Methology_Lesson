"use client";

import { useEffect, useState } from "react";

const storageKey = "q-course:7-3:recruitment:v1";
const fields = [
  { key: "experience", label: "확보할 경험", rows: 2 },
  { key: "target", label: "유효 Q분류 목표와 근거", rows: 2 },
  { key: "outreach", label: "초대 경로와 일정", rows: 2 },
  { key: "review", label: "모집 점검과 대응", rows: 3 },
  { key: "paragraph", label: "방법절에 넣을 모집계획 한 문단", rows: 5 },
] as const;

type Draft = Partial<Record<(typeof fields)[number]["key"], string>>;

export default function RecruitmentWorksheet() {
  const [draft, setDraft] = useState<Draft>({});
  const [storageError, setStorageError] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        const entries = fields.flatMap(({ key }) =>
          typeof parsed?.[key] === "string" ? [[key, parsed[key]]] : [],
        );
        setDraft(Object.fromEntries(entries));
      }
    } catch {
      setStorageError(true);
    }
  }, []);

  function updateDraft(key: keyof Draft, value: string) {
    const next = { ...draft, [key]: value };
    setDraft(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }

  return (
    <div className="space-y-4 rounded-lg border border-slate-300 bg-slate-50 p-4 sm:p-6">
      {fields.map(({ key, label, rows }) => (
        <label key={key} className="block text-sm font-semibold">
          {label}
          <textarea
            className="mt-1 block w-full rounded-md border border-slate-400 bg-white p-2 text-base font-normal leading-6 focus:outline-2 focus:outline-blue-700"
            rows={rows}
            value={draft[key] ?? ""}
            onChange={(event) => updateDraft(key, event.target.value)}
          />
        </label>
      ))}
      <p className="text-sm leading-6 text-slate-600" role="status">
        {storageError ? "자동 저장에 실패했습니다. 페이지를 닫기 전에 작성 내용을 복사하세요." :
          "작성 내용은 이 브라우저에 자동으로 저장됩니다."}
      </p>
    </div>
  );
}
