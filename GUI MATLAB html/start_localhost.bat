@echo off
start "" powershell.exe -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 1; Start-Process 'http://localhost:5500/index.html'"
python -m http.server 5500
pause
