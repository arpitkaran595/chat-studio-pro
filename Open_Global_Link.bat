@echo off
cd /d "%~dp0"
if exist "GLOBAL_LINK.txt" (
    type "GLOBAL_LINK.txt"
    echo.
    for /f "usebackq delims=" %%A in (`findstr /R "^https://" "GLOBAL_LINK.txt"`) do (
        echo Opening %%A ...
        start "" "%%A"
    )
) else (
    echo GLOBAL_LINK.txt not found yet. Make sure Run_Server_24x7.vbs is running.
)
pause
