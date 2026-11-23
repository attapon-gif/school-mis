const fs = require('fs');
const path = require('path');

const srcRoot = path.resolve(__dirname, '..');
const targetRoot = 'H:/งานโรงเรียน 19 ต.ค. 69';
const desktopBackupRoot = 'C:/Users/funma/OneDrive/Desktop/งานโรงเรียน 19 ต.ค. 69';

console.log('================================================================');
console.log('🚀 เริ่มต้นซิงค์และอัปเดตไฟล์ทั้งหมดลง Flash Drive (H:)');
console.log('เป้าหมายหลัก:', targetRoot);
console.log('เป้าหมายสำรอง:', desktopBackupRoot);
console.log('================================================================\n');

// Helper to copy file safely
function copyFileSafe(src, dst) {
  try {
    const dstDir = path.dirname(dst);
    if (!fs.existsSync(dstDir)) fs.mkdirSync(dstDir, { recursive: true });
    fs.copyFileSync(src, dst);
    const size = fs.statSync(dst).size;
    console.log(`✅ คัดลอกสำเร็จ: ${path.relative(targetRoot, dst)} (${(size / 1024).toFixed(1)} KB)`);
    return true;
  } catch (err) {
    console.error(`❌ ผิดพลาด: ${dst}`, err.message);
    return false;
  }
}

// Helper to copy directory recursively
function copyDirRecursive(srcDir, dstDir) {
  if (!fs.existsSync(srcDir)) return;
  if (!fs.existsSync(dstDir)) fs.mkdirSync(dstDir, { recursive: true });
  
  const entries = fs.readdirSync(srcDir, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(srcDir, entry.name);
    const dstPath = path.join(dstDir, entry.name);
    
    // Ignore node_modules, .git, temp files
    if (entry.name === 'node_modules' || entry.name === '.git' || entry.name.startsWith('.system_')) continue;
    
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, dstPath);
    } else {
      fs.copyFileSync(srcPath, dstPath);
    }
  }
}

const destinations = [targetRoot, desktopBackupRoot];

