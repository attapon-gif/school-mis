---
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
1. **แดชบอร์ดสรุปสถิติภาพรวม (Dashboard - `#tab-dashboard`)**: KPI เกรด, แผนภูมิวงกลมผลการเรียน, ยอดติด 0 ร มส, ปฏิทินปฏิบัติงานวิชาการ
2. **ระบบงานแจ้งผลการเรียน (Grades - `#tab-grades`)**: สรุปยอดเกรดรายชั้น, ตัวกรองกลุ่มติด 0 ร มส, ส่งออกและนำเข้าข้อมูล
3. **พอร์ทัลผลการเรียน ปพ.6 & พิมพ์ ปพ.6 (`#tab-student`)**: ค้นหานักเรียนรายบุคคล, พิมพ์สมุด ปพ.6 รายคน หรือ **พิมพ์ยกชั้นเรียน (Batch Print)** แบบ A4 สองหน้า/พับครึ่ง
4. **ระบบตรวจแผนการสอน & ลายเซ็น ผอ. (`#tab-plans`)**: ตรวจแผนออนไลน์, บันทึกหลังสอน 3 ด้าน, ประทับตราลายเซ็นดิจิทัล ผอ. อัตโนมัติ
5. **ระบบการนิเทศภายในสถานศึกษา (`#tab-supervision`)**: ปฏิทินนัดหมายนิเทศ, เกณฑ์รูบริก 5 ด้าน 100 คะแนน, คลังรูปภาพ Active Learning, พิมพ์รายงานนิเทศ
6. **ระบบตารางสอน Interactive & จัดสอนแทน (`#tab-timetable`)**: Interactive Grid คาบ 1-7 (จันทร์-ศุกร์), ระบบตรวจจับเวลา/ครู/ห้องชนกัน, พิมพ์ตารางสอนแนวนอน A4
7. **ระบบการลาออนไลน์ & บันทึกจัดสอนแทน (`#tab-leave`)**: ยื่นใบลา, คำนวณวันทำการ, สแกนตารางสอนครูผู้ลา, จับคู่ครูสอนแทนด้วย Smart Free Teachers, ผอ. อนุมัติพร้อมลายเซ็นดิจิทัล, พิมพ์ใบลา สพฐ. และใบสอนแทน
8. **ระบบนำเข้ารายชื่อนักเรียน DMC / Excel (`#tab-dmc-students`)**: จัดการข้อมูลนักเรียน, นำเข้าไฟล์ `.xlsx`, ตรวจสอบรหัสประจำตัวและเลข ปชช. 13 หลัก
9. **ระบบรับ-ย้าย และจำหน่ายนักเรียน (`#tab-transfers`)**: บันทึกย้ายเข้า, ย้ายออก, พักการเรียน, สำเร็จการศึกษา
10. **ระบบคำร้องและการสอบแก้ตัว 0 ร มส (`#tab-remedial`)**: บันทึกคำร้องขอสอบแก้ตัว, อัปเดตคะแนนใหม่, ปรับเกรดส่งงานทะเบียน
11. **ระบบจัดตารางสอบกลางภาค/ปลายภาค (`#tab-exam-schedule`)**: จัดห้องสอบ, ตารางคุมสอบครู, พิมพ์ตารางสอบ
12. **ปฏิทินปฏิบัติงานวิชาการ (`#tab-academic-calendar`)**: ปฏิทินกิจกรรมวิชาการพร้อมแถบกรองแยกภาคเรียนที่ 1/2 และปีการศึกษา 2568, 2569, 2570, พิมพ์ปฏิทิน A4
13. **ศูนย์รวมการพิมพ์เอกสารวิชาการ (Print Center - `#tab-print-center`)**: คลังรวมคำสั่งพิมพ์เอกสารทางการ ปพ., ตารางสอน, ใบลา, รายงานนิเทศ
14. **ระบบทะเบียนครูและบุคลากร (`#tab-personnel`)**: จัดการข้อมูลครู 26 ท่าน, กลุ่มสาระฯ, ฝ่ายงาน, เบอร์โทรศัพท์
15. **ระบบจัดการบัญชีและกำหนดสิทธิ์ผู้ใช้งาน (`#tab-users`)**: สลับ 5 บทบาท, ตั้งรหัสผ่าน, กำหนดสิทธิ์เมนู
16. **ตั้งค่าข้อมูลสถานศึกษา & ลายเซ็นดิจิทัล (`#tab-settings`)**: เปลี่ยนชื่อโรงเรียน, อัปโหลดไฟล์ภาพลายเซ็น ผอ. (PNG โปร่งใส), สำรองและกู้คืนฐานข้อมูล 1-Click

### 🔹 กลุ่มที่ 2: ระบบดูแลช่วยเหลือนักเรียน & กิจการนักเรียนสำหรับครูผู้สอน (13 ระบบครู)
* ปพ.5 สมบูรณ์แบบ (`#tab-pp5`), ส่งงานวิจัยชั้นเรียน CAR (`#tab-research`), คลังดาวน์โหลดสื่อ (`#tab-downloads`), เช็คชื่อเข้าเรียนรายวัน (`#tab-attendance-daily`), เยี่ยมบ้านนักเรียน GPS (`#tab-homevisit`), บันทึกพฤติกรรม (`#tab-behavior`), น้ำหนัก-ส่วนสูง BMI (`#tab-bmi`), สมุดออมทรัพย์ (`#tab-savings`), ชุมนุมออนไลน์ (`#tab-clubs`), ลูกเสือ-เนตรนารี (`#tab-scouts`), แผนการศึกษาเฉพาะบุคคล IEP (`#tab-iep`)

---

## 3. สถาปัตยกรรมและไฟล์สำคัญของโครงการ (Architecture)

