# 🦉 Primary English for Ben

Web học tiếng Anh cho học sinh tiểu học: từ vựng theo chủ đề, ngữ pháp cơ bản và các thì tiếng Anh, có bài tập chấm điểm ngay.

## Giao diện vũ trụ (AstroKids)
- **Bản đồ sao:** mỗi chủ đề từ vựng là một hành tinh, cứ 5 từ là một ngôi sao. Làm xong nhiệm vụ 6 câu thì sao sáng và nối thành chòm sao; 5 hành tinh mở sẵn, sau đó cứ 3 sao mở thêm một hành tinh. 8 hành tinh mới luôn mở.
- **12 chòm sao hoàng đạo:** 12 chủ đề đầu dùng hình chòm sao thật (Bạch Dương, Kim Ngưu…), vị trí sao gần đúng, có giãn nhẹ cho dễ bấm (`js/zodiac.js`).
- **15 chòm sao linh vật tự tạo:** Rồng, Thỏ, Mèo… cho 15 chủ đề còn lại; học càng nhiều, con vật càng hiện rõ (`js/mascots.js`).
- **Linh vật cung hoàng đạo và 4 bạn mới:** 12 linh vật cạnh 12 cung; Vịt Mít (Ngữ pháp), Gấu Tuyết (Các thì), Cún Kẹo (Hội thoại), Bướm Mơ (Kiểm tra). Tất cả là hình tự vẽ (`js/mascots-zodiac.js`).
- **3 mini-game:** Nghe và chạm, Bắn thiên thạch, Nói cùng Bông (mèo phi hành gia). Trả lời chưa đúng thì được thử lại, không bị trừ điểm.
- **3 việc hôm nay:** học 1 bộ thẻ, bay 1 nhiệm vụ, chơi 1 trò thì mở được hộp quà có sticker; sticker dán vào bộ sưu tập.
- **Bụi sao ✨:** đổi màu tàu, mũ, cánh và đồ trong phòng của Bông.
- **Phụ huynh:** khóa bằng phép tính, báo cáo 7 ngày, nhắc nghỉ mắt 15 / 20 phút, tắt âm thanh.
- Mã nguồn: `js/astro.js`, `css/space.css`. Dữ liệu chỉ lưu trên máy (localStorage).

## Nội dung
- **Từ vựng:** 35 chủ đề, 1.780 từ, mỗi chủ đề 50 từ (Trường học, Giao thông & Địa điểm, Hoạt động hằng ngày 60 từ), gồm từ cơ bản và từ nâng cao. Chia 4 nhóm: Mới lạ (vũ trụ, sinh vật biển, cổ tích, lễ hội, công nghệ, môi trường, quốc gia, nấu ăn), Cơ bản, Danh từ, Tính từ. Mỗi từ có phiên âm, nghĩa, hình và câu ví dụ.
  - **Flashcard:** học theo bộ 10 thẻ, vuốt phải là "Nhớ rồi", vuốt trái là "Chưa nhớ"; thẻ chưa nhớ quay lại cho tới khi nhớ hết (`js/learn.js`).
  - **Trò chơi:** Nghe và chọn, Nhìn hình, Lật thẻ trí nhớ, Đua tên lửa 60 giây, Chọn nghĩa, Ghép cặp, Đánh vần, Gõ từ.
  - **Dùng từ trong câu:** Dịch 5 + 5 (5 câu Anh–Việt, 5 câu Việt–Anh, mỗi lần câu khác), Ghép câu, Tự đặt câu.
  - Dữ liệu từ nâng cao, chủ đề mới và câu mẫu: `js/data-vocab-3.js`.
- **Ngữ pháp cơ bản:** 21 bài (a/an, số nhiều, some/any/many/much/a few/a little, to be, đại từ, this/that, there is/are, have/has, can, giới từ chỉ vị trí (có near), giới từ chỉ thời gian (in, on, at, before, after, from…to, until, for), từ để hỏi, câu hỏi Wh- nâng cao (which, whose, how often…), How long / How far, đặt câu hỏi, trả lời câu hỏi, like + V-ing & câu mệnh lệnh, so sánh tổng hợp, so sánh hơn, so sánh nhất, bảng 62 tính từ mẫu), mỗi bài 24–62 câu chia 3 đề.
- **Các thì:** 12 thì + "be going to" (5 thì cơ bản cho tiểu học, 8 thì nâng cao), bảng tổng hợp, 47 động từ bất quy tắc. Tổng 782 câu bài tập ngữ pháp và các thì.
- **⌨️ Gõ đáp án:** mỗi bài ngữ pháp và mỗi thì có chế độ tự gõ (không có lựa chọn sẵn); chấp nhận cả dạng viết tắt và viết đầy đủ (don't = do not).
- **🧱 Ghép câu:** mỗi bài ngữ pháp và mỗi thì có chế độ sắp xếp từ bị xáo trộn thành câu đúng (tự tạo từ câu ví dụ và bài tập, hơn 800 câu), kèm trang Ghép câu tổng hợp.
- **Đề ôn HK1 – Tiếng Anh 6:** 4 đề ôn tập (36 câu/đề, bỏ phần nghe) gồm phát âm, trọng âm, biển báo, điền đoạn văn, đọc hiểu, dạng từ, từ điển, viết lại câu; có giải thích từng câu (`js/data-hk1-6.js`).
- **💬 Hội thoại & Luyện dịch:** 16 hội thoại (128 câu thoại) có Nghe cả đoạn, Shadowing, Đóng vai, Ghi âm giọng mình, ẩn tiếng Anh / tiếng Việt, chỉnh tốc độ và 3 dạng bài tập; 12 đề dịch Việt–Anh, Anh–Việt (100 câu, 4 đoạn văn) (`js/data-dialogues.js`, `js/talk.js`).
- **Kiểm tra tổng hợp**, chấm sao ⭐, lưu tiến độ trên máy (localStorage), đếm số ngày đã học.

## Sửa nội dung
- Từ vựng: `js/data-vocab.js`, `js/data-vocab-2.js` (danh từ, tính từ theo chủ đề) (mỗi dòng: `từ|phiên âm|nghĩa|emoji|ghi chú`)
- Ngữ pháp: `js/data-grammar.js` (Đề 1), `js/data-extra-grammar.js` (Đề 2, 3), `js/data-grammar-2.js` (lượng từ, Wh- nâng cao), `js/data-compare.js` (so sánh hơn, so sánh nhất), `js/data-questions.js` (How long / How far, đặt câu hỏi, trả lời câu hỏi)
- Các thì & động từ bất quy tắc: `js/data-tenses.js` (Đề 1), `js/data-extra-tenses.js` (Đề 2, 3)

Web tĩnh, không cần cài đặt: mở `index.html` qua một máy chủ web bất kỳ hoặc GitHub Pages.
