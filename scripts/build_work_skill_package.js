// scripts/build_work_skill_package.js
// สร้างชุดสกิล Antigravity และระบบเตรียมพร้อมพัฒนาต่อที่เครื่องทำงาน
// ลงในโฟลเดอร์ H:\งานโรงเรียน 19 ต.ค. 69\ทำต่อเครื่องที่ทำงาน และ Desktop

const fs = require('fs');
const path = require('path');

const PROJECT_ROOT = process.cwd();
const H_TARGET_DIR = 'H:/งานโรงเรียน 19 ต.ค. 69/ทำต่อเครื่องที่ทำงาน';
const DESKTOP_TARGET_DIR = 'C:/Users/funma/OneDrive/Desktop/งานโรงเรียน 19 ต.ค. 69/ทำต่อเครื่องที่ทำงาน';

console.log('================================================================');
console.log('🚀 เริ่มต้นสร้างสกิลสำหรับพัฒนาต่อเครื่องที่ทำงาน (Work PC Skill Package)');
console.log('================================================================');

// 1. เนื้อหา SKILL.md ฉบับสมบูรณ์ 16 ระบบ
const skillContent = `---
name: school-academic-mis
description: >-
  คู่มือมาตรฐาน สถาปัตยกรรม และแนวทางการพัฒนาต่อยอดระบบบริหารงานวิชาการสถานศึกษา (School Academic MIS) ครบ 16 ระบบหลัก
  ครอบคลุม: ผลการเรียนและแก้ 0 ร มส, ปพ.5/ปพ.6, แผนการสอนและลายเซ็นดิจิทัล, นิเทศภายใน, ตารางสอน Interactive, ระบบการลาออนไลน์และจัดสอนแทนอัตโนมัติ (Smart Free Teachers), และระบบดูแลช่วยเหลือนักเรียน
---

# ทักษะ: ระบบบริหารงานวิชาการสถานศึกษา (School Academic MIS) - เวอร์ชันพัฒนาต่อที่ทำงาน

ทักษะนี้เป็นคู่มือความรู้ สถาปัตยกรรม กฎเหล็ก และแนวทางการเขียนโค้ดสำหรับ **Antigravity AI Assistant** (รวมถึง Cursor, VS Code, และ Claude/Gemini CLI) เมื่อนำโครงการ **ระบบบริหารงานวิชาการสถานศึกษา (School Academic MIS) - เวอร์ชัน FM** ไปพัฒนาต่อยอดหรือบำรุงรักษาบนเครื่องคอมพิวเตอร์ที่ทำงาน (Office / School PC)

---

## 1. ข้อมูลโครงการและเจ้าของโครงการ (Project Information)
* **ชื่อโครงการ**: ระบบบริหารงานวิชาการสถานศึกษา (School Academic MIS) - เวอร์ชัน FM
* **สถานศึกษาตั้งต้น**: โรงเรียนดงสวรรค์วิทยา | สำนักงานเขตพื้นที่การศึกษา
* **ผู้พัฒนา / เจ้าของโครงการ**: **นายอรรถพล ฉาไธสง (funmai studio / วชช.หนองบัวลำภู)**
* **ปีการศึกษาและภาคเรียนปัจจุบัน**: ภาคเรียนที่ 2 ปีการศึกษา 2569

---

## 2. โครงสร้าง 16 ระบบวิชาการและกิจการนักเรียน (The 16 Subsystems)

ระบบถูกออกแบบเป็น Single Page Application (SPA) รวมทุกระบบไว้ในหน้าเดียวอย่างสมบูรณ์แบบ:

### 🔹 กลุ่มที่ 1: เมนูบริหารจัดการ & วิชาการส่วนกลาง (Admin / Director / Academic)
1. **แดชบอร์ดสรุปสถิติภาพรวม (Dashboard - \`#tab-dashboard\`)**: KPI เกรด, แผนภูมิวงกลมผลการเรียน, ยอดติด 0 ร มส, ปฏิทินปฏิบัติงานวิชาการ
2. **ระบบงานแจ้งผลการเรียน (Grades - \`#tab-grades\`)**: สรุปยอดเกรดรายชั้น, ตัวกรองกลุ่มติด 0 ร มส, ส่งออกและนำเข้าข้อมูล
3. **พอร์ทัลผลการเรียน ปพ.6 & พิมพ์ ปพ.6 (\`#tab-student\`)**: ค้นหานักเรียนรายบุคคล, พิมพ์สมุด ปพ.6 รายคน หรือ **พิมพ์ยกชั้นเรียน (Batch Print)** แบบ A4 สองหน้า/พับครึ่ง
4. **ระบบตรวจแผนการสอน & ลายเซ็น ผอ. (\`#tab-plans\`)**: ตรวจแผนออนไลน์, บันทึกหลังสอน 3 ด้าน, ประทับตราลายเซ็นดิจิทัล ผอ. อัตโนมัติ
5. **ระบบการนิเทศภายในสถานศึกษา (\`#tab-supervision\`)**: ปฏิทินนัดหมายนิเทศ, เกณฑ์รูบริก 5 ด้าน 100 คะแนน, คลังรูปภาพ Active Learning, พิมพ์รายงานนิเทศ
6. **ระบบตารางสอน Interactive & จัดสอนแทน (\`#tab-timetable\`)**: Interactive Grid คาบ 1-7 (จันทร์-ศุกร์), ระบบตรวจจับเวลา/ครู/ห้องชนกัน, พิมพ์ตารางสอนแนวนอน A4
7. **ระบบการลาออนไลน์ & บันทึกจัดสอนแทน (\`#tab-leave\`)**: ยื่นใบลา, คำนวณวันทำการ, สแกนตารางสอนครูผู้ลา, จับคู่ครูสอนแทนด้วย Smart Free Teachers, ผอ. อนุมัติพร้อมลายเซ็นดิจิทัล, พิมพ์ใบลา สพฐ. และใบสอนแทน
8. **ระบบนำเข้ารายชื่อนักเรียน DMC / Excel (\`#tab-dmc-students\`)**: จัดการข้อมูลนักเรียน, นำเข้าไฟล์ \`.xlsx\`, ตรวจสอบรหัสประจำตัวและเลข ปชช. 13 หลัก
9. **ระบบรับ-ย้าย และจำหน่ายนักเรียน (\`#tab-transfers\`)**: บันทึกย้ายเข้า, ย้ายออก, พักการเรียน, สำเร็จการศึกษา
10. **ระบบคำร้องและการสอบแก้ตัว 0 ร มส (\`#tab-remedial\`)**: บันทึกคำร้องขอสอบแก้ตัว, อัปเดตคะแนนใหม่, ปรับเกรดส่งงานทะเบียน
11. **ระบบจัดตารางสอบกลางภาค/ปลายภาค (\`#tab-exam-schedule\`)**: จัดห้องสอบ, ตารางคุมสอบครู, พิมพ์ตารางสอบ
12. **ปฏิทินปฏิบัติงานวิชาการ (\`#tab-academic-calendar\`)**: ปฏิทินกิจกรรมวิชาการพร้อมแถบกรองแยกภาคเรียนที่ 1/2 และปีการศึกษา 2568, 2569, 2570, พิมพ์ปฏิทิน A4
13. **ศูนย์รวมการพิมพ์เอกสารวิชาการ (Print Center - \`#tab-print-center\`)**: คลังรวมคำสั่งพิมพ์เอกสารทางการ ปพ., ตารางสอน, ใบลา, รายงานนิเทศ
14. **ระบบทะเบียนครูและบุคลากร (\`#tab-personnel\`)**: จัดการข้อมูลครู 26 ท่าน, กลุ่มสาระฯ, ฝ่ายงาน, เบอร์โทรศัพท์
15. **ระบบจัดการบัญชีและกำหนดสิทธิ์ผู้ใช้งาน (\`#tab-users\`)**: สลับ 5 บทบาท, ตั้งรหัสผ่าน, กำหนดสิทธิ์เมนู
16. **ตั้งค่าข้อมูลสถานศึกษา & ลายเซ็นดิจิทัล (\`#tab-settings\`)**: เปลี่ยนชื่อโรงเรียน, อัปโหลดไฟล์ภาพลายเซ็น ผอ. (PNG โปร่งใส), สำรองและกู้คืนฐานข้อมูล 1-Click

### 🔹 กลุ่มที่ 2: ระบบดูแลช่วยเหลือนักเรียน & กิจการนักเรียนสำหรับครูผู้สอน (13 ระบบครู)
* ปพ.5 สมบูรณ์แบบ (\`#tab-pp5\`), ส่งงานวิจัยชั้นเรียน CAR (\`#tab-research\`), คลังดาวน์โหลดสื่อ (\`#tab-downloads\`), เช็คชื่อเข้าเรียนรายวัน (\`#tab-attendance-daily\`), เยี่ยมบ้านนักเรียน GPS (\`#tab-homevisit\`), บันทึกพฤติกรรม (\`#tab-behavior\`), น้ำหนัก-ส่วนสูง BMI (\`#tab-bmi\`), สมุดออมทรัพย์ (\`#tab-savings\`), ชุมนุมออนไลน์ (\`#tab-clubs\`), ลูกเสือ-เนตรนารี (\`#tab-scouts\`), แผนการศึกษาเฉพาะบุคคล IEP (\`#tab-iep\`)

---

## 3. สถาปัตยกรรมและไฟล์สำคัญของโครงการ (Architecture)

1. **โหมด Single-File Standalone (ใช้งานได้ทันที 100% โดยไม่ต้องมี Node.js)**:
   * ไฟล์หลัก: \`เปิดระบบทันที_Double_Click.html\` (และ \`index.html\` ที่ root)
   * ทำงานแบบ Client-Side SPA ดับเบิลคลิกเปิดบน Chrome หรือ Edge ได้ทันทีทุกเครื่อง
2. **โหมด Local Web Application (Node.js + Express Backend)**:
   * เซิร์ฟเวอร์: \`server.js\` พอร์ต \`3000\`
   * ฐานข้อมูล: \`data/db.json\` (Local JSON Database พกพาสะดวก ไม่ต้องลง SQL Server)
   * ไฟล์ฝั่งผู้ใช้: \`public/index.html\`, \`public/manual.html\`, \`public/css/style.css\`
3. **โหมด Cloud (Firebase Hosting & Google Apps Script)**:
   * เว็บไซต์ออนไลน์: 🌐 **https://academic-mis.web.app**
   * GAS Backend: \`google-apps-script/Code.gs\` และ \`google-apps-script/Index.html\`

---

## 4. โครงสร้างตัวแปรหลักในระบบ (State & Data Reference)

ตัวแปรใน \`public/index.html\` (และไฟล์ Standalone):
* \`state\`: เก็บ \`schoolInfo\`, \`teachers\`, \`classrooms\`, \`rooms\`, \`periods\`, \`days\`, \`academicYear\`, \`term\`, \`currentRole\`, \`currentUser\`
* \`leaveRequestsList\`: รายการคำขอลาทั้งหมด (id, teacherName, leaveType, startDate, endDate, timespan, durationDays, reason, contactInfo, status, directorComment, directorSignature, affectedPeriods)
* \`substituteList\`: รายการจัดสอนแทน (id, leaveId, date, day, period, classroom, subject, absentTeacherName, absentReason, subTeacherName, remark, status)
* \`timetablesList\`: ตารางสอนทั้งหมด 270+ คาบ (id, academicYear, term, day, period, classroom, subject, teacherName, room)
* \`lessonPlansData\`: รายการแผนการจัดการเรียนรู้ (id, subject, classroom, unitName, status, signatureStampUrl, postTeachingRecord)
* \`allGradesRaw\`: คะแนนดิบและผลการประเมิน ปพ.5 ทุกวิชา
* \`supervisionList\`: รายการนัดหมายและผลการนิเทศ 5 ด้าน 100 คะแนน

### คีย์ใน LocalStorage:
* \`fm_core_data\`: บันทึกข้อมูลทั้งระบบแบบ JSON
* \`fm_leave_requests_data\`: รายการคำขอลา
* \`fm_substitute_data\`: ประวัติการจัดสอนแทน
* \`fm_timetables_data\`: ตารางสอน
* \`fm_lesson_plans_data\`: แผนการสอน
* \`fm_teachers_data\`: ข้อมูลครู 26 ท่าน
* \`fm_academic_year\` & \`fm_academic_term\`: ปีการศึกษาและเทอมปัจจุบัน

---

## 5. กฎเหล็กในการแก้ไขโค้ด (Mandatory Development Rules)

1. **กฎการซิงค์ไฟล์ Standalone เสมอ (Strict Synchronization)**:
   * เมื่อแก้ไขโค้ดใน \`public/index.html\` ให้คัดลอกทับไปยัง:
     - \`เปิดระบบทันที_Double_Click.html\`
     - \`index.html\` (ที่โฟลเดอร์ root)
     - \`google-apps-script/Index.html\`
     - โฟลเดอร์รวมระบบบน Desktop และ Flash Drive
   * เพื่อให้ผู้ใช้สามารถดับเบิลคลิกไฟล์เดียวได้ตลอดเวลา
2. **การรักษาความสมบูรณ์ของข้อมูลจริงในฐานข้อมูล**:
   * อย่าลบหรือทำโครงสร้าง \`data/db.json\` และ Mock Data เสียหาย โดยเฉพาะรายชื่อครูโรงเรียนดงสวรรค์วิทยา 26 ท่าน และตารางสอนตั้งต้น
3. **การออกแบบ UI/UX & มาตรฐานงานสารบรรณ**:
   * ภาษาไทยทางการ ถูกระเบียบวิชาการสถานศึกษา สพฐ.
   * ดีไซน์ Modern TailwindCSS สะอาด สบายตา คมชัด
   * ฟอนต์: Prompt (UI) และ Sarabun / TH Sarabun PSK (เอกสารทางการ)
   * ระบบพิมพ์เอกสารทางราชการ (A4 Portrait / Landscape) ต้องจัดหน้าพอดีกระดาษ ไม่ล้นขอบ
4. **การตรวจสอบ Syntax ก่อนบันทึกเสมอ**:
   * ทุกครั้งที่แก้ไขโค้ด JavaScript ให้รันคำสั่งตรวจสอบ:
     \`\`\`cmd
     node -e "const fs = require('fs'); const c = fs.readFileSync('public/index.html', 'utf8'); /* test parse script block */"
     \`\`\`

---

## 6. คำสั่งลัดและวิธี Deploy โครงการ (Commands & Deployment)

* **รันระบบบนเครื่องแบบ Local Server**:
  \`\`\`cmd
  node server.js
  \`\`\`
* **คัดลอกและซิงค์ระบบลงโฟลเดอร์เดียว (Desktop & Flash Drive)**:
  \`\`\`cmd
  node scripts/copy_to_single_folder.js
  \`\`\`
* **Deploy ขึ้น Firebase Hosting (ออนไลน์จริง)**:
  \`\`\`cmd
  cmd /c npx firebase-tools deploy --only hosting
  \`\`\`

---
*เอกสารทักษะนี้จัดทำขึ้นโดย นายอรรถพล ฉาไธสง (funmai studio) เพื่อความต่อเนื่องในการพัฒนาคุณภาพระบบวิชาการสถานศึกษา*
`;

