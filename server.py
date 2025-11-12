#!/usr/bin/env python3
"""
Simple HTTP Server for QR Code Generator
Chạy server này để có thể truy cập ứng dụng tạo mã QR từ iPhone
"""
#a hihi add thu xem nao
import http.server
import socketserver
import socket
import webbrowser
import os

def get_local_ip():
    """Lấy địa chỉ IP local của máy tính"""
    try:
        # Kết nối tạm thời để lấy IP local
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        ip = s.getsockname()[0]
        s.close()
        return ip
    except:
        return "127.0.0.1"

def main():
    PORT = 8000
    local_ip = get_local_ip()
    
    # Thay đổi thư mục làm việc
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    
    # Tạo server
    Handler = http.server.SimpleHTTPRequestHandler
    with socketserver.TCPServer(("", PORT), Handler) as httpd:
        print("=" * 50)
        print("🚀 QR Code Generator Server đã khởi động!")
        print("=" * 50)
        print(f"📱 Để truy cập từ iPhone:")
        print(f"   1. Đảm bảo iPhone và máy tính cùng kết nối WiFi")
        print(f"   2. Mở Safari trên iPhone")
        print(f"   3. Nhập: http://{local_ip}:{PORT}")
        print(f"   4. Hoặc quét mã QR bên dưới:")
        print("=" * 50)
        
        # Tạo URL để mở trên máy tính
        local_url = f"http://localhost:{PORT}"
        print(f"💻 Mở trên máy tính: {local_url}")
        
        # Tự động mở trình duyệt trên máy tính
        try:
            webbrowser.open(local_url)
        except:
            pass
        
        print("\n⏹️  Nhấn Ctrl+C để dừng server")
        print("=" * 50)
        
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n🛑 Server đã dừng!")

if __name__ == "__main__":
    main()

