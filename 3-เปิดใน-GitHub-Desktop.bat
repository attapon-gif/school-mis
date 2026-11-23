@echo off
chcp 65001 >nul
title กำลังเปิดโปรเจกต์ School MIS ใน GitHub Desktop...

set "CURRENT_DIR=%~dp0"
set "GHD_BIN=%LOCALAPPDATA%\GitHubDesktop\bin\github.bat"

if exist "%GHD_BIN%" (
    call "%GHD_BIN%" "%CURRENT_DIR%"
) else if exist "%LOCALAPPDATA%\GitHubDesktop\GitHubDesktop.exe" (
    start "" "%LOCALAPPDATA%\GitHubDesktop\GitHubDesktop.exe"
) else (
    echo ไม่พบโปรแกรม GitHub Desktop บนเครื่องนี้
    echo สามารถดาวน์โหลดได้ที่ https://desktop.github.com/
    pause
)
