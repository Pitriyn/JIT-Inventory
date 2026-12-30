@echo off
title JIT PMC - 1 Klik Start
color 0A

echo =======================================================
echo  Menjalankan JIT PMC System...
echo =======================================================

cd /d "%~dp0"

echo [1/3] Menjalankan Backend Server...
start "PMC Backend" /MIN cmd /c "cd server && npm run dev"

echo [2/3] Menjalankan Frontend Server...
start "PMC Frontend" /MIN cmd /c "npm run dev"

echo [3/3] Membuka Browser otomatis...
:: Menunggu sekitar 3 detik agar server siap, lalu buka browser
timeout /t 3 /nobreak >nul
start http://localhost:5137/#/dashboard

echo.
echo =======================================================
echo Server berjalan di background (Minimize).
echo Jika ingin mematikan server, tutup jendela command prompt yang terbuka.
echo =======================================================
exit
