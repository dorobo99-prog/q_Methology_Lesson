"use client";

import { useEffect, useState } from "react";
import { readInstructionDraft } from "../7-4/instruction-draft";

const storageKey = "q-course:7-5:grid-design:v1";
const textFields = ["instruction", "leftLabel", "rightLabel", "previousProcedure", "cardCount", "minimum", "maximum", "rules", "reason", "pilot"] as const;
type TextField = (typeof textFields)[number];
type Draft = Partial<Record<TextField, string>> & {
  distribution?: "forced" | "free";
  slots?: Record<string, string>;
};

const inputClass = "mt-1 block w-full rounded-md border border-slate-400 bg-white p-2 text-base font-normal leading-6 focus-visible:outline-2 focus-visible:outline-blue-700";

function readInteger(value: string | undefined) {
  if (!value?.trim()) return undefined;
  const number = Number(value);
  return Number.isSafeInteger(number) ? number : undefined;
}

function scoreLabel(score: number) {
  if (score === 0) return "0";
  return score < 0 ? `−${Math.abs(score)}` : `+${score}`;
}

function readLegacyLabel(procedure: string, side: "왼쪽" | "오른쪽") {
  const score = side === "왼쪽" ? "[−–-]\\d+" : "\\+\\d+";
  const prefix = new RegExp(`^\\s*(?:[-*]\\s+)?(?:${side}(?:\\s*끝)?(?:\\s*문구)?(?:\\s*\\([^)]*\\))?|${score}점?)\\s*[:：=]\\s*(.+)$`);
  for (const line of procedure.split(/[\n;]|\s+\/\s+|,\s*(?=(?:왼쪽|오른쪽|[−–+-]\d))/)) {
    const label = line.match(prefix)?.[1].trim();
    if (label && !/왼쪽|오른쪽/.test(label)) return label;
  }
}

