const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const destZip = 'C:\\Users\\funma\\OneDrive\\Desktop\\school_mis_อัปเดตล่าสุด_พร้อมทำต่อที่ทำงาน.zip';
if (fs.existsSync(destZip)) {
  fs.unlinkSync(destZip);
}

// Temporary staging folder
const stagingDir = path.join(process.cwd(), '_temp_zip_staging');
if (fs.existsSync(stagingDir)) {
  fs.rmSync(stagingDir, { recursive: true, force: true });
}
fs.mkdirSync(stagingDir, { recursive: true });

const itemsToCopy = [
  'public',
  'data',
  'google-apps-script',
  'server.js',
  'package.json',
  'index.html',
  'เปิดระบบทันที_Double_Click.html',
  'เริ่มใช้งานระบบ.bat',
  '1-ดึงงานล่าสุด_Git_Pull.bat',
  '2-ส่งงานขึ้น_Git_Push.bat',
  '3-เปิดใน-GitHub-Desktop.bat',
  '.gitignore',
  'firebase.json',
  'คู่มือการใช้งาน_ฉบับอบรมครู.html',
  'คู่มือการใช้งาน_ระบบบริหารงานวิชาการ.html',
  'คู่มือเริ่มต้นใช้งาน_README.txt',
  'วิธีเปิดใช้งานเมื่อย้ายเครื่อง.txt',
  'ระบบการลาออนไลน์_และจัดสอนแทน_แยกเดี่ยว'
];

function copyRecursive(src, dest) {
  if (!fs.existsSync(src)) return;
  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    fs.readdirSync(src).forEach(child => {
      copyRecursive(path.join(src, child), path.join(dest, child));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

console.log('Staging files...');
for (const item of itemsToCopy) {
  const srcPath = path.join(process.cwd(), item);
  const destPath = path.join(stagingDir, item);
  copyRecursive(srcPath, destPath);
}

console.log('Compressing to zip on Desktop...');
execSync(`powershell -NoProfile -Command "Compress-Archive -Path '${stagingDir}\\*' -DestinationPath '${destZip}' -Force"`);

// Cleanup staging
fs.rmSync(stagingDir, { recursive: true, force: true });

const zipStat = fs.statSync(destZip);
console.log(`✅ Created ${destZip} (${(zipStat.size / 1024 / 1024).toFixed(2)} MB)`);
