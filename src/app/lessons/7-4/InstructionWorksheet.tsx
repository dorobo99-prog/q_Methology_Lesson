"use client";

import { useEffect, useState } from "react";

const storageKey = "q-course:7-4:instruction:v1";
// Match the saved draft format from the 7-3 recruitment worksheet.
const recruitmentStorageKey = "q-course:7-3:recruitment:v1";

const fields = [
  { key: "experience", label: "7-3 모집계획에서 확보할 경험", rows: 3 },
  { key: "instruction", label: "참여자에게 제시할 Q분류 지시문", rows: 4 },
  { key: "procedure", label: "과제 순서와 배열 양끝의 문구", rows: 5 },
  { key: "pilot", label: "예비 시행에서 확인할 질문과 수정 메모", rows: 4 },
] as const;

type Draft = Partial<Record<(typeof fields)[number]["key"], string>>;

export default function InstructionWorksheet() {
  const [draft, setDraft] = useState<Draft>({});
  const [storageError, setStorageError] = useState(false);
  const [importNotice, setImportNotice] = useState("");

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

  function importExperience() {
    try {
      const saved = localStorage.getItem(recruitmentStorageKey);
      const experience = saved ? JSON.parse(saved)?.experience : undefined;
      if (typeof experience === "string" && experience.trim()) {
        updateDraft("experience", experience);
        setImportNotice("7-3에서 작성한 경험을 가져왔습니다.");
        return;
      }
      setImportNotice("이 브라우저에 저장된 경험이 없습니다. 아래 칸에 직접 적으세요.");
    } catch {
      setImportNotice("7-3의 작성 내용을 읽을 수 없습니다. 아래 칸에 직접 적으세요.");
    }
  }

  return (
    <div className="space-y-4 rounded-lg border border-slate-300 bg-slate-50 p-4 sm:p-6">
      <div>
        <button
          type="button"
          disabled={Boolean(draft.experience?.trim())}
          onClick={importExperience}
          className="cursor-pointer rounded-md border border-slate-400 bg-white px-3 py-2 text-sm font-semibold hover:bg-slate-100 focus:outline-2 focus:outline-blue-700 disabled:cursor-default disabled:bg-slate-100 disabled:text-slate-600"
        >
          7-3에서 확보할 경험 가져오기
        </button>
        <p className="mt-2 text-sm leading-6 text-slate-600" role="status">
          {importNotice || "같은 브라우저에 저장한 내용을 빈 칸으로 가져올 수 있습니다."}
        </p>
      </div>
      {fields.map(({ key, label, rows }) => (
        <label key={key} className="block text-sm font-semibold">
          {label}
          <textarea
            className="mt-1 block w-full rounded-md border border-slate-400 bg-white p-2 text-base font-normal leading-6 focus:outline-2 focus:outline-blue-700"
            rows={rows}
            value={draft[key] ?? ""}
            onChange={(event) => {
              updateDraft(key, event.target.value);
              if (key === "experience") setImportNotice("");
            }}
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
