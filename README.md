# GOVIETNAMEZE

Landing page GOVIETNAMEZE giới thiệu năng lực, dịch vụ, dự án và mạng lưới đối tác tại giao điểm giữa di sản, công nghệ và sáng tạo. Website sử dụng Next.js App Router, React, TypeScript và CSS.

## Cài đặt và chạy

Mở terminal tại thư mục dự án. Môi trường phát triển sử dụng Node.js 24 và npm.

```sh
npm ci
npm run dev
```

Mở [trang phát triển](http://localhost:3000).

## Kiểm tra và chạy bản production

```sh
npm run lint
npm run typecheck
npm run build
npm run start
```

## Cấu hình tên miền

Canonical, Open Graph, dữ liệu có cấu trúc và sitemap dùng `https://www.govietnameze.vn/` từ `content/site-url.ts`. Các alias trong `next.config.ts` chuyển hướng 308 về tên miền chính khi request tới ứng dụng này. `/robots.txt` khai báo sitemap của tên miền chính.

Khi có logo mark GVN chính thức, thay route `app/favicon.ico/route.ts` bằng favicon thật và khai báo các kích thước icon trong root metadata. Ảnh chia sẻ tĩnh nằm tại `public/og-image.jpg`.

## Cập nhật nội dung

| Nội dung | Vị trí |
| --- | --- |
| Giới thiệu, tầm nhìn, sứ mệnh, ba trụ cột, 12 dịch vụ, dự án, quy trình và thông tin pháp nhân | `content/site.ts` |
| Logo khách hàng và đối tác | `content/partners.ts` |
| Kích thước, đường dẫn và alt text ảnh | `content/media.ts` |
| Khai báo trang, metadata và tài nguyên SEO | `app/` |
| Bố cục, các section và thành phần tương tác | `components/` |
| Tệp logo, hình dự án và font dùng trên web | `public/assets/` |

Cập nhật nội dung và đường dẫn tài nguyên cùng lúc khi thay hình ảnh. Dùng tệp logo chính thức từ GVN và các đối tác, giữ tỷ lệ khi hiển thị. Chỉ thêm `url` vào dữ liệu dự án khi đã có địa chỉ trang chi tiết hợp lệ.

## Tiếp nhận yêu cầu hợp tác

Khách truy cập có thể mở ứng dụng email để viết thư đến `contact@govietnameze.vn` hoặc gọi số `0356437530` từ mục Liên hệ.

Xem [báo cáo cập nhật V3](./IMPLEMENTATION_REPORT_V3.md) để biết thay đổi giao diện, nguồn ảnh Hero và kết quả kiểm thử.