1. **โหมด Single-File Standalone (ใช้งานได้ทันที 100% โดยไม่ต้องมี Node.js)**:
   * ไฟล์หลัก: `เปิดระบบทันที_Double_Click.html` (และ `index.html` ที่ root)
   * ทำงานแบบ Client-Side SPA ดับเบิลคลิกเปิดบน Chrome หรือ Edge ได้ทันทีทุกเครื่อง
2. **โหมด Local Web Application (Node.js + Express Backend)**:
   * เซิร์ฟเวอร์: `server.js` พอร์ต `3000`
   * ฐานข้อมูล: `data/db.json` (Local JSON Database พกพาสะดวก ไม่ต้องลง SQL Server)
   * ไฟล์ฝั่งผู้ใช้: `public/index.html`, `public/manual.html`, `public/css/style.css`
3. **โหมด Cloud (Firebase Hosting & Google Apps Script)**:
   * เว็บไซต์ออนไลน์: 🌐 **https://academic-mis.web.app**
   * GAS Backend: `google-apps-script/Code.gs` และ `google-apps-script/Index.html`

---

## 4. โครงสร้างตัวแปรหลักในระบบ (State & Data Reference)

ตัวแปรใน `public/index.html` (และไฟล์ Standalone):
* `state`: เก็บ `schoolInfo`, `teachers`, `classrooms`, `rooms`, `periods`, `days`, `academicYear`, `term`, `currentRole`, `currentUser`
* `leaveRequestsList`: รายการคำขอลาทั้งหมด (id, teacherName, leaveType, startDate, endDate, timespan, durationDays, reason, contactInfo, status, directorComment, directorSignature, affectedPeriods)
* `substituteList`: รายการจัดสอนแทน (id, leaveId, date, day, period, classroom, subject, absentTeacherName, absentReason, subTeacherName, remark, status)
* `timetablesList`: ตารางสอนทั้งหมด 270+ คาบ (id, academicYear, term, day, period, classroom, subject, teacherName, room)
* `lessonPlansData`: รายการแผนการจัดการเรียนรู้ (id, subject, classroom, unitName, status, signatureStampUrl, postTeachingRecord)
* `allGradesRaw`: คะแนนดิบและผลการประเมิน ปพ.5 ทุกวิชา
* `supervisionList`: รายการนัดหมายและผลการนิเทศ 5 ด้าน 100 คะแนน

### คีย์ใน LocalStorage:
* `fm_core_data`: บันทึกข้อมูลทั้งระบบแบบ JSON
* `fm_leave_requests_data`: รายการคำขอลา
* `fm_substitute_data`: ประวัติการจัดสอนแทน
* `fm_timetables_data`: ตารางสอน
* `fm_lesson_plans_data`: แผนการสอน
* `fm_teachers_data`: ข้อมูลครู 26 ท่าน
* `fm_academic_year` & `fm_academic_term`: ปีการศึกษาและเทอมปัจจุบัน

---

## 5. กฎเหล็กในการแก้ไขโค้ด (Mandatory Development Rules)

1. **กฎการซิงค์ไฟล์ Standalone เสมอ (Strict Synchronization)**:
   * เมื่อแก้ไขโค้ดใน `public/index.html` ให้คัดลอกทับไปยัง:
     - `เปิดระบบทันที_Double_Click.html`
     - `index.html` (ที่โฟลเดอร์ root)
     - `google-apps-script/Index.html`
     - โฟลเดอร์รวมระบบบน Desktop และ Flash Drive
   * เพื่อให้ผู้ใช้สามารถดับเบิลคลิกไฟล์เดียวได้ตลอดเวลา
2. **การรักษาความสมบูรณ์ของข้อมูลจริงในฐานข้อมูล**:
   * อย่าลบหรือทำโครงสร้าง `data/db.json` และ Mock Data เสียหาย โดยเฉพาะรายชื่อครูโรงเรียนดงสวรรค์วิทยา 26 ท่าน และตารางสอนตั้งต้น
3. **การออกแบบ UI/UX & มาตรฐานงานสารบรรณ**:
   * ภาษาไทยทางการ ถูกระเบียบวิชาการสถานศึกษา สพฐ.
   * ดีไซน์ Modern TailwindCSS สะอาด สบายตา คมชัด
   * ฟอนต์: Prompt (UI) และ Sarabun / TH Sarabun PSK (เอกสารทางการ)
   * ระบบพิมพ์เอกสารทางราชการ (A4 Portrait / Landscape) ต้องจัดหน้าพอดีกระดาษ ไม่ล้นขอบ
4. **การตรวจสอบ Syntax ก่อนบันทึกเสมอ**:
   * ทุกครั้งที่แก้ไขโค้ด JavaScript ให้รันคำสั่งตรวจสอบ:
     ```cmd
     node -e "const fs = require('fs'); const c = fs.readFileSync('public/index.html', 'utf8'); /* test parse script block */"
     ```

---

## 6. คำสั่งลัดและวิธี Deploy โครงการ (Commands & Deployment)

* **รันระบบบนเครื่องแบบ Local Server**:
  ```cmd
  node server.js
  ```
* **คัดลอกและซิงค์ระบบลงโฟลเดอร์เดียว (Desktop & Flash Drive)**:
  ```cmd
  node scripts/copy_to_single_folder.js
  ```
* **Deploy ขึ้น Firebase Hosting (ออนไลน์จริง)**:
  ```cmd
  cmd /c npx firebase-tools deploy --only hosting
  ```

---
*เอกสารทักษะนี้จัดทำขึ้นโดย นายอรรถพล ฉาไธสง (funmai studio) เพื่อความต่อเนื่องในการพัฒนาคุณภาพระบบวิชาการสถานศึกษา*
