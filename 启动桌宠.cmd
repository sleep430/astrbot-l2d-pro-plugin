@echo off
setlocal
cd /d "%~dp0"
set "NODE_ENV=production"
set "VITE_DEV_SERVER_URL="
set "ELECTRON_RUN_AS_NODE="
start "" "%~dp0node_modules\electron\dist\electron.exe" .
