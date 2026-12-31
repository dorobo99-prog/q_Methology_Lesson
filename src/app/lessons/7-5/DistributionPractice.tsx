"use client";

import { useEffect, useState } from "react";

const storageKey = "q-course:7-5:distribution-practice:v1";
const cards = [
  { id: "01", text: "현장에서 지휘관의 결정이 늦어지면 대원들이 혼란을 겪는다." },
  { id: "02", text: "현장 대원의 위험정보를 충분히 들은 뒤에 진입을 결정해야 한다." },
  { id: "03", text: "긴급한 상황에서는 지휘관의 판단을 우선 따라야 한다." },
  { id: "04", text: "대원은 지휘관의 판단에 위험이 있다고 생각하면 즉시 이의를 제기해야 한다." },
  { id: "05", text: "대원의 피로를 고려해 임무를 교대해야 한다." },
  { id: "06", text: "위험한 임무의 배정 이유를 대원에게 설명해야 한다." },
  { id: "07", text: "출동 뒤에는 지휘 판단의 잘못을 함께 검토해야 한다." },
  { id: "08", text: "다음 출동을 위해 지휘관은 대응방법을 꾸준히 학습해야 한다." },
] as const;

const columns = [
  { score: "-2", label: "−2", capacity: 1 },
  { score: "-1", label: "−1", capacity: 2 },
  { score: "0", label: "0", capacity: 2 },
  { score: "1", label: "+1", capacity: 2 },
  { score: "2", label: "+2", capacity: 1 },
] as const;

const modes = [
  { key: "forced", label: "강제분포" },
  { key: "free", label: "비강제분포" },
] as const;

type CardId = (typeof cards)[number]["id"];
type Score = (typeof columns)[number]["score"];
type Mode = (typeof modes)[number]["key"];
type Arrangement = Partial<Record<CardId, Score>>;
type Practice = Record<Mode, Arrangement> & { reflection: string };

function cardsAt(arrangement: Arrangement, score: Score) {
  return cards.filter(({ id }) => arrangement[id] === score);
}

function restoreArrangement(value: Partial<Record<CardId, unknown>> | undefined, mode: Mode) {
  const arrangement: Arrangement = {};
  for (const { id } of cards) {
    const column = columns.find(({ score }) => score === value?.[id]);
    if (column && (mode === "free" || cardsAt(arrangement, column.score).length < column.capacity)) {
      arrangement[id] = column.score;
    }
  }
  return arrangement;
}

