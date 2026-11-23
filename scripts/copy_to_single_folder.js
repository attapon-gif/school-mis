// scripts/copy_to_single_folder.js
// รวมไฟล์ระบบทั้งหมดไว้ในโฟลเดอร์เดียว: "งานโรงเรียน 19 ต.ค. 69" ทั้งบน Desktop และบน Flash Drive

const fs = require('fs');
const path = require('path');

const PROJECT_ROOT = process.cwd();
const TARGET_FOLDER_NAME = 'งานโรงเรียน 19 ต.ค. 69';
const DESKTOP_DIR = path.join(PROJECT_ROOT, '..'); // c:\Users\funma\OneDrive\Desktop
const DESKTOP_TARGET_DIR = path.join(DESKTOP_DIR, TARGET_FOLDER_NAME);

console.log('================================================================');
console.log(`📁 รวมระบบทั้งหมดไว้ในโฟลเดอร์เดียว: "${TARGET_FOLDER_NAME}"`);
console.log('================================================================');

// 1. ซิงค์ Standalone ให้มั่นใจว่าสดใหม่ 100%
const publicIndexPath = path.join(PROJECT_ROOT, 'public', 'index.html');
const publicIndexContent = fs.readFileSync(publicIndexPath);

fs.writeFileSync(path.join(PROJECT_ROOT, 'เปิดระบบทันที_Double_Click.html'), publicIndexContent);
fs.writeFileSync(path.join(PROJECT_ROOT, 'index.html'), publicIndexContent);
fs.writeFileSync(path.join(PROJECT_ROOT, 'google-apps-script', 'Index.html'), publicIndexContent);

// 2. ฟังก์ชัน copyDirSafe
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
      if (ext === '.mp4') continue;
      if (entry.name.endsWith('.tmp')) continue;
      if (entry.name.endsWith('.zip') && entry.name.includes('EGA_Plus')) continue;

      try {
        fs.copyFileSync(srcPath, destPath);
      } catch (err) {
        console.warn(`⚠️ ข้ามไฟล์: ${entry.name}`);
      }
    }
  }
}

const readmeContent = `================================================================================
🏫 ระบบบริหารงานวิชาการสถานศึกษา (School Academic MIS) - เวอร์ชันพกพา / ย้ายเครื่อง
โฟลเดอร์รวมระบบ: "${TARGET_FOLDER_NAME}"
โรงเรียนดงสวรรค์วิทยา | เวอร์ชันล่าสุด (19 ตุลาคม 2569)
ผู้พัฒนา: นายอรรถพล ฉาไธสง (funmai studio / วชช.หนองบัวลำภู)
================================================================================

โฟลเดอร์นี้รวบรวมไฟล์ทุกอย่างที่จำเป็นสำหรับนำไปใช้งานหรือพัฒนาต่อที่เครื่องอื่นไว้ในที่เดียว:

--------------------------------------------------------------------------------
📌 วิธีที่ 1: ดับเบิลคลิกเปิดใช้งานทันที (Standalone Offline - แนะนำที่สุด)
--------------------------------------------------------------------------------
1. ดับเบิลคลิกที่ไฟล์:
   👉 "เปิดระบบทันที_Double_Click.html"
2. ระบบจะเปิดขึ้นบน Google Chrome หรือ Microsoft Edge โดยอัตโนมัติ
3. ใช้งานได้ครบถ้วน 100% ทุกระบบ:
   - งานผลการเรียน & ปพ.5 / ปพ.6 / แก้ 0 ร มส / เลื่อนชั้นเรียน / จบการศึกษา
   - แก้ไขปุ่มลบวิชา: สามารถเลือกลบเฉพาะรายวิชาที่ต้องการได้ ปลอดภัย ข้อมูลอื่นไม่สูญหาย
   - ตั้งค่าตารางสอน: ตรวจจับและแจ้งเตือนทันทีเมื่อวางวิชาซ้ำเกิน 2 คาบ หรือครูสอนติดกันเกิน 2 คาบ
   - รายชื่อครูและบุคลากรโรงเรียนดงสวรรค์วิทยา 26 ท่าน ครบถ้วน
   - งานแผนการสอน & ลายเซ็นดิจิทัลผู้บริหาร
   - งานนิเทศภายใน & ปฏิทินและภาพถ่าย
   - งานตารางสอน Interactive & จัดสอนแทน Smart Free Teachers
   - งานเยี่ยมบ้าน สพฐ. 4 หน้า + เล่มรายงานสรุปภาพรวมห้อง 9 หน้า
4. ใช้งานได้โดยไม่ต้องต่อเน็ต และไม่ต้องติดตั้ง Node.js

--------------------------------------------------------------------------------
💻 วิธีที่ 2: รันผ่าน Local Node.js Server (พอร์ต 3000)
--------------------------------------------------------------------------------
1. ดับเบิลคลิกที่ไฟล์:
   👉 "เริ่มใช้งานระบบ.bat"
2. ระบบจะเปิดหน้าเว็บที่ http://localhost:3000 ให้อัตโนมัติ
*(มีโฟลเดอร์ node_modules อยู่ในโฟลเดอร์นี้แล้ว รันได้ทันทีไม่ต้องติดตั้งเพิ่ม)*

--------------------------------------------------------------------------------
🛠️ วิธีที่ 3: เปิดโค้ดเพื่อพัฒนาต่อใน Antigravity / VS Code / Cursor
--------------------------------------------------------------------------------
1. คัดลอกโฟลเดอร์ "${TARGET_FOLDER_NAME}" ไปวางไว้บนเครื่องใหม่ (เช่น หน้า Desktop)
2. เปิดโปรแกรม Antigravity หรือ VS Code
3. ไปที่เมนู File > Open Folder... แล้วเลือกโฟลเดอร์นี้
4. สามารถพัฒนาต่อหรือให้ AI ทำงานต่อได้ทันที (มี GEMINI.md และ Skill วิชาการครบ)

--------------------------------------------------------------------------------
📦 ไฟล์ ZIP สำรอง:
--------------------------------------------------------------------------------
- ภายในโฟลเดอร์นี้มีไฟล์ "ระบบงานวิชาการโรงเรียน_ดงสวรรค์วิทยา_ล่าสุด.zip" สำหรับแตกไฟล์สำรองได้ตลอดเวลา

--------------------------------------------------------------------------------
☁️ เข้าใช้งานผ่านระบบออนไลน์ (Google Firebase Hosting):
--------------------------------------------------------------------------------
- 🌐 https://academic-mis.web.app
================================================================================
`;

