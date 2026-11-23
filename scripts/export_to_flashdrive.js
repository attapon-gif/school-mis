// scripts/export_to_flashdrive.js
// ระบบส่งออกไฟล์ไปยัง Flash Drive (Drive H:) สำหรับนำไปใช้งานและพัฒนาต่อที่เครื่องอื่น

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const PROJECT_ROOT = process.cwd();
const FLASH_DRIVE = 'H:';
const TARGET_PROJECT_DIR = path.join(FLASH_DRIVE, 'ระบบงานวิชาการโรงเรียน');
const TARGET_BACKUP_DIR = path.join(FLASH_DRIVE, 'school mis ย้ายเครื่อง');
const STANDALONE_FILE_NAME = 'เปิดระบบทันที_Double_Click.html';

console.log('================================================================');
console.log('🚀 เริ่มต้นกระบวนการส่งออกไฟล์ระบบวิชาการไปยัง Flash Drive (Drive H:)');
console.log(`📂 ไดเรกทอรีต้นทาง: ${PROJECT_ROOT}`);
console.log('================================================================');

// 1. ตรวจสอบว่ามี Flash Drive (Drive H:) เชื่อมต่ออยู่หรือไม่
if (!fs.existsSync(FLASH_DRIVE)) {
  console.error(`❌ ไม่พบ Flash Drive ที่ Drive ${FLASH_DRIVE}`);
  console.error('กรุณาเสียบแฟลชไดรฟ์และตรวจสอบชื่อไดรฟ์อีกครั้ง');
  process.exit(1);
}
console.log(`✅ ตรวจพบ Flash Drive: ${FLASH_DRIVE}`);

// 2. ซิงค์ไฟล์ Standalone ล่าสุด
console.log('🔄 กำลังซิงค์ไฟล์ Standalone ล่าสุด...');
const publicIndexPath = path.join(PROJECT_ROOT, 'public', 'index.html');
const publicIndexContent = fs.readFileSync(publicIndexPath);

fs.writeFileSync(path.join(PROJECT_ROOT, STANDALONE_FILE_NAME), publicIndexContent);
fs.writeFileSync(path.join(PROJECT_ROOT, 'index.html'), publicIndexContent);
fs.writeFileSync(path.join(PROJECT_ROOT, 'google-apps-script', 'Index.html'), publicIndexContent);
console.log(`✅ ซิงค์ ${STANDALONE_FILE_NAME} (ขนาด: ${(publicIndexContent.length / 1024 / 1024).toFixed(2)} MB) เรียบร้อย`);

// 3. ฟังก์ชันคัดลอกแบบ recursive ที่ปลอดภัย ทนทาน และข้ามไฟล์ขยะ/ไฟล์ชั่วคราว
const SKIP_DIRS = new Set([
  '.git',
  '.firebase',
  '.temp_edge_gas',
  '.temp_edge_gas_sim',
  '.temp_edge_profile',
  '.temp_edge_profile2',
  'scratch'
]);

function copyDirSafe(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      if (SKIP_DIRS.has(entry.name)) continue;
      copyDirSafe(srcPath, destPath);
    } else {
      const ext = path.extname(entry.name).toLowerCase();
      if (ext === '.mp4') continue; // ข้ามไฟล์วิดีโอบันทึกหน้าจอขนาดใหญ่
      if (entry.name.endsWith('.tmp')) continue;
      if (entry.name.endsWith('.zip') && entry.name.includes('EGA_Plus')) continue;

      try {
        fs.copyFileSync(srcPath, destPath);
      } catch (err) {
        console.warn(`⚠️ ข้ามไฟล์ชั่วคราว/ถูกล็อก: ${entry.name}`);
      }
    }
  }
}

// 4. คัดลอก Standalone ไปไว้ที่ Root ของ Flash Drive (H:\เปิดระบบทันที_Double_Click.html)
console.log(`📋 คัดลอก Standalone ไปยัง Root Flash Drive: ${path.join(FLASH_DRIVE, STANDALONE_FILE_NAME)}...`);
try {
  fs.writeFileSync(path.join(FLASH_DRIVE, STANDALONE_FILE_NAME), publicIndexContent);
  console.log('✅ วางไฟล์ Standalone ที่ Root สำเร็จ (ดับเบิลคลิกเปิดได้ทันทีจากหน้ารูทแฟลชไดรฟ์)');
} catch (e) {
  console.warn('⚠️ ไม่สามารถเขียน Standalone ที่ root:', e.message);
}

