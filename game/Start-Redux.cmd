@echo off
setlocal
cd /d "%USERPROFILE%\Documents\Github\2026-12-Code-Base-Animation\tools\redux-bridge" || (echo Bridge folder missing & pause & exit /b 1)
call Launch-Redux.cmd %*
if errorlevel 1 pause
