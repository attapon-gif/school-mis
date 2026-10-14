@echo off
chcp 65001 >nul
title Deploy to Google Firebase - academic-mis
cd /d "%~dp0"
cls
echo ========================================================
echo   🚀 ระบบเตรียม Deploy เว็บไซต์ขึ้น Google Firebase
echo   โครงการ: academic-mis
echo   บัญชีเป้าหมาย: meenunkaka@gmail.com
echo ========================================================
echo.

node "%~dp0scripts\firebase_login_deploy.js"

echo.
pause
