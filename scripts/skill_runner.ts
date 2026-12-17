import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-voice-notes",
  "title": "AI Voice Notes - Turn raw voice transcripts and rambling memos into structured notes, summaries, and tasks | Chuyển bản ghi âm thô thành ghi chú có cấu trúc, tóm tắt và đầu việc",
  "description": "Turn raw voice transcripts and rambling memos into structured notes, summaries, and tasks. Chuyển bản ghi âm thô thành ghi chú có cấu trúc, tóm tắt và đầu việc. Target: Creators, Executives, Students / Nhà sáng tạo, Quản lý, Sinh viên.",
  "prompts": [
    "Rambling voice memos (Ghi chú giọng nói cá nhân):",
    "Turn unstructured walking thoughts, brainstorms, or creator ideas into coherent outlines",
    "Meeting & interview transcripts (Bản ghi cuộc họp / phỏng vấn):"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

export function formatPromptChecklist(): string {
  return SKILL_SPEC.prompts.map((p, i) => `${i + 1}. [ ] ${p}`).join("\n");
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
