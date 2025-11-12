@echo off
echo ========================================
echo    QR Code Generator Server
echo ========================================
echo.
echo Khoi dong server de su dung tren iPhone...
echo.

REM Kiem tra Python co ton tai khong
python --version >nul 2>&1
if %errorlevel% neq 0 (
    echo Loi: Python khong duoc cai dat hoac khong co trong PATH
    echo Hay cai dat Python va thu lai
    pause
    exit /b 1
)

echo Python da duoc tim thay!
echo.
echo Dang khoi dong server...
echo.

REM Chay server
python server.py

pause
