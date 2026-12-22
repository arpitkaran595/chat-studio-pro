@echo off
setlocal EnableExtensions
title Chat Studio 2 - 24x7 Watchdog
cd /d "%~dp0"

set "PYTHONUTF8=1"
set "PYTHONUNBUFFERED=1"
set "CHAT_STUDIO_NO_BROWSER=1"
set "LOGFILE=%~dp0server_24x7.log"

set "PYEXE=C:\Users\arpitkaran\AppData\Local\Programs\Python\Python313\python.exe"
if not exist "%PYEXE%" set "PYEXE=python"

:: If port 8765 is already listening, do not start a duplicate instance
netstat -ano | findstr /R /C:":8765 .*LISTENING" >nul 2>&1
if %errorlevel%==0 (
    echo [%date% %time%] Port 8765 is already listening. Skipping duplicate launch. >> "%LOGFILE%"
    exit /b 0
)

echo [%date% %time%] Watchdog started for Chat Studio 2 (port 8765) >> "%LOGFILE%"

:loop
echo [%date% %time%] Starting start_mp4_server.py ... >> "%LOGFILE%"
"%PYEXE%" "%~dp0start_mp4_server.py" --no-browser >> "%LOGFILE%" 2>&1
set "EXITCODE=%errorlevel%"
echo [%date% %time%] Server exited with code %EXITCODE%. Restarting in 3 seconds... >> "%LOGFILE%"
timeout /t 3 /nobreak >nul
goto loop
