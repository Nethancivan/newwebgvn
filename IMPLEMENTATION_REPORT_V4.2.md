# GOVIETNAMEZE · Báo cáo triển khai V4.2

Kiểm thử ngày 15/12/2026 trên `main`, từ bản nền `c8bc2e0`. Nguồn đối chiếu là `GVN_Landing_Page_Codex_Spec_V3_Tong_Hop_V4.2.docx`, `GVN_Master_Prompt_Codex_V4.2.md`, mã nguồn hiện tại và tài nguyên thương hiệu gốc. Commit triển khai được ghi ở mục phát hành.

## Phạm vi thay đổi

| Hạng mục | Triển khai | Tệp chính |
| --- | --- | --- |
| Website song ngữ | `/` dùng tiếng Việt và `/en` dùng tiếng Anh ngay trong HTML. Hai trang chia sẻ thành phần hiển thị và dữ liệu dịch vụ, dự án, đối tác. Bộ chuyển VIE – ENG đánh dấu trang hiện tại và giữ anchor hợp lệ khi chuyển ngôn ngữ. | `app/(vi)/`, `app/(english)/`, `components/landing-page.tsx`, `components/layout/`, `content/en.ts`, `content/i18n.ts` |
| Nội dung | Hero, Giới thiệu, Tầm nhìn và Sứ mệnh, ba trụ cột và 12 dịch vụ, hai dự án, quy trình ba bước, Leadership, 19 logo đối tác, Liên hệ trực tiếp và footer pháp nhân. CTA, alt text và nhãn trợ năng theo ngôn ngữ của tuyến trang. | `components/sections/`, `content/site.ts`, `content/i18n.ts` |
| Leadership | Ba ảnh chính thức từ `BOD/`, theo thứ tự ThS. Hoàng Phương Thảo, Văn Hồng Thiên, Bùi Thị Ngọc Thoa. Ảnh WebP 480 × 640 và 900 × 1200, tải khi cần. CSS subgrid căn ảnh, tên, chức danh, đường kẻ và khối trích dẫn, có bố cục một cột trên mobile. | `components/sections/leadership.tsx`, `components/sections/leadership.module.css`, `components/ui/section-motion.tsx`, `content/leadership.ts`, `public/assets/leadership/` |
| SEO | Canonical theo từng locale, hreflang hai chiều với `x-default` về `/`, sitemap hai trang, robots index/follow, Open Graph và X Card, JSON-LD WebSite, WebPage và Organization. | `content/metadata.ts`, `content/site-url.ts`, `app/sitemap.xml/route.ts`, `app/robots.ts` |
| Ảnh chia sẻ | Hai JPEG tĩnh 1200 × 630. Nền `#F5F4F1`, chữ `#101010`, cụm nhấn và khối hình `#3406F6`. Bố cục editorial, nhân vật áo đỏ và logo lấy từ tài nguyên chính thức. | `content/media.ts`, `public/og-image-vi-v42.jpg`, `public/og-image-en-v42.jpg` |

### Quyết định thiết kế và nội dung

- Hero dùng lớp canvas DitherVeil đã có, với Floyd–Steinberg, vùng reveal 195 px, clickBurst, ảnh tĩnh dự phòng và khung hình đáp ứng theo viewport. Màu nhấn chữ Hero dùng `#8065FF` để tăng độ tương phản trên `#101010`, theo gợi ý trong đặc tả V4.2. Khung hình và gradient Contact dùng cấu hình hiện có.
- Trích dẫn Leadership đổi sang `#3406F6` cùng dấu ngoặc và đường kẻ khi hover, focus hoặc chọn. `aria-pressed` báo trạng thái. Có thể chọn bằng Enter, Space hoặc chạm. Chọn trích dẫn khác trả trích dẫn trước về trạng thái thường. Chọn lại để bỏ chọn. Kích thước chữ và tọa độ các hàng ổn định trong mọi trạng thái.
- Ảnh chia sẻ dựng trực tiếp trên canvas 1200 × 630 rồi xuất JPEG, dùng logo gốc phù hợp nền sáng, nhân vật gốc và font Bricolage Grotesque, Open Sans. Tên tệp mới giúp các crawler phân biệt ảnh V4.2 với đường dẫn ảnh đã cache. Các URL ảnh V3 vẫn tồn tại cho liên kết đã chia sẻ trước đây.
- Áp dụng chỉnh sửa nội dung đã duyệt trên website hiện tại. Đầu ra dịch vụ Nghiên cứu văn hóa và công chúng kết thúc bằng “báo cáo nghiên cứu.” và “research report.”. Nhãn Contact tiếng Việt dùng “Kết nối với GOVIETNAMEZE”.

## Kết quả kiểm thử