// 2. เนื้อหา README สำหรับผู้ใช้ที่เครื่องทำงาน
const readmeWorkContent = `================================================================================
🏫 คู่มือการนำระบบวิชาการไปพัฒนาต่อที่เครื่องทำงาน (Office / School PC)
โฟลเดอร์: "ทำต่อเครื่องที่ทำงาน"
โรงเรียนดงสวรรค์วิทยา | เวอร์ชัน FM
ผู้พัฒนา: นายอรรถพล ฉาไธสง (funmai studio / วชช.หนองบัวลำภู)
================================================================================

เมื่อท่านนำแฟลชไดรฟ์นี้ไปเสียบที่คอมพิวเตอร์ที่ทำงาน ให้ทำตามขั้นตอนง่ายๆ ดังนี้:

--------------------------------------------------------------------------------
📌 วิธีที่ 1: ติดตั้งสกิล Antigravity ลงในเครื่องที่ทำงาน (แนะนำที่สุด - ทำครั้งเดียว)
--------------------------------------------------------------------------------
1. ดับเบิลคลิกที่ไฟล์:
   👉 "ติดตั้งสกิลบนเครื่องนี้_1_Click.bat"
2. สคริปต์จะคัดลอกสกิล "school-academic-mis" เข้าสู่โฟลเดอร์ระบบ Antigravity 
   ในเครื่องที่ทำงาน (%USERPROFILE%\\.gemini\\config\\skills\\school-academic-mis)
3. เมื่อเปิดใช้งาน Antigravity บนเครื่องนี้ ไม่ว่าจะเปิดโฟลเดอร์ใด AI จะมีทักษะ
   และความเข้าใจระบบวิชาการของโรงเรียนทันที 100%!

--------------------------------------------------------------------------------
📌 วิธีที่ 2: เปิดพัฒนาต่อใน Antigravity หรือ VS Code ทันที
--------------------------------------------------------------------------------
1. คัดลอกโฟลเดอร์ "งานโรงเรียน 19 ต.ค. 69" จากแฟลชไดรฟ์ไปวางไว้ที่หน้า Desktop เครื่องทำงาน
2. เปิดโปรแกรม Antigravity หรือ VS Code
3. ไปที่เมนู File > Open Folder... แล้วเลือกโฟลเดอร์ "งานโรงเรียน 19 ต.ค. 69"
4. ในโฟลเดอร์นี้มีไฟล์ "GEMINI.md" และ ".agents/skills/school-academic-mis/SKILL.md" อยู่แล้ว
   ท่านสามารถพิมพ์สั่ง AI ได้ทันที เช่น:
   - "ช่วยปรับแต่งหน้ารายงานผลการเรียน..."
   - "เพิ่มช่องกรอกข้อมูลในระบบการลา..."
   - "ตรวจเช็คตารางสอน..."
   AI จะเข้าใจโครงสร้างทั้ง 16 ระบบ และเขียนโค้ดได้อย่างแม่นยำ ไม่ผิดพลาด!

--------------------------------------------------------------------------------
📌 วิธีที่ 3: เปิดใช้งานระบบทันทีโดยไม่ต้องเขียนโค้ด (Standalone Offline)
--------------------------------------------------------------------------------
1. เข้าไปที่โฟลเดอร์ "งานโรงเรียน 19 ต.ค. 69"
2. ดับเบิลคลิกไฟล์:
   👉 "เปิดระบบทันที_Double_Click.html"
3. ระบบจะเปิดขึ้นบนเว็บเบราว์เซอร์ ใช้งานได้ครบทุกระบบทันทีโดยไม่ต้องต่ออินเทอร์เน็ต!

--------------------------------------------------------------------------------
📖 ไฟล์คู่มือประกอบการใช้งาน:
--------------------------------------------------------------------------------
- "คู่มือการใช้งาน_ฉบับอบรมครู.html" : คู่มือสวยงามพร้อมปุ่มสั่งพิมพ์ PDF
- "คู่มือการใช้งาน_ระบบบริหารงานวิชาการสถานศึกษา_ฉบับอบรมครู.md" : คู่มือเนื้อหาเต็ม
- 🌐 ระบบออนไลน์: https://academic-mis.web.app

================================================================================
`;