for (const dest of destinations) {
  console.log(`\n📦 กำลังอัปเดตไปยัง: ${dest}...`);
  
  // 1. Core single files
  const coreFiles = [
    'public/index.html',
    'public/manual.html',
    'public/css/style.css',
    'เปิดระบบทันที_Double_Click.html',
    'index.html',
    'server.js',
    'package.json',
    'package-lock.json',
    'GEMINI.md',
    'START_HERE_ANTIGRAVITY.md',
    'firestore.rules',
    'firebase.json',
    '.firebaserc',
    'data/db.json',
    'google-apps-script/Code.gs',
    'google-apps-script/Index.html',
    'คู่มือการใช้งาน_ฉบับอบรมครู.html',
    'คู่มือการใช้งาน_ระบบบริหารงานวิชาการสถานศึกษา_ฉบับอบรมครู.md',
    'Deploy_Firebase.bat',
    'Deploy_สู่_Google_Firebase.bat',
    'เริ่มใช้งานระบบ.bat'
  ];

  for (const rel of coreFiles) {
    const src = path.join(srcRoot, rel);
    const dst = path.join(dest, rel);
    if (fs.existsSync(src)) {
      copyFileSafe(src, dst);
    }
  }

  // 2. Sync scripts directory
  console.log(`🔄 กำลังคัดลอกโฟลเดอร์ scripts/...`);
  copyDirRecursive(path.join(srcRoot, 'scripts'), path.join(dest, 'scripts'));

  // 3. Sync standalone leave system directory
  console.log(`🔄 กำลังคัดลอกโฟลเดอร์ ระบบการลาออนไลน์_และจัดสอนแทน_แยกเดี่ยว/...`);
  copyDirRecursive(
    path.join(srcRoot, 'ระบบการลาออนไลน์_และจัดสอนแทน_แยกเดี่ยว'),
    path.join(dest, 'ระบบการลาออนไลน์_และจัดสอนแทน_แยกเดี่ยว')
  );

  // 4. Update ทำต่อเครื่องที่ทำงาน
  const workDir = path.join(dest, 'ทำต่อเครื่องที่ทำงาน');
  if (!fs.existsSync(workDir)) fs.mkdirSync(workDir, { recursive: true });

  // Update SKILL.md in workDir
  const skillSrc = path.join(srcRoot, '.agents', 'skills', 'school-academic-mis', 'SKILL.md');
  if (fs.existsSync(skillSrc)) {
    copyFileSafe(skillSrc, path.join(workDir, 'SKILL.md'));
    copyFileSafe(skillSrc, path.join(dest, 'SKILL.md'));
    copyFileSafe(skillSrc, path.join(dest, '.agents', 'skills', 'school-academic-mis', 'SKILL.md'));
  }

  // Also copy reference docs to workDir
  copyFileSafe(path.join(srcRoot, 'GEMINI.md'), path.join(workDir, 'GEMINI.md'));
  copyFileSafe(path.join(srcRoot, 'START_HERE_ANTIGRAVITY.md'), path.join(workDir, 'START_HERE_ANTIGRAVITY.md'));
  copyFileSafe(path.join(srcRoot, 'เปิดระบบทันที_Double_Click.html'), path.join(workDir, 'เปิดระบบทันที_Double_Click.html'));
  copyFileSafe(path.join(srcRoot, 'คู่มือการใช้งาน_ฉบับอบรมครู.html'), path.join(workDir, 'คู่มือการใช้งาน_ฉบับอบรมครู.html'));
  copyFileSafe(path.join(srcRoot, 'คู่มือการใช้งาน_ระบบบริหารงานวิชาการสถานศึกษา_ฉบับอบรมครู.md'), path.join(workDir, 'คู่มือการใช้งาน_ระบบบริหารงานวิชาการสถานศึกษา_ฉบับอบรมครู.md'));
  
  // Copy installer batch scripts to workDir
  copyFileSafe(path.join(srcRoot, 'scripts', 'build_work_skill_package.js'), path.join(workDir, 'build_work_skill_package.js'));
  
  const batchInstaller = `@echo off
chcp 65001 >nul
title ติดตั้งสกิล School Academic MIS สำหรับ Antigravity บนเครื่องนี้
cls
echo ================================================================
echo  🏫 ติดตั้งสกิล "school-academic-mis" สำหรับ Antigravity บนเครื่องนี้
echo  ผู้พัฒนา: นายอรรถพล ฉาไธสง (funmai studio)
echo ================================================================
echo.

set "TARGET_GLOBAL_1=%USERPROFILE%\\.gemini\\config\\skills\\school-academic-mis"
set "TARGET_GLOBAL_2=%USERPROFILE%\\.gemini\\antigravity\\skills\\school-academic-mis"
set "SCRIPT_DIR=%~dp0"

echo [1/3] กำลังสร้างโฟลเดอร์สกิลบนเครื่องคอมพิวเตอร์...
if not exist "%TARGET_GLOBAL_1%" mkdir "%TARGET_GLOBAL_1%"
if not exist "%TARGET_GLOBAL_2%" mkdir "%TARGET_GLOBAL_2%"

echo [2/3] กำลังคัดลอกไฟล์ SKILL.md เข้าสู่ระบบ Antigravity...
copy /Y "%SCRIPT_DIR%SKILL.md" "%TARGET_GLOBAL_1%\\SKILL.md" >nul
copy /Y "%SCRIPT_DIR%SKILL.md" "%TARGET_GLOBAL_2%\\SKILL.md" >nul

if exist "%SCRIPT_DIR%references" (
    xcopy /Y /E /I "%SCRIPT_DIR%references" "%TARGET_GLOBAL_1%\\references" >nul
    xcopy /Y /E /I "%SCRIPT_DIR%references" "%TARGET_GLOBAL_2%\\references" >nul
)

echo [3/3] ตรวจสอบการติดตั้ง...
if exist "%TARGET_GLOBAL_1%\\SKILL.md" (
    echo.
    echo ================================================================
    echo  🎉 ติดตั้งสกิลสำเร็จเรียบร้อยแล้ว 100%!
    echo  ตำแหน่งสกิล: %TARGET_GLOBAL_1%
    echo  เมื่อเปิด Antigravity AI จะมีทักษะระบบวิชาการโรงเรียนดงสวรรค์วิทยาทันที
    echo ================================================================
) else (
    echo.
    echo ⚠️ เกิดข้อผิดพลาดในการคัดลอกไฟล์ กรุณาตรวจสอบสิทธิ์ของระบบ
)

echo.
pause
`;
  fs.writeFileSync(path.join(workDir, 'ติดตั้งสกิลบนเครื่องนี้_1_Click.bat'), batchInstaller, 'utf8');

  const batchLauncher = `@echo off
chcp 65001 >nul
title เปิด Antigravity พัฒนาระบบวิชาการโรงเรียนดงสวรรค์วิทยา
cd /d "%~dp0.."
echo กำลังเปิดโปรแกรมพัฒนา...
where agy >nul 2>&1
if %ERRORLEVEL% equ 0 (
    agy .
) else (
    where code >nul 2>&1
    if %ERRORLEVEL% equ 0 (
        code .
    ) else (
        explorer .
    )
)
`;
  fs.writeFileSync(path.join(workDir, 'เปิด_Antigravity_ที่ทำงาน.bat'), batchLauncher, 'utf8');
}

console.log('\n================================================================');
console.log('🎉 อัปเดตและซิงค์ข้อมูลลง Flash Drive (H:) เสร็จสมบูรณ์ 100%!');
console.log('================================================================');