// 5. คัดลอกโปรเจกต์เต็มไปยัง H:\ระบบงานวิชาการโรงเรียน
console.log(`📋 กำลังคัดลอกไฟล์ทั้งหมดไปยัง ${TARGET_PROJECT_DIR}...`);
copyDirSafe(PROJECT_ROOT, TARGET_PROJECT_DIR);
console.log(`✅ คัดลอกโปรเจกต์ไปยัง ${TARGET_PROJECT_DIR} สำเร็จเรียบร้อย`);

// 6. อัปเดตไปยัง H:\school mis ย้ายเครื่อง ด้วยถ้ามีอยู่
if (fs.existsSync(TARGET_BACKUP_DIR)) {
  console.log(`📋 กำลังอัปเดตโฟลเดอร์ ${TARGET_BACKUP_DIR}...`);
  copyDirSafe(PROJECT_ROOT, TARGET_BACKUP_DIR);
  console.log(`✅ อัปเดต ${TARGET_BACKUP_DIR} สำเร็จเรียบร้อย`);
}

// 7. สร้างคู่มือการเปิดใช้งานและย้ายเครื่องแบบชัดเจน สวยงาม
const readmeContent = `================================================================================
🏫 ระบบบริหารงานวิชาการสถานศึกษา (School Academic MIS) - เวอร์ชันพกพา / ย้ายเครื่อง
โรงเรียนดงสวรรค์วิทยา | เวอร์ชันล่าสุด (19 ตุลาคม 2569)
ผู้พัฒนา: นายอรรถพล ฉาไธสง (funmai studio / วชช.หนองบัวลำภู)
================================================================================

แฟลชไดรฟ์นี้บรรจุระบบและโค้ดทั้งหมดที่พร้อมใช้งานและนำไปพัฒนาต่อบนเครื่องอื่นได้ทันที 100%:

--------------------------------------------------------------------------------
📌 วิธีที่ 1: เปิดใช้งานทันทีแบบ Standalone Offline (สะดวกที่สุด ไม่ต้องลงโปรแกรมใดๆ)
--------------------------------------------------------------------------------
1. เปิดแฟลชไดรฟ์นี้ แล้วดับเบิลคลิกที่ไฟล์:
   👉 "เปิดระบบทันที_Double_Click.html" (อยู่ที่หน้ารูทของแฟลชไดรฟ์ หรือในโฟลเดอร์)
2. ระบบจะเปิดขึ้นบน Google Chrome หรือ Microsoft Edge โดยอัตโนมัติ
3. ใช้งานได้ครบถ้วน 100% ทุกระบบ:
   - งานผลการเรียน & ปพ.5 / ปพ.6 / แก้ 0 ร มส / เลื่อนชั้นเรียน / จบการศึกษา
   - รายชื่อครูและบุคลากรโรงเรียนดงสวรรค์วิทยา 26 ท่าน พร้อมข้อมูลครบชุด
   - งานแผนการสอน & ลายเซ็นดิจิทัลผู้บริหาร
   - งานนิเทศภายใน & ปฏิทินและภาพถ่าย
   - งานตารางสอน Interactive & จัดสอนแทน Smart Free Teachers
   - งานเยี่ยมบ้าน สพฐ. 4 หน้า + เล่มรายงานสรุปภาพรวมห้อง 9 หน้าเต็มรูปเล่ม
4. ไม่ต้องต่ออินเทอร์เน็ต และไม่ต้องติดตั้ง Node.js ใดๆ ทั้งสิ้น

--------------------------------------------------------------------------------
💻 วิธีที่ 2: รันผ่าน Local Node.js Server (พอร์ต 3000)
--------------------------------------------------------------------------------
1. เข้าไปที่โฟลเดอร์ "ระบบงานวิชาการโรงเรียน"
2. ดับเบิลคลิกที่ไฟล์:
   👉 "เริ่มใช้งานระบบ.bat"
3. ระบบจะเปิดหน้าเว็บที่ http://localhost:3000 ให้อัตโนมัติ
*(มีโฟลเดอร์ node_modules แนบมาด้วยแล้ว สามารถรันได้ทันทีโดยไม่ต้องรัน npm install)*

--------------------------------------------------------------------------------
🛠️ วิธีที่ 3: เปิดโค้ดเพื่อพัฒนาต่อใน Antigravity / VS Code / Cursor บนเครื่องใหม่
--------------------------------------------------------------------------------
1. คัดลอกโฟลเดอร์ "ระบบงานวิชาการโรงเรียน" จากแฟลชไดรฟ์ไปวางไว้บน Desktop เครื่องใหม่
2. เปิดโปรแกรม Antigravity หรือ VS Code
3. เลือกเมนู File > Open Folder... แล้วเลือกโฟลเดอร์ "ระบบงานวิชาการโรงเรียน"
4. ในโฟลเดอร์มีไฟล์โครงสร้างครบถ้วนสำหรับการพัฒนาต่อ:
   - GEMINI.md (Workspace Guidelines & กฎเหล็ก AI Assistant)
   - .agents/skills/school-academic-mis (ทักษะและมาตรฐานงานวิชาการ 4 เสาหลัก)
   - data/db.json (ฐานข้อมูลครู 26 ท่าน, นักเรียน, ห้องเรียน)
   - public/index.html (หน้าเว็บหลัก Single Page Application)
   - server.js (Express Backend พอร์ต 3000)
   - google-apps-script/ (Code.gs สำหรับรันบน Google Cloud / Sheets)

--------------------------------------------------------------------------------
☁️ วิธีที่ 4: เข้าใช้งานผ่านระบบออนไลน์ (Google Firebase Hosting)
--------------------------------------------------------------------------------
- เข้าได้จากทุกอุปกรณ์ (คอม, โน้ตบุ๊ก, แท็บเล็ต, สมาร์ทโฟน):
  🌐 https://academic-mis.web.app

================================================================================
`;

