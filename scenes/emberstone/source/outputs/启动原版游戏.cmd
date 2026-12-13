@echo off
cd /d "%~dp0"
node "runtime\server.mjs"
if errorlevel 1 pause