export default function DistributionPractice() {
  const [mode, setMode] = useState<Mode>("forced");
  const [practice, setPractice] = useState<Practice>({ forced: {}, free: {}, reflection: "" });
  const [storageError, setStorageError] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        setPractice({
          forced: restoreArrangement(parsed?.forced, "forced"),
          free: restoreArrangement(parsed?.free, "free"),
          reflection: typeof parsed?.reflection === "string" ? parsed.reflection : "",
        });
      }
    } catch {
      setStorageError(true);
    } finally {
      setReady(true);
    }
  }, []);

  const active = practice[mode];
  const placed = Object.keys(active).length;

  function save(next: Practice) {
    setPractice(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify(next));
      setStorageError(false);
    } catch {
      setStorageError(true);
    }
  }

  function placeCard(id: CardId, value: string) {
    const next = { ...active };
    if (!value) {
      delete next[id];
    } else {
      const column = columns.find(({ score }) => score === value);
      if (!column || (mode === "forced" && active[id] !== value && cardsAt(active, column.score).length >= column.capacity)) return;
      next[id] = column.score;
    }
    save({ ...practice, [mode]: next });
  }

  return (
    <div className="space-y-5 rounded-lg border border-slate-300 bg-slate-50 p-4 sm:p-6">
      <div className="flex flex-wrap gap-2" role="group" aria-label="연습할 분포 방식">
        {modes.map(({ key, label }) => (
          <button key={key} type="button" onClick={() => setMode(key)} aria-pressed={mode === key}
            className="cursor-pointer rounded-md border border-slate-400 bg-white px-3 py-2 text-sm font-semibold focus-visible:outline-2 focus-visible:outline-blue-700 aria-pressed:border-blue-800 aria-pressed:bg-blue-800 aria-pressed:text-white">
            {label} ({Object.keys(practice[key]).length}/{cards.length}장)
          </button>
        ))}
      </div>
      <p className="text-sm leading-6">
        {mode === "forced"
          ? "점수별 칸 수에 맞춰 카드를 놓으세요. 꽉 찬 열의 카드를 바꾸려면 한 장을 ‘미배치’로 돌려 자리를 비우세요."
          : "같은 점수에 여러 장을 놓거나 열을 비워 둘 수 있습니다."}
      </p>
      <ul className="space-y-2" aria-label="현장 지휘 카드">
        {cards.map(({ id, text }) => (
          <li key={id} className="rounded-md border border-slate-300 bg-white">
            <label className="grid gap-2 p-3 text-sm leading-6 sm:grid-cols-[1fr_8rem] sm:items-center">
              <span><span className="mr-2 font-mono font-semibold text-blue-900">{id}</span>{text}</span>
              <select value={active[id] ?? ""} disabled={!ready} onChange={(event) => placeCard(id, event.target.value)}
                className="min-h-10 w-full rounded-md border border-slate-400 bg-white px-2 text-base focus-visible:outline-2 focus-visible:outline-blue-700">
                <option value="">미배치</option>
                {columns.map(({ score, label, capacity }) => {
                  const full = mode === "forced" && active[id] !== score && cardsAt(active, score).length >= capacity;
                  return <option key={score} value={score} disabled={full}>{label}{full ? " (가득 참)" : ""}</option>;
                })}
              </select>
            </label>
          </li>
        ))}
      </ul>

      <table className="w-full table-fixed text-center text-xs leading-5 sm:text-sm">
        <caption className="mb-2 text-left font-semibold">
          {mode === "forced" ? "강제분포" : "비강제분포"} 격자 · <span role="status">{placed}장 배치 / {cards.length}장</span>
        </caption>
        <thead className="bg-slate-200">
          <tr>
            {columns.map(({ score, label, capacity }) => (
              <th key={score} scope="col" className="border border-slate-300 p-1">
                {label}
                {mode === "forced" && <span className="block font-normal">{capacity}칸</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          <tr>
            {columns.map(({ score }) => (
              <td key={score} className="border border-slate-300 bg-white p-1.5 align-top">
                <span className="flex flex-wrap justify-center gap-1">
                  {cardsAt(active, score).map(({ id }) => <span key={id} className="rounded bg-blue-50 px-1 font-mono text-blue-900">{id}</span>)}
                </span>
              </td>
            ))}
          </tr>
        </tbody>
      </table>

      {modes.every(({ key }) => Object.keys(practice[key]).length === cards.length) && (
        <table className="w-full table-fixed border-collapse text-center text-sm leading-6">
          <caption className="mb-2 text-left font-semibold">두 배열 비교</caption>
          <thead className="bg-slate-200">
            <tr>
              <th scope="col" className="border border-slate-300 p-1">카드</th>
              {modes.map(({ key, label }) => <th key={key} scope="col" className="border border-slate-300 p-1">{label}</th>)}
            </tr>
          </thead>
          <tbody>
            {cards.map(({ id }) => (
              <tr key={id} className={practice.forced[id] === practice.free[id] ? "bg-white" : "bg-blue-50 font-semibold"}>
                <th scope="row" className="border border-slate-300 p-1 font-mono">{id}</th>
                {modes.map(({ key }) => (
                  <td key={key} className="border border-slate-300 p-1">{columns.find(({ score }) => score === practice[key][id])?.label}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <label className="block text-sm font-semibold">
        두 배열을 비교한 메모
        <span className="mt-1 block font-normal leading-6 text-slate-600">위치가 달라진 카드와 함께 비교한 카드를 적으세요. 배열이 같았다면 가장 정하기 어려웠던 자리와 이유를 적으세요.</span>
        <textarea rows={3} value={practice.reflection} disabled={!ready} onChange={(event) => save({ ...practice, reflection: event.target.value })}
          className="mt-1 block w-full rounded-md border border-slate-400 bg-white p-2 text-base font-normal leading-6 focus-visible:outline-2 focus-visible:outline-blue-700" />
      </label>
      <p role="status" className="text-sm leading-6 text-slate-600">
        {storageError ? "배열과 메모를 이 브라우저에 저장하지 못했습니다." : "두 배열과 메모는 이 브라우저에 자동으로 저장됩니다."}
      </p>
    </div>
  );
}
