@echo off
setlocal
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
    echo Node.js is required to start Englit.
    pause
    exit /b 1
)
set "ENGLIT_PORT=4443"
set "ENGLIT_OLLAMA_PORT=11435"
echo Press Ctrl+C to stop Englit.
node server.mjs --lan --https
set "result=%errorlevel%"
if not "%result%"=="0" (
    echo Englit could not start. If port 4443 is in use, check whether Englit is already running.
    pause
)
exit /b %result%
