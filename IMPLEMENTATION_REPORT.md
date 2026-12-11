# Báo cáo triển khai GOVIETNAMEZE

## Kiểm kê ban đầu

Thư mục ban đầu chứa tài liệu đặc tả, guideline, bộ font, logo GVN, logo đối tác và ảnh dự án. Git và ứng dụng web chưa được khởi tạo trong thư mục này. Dự án được xây dựng mới bằng Next.js 16.5.1 App Router, React 19, TypeScript, CSS và npm. Trang chủ tạo HTML trong bước build và tái tạo theo ngày khi có lượt truy cập, bao gồm cập nhật năm copyright.

Đã đọc toàn bộ nội dung Word, gồm các bảng và chỉ dẫn kỹ thuật. Bản triển khai sử dụng phần nội dung công khai trong Word, kết hợp yêu cầu trực tiếp của GVN về tên mục điều hướng, tiêu đề SEO, biểu mẫu, ID section và cách áp dụng logo. Ghi chú triển khai của Word và tài liệu nhận diện chỉ dùng trong quá trình phát triển.

## Thiết kế và nội dung

- Hero dùng tông đen chuyển sang tím xanh `#3406F6`, wordmark chính thức cỡ lớn và ảnh thực địa. Bố cục chuyển giữa mảng ảnh, kiểu chữ lớn và khoảng trắng để dẫn người đọc qua các section.
- Bricolage Grotesque và Open Sans lấy từ bộ font được cung cấp tại chỗ, với kiểu chữ co giãn theo viewport.
- Bảy section theo thứ tự Hero, About, Expertise, Selected Works, Approach, Clients & Partners và Contact, cùng header và footer dùng logo thật. Dữ liệu dịch vụ, dự án và pháp nhân được quản lý trong `content/site.ts`.
- Expertise dùng ba nhóm gồm bốn dòng dịch vụ. Tất cả 12 tên dịch vụ đều thấy ngay. Mở từng dòng để đọc mô tả và đầu ra tham khảo.
- Selected Works sử dụng nội dung Word và ảnh được cung cấp cho Dân Chơi Dân Ca (2026) và Gõ Chầu Thiên Hội (2025–2026). Trang trình bày tóm tắt và vai trò GVN ngay cạnh ảnh.
- Clients & Partners trình bày logo nguyên tỷ lệ và giữ màu gốc trong một nhóm chung. Dải chuyển động có điều khiển tạm dừng và hỗ trợ chế độ giảm chuyển động.

## Tài nguyên và cấu hình SEO

Tài nguyên dùng trên web được sao chép hoặc xuất bản tối ưu từ nguồn vào `public/assets/`. Các tệp nguồn nằm tại thư mục tài nguyên ban đầu.

Đã kiểm kê 46 tệp hình, gồm một logo GVN, 19 logo đối tác, 25 ảnh tư liệu và dự án, một ảnh tham chiếu 375 × 750. Các ảnh tư liệu và dự án là JPEG với cạnh dài từ 1.350 đến 7.008 px. Hai bộ thư mục font trong nguồn chứa tổng cộng 286 tệp TTF. Mã frontend chỉ tham chiếu đến tài nguyên được dùng trên website qua URL tương đối theo origin.

| Tài nguyên | Nguồn và xử lý |
| --- | --- |
| Nhận diện | `GVN_RE-BRANDING.pdf`, 29 trang. Đối chiếu hệ màu ở trang 14 và ngôn ngữ đồ họa phát triển từ hình mái ở các trang 22–27. Họa tiết dùng ở About được xuất từ ảnh gốc trong bản trình chiếu nhận diện. |
| Logo GVN | `LOGO GVN/1 - Copy.png`, 2880 × 1620, nền trong suốt. Bản WebP lossless lược bỏ lề trong suốt và giữ nguyên phần hình logo. |
| Logo khách hàng và đối tác | Kiểm tra đủ 19 tệp JPEG, PNG và WebP trong `LOGO Đối tác`, với cạnh dài 200–4.500 px. Dùng cả 19 logo dưới dạng WebP. Các cặp tệp mang số 15 và 16 là những nhận diện riêng. Hai dải chạy ngược chiều và chuyển thành lưới trong chế độ giảm chuyển động. |
| Ảnh Hero và About | `Ảnh hầu/LOG00743 - Copy.jpg` và `Ảnh hầu/LOG09646 - Copy.JPG`. Mỗi ảnh có hai kích thước phục vụ các viewport khác nhau. |
| Ảnh dự án | `913214717_1826531945277703_2328079434619841215_n.jpg` trong Dân Chơi Dân Ca và `657606921_122117985159184467_393079388310819290_n.jpg` trong Gõ Chầu Thiên Hội. Mỗi ảnh có hai kích thước. |
| Chia sẻ mạng xã hội | Ảnh 1200 × 630 tạo từ logo chính thức, ảnh Hero và thông điệp thương hiệu đã cung cấp. |
| Font | Bricolage Grotesque 72pt Semibold và Open Sans Variable dạng WOFF2. Giấy phép OFL đi kèm tệp font. |

Trang dùng cấu trúc ngữ nghĩa, `lang="vi"`, metadata SEO tiếng Việt, Open Graph, ảnh chia sẻ và Organization JSON-LD. `/robots.txt` có sẵn. Canonical, sitemap và URL tổ chức dùng `SITE_URL` khi đã có origin production.