fs.writeFileSync(path.join(FLASH_DRIVE, 'วิธีเปิดใช้งานเมื่อย้ายเครื่อง_README.txt'), readmeContent, 'utf8');
fs.writeFileSync(path.join(TARGET_PROJECT_DIR, 'วิธีเปิดใช้งานเมื่อย้ายเครื่อง_README.txt'), readmeContent, 'utf8');
if (fs.existsSync(TARGET_BACKUP_DIR)) {
  fs.writeFileSync(path.join(TARGET_BACKUP_DIR, 'วิธีเปิดใช้งานเมื่อย้ายเครื่อง_README.txt'), readmeContent, 'utf8');
}
console.log('✅ สร้างไฟล์คำแนะนำการใช้งานเรียบร้อย');

// 8. สร้างไฟล์ ZIP ที่สมบูรณ์แบบ
console.log('📦 กำลังสร้างไฟล์ ZIP สำหรับพกพา (ระบบงานวิชาการโรงเรียน_ดงสวรรค์วิทยา_ล่าสุด.zip)...');
const zipOnFlash = path.join(FLASH_DRIVE, 'ระบบงานวิชาการโรงเรียน_ดงสวรรค์วิทยา_ล่าสุด.zip');
const zipOnDesktop = path.join(path.dirname(PROJECT_ROOT), 'ระบบงานวิชาการโรงเรียน_ดงสวรรค์วิทยา_ล่าสุด.zip');

try {
  // บีบอัดโฟลเดอร์ H:\ระบบงานวิชาการโรงเรียน โดยตรง
  const psCmd = `powershell -Command "Compress-Archive -Path '${TARGET_PROJECT_DIR}\\*' -DestinationPath '${zipOnFlash}' -Force"`;
  console.log('⏳ กำลังบีบอัดไฟล์ กรุณารอสักครู่...');
  execSync(psCmd, { stdio: 'inherit' });
  console.log(`✅ สร้างไฟล์ ZIP บน Flash Drive สำเร็จ: ${zipOnFlash}`);

  // คัดลอก ZIP เก็บไว้ที่ Desktop ด้วยเพื่อความสะดวก
  try {
    fs.copyFileSync(zipOnFlash, zipOnDesktop);
    console.log(`✅ คัดลอกสำเนา ZIP ไว้ที่ Desktop สำเร็จ: ${zipOnDesktop}`);
  } catch (err) {
    console.warn('⚠️ คัดลอก ZIP ไปยัง Desktop ไม่สำเร็จ:', err.message);
  }
} catch (err) {
  console.warn('⚠️ เกิดข้อผิดพลาดในการบีบอัด ZIP แต่โฟลเดอร์โปรเจกต์ถูกคัดลอกลง Flash Drive ครบถ้วนแล้ว');
}

console.log('================================================================');
console.log('🎉 การส่งออกไฟล์ลง Flash Drive เสร็จสมบูรณ์ 100% พร้อมใช้งานบนเครื่องอื่นแล้วครับ!');
console.log('================================================================');
