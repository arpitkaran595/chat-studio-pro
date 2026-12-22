@echo off
title Chat Studio Pro - MP4 Server
cd /d "%~dp0"
color 0A
echo.
echo  ============================================
echo   Chat Studio Pro - Starting MP4 Server...
echo  ============================================
echo.
echo  Installing required packages (first time only)...
python -m pip install flask imageio-ffmpeg --quiet 2>nul
echo  Starting server... browser will open automatically.
echo.
python start_mp4_server.py
echo.
echo  Server stopped.
pause
