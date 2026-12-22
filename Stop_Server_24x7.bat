@echo off
title Stop Chat Studio 2 Server & Tunnel
echo Stopping Chat Studio 2 24x7 Server and Global Tunnel...

powershell -NoProfile -Command "Get-CimInstance Win32_Process | Where-Object { $_.ProcessId -ne $PID -and ($_.CommandLine -like '*Chat Studio 2*Server_Watchdog.bat*' -or $_.CommandLine -like '*Chat Studio 2*start_mp4_server.py*' -or $_.CommandLine -like '*Chat Studio 2*Tunnel_Watchdog.bat*' -or $_.CommandLine -like '*Chat Studio 2*tunnel_24x7.py*' -or $_.CommandLine -like '*80:127.0.0.1:8765*localhost.run*') } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }"

echo Done. Chat Studio 2 server and global tunnel have been stopped.
pause
