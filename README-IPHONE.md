# 📱 Hướng dẫn sử dụng QR Code Generator trên iPhone

## 🚀 Cách sử dụng nhanh

### Bước 1: Khởi động server
- **Cách 1**: Double-click vào file `start-server.bat`
- **Cách 2**: Mở Command Prompt và chạy `python server.py`

### Bước 2: Truy cập từ iPhone
1. Đảm bảo iPhone và máy tính cùng kết nối WiFi
2. Mở Safari trên iPhone
3. Nhập địa chỉ IP hiển thị trong terminal (ví dụ: `http://192.168.1.100:8000`)

## 🔧 Yêu cầu hệ thống

- **Máy tính**: Windows 10/11 với Python 3.6+
- **iPhone**: iOS 12+ với Safari
- **Mạng**: Cả hai thiết bị phải cùng kết nối WiFi

## 📋 Cài đặt Python (nếu chưa có)

1. Tải Python từ [python.org](https://python.org)
2. Cài đặt với tùy chọn "Add Python to PATH"
3. Kiểm tra bằng cách mở Command Prompt và gõ `python --version`

## 🌐 Cách hoạt động

1. **Server Python** tạo một web server local trên máy tính
2. **Máy tính** phục vụ các file HTML/CSS/JS qua HTTP
3. **iPhone** truy cập server thông qua địa chỉ IP local
4. **Ứng dụng** chạy hoàn toàn trên iPhone như một web app

## 🎯 Tính năng trên iPhone

- ✅ Tạo mã QR từ text/URL
- ✅ Tùy chỉnh kích thước hiển thị
- ✅ Chọn mức độ sửa lỗi
- ✅ Tải xuống mã QR dưới dạng PNG
- ✅ Giao diện responsive, tối ưu cho màn hình cảm ứng

## 🛠️ Xử lý sự cố

### Lỗi "Python không được tìm thấy"
- Cài đặt Python và đảm bảo đã thêm vào PATH
- Khởi động lại Command Prompt

### Không thể truy cập từ iPhone
- Kiểm tra cả hai thiết bị cùng WiFi
- Tắt Windows Firewall tạm thời
- Kiểm tra địa chỉ IP hiển thị trong terminal

### Mã QR không hiển thị
- Kiểm tra file `qrcode.min.js` có tồn tại
- Mở Developer Tools trên Safari để xem lỗi

## 🔒 Bảo mật

- Server chỉ hoạt động trong mạng local
- Không thể truy cập từ internet
- Dữ liệu không được gửi ra ngoài

## 📞 Hỗ trợ

Nếu gặp vấn đề, hãy kiểm tra:
1. Python đã được cài đặt đúng cách
2. Cả hai thiết bị cùng mạng WiFi
3. Port 8000 không bị chặn bởi firewall
4. Terminal hiển thị địa chỉ IP chính xác

---
*Tạo bởi QR Code Generator - Hỗ trợ đa nền tảng*

