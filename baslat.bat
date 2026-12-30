@echo off
setlocal
title Altincinar Egitim Kurumlari - React + Node.js Sunucusu

echo ============================================================
echo   Altincinar Egitim Kurumlari (React / Next.js + Node.js)
echo   Telefon: 0501 226 21 25 - Kecioren Subayevleri
echo ============================================================
echo.

where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [HATA] Node.js kurulu degil! https://nodejs.org adresinden LTS surumunu kurun.
    pause
    exit /b 1
)

if not exist node_modules (
    echo React ve Node.js paketleri yukleniyor (npm install)...
    call npm install
    if %errorlevel% neq 0 (
        echo [HATA] npm install basarisiz oldu!
        pause
        exit /b 1
    )
)

echo Sunucu http://127.0.0.1:8124 adresinde baslatiliyor...
echo Ilk acilista 'Compiling /' asamasi 15-30 saniye surebilir, lutfen pencereyi kapatmayin.
echo Site hazir olunca tarayici otomatik acilacaktir.
echo.

start "" /b powershell -NoProfile -WindowStyle Hidden -Command "for($i=0;$i -lt 90;$i++){try{$r=Invoke-WebRequest -Uri http://127.0.0.1:8124/api/health -UseBasicParsing -TimeoutSec 2; if($r.StatusCode -eq 200){Start-Process http://127.0.0.1:8124; break}}catch{}; Start-Sleep -Seconds 2}"

call npm run dev
pause
