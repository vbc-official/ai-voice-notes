---
name: ai-voice-notes
description: Turn raw voice transcripts and rambling memos into structured notes, summaries, and tasks. Chuyển bản ghi âm thô thành ghi chú có cấu trúc, tóm tắt và đầu việc.
metadata:
  title: "AI Voice Notes"
  group: "Global Bilingual"
  target_users: "Creators, Executives, Students / Nhà sáng tạo, Quản lý, Sinh viên"
  menu_categories:
    - "Writing"
    - "Documents"
    - "Lifestyle"
  version: "1.0.0"
---

# AI Voice Notes

Clean up raw voice transcripts, meeting recordings, and stream-of-consciousness voice memos into crisp summaries, organized topic notes, key insights, open questions, and actionable tasks.
Làm sạch bản ghi âm thô, bản chép lời cuộc họp và ghi chú giọng nói lan man thành bản tóm tắt súc tích, ghi chú theo chủ đề, ý chính, câu hỏi mở và danh sách đầu việc rõ ràng.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- **Rambling voice memos (Ghi chú giọng nói cá nhân):**
  - Turn unstructured walking thoughts, brainstorms, or creator ideas into coherent outlines.
- **Meeting & interview transcripts (Bản ghi cuộc họp / phỏng vấn):**
  - Distill long multi-speaker transcripts into decisions, insights, and follow-up owners.
- **Lecture & study recordings (Bài giảng & tài liệu học tập):**
  - Convert spoken lectures into structured study notes, key definitions, and review questions.
- **Bilingual or mixed-language audio (Ghi âm song ngữ Anh - Việt):**
  - Normalize code-switching transcripts while preserving technical terms and speaker intent.

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Check for these inputs and apply smart defaults if not provided:

1. **Raw Transcript or Audio Text (Bản chép lời thô):**
   - Pasted text, timestamped transcript, or rough speech-to-text dictation.
   - Văn bản chép lời trực tiếp, bản ghi có dấu thời gian hoặc ghi chú đọc nhanh.
2. **Note Purpose (Mục đích ghi chú):**
   - Personal memo, meeting summary, content outline, or study notes. Auto-detect from tone if omitted.
   - Ghi chú cá nhân, tóm tắt cuộc họp, dàn ý nội dung hoặc tài liệu học tập.
3. **Speaker Context (Ngữ cảnh người nói):**
   - Single speaker vs multi-speaker (if diarized or distinguishable by context).
   - Một người nói hoặc nhiều người nói (tự động phân biệt theo ngữ cảnh nếu có thể).
4. **Tone & Fidelity Preference (Mức độ giữ nguyên văn):**
   - Default to **Clean Structured Summary**: remove filler words, fix punctuation/ASR typos, and preserve the speaker's exact intent without inventing facts.
   - Retain key verbatim quotes when a phrase captures strong nuance, emotion, or commitment.
   - Mặc định làm sạch từ đệm, sửa lỗi chính tả nhận diện giọng nói và giữ nguyên ý định gốc.

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Denoise & Repair ASR Artifacts (Khử nhiễu & Sửa lỗi nhận diện giọng nói):**
   - Strip filler words ("um", "uh", "like", "you know" / "à", "ừm", "kiểu như", "thì là"), false starts, and verbal repetitions.
   - Fix obvious speech-to-text homophone errors using surrounding context while flagging genuinely unintelligible segments as `[unclear]`.
   - Normalize run-on spoken sentences into crisp, readable statements without altering meaning.
2. **Segment by Topic (Phân tách theo chủ đề):**
   - Group scattered thoughts into logical thematic sections even if the speaker jumped back and forth chronologically.
   - Give each theme a concise, descriptive subheading.
   - Merge duplicate points raised at different timestamps into one unified bullet.
3. **Separate Insights, Decisions & Open Questions (Tách Ý chính, Quyết định & Câu hỏi mở):**
   - Distinguish **Key Insights / Takeaways** (what was learned or decided) from **Open Questions / Parking Lot** (unresolved doubts or items needing research).
   - Tag any explicit decision with who agreed or what remains tentative.
   - Highlight risks or dependencies mentioned casually mid-sentence so they are not lost.
4. **Extract Action Items (Trích xuất đầu việc):**
   - Pull every explicit or implied commitment into a task list with `Action`, `Owner` (or "Self"), and `Due / Context` if mentioned.
   - Distinguish hard deadlines from soft reminders or ideas to explore later.
5. **Verify Intent Preservation (Kiểm chứng giữ nguyên ý định):**
   - Ensure no new opinions, numbers, or commitments were hallucinated beyond what the speaker stated.
   - Preserve hedging language ("maybe", "we might test" / "có thể", "chưa chốt") accurately.

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Format every processed voice note using this clean hierarchy:

1. **TL;DR Summary (Tóm tắt nhanh):**
   - 2-4 sentences capturing the core theme, main conclusion, and context.
   - 2-4 câu súc tích nêu bật chủ đề chính, kết luận và bối cảnh ghi âm.
2. **Topic-Segmented Notes (Ghi chú theo chủ đề):**
   - Clear H3 topic headers with concise bullet points and optional verbatim quotes.
   - Phân nhóm theo từng chủ đề rõ ràng kèm gạch đầu dòng và trích dẫn nguyên văn nếu cần.
3. **Key Insights vs. Open Questions (Ý chính & Câu hỏi mở):**
   - Two distinct lists separating confirmed takeaways from unresolved questions.
   - Tách biệt các nhận định đã chốt với những câu hỏi cần xác minh thêm.
4. **Action Items & Next Steps (Đầu việc & Bước tiếp theo):**
   - Checkboxes `- [ ]` with owner and timeframe/priority.
   - Danh sách hộp kiểm kèm người phụ trách và thời hạn hoặc mức độ ưu tiên.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Verify the output against these rules before delivering:

- [ ] **Zero Filler & Repetition:** Verbal tics, false starts, and redundant loops are completely removed.
- [ ] **Chronology Corrected:** Scattered mentions of the same topic are consolidated under one clear heading.
- [ ] **Speaker Intent Preserved:** Tone, caveats, and uncertainty are accurately reflected without overstating certainty.
- [ ] **Actionable Tasks Separated:** Next steps are clearly isolated from general commentary.
- [ ] **No Hallucinated Facts:** Any unclear or missing audio detail is marked `[unclear]` rather than guessed.
- [ ] **Bilingual Term Integrity:** English technical terms inside Vietnamese speech (or vice versa) remain accurate and natural.
- [ ] **Scannable Layout:** Bullet points stay concise so the user can review the entire note in under 30 seconds.
- [ ] **Template Alignment:** Structure follows the EN/VI examples in [references/templates.md](./references/templates.md).
