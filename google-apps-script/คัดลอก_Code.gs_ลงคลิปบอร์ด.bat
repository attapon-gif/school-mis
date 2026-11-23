@echo off
chcp 65001 >nul
title คัดลอกโค้ด Code.gs ลงคลิปบอร์ด
echo กำลังคัดลอกโค้ด Code.gs ลงในคลิปบอร์ด (Clipboard)...
powershell -NoProfile -Command "Get-Content -Path '%~dp0Code.gs' -Raw -Encoding UTF8 | Set-Clipboard"
echo ========================================================
echo [OK] คัดลอกโค้ด Code.gs เรียบร้อยแล้ว!
echo ท่านสามารถไปที่หน้าต่าง Google Apps Script แล้วกด Ctrl + A แล้วกด Ctrl + V ได้ทันที
echo ========================================================
pause
