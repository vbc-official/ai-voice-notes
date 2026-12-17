#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