// 3. สคริปต์ 1-Click ติดตั้งสกิลบนเครื่องทำงาน (.bat)
const installSkillBat = `@echo off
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

// 4. สคริปต์เปิด Antigravity ที่ทำงาน (.bat)
const openAgyBat = `@echo off
chcp 65001 >nul
title เปิด Antigravity สำหรับพัฒนาระบบวิชาการโรงเรียน
cls
echo ================================================================
echo  🚀 กำลังเปิด Antigravity สำหรับพัฒนาระบบวิชาการโรงเรียน...
echo ================================================================
cd /d "%~dp0\\.."
start agy .
if %errorlevel% neq 0 (
    echo ไม่พบคำสั่ง agy กำลังลองเปิดด้วย VS Code...
    code .
)
`;

// 5. ข้อมูลอ้างอิง: สถาปัตยกรรม (references/SYSTEM_ARCHITECTURE.md)
const refArchitecture = `# สถาปัตยกรรมระบบบริหารงานวิชาการสถานศึกษา (School Academic MIS)

## 1. องค์ประกอบของระบบ
1. **Frontend**: Single Page Application (HTML5, TailwindCSS, Lucide Icons, Chart.js)
2. **Backend**:
   - Local: Node.js + Express (\`server.js\`)
   - Cloud: Google Firebase Hosting & Firestore
   - GAS: Google Apps Script Web App (\`Code.gs\`)
3. **Database**:
   - Local: \`data/db.json\`
   - Browser: LocalStorage (\`fm_core_data\`, \`fm_leave_requests_data\`, \`fm_timetables_data\`)
   - Cloud: Firestore Collection (\`academic_mis\`)

## 2. 16 ระบบวิชาการ (Module Map)
- \`tab-dashboard\`: แดชบอร์ดสรุปสถิติผลการเรียน เกรด 0 ร มส และปฏิทินวิชาการ
- \`tab-grades\`: บันทึกผลการเรียนรายวิชา คัดกรองนักเรียนที่มีปัญหา
- \`tab-student\`: พอร์ทัลนักเรียน & พิมพ์ ปพ.6 สองหน้า/พับครึ่ง
- \`tab-plans\`: ตรวจแผนการสอนออนไลน์ & บันทึกหลังสอน & ลายเซ็นดิจิทัล ผอ.
- \`tab-supervision\`: นิเทศภายใน Active Learning รูบริก 5 ด้าน 100 คะแนน
- \`tab-timetable\`: ตารางสอน Interactive & Conflict Detection & จัดสอนแทน
- \`tab-leave\`: ยื่นใบลาออนไลน์, สแกนตารางสอน, Smart Free Teachers, ผอ. อนุมัติ, พิมพ์ใบลา/ใบสอนแทน
- \`tab-dmc-students\`: จัดการข้อมูลนักเรียน นำเข้าไฟล์ Excel (.xlsx)
- \`tab-transfers\`: ระบบรับ-ย้าย จำหน่ายนักเรียน
- \`tab-remedial\`: ยื่นคำร้องและแก้ผลการเรียน 0 ร มส
- \`tab-exam-schedule\`: จัดตารางสอบกลางภาค/ปลายภาค ตารางคุมสอบ
- \`tab-academic-calendar\`: ปฏิทินปฏิบัติงานวิชาการ กรองตามภาคเรียนและปีการศึกษา
- \`tab-print-center\`: ศูนย์รวมการพิมพ์เอกสารวิชาการทางการ
- \`tab-personnel\`: ข้อมูลครูผู้สอน 26 ท่าน และกลุ่มสาระฯ
- \`tab-users\`: จัดการบัญชีผู้ใช้งานและกำหนดสิทธิ์ 5 บทบาท
- \`tab-settings\`: ตั้งค่าสถานศึกษา อัปโหลดลายเซ็น ผอ. ซิงค์คลาวด์ สำรองข้อมูล
`;

// 6. ข้อมูลอ้างอิง: สคีมาฐานข้อมูล (references/DATABASE_SCHEMA.md)
const refDatabase = `# สคีมาฐานข้อมูล (Database Schema Reference)

## 1. LocalStorage Keys:
- \`fm_core_data\`: อ็อบเจกต์รวมฐานข้อมูลหลัก (\`schoolInfo\`, \`teachers\`, \`classrooms\`, \`grades\`, \`timetables\`, \`substitutes\`, \`leaveRequests\`)
- \`fm_leave_requests_data\`: อาเรย์ข้อมูลการลาของครู
- \`fm_substitute_data\`: อาเรย์ข้อมูลการจัดสอนแทน
- \`fm_timetables_data\`: อาเรย์ข้อมูลตารางสอน (270 คาบ)
- \`fm_lesson_plans_data\`: อาเรย์ข้อมูลแผนการสอน
- \`fm_teachers_data\`: อาเรย์ข้อมูลครู 26 ท่าน
- \`fm_academic_year\`: ปีการศึกษา (เช่น '2569')
- \`fm_academic_term\`: ภาคเรียน (เช่น '2')

## 2. โครงสร้าง Leave Request Object:
\`\`\`json
{
  "id": "LV-2569-001",
  "teacherId": "T26",
  "teacherName": "นายเดชา นามกันยา",
  "leaveType": "sick",
  "startDate": "2026-11-02",
  "endDate": "2026-11-02",
  "timespan": "full",
  "durationDays": 1.0,
  "reason": "มีอาการไข้หวัดพบแพทย์พักรักษาตัว",
  "contactInfo": "โทร. 081-234-5678 บ้านพักครู",
  "academicYear": "2569",
  "semester": "2",
  "status": "approved",
  "directorComment": "อนุญาตและอนุมัติการมอบหมายสอนแทน",
  "directorApprovedAt": "1/11/2569 17:15:00",
  "directorSignature": true,
  "affectedPeriods": [
    {
      "day": "จันทร์",
      "date": "2026-11-02",
      "period": 1,
      "time": "08:30 - 09:20",
      "classroom": "ป.2/1",
      "subject": "ว12101 วิทยาการคำนวณ",
      "timetableId": "TT_2569_1_K_0",
      "substituteTeacherId": "T25",
      "substituteTeacherName": "นายนรินทร์ นามโยธา",
      "workAssigned": "ให้นักเรียนทำใบงานหน่วยที่ 2"
    }
  ]
}
\`\`\`
`;

// ฟังก์ชันเขียนไฟล์ลงโฟลเดอร์เป้าหมาย
function writePackage(baseDir) {
  if (!fs.existsSync(baseDir)) {
    fs.mkdirSync(baseDir, { recursive: true });
  }

  // 1. SKILL.md
  fs.writeFileSync(path.join(baseDir, 'SKILL.md'), skillContent, 'utf8');

  // 2. README
  fs.writeFileSync(path.join(baseDir, 'วิธีเปิดทำต่อที่เครื่องทำงาน_README.txt'), readmeWorkContent, 'utf8');
  fs.writeFileSync(path.join(baseDir, 'วิธีเปิดทำต่อที่เครื่องทำงาน_README.md'), readmeWorkContent, 'utf8');

  // 3. Batch Files
  fs.writeFileSync(path.join(baseDir, 'ติดตั้งสกิลบนเครื่องนี้_1_Click.bat'), installSkillBat, 'utf8');
  fs.writeFileSync(path.join(baseDir, 'เปิด_Antigravity_ที่ทำงาน.bat'), openAgyBat, 'utf8');

  // 4. references/
  const refDir = path.join(baseDir, 'references');
  if (!fs.existsSync(refDir)) fs.mkdirSync(refDir, { recursive: true });
  fs.writeFileSync(path.join(refDir, 'SYSTEM_ARCHITECTURE.md'), refArchitecture, 'utf8');
  fs.writeFileSync(path.join(refDir, 'DATABASE_SCHEMA.md'), refDatabase, 'utf8');

  // 5. คัดลอก GEMINI.md และ คู่มือ
  if (fs.existsSync('GEMINI.md')) {
    fs.copyFileSync('GEMINI.md', path.join(baseDir, 'GEMINI.md'));
  }
  if (fs.existsSync('START_HERE_ANTIGRAVITY.md')) {
    fs.copyFileSync('START_HERE_ANTIGRAVITY.md', path.join(baseDir, 'START_HERE_ANTIGRAVITY.md'));
  }
  if (fs.existsSync('คู่มือการใช้งาน_ฉบับอบรมครู.html')) {
    fs.copyFileSync('คู่มือการใช้งาน_ฉบับอบรมครู.html', path.join(baseDir, 'คู่มือการใช้งาน_ฉบับอบรมครู.html'));
  }
  if (fs.existsSync('คู่มือการใช้งาน_ระบบบริหารงานวิชาการสถานศึกษา_ฉบับอบรมครู.md')) {
    fs.copyFileSync('คู่มือการใช้งาน_ระบบบริหารงานวิชาการสถานศึกษา_ฉบับอบรมครู.md', path.join(baseDir, 'คู่มือการใช้งาน_ระบบบริหารงานวิชาการสถานศึกษา_ฉบับอบรมครู.md'));
  }
}

// เขียนลง Flash Drive H:
if (fs.existsSync('H:/')) {
  console.log(`📦 [1/3] กำลังสร้างชุดสกิลลง Flash Drive (H:): ${H_TARGET_DIR}...`);
  writePackage(H_TARGET_DIR);
  console.log('✅ เขียนชุดสกิลลง Flash Drive H: เรียบร้อยแล้ว');
} else {
  console.log('⚠️ ไม่พบ Flash Drive H:');
}

// เขียนลง Desktop
console.log(`📦 [2/3] กำลังสร้างชุดสกิลลง Desktop: ${DESKTOP_TARGET_DIR}...`);
writePackage(DESKTOP_TARGET_DIR);
console.log('✅ เขียนชุดสกิลลง Desktop เรียบร้อยแล้ว');

// อัปเดต .agents/skills/school-academic-mis/SKILL.md ในโครงการหลัก
console.log('📦 [3/3] กำลังอัปเดตสกิลหลักในโครงการ (.agents/skills/school-academic-mis/SKILL.md)...');
const mainSkillPath = path.join(PROJECT_ROOT, '.agents', 'skills', 'school-academic-mis', 'SKILL.md');
fs.writeFileSync(mainSkillPath, skillContent, 'utf8');
console.log('✅ อัปเดตสกิลหลักในโครงการเรียบร้อยแล้ว');

console.log('================================================================');
console.log('🎉 สร้างชุดสกิลสำหรับพัฒนาต่อเครื่องที่ทำงานเสร็จสมบูรณ์ 100%!');
console.log('================================================================');
