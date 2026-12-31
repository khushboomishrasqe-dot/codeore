@echo off
cd /d "%~dp0"
where npm >nul 2>&1
if errorlevel 1 (
 echo Install Node.js 24 LTS with npm first.
 pause
 exit /b 1
)
if not exist node_modules\.bin\next.cmd (
 call npm ci
 if errorlevel 1 (
  pause
  exit /b 1
 )
)
start "" /b powershell -NoProfile -Command "Start-Sleep 4; Start-Process 'http://localhost:3000'"
call npm run dev -- --hostname localhost --port 3000
pause
