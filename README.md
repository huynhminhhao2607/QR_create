# QR Code Generator - Tạo Mã QR

Ứng dụng web đơn giản để tạo mã QR từ text với khả năng điều chỉnh độ phân giải và mức độ sửa lỗi.

## ✨ Tính năng

- **Tạo mã QR từ text**: Hỗ trợ mọi loại text, URL, số điện thoại, email, v.v.
- **Điều chỉnh kích thước hiển thị**: Từ 200x200 đến 512x512 pixel
- **Mức độ sửa lỗi**: 4 mức độ khác nhau (L, M, Q, H)
- **Giao diện đẹp**: Thiết kế hiện đại, responsive
- **Tải xuống**: Lưu mã QR dưới dạng file PNG với tên tùy chỉnh
- **Thông báo**: Hệ thống thông báo trực quan
- **Phím tắt**: Hỗ trợ phím tắt để sử dụng nhanh

## 🚀 Cách sử dụng

### 1. Mở ứng dụng
- Mở file `index.html` trong trình duyệt web
- Hoặc sử dụng live server để chạy

### 2. Nhập text
- Nhập text, URL, hoặc bất kỳ nội dung nào bạn muốn tạo mã QR
- Hỗ trợ tiếng Việt và các ký tự đặc biệt

### 3. Điều chỉnh cài đặt
- **Kích thước hiển thị**: Chọn kích thước pixel từ 200x200 đến 512x512
  - 200x200: Kích thước nhỏ, phù hợp với màn hình nhỏ
  - 256x256: Kích thước trung bình (mặc định)
  - 320x320: Kích thước lớn
  - 400x400: Kích thước rất lớn
  - 512x512: Kích thước cực lớn, phù hợp với in ấn

- **Mức độ sửa lỗi**:
  - L (Low): 7% - Ít dữ liệu sửa lỗi, kích thước nhỏ
  - M (Medium): 15% - Cân bằng giữa kích thước và khả năng sửa lỗi (mặc định)
  - Q (Quartile): 25% - Khả năng sửa lỗi cao
  - H (High): 30% - Khả năng sửa lỗi rất cao, kích thước lớn

### 4. Tạo mã QR
- Nhấn nút "Tạo Mã QR" hoặc sử dụng phím tắt `Ctrl + Enter`
- Mã QR sẽ được tạo và hiển thị bên phải

### 5. Tải xuống
- Nhập tên file mong muốn vào ô "Tên file khi tải xuống"
- Nhấn nút "Tải xuống mã QR" để lưu file PNG
- File sẽ được đặt tên theo format: `tên-file-kích-thước.png`
- Tên file được tự động gợi ý dựa trên nội dung text

## ⌨️ Phím tắt

- **Ctrl + Enter**: Tạo mã QR
- **Escape**: Xóa text đã nhập

## 📱 Responsive Design

Ứng dụng được thiết kế để hoạt động tốt trên mọi thiết bị:
- Desktop: Giao diện 2 cột
- Tablet: Giao diện 2 cột với khoảng cách nhỏ hơn
- Mobile: Giao diện 1 cột, tối ưu cho màn hình nhỏ

## 🛠️ Công nghệ sử dụng

- **HTML5**: Cấu trúc trang web
- **CSS3**: Styling và responsive design
- **JavaScript (ES6+)**: Logic xử lý
- **QRCode.js**: Thư viện tạo mã QR (đã tải về local)
- **Offline**: Không cần kết nối internet để hoạt động

## 📁 Cấu trúc file

```
Create_QR/
├── index.html          # Trang chính
├── style.css           # Stylesheet
├── script.js           # JavaScript logic
├── qrcode.min.js       # Thư viện QRCode.js (local)
├── quick-test.html     # File test nhanh
└── README.md           # Hướng dẫn sử dụng
```

## 🔧 Tùy chỉnh

### Thay đổi độ phân giải
Trong file `index.html`, bạn có thể thêm hoặc sửa đổi các option trong select `qr-size`:

```html
<option value="45">45 x 45 ô (Tùy chỉnh)</option>
```

### Thay đổi màu sắc
Trong file `script.js`, bạn có thể thay đổi màu của mã QR:

```javascript
color: {
    dark: '#FF0000',    // Màu đen của mã QR
    light: '#FFFF00'    // Màu trắng của nền
}
```

### Thay đổi kích thước
Trong file `script.js`, bạn có thể điều chỉnh hệ số nhân kích thước:

```javascript
width: size * 10,  // Thay đổi từ 8 thành 10 để mã QR lớn hơn
```

## 🌟 Mẹo sử dụng

1. **Kích thước nhỏ (200x200)**: Phù hợp với màn hình nhỏ, hiển thị web
2. **Kích thước lớn (400x512)**: Phù hợp với in ấn, hiển thị từ xa
3. **Mức sửa lỗi H**: Sử dụng khi mã QR có thể bị mờ hoặc in nhỏ
4. **Mức sửa lỗi L**: Sử dụng khi cần mã QR nhỏ gọn nhất

### 📏 Lưu ý về số ô thực tế:
- **Số ô (modules) được tự động tính toán** dựa trên độ dài text và mức độ sửa lỗi
- **Công thức**: Số ô = 4 × Type Number + 17
- **Ví dụ**: Type 3 = 29×29 ô, Type 4 = 33×33 ô
- **Không thể tùy chỉnh số ô** với thư viện hiện tại, chỉ có thể tùy chỉnh kích thước hiển thị

### 📁 Tính năng tên file:
- **Tự động gợi ý tên file** dựa trên nội dung text
- **Validation tự động** - loại bỏ ký tự không hợp lệ
- **Format tên file**: `tên-file-kích-thước.png`
- **Ví dụ**: `hello-world-256px.png`, `website-url-400px.png`

## 📞 Hỗ trợ

Nếu gặp vấn đề hoặc có góp ý, vui lòng:

### 🔧 Khắc phục sự cố thường gặp:

1. **Không tạo được mã QR:**
   - Mở file `test.html` để kiểm tra thư viện
   - Đảm bảo có kết nối internet
   - Kiểm tra console của trình duyệt (F12)
   - Tải lại trang web

2. **Thư viện không tải được:**
   - Kiểm tra kết nối internet
   - Thử sử dụng VPN nếu cần
   - Tải lại trang web
   - Kiểm tra firewall/antivirus

3. **Lỗi JavaScript:**
   - Mở Developer Tools (F12)
   - Kiểm tra tab Console để xem lỗi
   - Đảm bảo tất cả file được tải đúng

4. **Mã QR không hiển thị:**
   - Thử với text ngắn trước
   - Kiểm tra độ phân giải đã chọn
   - Đảm bảo text không quá dài cho độ phân giải đã chọn

### 📋 Kiểm tra nhanh:
- Mở file `test.html` để test thư viện
- Kiểm tra console của trình duyệt để xem lỗi
- Đảm bảo kết nối internet để tải thư viện QRCode.js
- Thử với text ngắn trước khi sử dụng text dài

## 📄 Giấy phép

Dự án này được phát hành dưới giấy phép MIT. Bạn có thể tự do sử dụng, sửa đổi và phân phối.

---

**Chúc bạn sử dụng ứng dụng hiệu quả! 🎉** 