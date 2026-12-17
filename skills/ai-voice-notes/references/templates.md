# Voice Notes Processing Templates

## 1. English Example: Founder Rambling Voice Memo -> Structured Plan

### Raw Transcript Snippet (Input)
> "Uh okay so I was thinking about the Q1 onboarding flow, right? Like right now users sign up and they kind of drop off at step three because, um, we ask for billing info too early. Maybe we should move the card step after they create their first project? Oh and remind me to ask Linh if the analytics funnel is tracking step three properly, I think the event name changed last week. Also, uh, we definitely need a short 60-second walkthrough video on the welcome screen."

### Processed Output

#### TL;DR Summary
The Q1 onboarding flow is experiencing drop-off at step three due to early billing prompts. The proposed fix is to defer credit card collection until after first-project creation, add a 60-second welcome walkthrough video, and verify funnel event tracking.

#### Topic-Segmented Notes
- **Onboarding Funnel Optimization**
  - Current bottleneck: requesting billing info at step three causes early user drop-off.
  - Proposed change: move the payment/card step after the user creates their first project.
- **Activation Content**
  - Add a 60-second product walkthrough video directly on the welcome screen.
- **Analytics & Tracking**
  - Potential discrepancy in step-three funnel data due to a recent event-name change.

#### Key Insights vs. Open Questions
- **Key Insights:**
  - Deferring payment friction until after initial value ("first project created") should improve completion.
- **Open Questions:**
  - Is the step-three analytics event currently firing under the old or new name?

#### Action Items & Next Steps
- [ ] **Owner: Self** - Draft updated onboarding wireframe moving billing after first project creation.
- [ ] **Owner: Self -> Ask Linh** - Confirm whether step-three funnel tracking reflects last week's event rename.
- [ ] **Owner: Product / Marketing** - Scope and record a 60-second welcome walkthrough video.

---

## 2. Vietnamese Example: Bản ghi âm họp nhanh -> Ghi chú & Đầu việc

### Bản chép lời thô (Đầu vào)
> "À ừm mọi người ơi, tuần sau mình chạy thử nghiệm tính năng xuất báo cáo mới nhé. Kiểu như hôm qua bên kỹ thuật báo là API ổn rồi, nhưng mà phần giao diện trên điện thoại hình như vẫn bị tràn chữ ở bảng số liệu á. Thì Minh kiểm tra lại giúp anh phần CSS bảng đó trước thứ Tư nha. À còn vụ khách hàng doanh nghiệp hỏi gói năm, chắc mình chưa chốt giá vội, để thứ Năm họp với chị Lan rồi quyết định luôn."

### Kết quả chuẩn hóa

#### Tóm tắt nhanh (TL;DR)
Nhóm sẽ chạy thử nghiệm tính năng xuất báo cáo mới vào tuần sau sau khi xử lý lỗi tràn chữ trên giao diện di động. Riêng bảng giá gói năm cho khách hàng doanh nghiệp sẽ được chốt trong cuộc họp thứ Năm.

#### Ghi chú theo chủ đề
- **Triển khai tính năng xuất báo cáo**
  - API phía backend đã sẵn sàng để thử nghiệm vào tuần sau.
  - Lỗi tồn đọng: bảng số liệu bị tràn chữ khi hiển thị trên màn hình điện thoại.
- **Chính sách giá khách hàng doanh nghiệp**
  - Tạm hoãn chốt giá gói năm để thống nhất thêm với quản lý.

#### Ý chính & Câu hỏi mở
- **Ý chính:**
  - Hạ tầng API đã đạt trạng thái ổn định để mở thử nghiệm nội bộ/nhóm nhỏ.
  - Giao diện di động cần được sửa lỗi hiển thị bảng trước khi mở rộng thử nghiệm.
- **Câu hỏi mở:**
  - Mức giá cụ thể cho gói năm doanh nghiệp là bao nhiêu? (Chờ quyết định từ buổi họp thứ Năm).

#### Đầu việc & Bước tiếp theo
- [ ] **Phụ trách: Minh** - Sửa lỗi tràn chữ CSS ở bảng số liệu trên giao diện di động (Hạn: trước thứ Tư).
- [ ] **Phụ trách: Cả nhóm & Chị Lan** - Họp chốt chính sách giá gói năm cho khách hàng doanh nghiệp (Lịch: thứ Năm).
