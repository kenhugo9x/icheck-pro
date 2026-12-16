# iCheck Pro – Check iPhone Cũ (v1.0.3)

Bộ PWA tĩnh gồm HTML5, CSS3, Vanilla JavaScript, Web App Manifest và Service Worker. Không cần build step hay framework.

## Các file
- `index.html`: cấu trúc giao diện, metadata PWA/iOS và splash HTML.
- `style.css`: giao diện mobile-first, checklist, dialog, splash.
- `app.js`: 6 nhóm checklist (22 mục), hướng dẫn chi tiết, tra cứu mã máy, tiến độ và lưu LocalStorage.
- `manifest.json`: cấu hình cài đặt PWA.
- `sw.js`: cache app shell, cập nhật HTML/JS/CSS theo network-first và fallback cache khi Offline.
- `splash.png`: logo Mùa gốc do người dùng cung cấp trên nền đen.
- `icon-192.png`, `icon-512.png`: icon vuông tạo từ logo để khai báo manifest.

## Đưa lên GitHub Pages
1. Giải nén ZIP.
2. Mở repository `kenhugo9x/icheck-pro`.
3. Upload toàn bộ nội dung bên trong thư mục `iCheck-Pro-Full-v1.0.3` vào thư mục gốc repository, chọn ghi đè các file cùng tên.
4. Chờ GitHub Pages deploy hoàn tất.
5. Mở `https://kenhugo9x.github.io/icheck-pro/` khi có mạng ít nhất một lần để tải app shell và đăng ký Service Worker.

## Cập nhật trên điện thoại sau khi upload
- Đóng hẳn cửa sổ PWA đang mở.
- Mở website bằng Chrome, tải lại trang khi có mạng.
- Nếu vẫn thấy bản cũ: Chrome → Cài đặt → Cài đặt trang web → `kenhugo9x.github.io` → Xóa dữ liệu; sau đó mở lại URL. Việc xóa dữ liệu trang web có thể xóa tiến độ checklist đang lưu trên máy, nên hãy cân nhắc trước.
- Cache version hiện tại: `icheck-pro-v1.0.3`.

## Giới hạn nền tảng
- Offline dùng được sau khi app shell đã được tải thành công ít nhất một lần khi online; không thể đảm bảo Offline 100% ở lần truy cập đầu.
- iOS cài PWA qua Safari → Chia sẻ → Thêm vào MH chính. Android hiển thị prompt cài đặt tùy trình duyệt và điều kiện của hệ điều hành.
- Splash HTML hiển thị khi trang được tải. Splash native của iOS có cơ chế riêng và không thể ép đồng nhất mọi đời iPhone chỉ bằng một ảnh startup.
- Checklist lưu cục bộ trên trình duyệt/thiết bị; không tự đồng bộ sang thiết bị khác.
- Website không tự đọc được IMEI, pin, linh kiện, iCloud hay MDM. Người mua phải kiểm tra trực tiếp và yêu cầu chủ máy phối hợp.

## Kiểm tra kỹ thuật đã thực hiện
- `node --check app.js`
- `node --check sw.js`
- Kiểm tra đủ 6 nhóm / 22 mục trong dữ liệu checklist.


## Icon thương hiệu iCheck Pro (v1.0.4)
- `icon-192.png` và `icon-512.png`: biểu tượng iCheck Pro mới (điện thoại + kính lúp + dấu kiểm vàng), dùng cho màn hình chính và launcher.
- `splash.png`: giữ riêng logo ngựa vàng Mùa làm màn hình Splash; không dùng làm icon ứng dụng.
- Cache Service Worker đã tăng lên `icheck-pro-v1.0.4`.


## Icon thương hiệu v1.0.5
- `icon-192.png` và `icon-512.png` dùng đúng hình iCheck Pro do người dùng cung cấp.
- Splash screen vẫn dùng riêng `splash.png`.
- Service Worker đã tăng cache lên `icheck-pro-v1.0.5` để nhận icon mới.


## v1.0.6 – Làm mới giao diện và checklist
- Logo ở thanh tiêu đề trong ứng dụng dùng cùng icon iCheck Pro với màn hình chính.
- Favicon đổi sang icon iCheck Pro, không dùng ảnh splash.
- CSS/JavaScript có tham số phiên bản mới và Service Worker tăng cache lên v1.0.6.
- Checklist trong mã nguồn gồm 6 nhóm, 22 mục.


## v1.0.7 – Hướng dẫn test màn hình
- Bổ sung từ khóa YouTube và liên kết tìm kiếm video iPhone screen/dead pixel/RGB/touch test trong chi tiết mục Điểm chết, ám màu, sọc và lưu ảnh.
- Nhắc người dùng chọn video toàn màn hình và coi đây là bước kiểm tra sơ bộ.
- CSS/JavaScript có phiên bản mới; Service Worker cache v1.0.7.


## v1.0.8 – Hướng dẫn YouTube gọn nhẹ
- Bỏ nút mở YouTube tự động.
- Chỉ hiển thị tên từ khóa và hướng dẫn để người mua tự mở YouTube ngay trên iPhone đang kiểm tra.
- Không yêu cầu cài ứng dụng test màn hình riêng.
- Service Worker cache được nâng lên v1.0.8.


## v1.0.9 – Sửa Splash Screen
- Splash phủ toàn màn hình bằng nền đen #000000, position fixed, inset 0, z-index 9999.
- Logo hiển thị theo kích thước width: min(260px, 68vw), height: auto, object-fit: contain.
- Không bo góc, cắt khung, đổ bóng hoặc ẩn tràn ở ảnh và khung chứa logo.
- Service Worker cache nâng lên icheck-pro-v1.0.9.


## v1.0.3 – Tách Icon / Splash và tự động cập nhật
- `icon.png` là biểu tượng ứng dụng iCheck Pro (512×512); `icon-192.png` vẫn dùng cho Android.
- `splash.png` là ảnh con ngựa vàng, chỉ được dùng trong HTML/CSS `#splash-screen` và thẻ iOS startup image.
- Manifest và `apple-touch-icon` trỏ đến icon ứng dụng; iOS startup image trỏ đến `splash.png`.
- Service Worker dùng `CACHE_VERSION = 'v1.0.3'`, gọi `skipWaiting()` khi cài và `clients.claim()` khi kích hoạt.
- App kiểm tra cập nhật khi khởi chạy và khi quay lại foreground; tự tải lại khi controller mới được kích hoạt.
