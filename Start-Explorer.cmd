@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
 echo Please install Node.js 20 or newer, then run this file again.
 pause
 exit /b 1
)
if not exist node_modules\three\build\three.module.js (
 call npm install --omit=dev
 if errorlevel 1 (
  pause
  exit /b 1
 )
)
echo Open http://localhost:4173 in Chrome or Edge.
node server.mjs
pause