## Điều chỉnh từ tài liệu Word

- ID của Clients & Partners là `partners`, nhãn điều hướng dùng About, Expertise, Works, Contact và meta title dùng “GOVIETNAMEZE | Di sản, Công nghệ & Sáng tạo” theo yêu cầu trực tiếp.
- Danh sách dịch vụ đánh số 01–12 và tên nhóm dùng hệ ba trụ cột. Các mô tả và đầu ra tham khảo lấy nguyên văn từ Word.
- Biểu mẫu chứa ba nhóm lĩnh vực và 12 dịch vụ. Website dùng email làm kênh tiếp nhận chính. Biểu mẫu kiểm tra dữ liệu tại trình duyệt, chuẩn bị nội dung email và chuyển người dùng sang trình soạn thư. Trạng thái trên giao diện phản ánh bước chuẩn bị hoặc chuyển giao, còn xác nhận gửi do ứng dụng email xử lý.
- Copyright cập nhật năm tự động. Các mục case study, mạng xã hội và chính sách chỉ xuất hiện khi có URL tương ứng đã xác nhận.

## Tài nguyên và thông tin cần xác nhận

- Origin production dùng để kích hoạt canonical, sitemap và URL tuyệt đối trong metadata.
- Backend hoặc dịch vụ email nếu GVN cần gửi trực tiếp từ website và nhận trạng thái giao thư trên giao diện.
- Biểu tượng GVN dạng vuông hoặc logo mark chính thức cho favicon nhỏ ở kích thước 16 và 32 px. Apple Touch Icon dùng wordmark ngang trên nền có lề. Yêu cầu tự động của trình duyệt tới `/favicon.ico` trả HTTP 204 trong lúc chờ biểu tượng.
- Quyền công bố ảnh thực địa, ảnh hai dự án, quyền dùng logo đối tác và thông tin ghi công khi có yêu cầu từ chủ sở hữu.
- Tên chính thức của hai logo nguồn `4.png` và `5.jpg`. Alt text hiện dùng dòng chữ nhìn thấy của logo đầu và mô tả hình ảnh của logo sau. Các logo cùng dùng nhãn nhóm Clients & Partners.
- Phạm vi công bố vai trò GVN tại hai dự án và phạm vi chuyên môn của dịch vụ hỗ trợ rà soát pháp lý, theo ghi chú bàn giao của Word.
- URL case study, mạng xã hội, chính sách bảo mật và điều khoản khi GVN có trang đã duyệt.

## Kiểm thử dữ liệu

- So sánh dữ liệu nguồn với Word bằng mã kiểm tra. Cả 12 đầu ra tham khảo trùng nguyên văn.
- Kiểm tra bằng Node.js xác nhận ba nhóm × bốn dịch vụ, ID dịch vụ duy nhất, thứ tự 01–12, hai dự án, bốn đích điều hướng và ba bước làm việc.
- Build với một origin thử nghiệm xác nhận canonical, Open Graph image, Organization JSON-LD, robots và sitemap khớp origin. Bản bàn giao được build lại với cấu hình mặc định, chưa đặt `SITE_URL`.

## Kiểm thử bản production

- `npm run lint`, `npm run typecheck` và `npm run build` đều chạy thành công.
- Chrome với Playwright kiểm tra ở 1920, 1440, 1280, 1024, 768, 430, 390, 375 và 320 px. Không phát hiện tràn ngang, đích điều hướng nội trang bị thiếu, ảnh hỏng hoặc lỗi và cảnh báo JavaScript. Đã kiểm tra trực quan ảnh toàn trang ở 1440 và 390 px.
- Kiểm tra thao tác bằng bàn phím với menu, Escape và trả focus, cả 12 accordion, công tắc dải logo và reduced motion. Kiểm tra trạng thái viền focus của sáu điều khiển và kiểm tra thêm Hero và accordion khi JavaScript bị tắt.
- Biểu mẫu chặn dữ liệu thiếu hoặc email sai định dạng. Đã kiểm tra URL `mailto` với nội dung tiếng Việt đã điền. Kết quả xác nhận bước chuẩn bị email, còn giao thư phụ thuộc ứng dụng email của người dùng.
- Axe ghi nhận 0 vi phạm trên desktop và mobile, với 33 quy tắc đạt ở mỗi chế độ. Các màu chữ Hero và Contact được đối chiếu riêng với mốc tím sáng `#3406F6`. Tỷ lệ thấp nhất trong các màu chữ sử dụng trên nền này là 5,46:1. Đây là kiểm thử tự động và đối chiếu màu, chưa phải đánh giá WCAG toàn diện.
- Ảnh chụp toàn trang [desktop](./screenshots/desktop.png) và [mobile](./screenshots/mobile.png).

### Lighthouse

Đo ngày 11/12/2026 qua Lighthouse 13.8.0 trên Chrome headless, trỏ vào `next start` qua loopback. Mỗi cấu hình được đo một lần ở lượt kiểm thử cuối.

| Cấu hình | Performance | Accessibility | Best Practices | SEO | LCP | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Desktop | 100 | 100 | 100 | 100 | 0,5 s | 0 |
| Mobile mô phỏng | 92 | 100 | 100 | 100 | 3,3 s | 0 |
