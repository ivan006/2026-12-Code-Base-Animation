@echo off
setlocal
cd /d "%~dp0..\game-bridge" || (echo Bridge folder missing & pause & exit /b 1)
call Launch-Redux.cmd %*
if errorlevel 1 pause

