@echo off
setlocal EnableExtensions
title Chat Studio 2 - 24x7 Global Tunnel
cd /d "%~dp0"

set "PYTHONUTF8=1"
set "PYTHONUNBUFFERED=1"

set "PYEXE=C:\Users\arpitkaran\AppData\Local\Programs\Python\Python313\python.exe"
if not exist "%PYEXE%" set "PYEXE=python"

:: Skip duplicate if tunnel_24x7.py is already running
powershell -NoProfile -Command "if (Get-CimInstance Win32_Process -Filter \"Name like 'python%'\" | Where-Object { $_.CommandLine -like '*tunnel_24x7.py*' }) { exit 1 } else { exit 0 }"
if errorlevel 1 exit /b 0

"%PYEXE%" "%~dp0tunnel_24x7.py"
