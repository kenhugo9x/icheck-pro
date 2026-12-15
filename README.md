# iCheck Pro – Check iPhone Cũ

## Chạy thử
Đưa toàn bộ file trong thư mục này lên một host HTTPS (GitHub Pages, Netlify hoặc Vercel), sau đó mở `index.html`.

## Lưu ý về splash.png
File `splash.png` đã được thay bằng logo ngựa vàng bạn cung cấp, giữ nguyên artwork trên nền đen. Hai file `icon-192.png` và `icon-512.png` là biểu tượng vuông được tạo từ cùng logo để khai báo đúng kích thước trong manifest.

## Triển khai GitHub Pages
1. Tạo repository mới trên GitHub.
2. Upload đủ 6 file: `index.html`, `style.css`, `app.js`, `manifest.json`, `sw.js`, `splash.png`.
3. Vào Settings → Pages → Deploy from a branch → chọn `main` và `/root` → Save.
4. Mở URL HTTPS GitHub Pages. Mở online lần đầu để Service Worker tải và cache app shell.

## Netlify / Vercel
Kéo thả thư mục này lên Netlify hoặc import repository vào Vercel. Hai nền tảng tự cấp HTTPS.

## Cài đặt
- Android: dùng Chrome/Samsung Internet tương thích; khi trình duyệt đủ điều kiện, nút Cài đặt ứng dụng sẽ xuất hiện.
- iPhone/iPad: mở bằng Safari → Chia sẻ → Thêm vào MH chính.
- PWA không thể cài theo cùng một cách trên mọi trình duyệt/hệ điều hành. iOS không hỗ trợ `beforeinstallprompt`; Android cũng chỉ phát sự kiện khi đáp ứng điều kiện cài đặt.

## Offline và dữ liệu
- Service Worker cache app shell sau lần truy cập online đầu tiên. Không thể đảm bảo offline 100% ở lần mở đầu tiên khi chưa tải tài nguyên.
- Checklist lưu trên `localStorage` của trình duyệt/thiết bị hiện tại; dữ liệu không tự đồng bộ giữa thiết bị hoặc trình duyệt.
- Khi cập nhật file, đổi `CACHE_NAME` trong `sw.js` để phát hành cache version mới.

## Giới hạn kiểm định
Ứng dụng chỉ hướng dẫn thao tác; website không có quyền đọc IMEI, pin, linh kiện, Face ID hay trạng thái iCloud/MDM trực tiếp. Mục xóa máy phải do người bán thực hiện sau khi sao lưu dữ liệu và đăng xuất tài khoản. Kiểm tra Activation Lock/MDM trong quá trình kích hoạt sau khi xóa, có mạng và có sự phối hợp của chủ sở hữu.
