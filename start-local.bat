@echo off
echo Starting DailyDeals Project...
echo.

echo 1. Starting Backend Server...
start "Backend Server" cmd /k "cd /d d:\Project\DailyDeals\server && npm install && npm start"

timeout /t 5 /nobreak >nul

echo 2. Starting Client Frontend...
start "Client Frontend" cmd /k "cd /d d:\Project\DailyDeals\client && npm install && npm run dev"

timeout /t 3 /nobreak >nul

echo 3. Starting Admin Panel...
start "Admin Panel" cmd /k "cd /d d:\Project\DailyDeals\admin && npm install && npm run dev"

echo.
echo All services are starting...
echo - Backend: http://localhost:4000
echo - Client: http://localhost:5173
echo - Admin: http://localhost:5174
echo.
pause