export const instructionStorageKey = "q-course:7-4:instruction:v1";

const instructionFields = ["experience", "instruction", "procedure", "leftLabel", "rightLabel", "pilot"] as const;

export type InstructionDraft = Partial<Record<(typeof instructionFields)[number], string>>;

export function readInstructionDraft(): InstructionDraft {
  const saved = localStorage.getItem(instructionStorageKey);
  if (!saved) return {};

  const parsed = JSON.parse(saved);
  return Object.fromEntries(instructionFields.flatMap((key) =>
    typeof parsed?.[key] === "string" ? [[key, parsed[key]]] : [],
  ));
}
