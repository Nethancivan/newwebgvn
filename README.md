# GOVIETNAMEZE

Landing page GOVIETNAMEZE giới thiệu năng lực, dịch vụ, dự án và mạng lưới đối tác tại giao điểm giữa di sản, công nghệ và sáng tạo. Website sử dụng Next.js App Router, React, TypeScript và CSS.

## Cài đặt và chạy

Mở terminal tại thư mục dự án. Môi trường phát triển sử dụng Node.js 24 và npm.

```sh
npm ci
npm run dev
```

Mở [trang tiếng Việt](http://localhost:3000/) hoặc [trang tiếng Anh](http://localhost:3000/en).

## Kiểm tra và chạy bản production

```sh
npm run lint
npm run typecheck
npm run build
npm run start
```

## Cấu hình tên miền

Canonical và Open Graph dùng `https://www.govietnameze.vn/` cho tiếng Việt và `https://www.govietnameze.vn/en` cho tiếng Anh. `content/site-url.ts` định nghĩa hai tuyến URL. Mỗi trang có `hreflang` cho cả hai ngôn ngữ, với `x-default` về trang tiếng Việt. Các alias trong `next.config.ts` chuyển hướng 308 về tên miền chính khi request tới ứng dụng. `/robots.txt` khai báo sitemap chứa cả hai trang.

Ảnh chia sẻ tĩnh nằm tại `public/og-image-vi-v42.jpg` và `public/og-image-en-v42.jpg`. Cập nhật khai báo tương ứng trong `content/media.ts` khi đổi ảnh. Khi có biểu tượng GVN chính thức dạng vuông, cập nhật route `app/favicon.ico/route.ts`, metadata biểu tượng và `Organization.logo` trong `content/metadata.ts`.

## Cập nhật nội dung

| Nội dung | Vị trí |
| --- | --- |
| Nội dung tiếng Việt, 12 dịch vụ, dự án, quy trình và thông tin pháp nhân | `content/site.ts` |
| Nội dung tiếng Anh và từ điển theo ngôn ngữ | `content/en.ts`, `content/i18n.ts` |
| Nhân sự và ảnh chân dung | `content/leadership.ts`, `public/assets/leadership/` |
| Logo khách hàng, đối tác và dữ liệu ảnh | `content/partners.ts`, `content/media.ts` |
| Tuyến trang, metadata và tài nguyên SEO | `app/`, `content/metadata.ts` |
| Bố cục, các section và thành phần tương tác | `components/` |
| Tệp logo, hình dự án và font dùng trên web | `public/assets/` |

Cập nhật nội dung và đường dẫn tài nguyên cùng lúc khi thay hình ảnh. Dùng tệp logo chính thức từ GVN và các đối tác, giữ tỷ lệ khi hiển thị. Chỉ thêm `url` vào dữ liệu dự án khi đã có địa chỉ trang chi tiết hợp lệ.

## Tiếp nhận yêu cầu hợp tác

Khách truy cập có thể mở ứng dụng email để viết thư đến `contact@govietnameze.vn` hoặc gọi số `0356437530` từ mục Liên hệ.

Xem [báo cáo cập nhật V4.2](./IMPLEMENTATION_REPORT_V4.2.md) để biết các thay đổi và kết quả kiểm thử.