| Kiểm tra | Kết quả trên production build cục bộ |
| --- | --- |
| Lint, typecheck, build | `npm run lint`, `npm run typecheck` và `npm run build` đều thành công. Next.js prerender cả hai tuyến. |
| Kích thước và zoom | Chrome trên Windows, mỗi locale ở 320, 375, 390, 430, 768, 1024, 1280, 1366, 1440, 1536, 1920, 2560 px. Zoom Chrome thực 100%, 125% và 150% trên cả hai tuyến. Headline vừa cột, ba dòng trên desktop, không phát hiện tràn ngang, lỗi tải tài nguyên, console warning/error hoặc lỗi hydrate trong các lượt kiểm tra bố cục. |
| Leadership | So sánh sáu tọa độ Y gồm ảnh, tên, chức danh, đường kẻ, dấu ngoặc và dòng đầu quote. Sai khác tối đa 1 CSS px ở các chiều rộng desktop đã thử. Hover, chọn, đổi lựa chọn, bỏ chọn bằng bàn phím và chạm hoạt động. Tọa độ các hàng giữ ổn định khi tương tác. |
| Hero và carousel logo | Kiểm tra pixel màu khi pointer reveal và clickBurst, phục hồi sau khi rời con trỏ, resize 1440 → 1024 px, khớp kích thước canvas với DPR và cuộn cảm ứng qua Hero. Marquee tự chạy khi vào khung nhìn, tạm dừng bằng hover, focus hoặc nút pause. Cả hai locale có ảnh Hero và nội dung tĩnh khi tắt JS hoặc chọn reduced motion. |
| Điều hướng và liên hệ | Kiểm tra mở/đóng menu mobile, Escape, điều hướng anchor, chuyển VI/EN và tải lại với cùng anchor, accordion bằng bàn phím. Xác thực `mailto:`, `tel:`, URL Facebook, Instagram, Threads và thuộc tính mở tab an toàn trong cả hai locale. |
| HTML và crawlers | Kiểm tra trực tiếp HTML server với Googlebot, Facebook, X, LinkedIn, Discord, Telegram và WhatsApp user agents trên cả hai tuyến. Đối chiếu title, canonical, hreflang, Open Graph, X Card, index/follow, cú pháp và các trường chính của JSON-LD. Hai JPEG trả HTTP 200, đúng MIME và kích thước. Robots cho phép crawl, sitemap chứa cả hai URL. Các redirect hostname trả 308 và giữ đường dẫn cùng query khi request đến ứng dụng. |

### Lighthouse 13.8.0 · Chrome trên Windows

| Locale | Thiết bị | Performance | Accessibility | Best Practices | SEO |
| --- | --- | ---: | ---: | ---: | ---: |
| VI | Desktop | 100 | 100 | 100 | 100 |
| VI | Mobile | 97 | 100 | 100 | 100 |
| EN | Desktop | 100 | 100 | 100 | 100 |
| EN | Mobile | 96 | 100 | 100 | 100 |

Ảnh nghiệm thu và JSON Lighthouse nằm trong `GVN_V4.2_QA.zip` đính kèm bàn giao. Gói gồm Hero, Leadership, Contact và toàn trang ở 1440 px desktop và 390 px mobile cho cả hai locale, cùng hai ảnh chia sẻ.

## Ảnh chia sẻ và trạng thái phát hành

| Locale | URL chính thức sau phát hành | Kích thước tệp |
| --- | --- | ---: |
| VI | [og-image-vi-v42.jpg](https://www.govietnameze.vn/og-image-vi-v42.jpg) | 120.264 byte |
| EN | [og-image-en-v42.jpg](https://www.govietnameze.vn/og-image-en-v42.jpg) | 110.979 byte |

- Commit triển khai `752477098719dcd37654bb6ffc6072f9a76a8024` trên `main`. Push GitHub và cập nhật Vercel chờ cấp quyền. Tài liệu nguồn, ảnh BOD gốc, ảnh kiểm thử, cache và build outputs nằm ngoài commit triển khai.
- Production hiện trả 200 ở trang `/` của bản trước. `/en` và hai URL Open Graph V4.2 trả 404 trên production trước phát hành. Tên miền không `www` chuyển hướng 308 về `www` và giữ URL con. Alias `newwebgvn.vercel.app` trả 404 với `DEPLOYMENT_NOT_FOUND` từ Vercel.
- `LOGO GVN/` có wordmark chính thức dạng ngang. Favicon hình vuông và `Organization.logo` chờ logo mark chính thức theo lựa chọn đã xác nhận. Endpoint favicon của bản cục bộ trả 204, còn Vercel hiện trả 200 với nội dung 0 byte. Metadata hiện tại chưa khai báo biểu tượng thay thế.
- Đặc tả đánh dấu bản tiếng Anh của Tầm nhìn, Sứ mệnh và trích dẫn Leadership cần phê duyệt trước khi công bố. Kiểm tra HTTP của crawler sau deployment và làm mới preview trên các nền tảng chia sẻ thuộc bước phát hành.
