@echo off
echo Starting GVKSS Integrated System (Website + Bot)...
echo.

echo Starting Bot Backend Service...
start "Bot Backend" cmd /k "cd bot-backend && python app.py"

echo Waiting for backend to start...
timeout /t 3 /nobreak > nul

echo Starting GVKSS Website...
start "GVKSS Website" cmd /k "npm run dev"

echo.
echo Both services are starting...
echo - Bot Backend: http://localhost:5001
echo - GVKSS Website: http://localhost:5173
echo.
echo Press any key to close this window...
pause > nul
