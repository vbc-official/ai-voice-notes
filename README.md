# AI Voice Notes

> **EN:** Turn raw voice transcripts and rambling memos into structured notes, summaries, and tasks | **VI:** Chuyển bản ghi âm thô thành ghi chú có cấu trúc, tóm tắt và đầu việc
> **Target Users / Đối tượng:** Creators, Executives, Students / Nhà sáng tạo, Quản lý, Sinh viên | **Group:** Global Bilingual | **Categories:** `Writing, Documents, Lifestyle`

Turn raw voice transcripts and rambling memos into structured notes, summaries, and tasks. Chuyển bản ghi âm thô thành ghi chú có cấu trúc, tóm tắt và đầu việc.

---

## When to Use / Khi nào sử dụng

- **Rambling voice memos (Ghi chú giọng nói cá nhân):**
- Turn unstructured walking thoughts, brainstorms, or creator ideas into coherent outlines.
- **Meeting & interview transcripts (Bản ghi cuộc họp / phỏng vấn):**
- Distill long multi-speaker transcripts into decisions, insights, and follow-up owners.
- **Lecture & study recordings (Bài giảng & tài liệu học tập):**

## Workflow / Quy trình thực hiện

1. **Denoise & Repair ASR Artifacts (Khử nhiễu & Sửa lỗi nhận diện giọng nói):**
2. **Segment by Topic (Phân tách theo chủ đề):**
3. **Separate Insights, Decisions & Open Questions (Tách Ý chính, Quyết định & Câu hỏi mở):**
4. **Extract Action Items (Trích xuất đầu việc):**
5. **Verify Intent Preservation (Kiểm chứng giữ nguyên ý định):**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-voice-notes/SKILL.md](./skills/ai-voice-notes/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-voice-notes/references/templates.md](./skills/ai-voice-notes/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-voice-notes.git
```

### Antigravity (Plugin)
Copy `ai-voice-notes/` into your plugins directory / Chép thư mục `ai-voice-notes/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-voice-notes\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-voice-notes/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-voice-notes/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-voice-notes/SKILL.md` and bilingual templates in `skills/ai-voice-notes/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Rambling voice memos (Ghi chú giọng nói cá nhân):"*
- *"Turn unstructured walking thoughts, brainstorms, or creator ideas into coherent outlines"*
- *"Meeting & interview transcripts (Bản ghi cuộc họp / phỏng vấn):"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