// 3. คัดลอกลงโฟลเดอร์ Desktop
console.log(`📋 [1/2] กำลังคัดลอกไฟล์ทั้งหมดลงใน Desktop: ${DESKTOP_TARGET_DIR}...`);
copyDirSafe(PROJECT_ROOT, DESKTOP_TARGET_DIR);
fs.writeFileSync(path.join(DESKTOP_TARGET_DIR, 'วิธีเปิดใช้งานเมื่อย้ายเครื่อง_README.txt'), readmeContent, 'utf8');
console.log('✅ คัดลอกไฟล์ลงโฟลเดอร์บน Desktop เรียบร้อย');

// 4. ตรวจหา Flash Drive และคัดลอกหากเชื่อมต่ออยู่
const possibleDrives = ['H:', 'G:', 'E:', 'F:', 'D:', 'I:', 'J:'];
let flashFound = false;

for (const drive of possibleDrives) {
  if (drive === 'C:') continue;
  try {
    if (fs.existsSync(drive)) {
      const testPath = path.join(drive, TARGET_FOLDER_NAME);
      // ตรวจสอบว่าเป็น drive ที่เขียนได้ และมีโฟลเดอร์เป้าหมายเดิมอยู่ หรือเป็น drive H:
      if (drive === 'H:' || fs.existsSync(testPath)) {
        console.log(`📋 [2/2] กำลังซิงค์ไฟล์ไปยัง Flash Drive (${drive}): ${testPath}...`);
        copyDirSafe(PROJECT_ROOT, testPath);
        fs.writeFileSync(path.join(testPath, 'วิธีเปิดใช้งานเมื่อย้ายเครื่อง_README.txt'), readmeContent, 'utf8');
        console.log(`✅ ซิงค์ไฟล์ลง Flash Drive (${drive}) สำเร็จเรียบร้อย`);
        flashFound = true;
      }
    }
  } catch (err) {}
}

if (!flashFound) {
  console.log('ℹ️ ขณะนี้แฟลชไดรฟ์ H: ยังไม่ได้เสียบ โฟลเดอร์รวมระบบฉบับสมบูรณ์พร้อมย้ายเครื่องถูกเตรียมไว้ที่ Desktop เรียบร้อยแล้ว:');
  console.log(`   👉 "${DESKTOP_TARGET_DIR}"`);
  console.log('   (ท่านสามารถเสียบแฟลชไดรฟ์แล้วก๊อปปี้โฟลเดอร์นี้ หรือรันสคริปต์นี้เพื่อซิงค์ได้ทันที)');
}

console.log('================================================================');
console.log(`🎉 เตรียมโฟลเดอร์ "${TARGET_FOLDER_NAME}" เสร็จสมบูรณ์ 100%!`);
console.log('================================================================');
