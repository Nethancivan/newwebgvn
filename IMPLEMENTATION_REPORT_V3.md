# Báo cáo cập nhật GOVIETNAMEZE V3

## Phạm vi và nguồn đối chiếu

Đã cập nhật mã nguồn Next.js App Router, React và TypeScript trên nhánh `main`. Bản đối chiếu trước chỉnh sửa là website Vercel đang công khai. Nội dung công khai được lấy từ đặc tả V3 và bản hiện hữu. Ba trang FIX hướng dẫn thay Hero, chuyển dải logo sang tự chạy và bỏ biểu mẫu liên hệ. [Bản Vercel làm mốc](https://newwebgvn.vercel.app/)

- Hero và header dùng nền `#101010`. Dòng cuối headline dùng `#8065FF`, đạt tỷ lệ tương phản 4,73:1 trên nền đen của Hero. Logo chính thức đặt ở header. Hai CTA vẫn dẫn tới dự án và liên hệ.
- About bổ sung Tầm nhìn và Sứ mệnh ngay trước Expertise. Desktop dùng hai cột có đường phân cách, mobile xếp dọc. Expertise giữ đủ ba trụ cột và 12 dịch vụ. Mobile hiển thị mô tả ngay dưới tên dịch vụ và dùng disclosure để đọc đầu ra tham khảo.
- Selected Works chỉ có Dân Chơi Dân Ca và Gõ Chầu Thiên Hội. Ảnh có chuyển động reveal và hover tối đa 1,02×. About, Expertise, thông tin dự án và Approach dùng chung thông số chuyển động, kích hoạt một lần khi vào khung nhìn.
- Clients & Partners dùng 19 logo hiện có. Hai hàng tự chạy khi dải logo vào khung nhìn, có điều khiển pause/play dạng nút nhỏ. Hover hoặc focus tạm dừng chuyển động. Chế độ giảm chuyển động hiển thị lưới tĩnh.
- Contact dùng bố cục tiêu đề và nội dung dẫn bên trái, hai liên kết `mailto:` và `tel:` bên phải. Mobile xếp một cột. Cụm liên hệ dùng lại gradient thương hiệu. Nhãn navigation chuyển sang tiếng Việt và title SEO cập nhật theo bản Word V3.

## DitherVeil và tải ảnh

Tệp nguồn `a0e944dd-2229-40ad-9067-57f5324cfa26.png` là PNG RGBA 1024 × 1536 px. Ba bản WebP trong `public/assets/brand/` giữ kênh alpha, khung hình và tỷ lệ 2:3. `srcset` chọn ảnh theo kích thước và mật độ điểm ảnh.

| Chiều rộng | Kích thước | Dung lượng |
| --- | --- | ---: |
| 480 px | 480 × 720 | 89 kB |
| 640 px | 640 × 960 | 151 kB |
| 1024 px | 1024 × 1536 | 321 kB |

Canvas 2D tạo mẫu Floyd–Steinberg hai màu `#120F17` và `#F4F1EA` với ô khoảng 4 px và contrast 1,4. Mẫu được lưu lại theo kích thước hiển thị và nguồn ảnh đang chọn. Khi rê chuột, một mặt nạ mềm bán kính 195 px trên desktop mở vùng màu gốc. Click tạo thêm vùng mở rộng rồi mờ dần. Hiệu ứng trở về mẫu hai màu khoảng một giây sau khi con trỏ rời ảnh. Mobile dùng bán kính tối đa 125 px và cho phép thao tác cuộn dọc.

Canvas giới hạn DPR ở 1,5 và chờ ảnh giải mã bất đồng bộ trước khi tạo mẫu. Mỗi frame tương tác chỉ ghép ảnh gốc với mẫu đã tính sẵn. Vòng vẽ nghỉ khi hình đứng yên, ngoài viewport hoặc khi tab ẩn. Ảnh WebP được render sẵn trong HTML và hiển thị ở chế độ giảm chuyển động, khi JavaScript bị tắt hoặc khi Canvas không sẵn sàng. DitherVeil dùng API trình duyệt và không thêm dependency.

## Kiểm thử bản dựng

- `npm run lint`, `npm run typecheck` và `npm run build` hoàn tất thành công.
- Chrome kiểm tra chín chiều rộng từ 320 đến 1920 px. Kiểm tra kích thước Hero, tỷ lệ ảnh, màu nền và màu chữ, 12 dịch vụ, hai dự án, 19 logo, hai liên kết liên hệ và các đích anchor. Không phát hiện ảnh lỗi, tràn ngang, lỗi JavaScript hoặc cảnh báo hydration.
- Đã kiểm tra Canvas ở trạng thái mặc định, khi rê chuột, khi click và sau khi rời ảnh. Cuộn bằng cử chỉ cảm ứng qua Hero hoạt động. Ảnh thay thế hiển thị khi bật giảm chuyển động, khi tắt JavaScript và khi Canvas không hỗ trợ.
- Đã kiểm tra menu bàn phím, Escape, chuyển focus khi chọn liên kết, cả 12 accordion, điểm nối dải logo và trạng thái tạm dừng bằng chuột hoặc bàn phím. Đối chiếu dữ liệu với `HEAD` cũ xác nhận nội dung Hero, dịch vụ, dự án, quy trình, pháp nhân và danh sách logo khớp bản trước.
- Axe ở 390 và 1440 px ghi nhận 0 vi phạm và 29 quy tắc đạt trong tập kiểm tra WCAG được chọn. Mỗi viewport có bảy phần tử nền gradient cần xem tương phản thủ công. Đã đối chiếu màu chữ trên nền tím sáng nhất của Contact và kiểm tra trực quan các liên kết.

## So sánh Lighthouse

Lighthouse 13.8.0 và Chrome 158, đo ngày 11/12/2026. Cấu hình desktop và mobile mô phỏng đều được đo trên trang trước chỉnh sửa và bản preview V3. Bản trước chạy trên Vercel, bản V3 chạy trên loopback. Kết quả gồm ảnh hưởng của hai môi trường phục vụ và dao động giữa các lượt đo.

| Bản dựng | Cấu hình | Performance | Accessibility | Best Practices | SEO | LCP | TBT | CLS |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Trước, Vercel | Desktop | 100 | 100 | 77 | 100 | 0,5 s | 0 ms | 0 |
| V3, preview | Desktop | 100 | 100 | 100 | 100 | 0,6 s | 0 ms | 0,001 |
| Trước, Vercel | Mobile | 94 | 100 | 77 | 100 | 3,0 s | 100 ms | 0 |
| V3, preview | Mobile | 96 | 100 | 100 | 100 | 2,7 s | 40 ms | 0 |

Chrome chọn ảnh Hero 480 px trong lượt đo cuối. Trước khi thêm cổng giải mã bất đồng bộ, lượt đo thử V3 trên loopback ghi Performance mobile 92 và TBT 220 ms. Lượt đo cuối ghi 96 và 40 ms. Đây là số đo toàn trang, gồm tải ảnh, JavaScript và render.

## Ảnh bàn giao

- Ảnh toàn trang desktop 1440 px của bản Vercel trước chỉnh sửa. [Desktop trước](./screenshots/v3-desktop-before.png)
- Ảnh toàn trang của bản V3 chạy bằng `next start`. [Desktop sau](./screenshots/v3-desktop-after.png) · [Mobile](./screenshots/v3-mobile.png)

## Trạng thái phát hành

Nhánh làm việc là `main`, với `origin` trỏ tới repository `Nethancivan/newwebgvn`. Tệp Word V2 đã bị xóa trong working tree trước khi cập nhật. Tệp Word V3 và PNG nguồn nằm ngoài phạm vi commit mã nguồn. Phiên bản V3 được kiểm thử trên preview cục bộ. Bản Vercel vẫn dùng phiên bản đang công khai trước cập nhật.

Apple Touch Icon tiếp tục sử dụng logo chính thức. Bộ tài nguyên hiện có chưa có biểu tượng chính thức dành riêng cho favicon 16 và 32 px. Route favicon hiện tại phản hồi 204 như bản trước.