export default function GridWorksheet() {
  const [draft, setDraft] = useState<Draft>({});
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState(false);
  const [importNotice, setImportNotice] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        const restored: Draft = Object.fromEntries(textFields.flatMap((field) =>
          typeof parsed?.[field] === "string" ? [[field, parsed[field]]] : [],
        ));
        if (parsed?.distribution === "forced" || parsed?.distribution === "free") restored.distribution = parsed.distribution;
        if (parsed?.slots && typeof parsed.slots === "object") {
          restored.slots = Object.fromEntries(Object.entries(parsed.slots).flatMap(([score, value]) =>
            /^-?\d+$/.test(score) && typeof value === "string" ? [[score, value] as const] : [],
          ));
        }
        setDraft(restored);
      }
    } catch {
      setStorageError(true);
    } finally {
      setReady(true);
    }
  }, []);

  function save(next: Draft) {
    setDraft(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }

  function importInstruction() {
    try {
      const previous = readInstructionDraft();
      const procedure = previous.procedure?.trim() ?? "";
      const leftLabel = previous.leftLabel?.trim() || readLegacyLabel(procedure, "왼쪽");
      const rightLabel = previous.rightLabel?.trim() || readLegacyLabel(procedure, "오른쪽");
      if (!previous.instruction?.trim() && !leftLabel && !rightLabel && !procedure) {
        setImportNotice("이 브라우저에 저장된 7-4 지시문과 양끝 문구가 없습니다. 아래 칸에 직접 적으세요.");
        return;
      }

      const next = {
        ...draft,
        instruction: draft.instruction?.trim() ? draft.instruction : previous.instruction,
        leftLabel: draft.leftLabel?.trim() ? draft.leftLabel : leftLabel,
        rightLabel: draft.rightLabel?.trim() ? draft.rightLabel : rightLabel,
        previousProcedure: procedure || draft.previousProcedure,
      };
      save(next);
      setImportNotice(procedure && (!next.leftLabel?.trim() || !next.rightLabel?.trim())
        ? "7-4 저장 내용을 가져왔습니다. 아래 과제 순서에 양끝 문구를 함께 적었다면 해당 문구를 각 칸에 옮겨 주세요."
        : "7-4 저장 내용을 가져왔습니다. 이미 작성한 칸은 그대로 두었습니다.");
    } catch {
      setImportNotice("7-4의 작성 내용을 읽을 수 없습니다. 아래 칸에 직접 적으세요.");
    }
  }

  const minimum = readInteger(draft.minimum);
  const maximum = readInteger(draft.maximum);
  const cardCount = readInteger(draft.cardCount);
  const scoreCount = minimum === undefined || maximum === undefined ? 0 : maximum - minimum + 1;
  const scores = minimum === undefined || scoreCount < 2 || scoreCount > 31
    ? []
    : Array.from({ length: scoreCount }, (_, index) => minimum + index);
  const counts = scores.map((score) => readInteger(draft.slots?.[score]));
  const slotsFilled = counts.every((count) => count !== undefined && count >= 0);
  const totalSlots = counts.reduce<number>((total, count) => total + (count ?? 0), 0);

  return (
    <div className="space-y-5 rounded-lg border border-slate-300 bg-slate-50 p-4 sm:p-6">
      <div>
        <button type="button" onClick={importInstruction} disabled={!ready}
          className="cursor-pointer rounded-md border border-slate-400 bg-white px-3 py-2 text-sm font-semibold hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-blue-700">
          7-4 지시문과 양끝 문구 가져오기
        </button>
        <p role="status" className="mt-2 text-sm leading-6 text-slate-600">
          {importNotice || "같은 브라우저에 저장한 내용을 비어 있는 칸으로 가져옵니다."}
        </p>
      </div>
      {draft.previousProcedure && (
        <details className="rounded-md border border-slate-300 bg-white p-3 text-sm leading-6">
          <summary className="cursor-pointer font-semibold">7-4에 저장한 과제 순서와 문구 보기</summary>
          <p className="mt-2 whitespace-pre-wrap break-words">{draft.previousProcedure}</p>
        </details>
      )}
      <fieldset disabled={!ready} className="min-w-0 space-y-4">
        <label className="block text-sm font-semibold">
          참여자에게 제시할 Q분류 지시문
          <textarea rows={3} className={inputClass} value={draft.instruction ?? ""}
            onChange={(event) => save({ ...draft, instruction: event.target.value })} />
        </label>
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="text-sm font-semibold">
            배열 왼쪽 끝 문구
            <input className={inputClass} value={draft.leftLabel ?? ""}
              onChange={(event) => save({ ...draft, leftLabel: event.target.value })} />
          </label>
          <label className="text-sm font-semibold">
            배열 오른쪽 끝 문구
            <input className={inputClass} value={draft.rightLabel ?? ""}
              onChange={(event) => save({ ...draft, rightLabel: event.target.value })} />
          </label>
        </div>
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {([ ["cardCount", "진술문 수"], ["minimum", "최저 점수"], ["maximum", "최고 점수"] ] as const).map(([field, label]) => (
            <label key={field} className="min-w-0 text-sm font-semibold">
              {label}
              <input type="number" step={1} min={field === "cardCount" ? 1 : undefined} className={inputClass}
                value={draft[field] ?? ""} onChange={(event) => save({ ...draft, [field]: event.target.value })} />
            </label>
          ))}
        </div>
        <label className="block text-sm font-semibold">
          분포 방식
          <select className={inputClass} value={draft.distribution ?? ""} onChange={(event) => {
            const value = event.target.value;
            save({ ...draft, distribution: value === "forced" || value === "free" ? value : undefined });
          }}>
            <option value="">분포 방식 선택</option>
            <option value="forced">강제분포</option>
            <option value="free">비강제분포</option>
          </select>
        </label>

        {draft.minimum && draft.maximum && !scores.length && (
          <p role="status" className="text-sm text-amber-900">최저 점수와 최고 점수를 정수로 적으세요. 격자는 최저부터 최고까지 2~31열을 표시할 수 있습니다.</p>
        )}
        {scores.length > 0 && draft.distribution && (
          <>
            <div role="region" aria-label="내 연구의 Q분류 격자" tabIndex={0} className="overflow-x-auto rounded-md border border-slate-300 focus-visible:outline-2 focus-visible:outline-blue-700">
              <table className="w-full border-collapse text-center text-sm">
                <thead className="bg-slate-200">
                  <tr>
                    {scores.map((score) => <th key={score} scope="col" className="min-w-16 border-x border-slate-300 p-2">{scoreLabel(score)}</th>)}
                  </tr>
                </thead>
                <tbody>
                  <tr className="bg-white">
                    {scores.map((score) => (
                      <td key={score} className="border border-slate-300 p-1.5">
                        {draft.distribution === "forced" ? (
                          <input aria-label={`${scoreLabel(score)}점 칸 수`} type="number" min={0} step={1} value={draft.slots?.[score] ?? ""}
                            onChange={(event) => save({ ...draft, slots: { ...draft.slots, [score]: event.target.value } })}
                            className="min-h-10 w-full min-w-14 rounded border border-slate-400 px-1 text-center text-base focus-visible:outline-2 focus-visible:outline-blue-700" />
                        ) : "자유"}
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="flex flex-wrap justify-between gap-x-4 gap-y-1 text-sm leading-6 text-slate-700">
              <span className="max-w-full break-words">{scoreLabel(scores[0])} · {draft.leftLabel || "왼쪽 끝 문구"}</span>
              <span className="max-w-full break-words">{scoreLabel(scores[scores.length - 1])} · {draft.rightLabel || "오른쪽 끝 문구"}</span>
            </p>
            <p role="status" className="text-sm leading-6 text-slate-700">
              {draft.distribution === "free" ? "한 점수에 여러 장을 놓거나 열을 비워 둘 수 있습니다." :
                !slotsFilled ? "각 열에 0 이상의 정수로 칸 수를 적으세요." :
                !cardCount || cardCount < 1 ? `칸 수 합계는 ${totalSlots}칸입니다. 진술문 수를 적어 비교하세요.` :
                totalSlots === cardCount ? `칸 수 합계 ${totalSlots}칸이 진술문 ${cardCount}장과 일치합니다.` :
                `칸 수 합계 ${totalSlots}칸과 진술문 ${cardCount}장이 다릅니다. 열별 칸 수를 조정하세요.`}
            </p>
          </>
        )}

        {([ ["rules", "참여자에게 읽어 줄 배치 규칙", 4], ["reason", "분포 방식을 고른 이유", 2], ["pilot", "예비 시행에서 확인할 질문", 2] ] as const).map(([field, label, rows]) => (
          <label key={field} className="block text-sm font-semibold">
            {label}
            <textarea rows={rows} className={inputClass} value={draft[field] ?? ""}
              onChange={(event) => save({ ...draft, [field]: event.target.value })} />
          </label>
        ))}
      </fieldset>
      <p role="status" className="text-sm leading-6 text-slate-600">
        {storageError ? "자동 저장에 실패했습니다. 페이지를 닫기 전에 작성 내용을 복사하세요." : "연구용 격자와 배치 규칙은 이 브라우저에 자동으로 저장됩니다."}
      </p>
    </div>
  );
}
