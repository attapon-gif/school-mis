// scripts/generate_obec_homevisit_code.js
// Complete generator for OBEC 4-Page Home Visit Module

const fs = require('fs');
const path = require('path');

// 1. Build the Modal Form HTML
const modalHtml = `  <!-- MODAL: NEW HOME VISIT (แบบฟอร์มบันทึกการเยี่ยมบ้าน สพฐ. ฉบับทางการ 4 หน้า) -->
  <div id="modalNewHomeVisit" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 hidden flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
    <div class="bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl border border-slate-100 overflow-hidden my-auto animate-in fade-in duration-200">
      
      <!-- Modal Header -->
      <div class="px-5 py-4 border-b border-slate-200 flex items-center justify-between bg-gradient-to-r from-amber-500 via-amber-600 to-amber-700 text-white shrink-0">
        <div class="flex items-center gap-2.5">
          <div class="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center font-bold text-lg shadow-inner">
            <i data-lucide="home" class="w-5 h-5"></i>
          </div>
          <div>
            <h3 class="text-base font-black tracking-tight leading-tight">บันทึกการเยี่ยมบ้านนักเรียน (แบบฟอร์ม สพฐ. ครบ 4 หน้า)</h3>
            <p class="text-[11px] text-amber-100">บูรณาการคัดกรองนักเรียนยากจน (สพฐ./กสศ.) พร้อมพิมพ์รายงานทางการ 4 หน้า A4</p>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <button type="button" onclick="fillDefaultObecHomeVisit()" class="px-3 py-1.5 rounded-xl bg-white text-amber-900 hover:bg-amber-100 font-bold text-xs flex items-center gap-1.5 shadow transition" title="ใส่ข้อมูลตัวอย่างมาตรฐาน สพฐ. เพื่อความสะดวกรวดเร็ว">
            <i data-lucide="zap" class="w-3.5 h-3.5 text-amber-600"></i> ใส่ข้อมูลตัวอย่าง สพฐ.
          </button>
          <button type="button" onclick="closeModal('modalNewHomeVisit')" class="w-8 h-8 rounded-full hover:bg-white/20 flex items-center justify-center text-white transition">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>
      </div>

      <!-- Stepper / Tabs navigation -->
      <div class="px-4 py-2.5 bg-slate-100 border-b border-slate-200 flex overflow-x-auto gap-2 shrink-0 text-xs font-bold">
        <button type="button" onclick="switchHvTab(1)" id="hvTabBtn_1" class="hv-tab-btn active px-3.5 py-1.5 rounded-xl bg-white text-amber-900 border border-amber-300 shadow-2xs whitespace-nowrap flex items-center gap-1.5">
          <span class="w-5 h-5 rounded-full bg-amber-500 text-white text-[10px] flex items-center justify-center">1</span>
          หน้า 1: ทั่วไป/ยากจน/สมาชิกครัวเรือน
        </button>
        <button type="button" onclick="switchHvTab(2)" id="hvTabBtn_2" class="hv-tab-btn px-3.5 py-1.5 rounded-xl text-slate-600 hover:bg-white/60 whitespace-nowrap flex items-center gap-1.5">
          <span class="w-5 h-5 rounded-full bg-slate-300 text-slate-700 text-[10px] flex items-center justify-center">2</span>
          หน้า 2: ความสัมพันธ์/เศรษฐกิจ/เสี่ยง 1
        </button>
        <button type="button" onclick="switchHvTab(3)" id="hvTabBtn_3" class="hv-tab-btn px-3.5 py-1.5 rounded-xl text-slate-600 hover:bg-white/60 whitespace-nowrap flex items-center gap-1.5">
          <span class="w-5 h-5 rounded-full bg-slate-300 text-slate-700 text-[10px] flex items-center justify-center">3</span>
          หน้า 3: พฤติกรรมเสี่ยง 2/ผู้ให้ข้อมูล
        </button>
        <button type="button" onclick="switchHvTab(4)" id="hvTabBtn_4" class="hv-tab-btn px-3.5 py-1.5 rounded-xl text-slate-600 hover:bg-white/60 whitespace-nowrap flex items-center gap-1.5">
          <span class="w-5 h-5 rounded-full bg-slate-300 text-slate-700 text-[10px] flex items-center justify-center">4</span>
          หน้า 4: ภาพถ่ายบ้าน 2 รูป/การรับรอง
        </button>
      </div>

      <!-- Form Body (Scrollable) -->
      <form id="formHomeVisit" onsubmit="handleSaveHomeVisit(event)" class="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 text-xs text-slate-700">
        
        <!-- =================================================================== -->
        <!-- TAB 1 (สอดคล้องกับ หน้า 1/4 ของ สพฐ.) -->
        <!-- =================================================================== -->
        <div id="hvTabPane_1" class="hv-tab-pane space-y-4">
          
          <!-- คำชี้แจงหัวฟอร์ม -->
          <div class="p-3 bg-amber-50 border border-amber-200 rounded-2xl text-[11px] text-amber-900 leading-relaxed">
            <strong>คำชี้แจงตามแบบ สพฐ.:</strong><br>
            • แบบบันทึกการเยี่ยมบ้านฉบับนี้รวมการคัดกรองนักเรียนยากจนเข้าด้วยกัน เพื่อให้คุณครูสามารถลงพื้นที่ได้พร้อมกันในครั้งเดียว<br>
            • การตอบแบบสอบถาม: หากเป็นตัวเลือกวงกลม (○) ให้เลือกเพียงข้อเดียว และหากเป็นสี่เหลี่ยม (□) ให้เลือกได้มากกว่า 1 ข้อ
          </div>

          <!-- ข้อมูลสถานศึกษา & นักเรียน -->
          <div class="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
            <div class="flex items-center justify-between border-b pb-2">
              <span class="font-bold text-slate-800 text-xs flex items-center gap-1.5">
                <i data-lucide="school" class="w-4 h-4 text-blue-600"></i> ข้อมูลสถานศึกษา & นักเรียน
              </span>
              <span class="text-[10px] text-slate-500">แบบ สพฐ. หน้า 1/4</span>
            </div>
            
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label class="block font-bold text-slate-700 mb-0.5">โรงเรียน</label>
                <input type="text" id="hvSchoolName" value="โรงเรียนดงสวรรค์วิทยา" class="w-full px-3 py-1.5 border rounded-xl font-bold bg-white">
              </div>
              <div>
                <label class="block font-bold text-slate-700 mb-0.5">สพป. / สพม.</label>
                <input type="text" id="hvSpArea" value="สพม.ขอนแก่น" placeholder="ระบุเขตพื้นที่การศึกษา เช่น สพป./สพม." class="w-full px-3 py-1.5 border rounded-xl font-bold bg-white">
              </div>
            </div>

            <!-- เลือกนักเรียนในระบบ -->
            <div class="p-2.5 bg-white border border-amber-200 rounded-xl space-y-2">
              <div class="flex items-center justify-between">
                <label class="font-bold text-amber-950 flex items-center gap-1 text-xs">
                  <i data-lucide="user-check" class="w-3.5 h-3.5 text-amber-600"></i> เลือกนักเรียนในระบบ (ดึงข้อมูลอัตโนมัติ) *
                </label>
                <span id="hvStudentSelect_count" class="text-[10px] text-slate-400 font-bold">346 คน</span>
              </div>
              <div class="relative">
                <i data-lucide="search" class="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400"></i>
                <input type="text" id="hvStudentSelect_search" oninput="filterStudentSelect('hvStudentSelect', this.value)" placeholder="🔍 ค้นหาชื่อ-สกุล, เลขประจำตัว หรือชั้น..." class="w-full pl-8 pr-8 py-1.5 border border-slate-300 rounded-lg text-xs bg-slate-50 focus:bg-white font-normal">
                <button type="button" onclick="document.getElementById('hvStudentSelect_search').value=''; filterStudentSelect('hvStudentSelect','');" class="absolute right-2.5 top-2 text-slate-400 hover:text-slate-600">✕</button>
              </div>
              <select id="hvStudentSelect" onchange="onHomeVisitStudentChanged()" required class="w-full px-3 py-2 border rounded-xl font-bold bg-slate-50 text-xs text-slate-800"></select>
            </div>

            <!-- ข้อ 1. ชื่อนักเรียน & เลขบัตร ปชช. 13 หลัก -->
            <div class="space-y-2 pt-1">
              <div class="font-bold text-slate-800 text-xs">1. ข้อมูลนักเรียน</div>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div>
                  <label class="block text-slate-600 text-[11px] font-bold">คำนำหน้า</label>
                  <input type="text" id="hvTitle" placeholder="ด.ช. / ด.ญ. / นาย" class="w-full px-2.5 py-1.5 border rounded-xl font-bold bg-white">
                </div>
                <div>
                  <label class="block text-slate-600 text-[11px] font-bold">ชื่อ</label>
                  <input type="text" id="hvFirstName" placeholder="ชื่อจริง" class="w-full px-2.5 py-1.5 border rounded-xl font-bold bg-white">
                </div>
                <div>
                  <label class="block text-slate-600 text-[11px] font-bold">นามสกุล</label>
                  <input type="text" id="hvLastName" placeholder="นามสกุล" class="w-full px-2.5 py-1.5 border rounded-xl font-bold bg-white">
                </div>
                <div>
                  <label class="block text-slate-600 text-[11px] font-bold">ชั้น</label>
                  <input type="text" id="hvClass" placeholder="ม.1/1" class="w-full px-2.5 py-1.5 border rounded-xl font-bold bg-white">
                </div>
              </div>

              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div class="sm:col-span-2">
                  <label class="block text-slate-600 text-[11px] font-bold">เลขที่บัตรประชาชน (13 หลัก) *</label>
                  <input type="text" id="hvCitizenId" maxlength="13" placeholder="1399900123451" class="w-full px-2.5 py-1.5 border rounded-xl font-mono font-bold tracking-widest text-blue-700 bg-white">
                </div>
                <div>
                  <label class="block text-slate-600 text-[11px] font-bold">วันที่เยี่ยมบ้าน *</label>
                  <input type="date" id="hvDate" value="2026-05-05" required class="w-full px-2.5 py-1.5 border rounded-xl font-bold bg-white">
                </div>
              </div>

              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
                <div>
                  <label class="block text-slate-600 text-[11px] font-bold">เลขประจำตัว</label>
                  <input type="text" id="hvStudentId" placeholder="6588" class="w-full px-2.5 py-1.5 border rounded-xl font-mono font-bold bg-white">
                </div>
                <div>
                  <label class="block text-slate-600 text-[11px] font-bold">เลขที่</label>
                  <input type="number" id="hvNumber" value="1" class="w-full px-2.5 py-1.5 border rounded-xl font-bold bg-white">
                </div>
                <div class="sm:col-span-2">
                  <label class="block text-slate-600 text-[11px] font-bold">รูปถ่ายนักเรียน (URL)</label>
                  <input type="text" id="hvPhotoStudentUrl" placeholder="ลิงก์รูปนักเรียน..." class="w-full px-2.5 py-1.5 border rounded-xl text-[11px] bg-white">
                </div>
              </div>
            </div>

            <!-- ข้อ 2. ข้อมูลผู้ปกครองนักเรียน -->
            <div class="space-y-2 pt-2 border-t">
              <div class="flex items-center justify-between">
                <div class="font-bold text-slate-800 text-xs">2. ข้อมูลผู้ปกครองนักเรียน</div>
                <label class="flex items-center gap-1.5 text-slate-600 font-bold text-[11px]">
                  <input type="checkbox" id="hvNoParent" onchange="toggleNoParent(this.checked)" class="rounded text-amber-600"> ไม่มีผู้ปกครอง
                </label>
              </div>

              <div id="hvParentBox" class="space-y-2">
                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div class="sm:col-span-2">
                    <label class="block text-slate-600 text-[11px] font-bold">ชื่อ-สกุลผู้ปกครอง</label>
                    <input type="text" id="hvParentName" placeholder="นาย/นาง/นางสาว..." class="w-full px-2.5 py-1.5 border rounded-xl font-bold bg-white">
                  </div>
                  <div>
                    <label class="block text-slate-600 text-[11px] font-bold">เบอร์โทรศัพท์</label>
                    <input type="text" id="hvParentPhone" placeholder="08x-xxxxxxx" class="w-full px-2.5 py-1.5 border rounded-xl font-mono font-bold bg-white">
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div>
                    <label class="block text-slate-600 text-[11px] font-bold">ความสัมพันธ์กับนักเรียน</label>
                    <input type="text" id="hvParentRelation" placeholder="บิดา / มารดา / ยาย / ลุง" class="w-full px-2.5 py-1.5 border rounded-xl font-bold bg-white">
                  </div>
                  <div>
                    <label class="block text-slate-600 text-[11px] font-bold">อาชีพ</label>
                    <input type="text" id="hvParentJob" placeholder="เกษตรกรรม / รับจ้าง" class="w-full px-2.5 py-1.5 border rounded-xl font-bold bg-white">
                  </div>
                  <div>
                    <label class="block text-slate-600 text-[11px] font-bold">การศึกษาสูงสุด</label>
                    <input type="text" id="hvParentEdu" placeholder="ประถมศึกษา / ม.3 / ม.6" class="w-full px-2.5 py-1.5 border rounded-xl font-bold bg-white">
                  </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <div class="sm:col-span-2">
                    <label class="block text-slate-600 text-[11px] font-bold">เลขที่บัตรประชาชนผู้ปกครอง (13 หลัก)</label>
                    <input type="text" id="hvParentCitizenId" maxlength="13" placeholder="3399900123451" class="w-full px-2.5 py-1.5 border rounded-xl font-mono font-bold tracking-widest text-slate-800 bg-white">
                  </div>
                  <div class="flex flex-col justify-end gap-1.5 pb-1">
                    <label class="flex items-center gap-1.5 text-slate-700 font-bold text-[11px]">
                      <input type="checkbox" id="hvNoParentCitizenId" class="rounded text-amber-600"> ไม่มีบัตรประจำตัวประชาชน
                    </label>
                    <label class="flex items-center gap-1.5 text-emerald-800 font-bold text-[11px]">
                      <input type="checkbox" id="hvWelfareCard" checked class="rounded text-emerald-600"> เคยลงทะเบียนสวัสดิการแห่งรัฐ (บัตรคนจน)
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- ข้อ 3. ตารางสมาชิกในครัวเรือน (10 คน) สำหรับคัดกรองนักเรียนยากจน -->
          <div class="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-2.5">
            <div class="flex items-center justify-between border-b pb-2">
              <div>
                <span class="font-bold text-slate-800 text-xs">3. จำนวนสมาชิกในครัวเรือน (รวมตัวนักเรียน)</span>
                <span class="text-[11px] text-amber-700 font-bold ml-1">(กรอกเฉพาะนักเรียนยากจนเท่านั้น)</span>
              </div>
              <div class="flex items-center gap-2">
                <span class="text-[11px] font-bold text-slate-600">จำนวนรวม:</span>
                <input type="number" id="hvMemberCount" min="1" max="10" value="4" onchange="updateHouseholdTableRows()" class="w-14 px-2 py-0.5 border rounded-lg font-bold text-center bg-white">
                <span class="text-[11px] text-slate-600 font-bold">คน</span>
              </div>
            </div>

            <div class="overflow-x-auto rounded-xl border border-slate-200 bg-white">
              <table id="hvHouseholdTable" class="w-full text-left border-collapse text-[11px]">
                <thead>
                  <tr class="bg-slate-100 text-slate-700 font-bold border-b border-slate-200 text-center">
                    <th class="p-1.5 border-r border-slate-200 w-8">คนที่</th>
                    <th class="p-1.5 border-r border-slate-200 w-24">ความสัมพันธ์กับ นร.</th>
                    <th class="p-1.5 border-r border-slate-200 w-12">อายุ</th>
                    <th class="p-1.5 border-r border-slate-200 w-14">พิการ (✓/-)</th>
                    <th class="p-1.5 border-r border-slate-200 w-20">ค่าจ้าง/เงินเดือน</th>
                    <th class="p-1.5 border-r border-slate-200 w-20">เกษตร (หลังหัก)</th>
                    <th class="p-1.5 border-r border-slate-200 w-20">ธุรกิจส่วนตัว</th>
                    <th class="p-1.5 border-r border-slate-200 w-20">สวัสดิการรัฐ/บำนาญ</th>
                    <th class="p-1.5 border-r border-slate-200 w-20">แหล่งอื่น (โอน/เช่า)</th>
                    <th class="p-1.5 bg-amber-50 font-black text-amber-900 w-24">รวมเฉลี่ย/เดือน</th>
                  </tr>
                </thead>
                <tbody id="hvHouseholdTbody" class="divide-y divide-slate-100">
                  <!-- Populated by JS -->
                </tbody>
                <tfoot>
                  <tr class="bg-amber-100/70 font-bold text-amber-950 border-t-2 border-amber-300">
                    <td colspan="4" class="p-2 text-right">รวมรายได้ครัวเรือน (รายการที่ 1 - 10):</td>
                    <td colspan="5" class="p-2 text-right">
                      <span id="hvTotalIncomeLabel" class="text-sm font-black text-amber-900">0.00</span> บาท/เดือน
                    </td>
                    <td class="p-2"></td>
                  </tr>
                  <tr class="bg-amber-200/50 font-bold text-amber-950 border-t border-amber-200">
                    <td colspan="4" class="p-2 text-right">รายได้ครัวเรือนเฉลี่ยต่อคน (หารด้วยจำนวนสมาชิก):</td>
                    <td colspan="5" class="p-2 text-right">
                      <span id="hvIncomePerPersonLabel" class="text-sm font-black text-blue-900">0.00</span> บาท/คน/เดือน
                    </td>
                    <td class="p-2 text-center text-[10px] text-slate-500 font-normal">(คำนวณอัตโนมัติ)</td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          <!-- ข้อ 4. สถานะของครัวเรือน -->
          <div class="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
            <div class="font-bold text-slate-800 text-xs border-b pb-1.5">
              4. สถานะของครัวเรือน (กรอกเฉพาะบุคคลที่อาศัยในบ้านปัจจุบัน)
            </div>

            <!-- 4.1 ภาระพึ่งพิง -->
            <div class="space-y-1">
              <label class="block font-bold text-slate-700 text-[11px]">4.1 ครัวเรือนมีภาระพึ่งพิง ดังนี้ (เลือกได้หลายข้อ):</label>
              <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-white p-2 rounded-xl border border-slate-200">
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvBurden_disabled" class="rounded text-amber-600"> มีคนพิการ</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvBurden_elderly" class="rounded text-amber-600"> มีผู้สูงอายุเกิน 60 ปี</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvBurden_singleParent" class="rounded text-amber-600"> เป็นพ่อ/แม่เลี้ยงเดี่ยว</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvBurden_unemployed" class="rounded text-amber-600"> อายุ 15-65 ปีว่างงาน</label>
              </div>
            </div>

            <!-- 4.2 ประเภทที่อยู่อาศัย -->
            <div class="space-y-1">
              <label class="block font-bold text-slate-700 text-[11px]">4.2 ประเภทที่อยู่อาศัย ดังนี้ (เลือก 1 ข้อ):</label>
              <div class="flex flex-wrap gap-4 bg-white p-2 rounded-xl border border-slate-200 font-bold">
                <label class="flex items-center gap-1.5"><input type="radio" name="hvHousingType" value="own" checked class="text-amber-600"> บ้านของตนเอง</label>
                <label class="flex items-center gap-1.5"><input type="radio" name="hvHousingType" value="rent" class="text-amber-600"> บ้านเช่า</label>
                <label class="flex items-center gap-1.5"><input type="radio" name="hvHousingType" value="other" class="text-amber-600"> อาศัยอยู่กับผู้อื่น</label>
              </div>
            </div>

            <!-- 4.3 สภาพที่อยู่อาศัย -->
            <div class="space-y-1">
              <label class="block font-bold text-slate-700 text-[11px]">4.3 สภาพที่อยู่อาศัย ดังนี้ (เลือกได้หลายข้อ):</label>
              <div class="space-y-1 bg-white p-2 rounded-xl border border-slate-200">
                <label class="flex items-center gap-1.5">
                  <input type="checkbox" id="hvCond_dilapidated" class="rounded text-amber-600"> สภาพบ้านชำรุดทรุดโทรม หรือ บ้านทำจากวัสดุพื้นบ้าน เช่น ไม้ไผ่ ใบจากหรือวัสดุเหลือใช้
                </label>
                <label class="flex items-center gap-1.5">
                  <input type="checkbox" id="hvCond_noToilet" class="rounded text-amber-600"> ไม่มีห้องส้วมในที่อยู่อาศัยและบริเวณ
                </label>
              </div>
            </div>

            <!-- 4.4 ยานพาหนะของครอบครัว -->
            <div class="space-y-1">
              <label class="block font-bold text-slate-700 text-[11px]">4.4 ยานพาหนะของครอบครัว:</label>
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 bg-white p-2 rounded-xl border border-slate-200 text-[11px]">
                <div class="flex items-center justify-between border-b sm:border-b-0 sm:border-r pr-2 pb-1 sm:pb-0">
                  <span>• รถยนต์ส่วนบุคคล:</span>
                  <div class="flex gap-2">
                    <label><input type="radio" name="hvVeh_car" value="has"> มี</label>
                    <label><input type="radio" name="hvVeh_car" value="none" checked> ไม่มี</label>
                  </div>
                </div>
                <div class="flex items-center justify-between border-b sm:border-b-0 sm:border-r px-2 pb-1 sm:pb-0">
                  <span>• รถปิคอัพ/บรรทุกเล็ก/ตู้:</span>
                  <div class="flex gap-2">
                    <label><input type="radio" name="hvVeh_pickup" value="has"> มี</label>
                    <label><input type="radio" name="hvVeh_pickup" value="none" checked> ไม่มี</label>
                  </div>
                </div>
                <div class="flex items-center justify-between pl-2">
                  <span>• รถไถ/เกี่ยวข้าว/อีแต๋น:</span>
                  <div class="flex gap-2">
                    <label><input type="radio" name="hvVeh_tractor" value="has"> มี</label>
                    <label><input type="radio" name="hvVeh_tractor" value="none" checked> ไม่มี</label>
                  </div>
                </div>
              </div>
            </div>

            <!-- 4.5 ที่ดินทำกิน -->
            <div class="space-y-1">
              <label class="block font-bold text-slate-700 text-[11px]">4.5 เป็นเกษตรกร มีที่ดินทำกิน (รวมเช่า):</label>
              <div class="flex flex-wrap gap-4 bg-white p-2 rounded-xl border border-slate-200">
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvLand_less1Rai" class="rounded text-amber-600"> ไม่เกิน 1 ไร่</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvLand_noLand" checked class="rounded text-amber-600"> ไม่มีที่ดินเป็นของตนเอง</label>
              </div>
            </div>
          </div>
        </div>

        <!-- =================================================================== -->
        <!-- TAB 2 (สอดคล้องกับ หน้า 2/4 ของ สพฐ.) -->
        <!-- =================================================================== -->
        <div id="hvTabPane_2" class="hv-tab-pane hidden space-y-4">
          <div class="p-3 bg-blue-50 border border-blue-200 rounded-2xl text-[11px] text-blue-900 font-bold flex items-center justify-between">
            <span>ตอนที่ 2: ความสัมพันธ์ในครอบครัว & พฤติกรรมความเสี่ยงเบื้องต้น</span>
            <span>แบบ สพฐ. หน้า 2/4</span>
          </div>

          <!-- ข้อ 5. ความสัมพันธ์ในครอบครัว -->
          <div class="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
            <div class="font-bold text-slate-800 text-xs border-b pb-1.5">5. ความสัมพันธ์ในครอบครัว</div>
            
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block font-bold text-slate-700 text-[11px] mb-1">5.1 สมาชิกในครอบครัวมีเวลาอยู่ร่วมกันกี่ชั่วโมงต่อวัน</label>
                <div class="flex items-center gap-2">
                  <input type="number" step="0.5" id="hvFamilyTogetherHours" value="3.5" class="w-24 px-3 py-1.5 border rounded-xl font-bold bg-white text-center">
                  <span class="font-bold text-slate-600">ชั่วโมง / วัน</span>
                </div>
              </div>
              <div>
                <label class="block font-bold text-slate-700 text-[11px] mb-1">5.3 กรณีที่ผู้ปกครองไม่อยู่บ้านฝากเด็กนักเรียนอยู่บ้านกับใคร (ตอบ 1 ข้อ)</label>
                <select id="hvCustodyWhenAway" class="w-full px-3 py-1.5 border rounded-xl font-bold bg-white text-xs">
                  <option value="ญาติ" selected>ญาติ</option>
                  <option value="เพื่อนบ้าน">เพื่อนบ้าน</option>
                  <option value="นักเรียนอยู่บ้านด้วยตนเอง">นักเรียนอยู่บ้านด้วยตนเอง</option>
                  <option value="อื่นๆ">อื่นๆ</option>
                </select>
              </div>
            </div>

            <!-- 5.2 ตารางความสัมพันธ์ 5 คอลัมน์ -->
            <div class="space-y-1.5">
              <label class="block font-bold text-slate-700 text-[11px]">5.2 ความสัมพันธ์ระหว่างนักเรียนกับสมาชิกในครอบครัว:</label>
              <div class="overflow-x-auto rounded-xl border border-slate-200 bg-white">
                <table class="w-full text-center border-collapse text-[11px]">
                  <thead>
                    <tr class="bg-slate-100 font-bold border-b border-slate-200 text-slate-700">
                      <th class="p-1.5 text-left pl-3 border-r">สมาชิก</th>
                      <th class="p-1.5 border-r w-20">สนิทสนม</th>
                      <th class="p-1.5 border-r w-20">เฉยๆ</th>
                      <th class="p-1.5 border-r w-20">ห่างเหิน</th>
                      <th class="p-1.5 border-r w-20">ขัดแย้ง</th>
                      <th class="p-1.5 w-20">ไม่มี</th>
                    </tr>
                  </thead>
                  <tbody class="divide-y divide-slate-100 font-normal">
                    <tr class="hover:bg-slate-50"><td class="p-1.5 text-left pl-3 font-bold border-r">บิดา</td>
                      <td class="border-r"><input type="radio" name="hvRel_father" value="สนิทสนม" checked></td>
                      <td class="border-r"><input type="radio" name="hvRel_father" value="เฉยๆ"></td>
                      <td class="border-r"><input type="radio" name="hvRel_father" value="ห่างเหิน"></td>
                      <td class="border-r"><input type="radio" name="hvRel_father" value="ขัดแย้ง"></td>
                      <td><input type="radio" name="hvRel_father" value="ไม่มี"></td>
                    </tr>
                    <tr class="hover:bg-slate-50"><td class="p-1.5 text-left pl-3 font-bold border-r">มารดา</td>
                      <td class="border-r"><input type="radio" name="hvRel_mother" value="สนิทสนม" checked></td>
                      <td class="border-r"><input type="radio" name="hvRel_mother" value="เฉยๆ"></td>
                      <td class="border-r"><input type="radio" name="hvRel_mother" value="ห่างเหิน"></td>
                      <td class="border-r"><input type="radio" name="hvRel_mother" value="ขัดแย้ง"></td>
                      <td><input type="radio" name="hvRel_mother" value="ไม่มี"></td>
                    </tr>
                    <tr class="hover:bg-slate-50"><td class="p-1.5 text-left pl-3 font-bold border-r">พี่ชาย/น้องชาย</td>
                      <td class="border-r"><input type="radio" name="hvRel_brother" value="สนิทสนม" checked></td>
                      <td class="border-r"><input type="radio" name="hvRel_brother" value="เฉยๆ"></td>
                      <td class="border-r"><input type="radio" name="hvRel_brother" value="ห่างเหิน"></td>
                      <td class="border-r"><input type="radio" name="hvRel_brother" value="ขัดแย้ง"></td>
                      <td><input type="radio" name="hvRel_brother" value="ไม่มี"></td>
                    </tr>
                    <tr class="hover:bg-slate-50"><td class="p-1.5 text-left pl-3 font-bold border-r">พี่สาว/น้องสาว</td>
                      <td class="border-r"><input type="radio" name="hvRel_sister" value="สนิทสนม" checked></td>
                      <td class="border-r"><input type="radio" name="hvRel_sister" value="เฉยๆ"></td>
                      <td class="border-r"><input type="radio" name="hvRel_sister" value="ห่างเหิน"></td>
                      <td class="border-r"><input type="radio" name="hvRel_sister" value="ขัดแย้ง"></td>
                      <td><input type="radio" name="hvRel_sister" value="ไม่มี"></td>
                    </tr>
                    <tr class="hover:bg-slate-50"><td class="p-1.5 text-left pl-3 font-bold border-r">ปู่/ย่า/ตา/ยาย</td>
                      <td class="border-r"><input type="radio" name="hvRel_grand" value="สนิทสนม" checked></td>
                      <td class="border-r"><input type="radio" name="hvRel_grand" value="เฉยๆ"></td>
                      <td class="border-r"><input type="radio" name="hvRel_grand" value="ห่างเหิน"></td>
                      <td class="border-r"><input type="radio" name="hvRel_grand" value="ขัดแย้ง"></td>
                      <td><input type="radio" name="hvRel_grand" value="ไม่มี"></td>
                    </tr>
                    <tr class="hover:bg-slate-50"><td class="p-1.5 text-left pl-3 font-bold border-r">ญาติ</td>
                      <td class="border-r"><input type="radio" name="hvRel_relative" value="สนิทสนม"></td>
                      <td class="border-r"><input type="radio" name="hvRel_relative" value="เฉยๆ" checked></td>
                      <td class="border-r"><input type="radio" name="hvRel_relative" value="ห่างเหิน"></td>
                      <td class="border-r"><input type="radio" name="hvRel_relative" value="ขัดแย้ง"></td>
                      <td><input type="radio" name="hvRel_relative" value="ไม่มี"></td>
                    </tr>
                    <tr class="hover:bg-slate-50"><td class="p-1.5 text-left pl-3 font-bold border-r">อื่นๆ</td>
                      <td class="border-r"><input type="radio" name="hvRel_other" value="สนิทสนม"></td>
                      <td class="border-r"><input type="radio" name="hvRel_other" value="เฉยๆ"></td>
                      <td class="border-r"><input type="radio" name="hvRel_other" value="ห่างเหิน"></td>
                      <td class="border-r"><input type="radio" name="hvRel_other" value="ขัดแย้ง"></td>
                      <td><input type="radio" name="hvRel_other" value="ไม่มี" checked></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <!-- 5.4 - 5.5 รายได้ & ค่าใช้จ่ายนักเรียน -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 border-t">
              <div>
                <label class="block font-bold text-slate-700 text-[11px] mb-0.5">5.4 รายได้ครัวเรือนเฉลี่ยต่อคน (คำนวณจากข้อ 3)</label>
                <div class="flex items-center gap-2">
                  <input type="text" id="hvIncomePerPersonText" value="2500" class="w-full px-2.5 py-1.5 border rounded-xl font-bold bg-white">
                  <span class="font-bold text-slate-600 whitespace-nowrap">บาท / คน</span>
                </div>
              </div>
              <div>
                <label class="block font-bold text-slate-700 text-[11px] mb-0.5">5.5 นักเรียนได้รับค่าใช้จ่ายจาก</label>
                <input type="text" id="hvAllowanceFrom" value="บิดามารดา" placeholder="บิดามารดา / ญาติ" class="w-full px-2.5 py-1.5 border rounded-xl font-bold bg-white">
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <div>
                <label class="block text-slate-600 text-[11px] font-bold">นักเรียนทำงานหารายได้ อาชีพ</label>
                <input type="text" id="hvStudentJob" placeholder="ไม่มี หรือระบุอาชีพ" value="ไม่มี" class="w-full px-2.5 py-1.5 border rounded-xl font-bold bg-white">
              </div>
              <div>
                <label class="block text-slate-600 text-[11px] font-bold">รายได้วันละ (บาท)</label>
                <input type="number" id="hvStudentIncomeDaily" value="0" class="w-full px-2.5 py-1.5 border rounded-xl font-bold bg-white text-center">
              </div>
              <div>
                <label class="block text-slate-600 text-[11px] font-bold">ได้เงินมา รร. วันละ (บาท)</label>
                <input type="number" id="hvDailySchoolMoney" value="50" class="w-full px-2.5 py-1.5 border rounded-xl font-bold bg-white text-center">
              </div>
            </div>

            <!-- 5.6 - 5.8 ความต้องการ & ข้อห่วงใย -->
            <div class="space-y-2 pt-1 border-t">
              <div>
                <label class="block font-bold text-slate-700 text-[11px] mb-1">5.6 สิ่งที่ผู้ปกครองต้องการให้โรงเรียนช่วยเหลือนักเรียน (เลือกได้หลายข้อ):</label>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-white p-2 rounded-xl border border-slate-200">
                  <label class="flex items-center gap-1.5"><input type="checkbox" id="hvHelp_study" checked class="rounded text-amber-600"> ด้านการเรียน</label>
                  <label class="flex items-center gap-1.5"><input type="checkbox" id="hvHelp_behavior" class="rounded text-amber-600"> ด้านพฤติกรรม</label>
                  <label class="flex items-center gap-1.5"><input type="checkbox" id="hvHelp_economy" checked class="rounded text-amber-600"> ด้านเศรษฐกิจ (ขอทุน)</label>
                  <label class="flex items-center gap-1.5"><input type="checkbox" id="hvHelp_other" class="rounded text-amber-600"> อื่นๆ</label>
                </div>
              </div>

              <div>
                <label class="block font-bold text-slate-700 text-[11px] mb-1">5.7 ความช่วยเหลือที่ครอบครัวเคยได้รับจากหน่วยงานหรือต้องการได้รับการช่วยเหลือ:</label>
                <div class="flex flex-wrap gap-4 bg-white p-2 rounded-xl border border-slate-200">
                  <label class="flex items-center gap-1.5"><input type="checkbox" id="hvWelfare_elderly" class="rounded text-amber-600"> เบี้ยผู้สูงอายุ</label>
                  <label class="flex items-center gap-1.5"><input type="checkbox" id="hvWelfare_disability" class="rounded text-amber-600"> เบี้ยคนพิการ</label>
                  <label class="flex items-center gap-1.5"><input type="checkbox" id="hvWelfare_other" class="rounded text-amber-600"> อื่นๆ</label>
                </div>
              </div>

              <div>
                <label class="block font-bold text-slate-700 text-[11px] mb-0.5">5.8 ข้อห่วงใยของผู้ปกครองที่มีต่อนักเรียน:</label>
                <input type="text" id="hvParentConcern" value="อยากให้นักเรียนตั้งใจเรียน มีวินัย และจบการศึกษาตามเกณฑ์" class="w-full px-3 py-1.5 border rounded-xl font-bold bg-white">
              </div>
            </div>
          </div>

          <!-- ข้อ 6. พฤติกรรมและความเสี่ยง (6.1 - 6.3) -->
          <div class="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
            <div class="font-bold text-slate-800 text-xs border-b pb-1.5">6. พฤติกรรมและความเสี่ยง (ตอนต้น)</div>
            
            <!-- 6.1 สุขภาพ -->
            <div>
              <label class="block font-bold text-slate-700 text-[11px] mb-1">6.1 สุขภาพ (เลือกได้หลายข้อ):</label>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-1.5 bg-white p-2 rounded-xl border border-slate-200">
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvRisk_weak" class="rounded text-rose-600"> ร่างกายไม่แข็งแรง</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvRisk_chronic" class="rounded text-rose-600"> มีโรคประจำตัว/ป่วยบ่อย</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvRisk_malnutrition" class="rounded text-rose-600"> มีภาวะทุพโภชนาการ</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvRisk_severe" class="rounded text-rose-600"> ป่วยเป็นโรคร้ายแรง/เรื้อรัง</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvRisk_lowFitness" class="rounded text-rose-600"> สมรรถภาพทางร่างกายต่ำ</label>
              </div>
            </div>

            <!-- 6.2 สวัสดิการหรือความปลอดภัย -->
            <div>
              <label class="block font-bold text-slate-700 text-[11px] mb-1">6.2 สวัสดิการหรือความปลอดภัย (เลือกได้หลายข้อ):</label>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 bg-white p-2 rounded-xl border border-slate-200">
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvSafe_divorced" class="rounded text-rose-600"> พ่อแม่แยกทางกัน หรือแต่งงานใหม่</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvSafe_slum" class="rounded text-rose-600"> ที่พักในชุมชนแออัด/ใกล้แหล่งมั่วสุม</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvSafe_illness" class="rounded text-rose-600"> บุคคลในบ้านเจ็บป่วยโรคร้ายแรง/เรื้อรัง/ติดต่อ</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvSafe_drug" class="rounded text-rose-600"> บุคคลในครอบครัวติดสารเสพติด</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvSafe_gambling" class="rounded text-rose-600"> บุคคลในครอบครัวเล่นการพนัน</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvSafe_conflict" class="rounded text-rose-600"> มีความขัดแย้ง/ทะเลาะกันในครอบครัว</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvSafe_noCare" class="rounded text-rose-600"> ไม่มีผู้ดูแล</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvSafe_violence" class="rounded text-rose-600"> มีความขัดแย้งและใช้ความรุนแรงในบ้าน</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvSafe_abused" class="rounded text-rose-600"> ถูกทารุณ/ทำร้ายจากคนในบ้าน/เพื่อนบ้าน</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvSafe_sexual" class="rounded text-rose-600"> ถูกล่วงละเมิดทางเพศ</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvSafe_selfGamble" class="rounded text-rose-600"> นักเรียนเล่นการพนัน</label>
              </div>
            </div>

            <!-- 6.3 ระยะทาง & การเดินทาง -->
            <div class="space-y-2 pt-1 border-t">
              <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                <div>
                  <label class="block text-slate-600 text-[11px] font-bold">ระยะทางบ้านไป รร. (ไป/กลับ)</label>
                  <div class="flex items-center gap-1">
                    <input type="number" step="0.5" id="hvCommuteDist" value="3.5" class="w-full px-2.5 py-1.5 border rounded-xl font-bold bg-white text-center">
                    <span class="font-bold text-slate-600 whitespace-nowrap">กม.</span>
                  </div>
                </div>
                <div>
                  <label class="block text-slate-600 text-[11px] font-bold">ชั่วโมงเดินทาง</label>
                  <div class="flex items-center gap-1">
                    <input type="number" id="hvCommuteHr" value="0" class="w-full px-2.5 py-1.5 border rounded-xl font-bold bg-white text-center">
                    <span class="font-bold text-slate-600 whitespace-nowrap">ชม.</span>
                  </div>
                </div>
                <div>
                  <label class="block text-slate-600 text-[11px] font-bold">นาทีเดินทาง</label>
                  <div class="flex items-center gap-1">
                    <input type="number" id="hvCommuteMin" value="20" class="w-full px-2.5 py-1.5 border rounded-xl font-bold bg-white text-center">
                    <span class="font-bold text-slate-600 whitespace-nowrap">นาที</span>
                  </div>
                </div>
              </div>

              <div>
                <label class="block font-bold text-slate-700 text-[11px] mb-1">การเดินทางของนักเรียนไปโรงเรียน (ตอบ 1 ข้อ):</label>
                <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-white p-2 rounded-xl border border-slate-200">
                  <label class="flex items-center gap-1.5"><input type="radio" name="hvCommuteMethod" value="ผู้ปกครองมาส่ง"> ผู้ปกครองมาส่ง</label>
                  <label class="flex items-center gap-1.5"><input type="radio" name="hvCommuteMethod" value="รถโดยสารประจำทาง"> รถโดยสารประจำทาง</label>
                  <label class="flex items-center gap-1.5"><input type="radio" name="hvCommuteMethod" value="รถจักรยานยนต์" checked> รถจักรยานยนต์</label>
                  <label class="flex items-center gap-1.5"><input type="radio" name="hvCommuteMethod" value="รถโรงเรียน"> รถโรงเรียน</label>
                  <label class="flex items-center gap-1.5"><input type="radio" name="hvCommuteMethod" value="รถยนต์"> รถยนต์</label>
                  <label class="flex items-center gap-1.5"><input type="radio" name="hvCommuteMethod" value="รถจักรยาน"> รถจักรยาน</label>
                  <label class="flex items-center gap-1.5"><input type="radio" name="hvCommuteMethod" value="เดิน"> เดิน</label>
                  <label class="flex items-center gap-1.5"><input type="radio" name="hvCommuteMethod" value="อื่นๆ"> อื่นๆ</label>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- =================================================================== -->
        <!-- TAB 3 (สอดคล้องกับ หน้า 3/4 ของ สพฐ.) -->
        <!-- =================================================================== -->
        <div id="hvTabPane_3" class="hv-tab-pane hidden space-y-4">
          <div class="p-3 bg-purple-50 border border-purple-200 rounded-2xl text-[11px] text-purple-900 font-bold flex items-center justify-between">
            <span>ตอนที่ 3: พฤติกรรมความเสี่ยง (สารเสพติด/ความรุนแรง/เกม/สื่อ) & ผู้ให้ข้อมูล</span>
            <span>แบบ สพฐ. หน้า 3/4</span>
          </div>

          <div class="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
            <!-- 6.4 ภาระงาน -->
            <div>
              <label class="block font-bold text-slate-700 text-[11px] mb-1">6.4 ภาระงานความรับผิดชอบของนักเรียนที่มีต่อครอบครัว (เลือกได้หลายข้อ):</label>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-1.5 bg-white p-2 rounded-xl border border-slate-200">
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvChore_house" checked class="rounded text-purple-600"> ช่วยงานบ้าน</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvChore_care" class="rounded text-purple-600"> ช่วยดูแลคนเจ็บป่วย/พิการ</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvChore_trade" class="rounded text-purple-600"> ช่วยค้าขายเล็กๆ น้อยๆ</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvChore_outside" class="rounded text-purple-600"> ทำงานนอกบ้าน</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvChore_farm" checked class="rounded text-purple-600"> ช่วยงานในนาไร่</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvChore_other" class="rounded text-purple-600"> อื่นๆ</label>
              </div>
            </div>

            <!-- 6.5 กิจกรรมยามว่าง -->
            <div>
              <label class="block font-bold text-slate-700 text-[11px] mb-1">6.5 กิจกรรมยามว่างหรืองานอดิเรก (เลือกได้หลายข้อ):</label>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-1.5 bg-white p-2 rounded-xl border border-slate-200">
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvHobby_tv" checked class="rounded text-purple-600"> ดูทีวี / ฟังเพลง</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvHobby_mall" class="rounded text-purple-600"> ไปเที่ยวห้าง / ดูหนัง</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvHobby_read" checked class="rounded text-purple-600"> อ่านหนังสือ</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvHobby_friends" checked class="rounded text-purple-600"> ไปหาเพื่อน / เพื่อน</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvHobby_motorcycle" class="rounded text-purple-600"> แว้น / สก๊อย</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvHobby_game" class="rounded text-purple-600"> เล่นเกม คอม / มือถือ</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvHobby_park" class="rounded text-purple-600"> ไปสวนสาธารณะ</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvHobby_snooker" class="rounded text-purple-600"> ไปร้านสนุกเกอร์</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvHobby_other" class="rounded text-purple-600"> อื่นๆ</label>
              </div>
            </div>

            <!-- 6.6 สารเสพติด -->
            <div>
              <label class="block font-bold text-slate-700 text-[11px] mb-1">6.6 พฤติกรรมการใช้สารเสพติด (เลือกได้หลายข้อ):</label>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 bg-white p-2 rounded-xl border border-slate-200">
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvDrug_friends" class="rounded text-rose-600"> คบเพื่อนในกลุ่มที่ใช้สารเสพติด</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvDrug_family" class="rounded text-rose-600"> สมาชิกในครอบครัวเกี่ยวกับสารเสพติด</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvDrug_env" class="rounded text-rose-600"> อยู่ในสภาพแวดล้อมที่ใช้สารเสพติด</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvDrug_current" class="rounded text-rose-600"> ปัจจุบันเกี่ยวข้องกับสารเสพติด</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvDrug_smokeAlcohol" class="rounded text-rose-600"> ติดบุหรี่ สุรา หรือสารเสพติดอื่นๆ</label>
              </div>
            </div>

            <!-- 6.7 ความรุนแรง -->
            <div>
              <label class="block font-bold text-slate-700 text-[11px] mb-1">6.7 พฤติกรรมการใช้ความรุนแรง (เลือกได้หลายข้อ):</label>
              <div class="grid grid-cols-2 sm:grid-cols-3 gap-1.5 bg-white p-2 rounded-xl border border-slate-200">
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvVio_quarrel" class="rounded text-rose-600"> มีการทะเลาะวิวาท</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvVio_bully" class="rounded text-rose-600"> ก้าวร้าว เกเร</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvVio_frequent" class="rounded text-rose-600"> ทะเลาะวิวาทเป็นประจำ</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvVio_harmOther" class="rounded text-rose-600"> ทำร้ายร่างกายผู้อื่น</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvVio_harmSelf" class="rounded text-rose-600"> ทำร้ายร่างกายตนเอง</label>
              </div>
            </div>

            <!-- 6.8 ทางเพศ -->
            <div>
              <label class="block font-bold text-slate-700 text-[11px] mb-1">6.8 พฤติกรรมทางเพศ (เลือกได้หลายข้อ):</label>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 bg-white p-2 rounded-xl border border-slate-200">
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvSex_prostituteGroup" class="rounded text-rose-600"> อยู่ในกลุ่มขายบริการ</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvSex_longMedia" class="rounded text-rose-600"> ใช้เครื่องมือสื่อสารเรื่องเพศนาน/บ่อย</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvSex_pregnant" class="rounded text-rose-600"> ตั้งครรภ์</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvSex_sell" class="rounded text-rose-600"> ขายบริการทางเพศ</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvSex_obsessed" class="rounded text-rose-600"> หมกมุ่นสื่อสารด้านเพศ</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvSex_promiscuous" class="rounded text-rose-600"> มีการมั่วสุมทางเพศ</label>
              </div>
            </div>

            <!-- 6.9 ติดเกม -->
            <div>
              <label class="block font-bold text-slate-700 text-[11px] mb-1">6.9 การติดเกม (เลือกได้หลายข้อ):</label>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 bg-white p-2 rounded-xl border border-slate-200">
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvGame_over1Hr" class="rounded text-rose-600"> เล่นเกมเกินวันละ 1 ชั่วโมง</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvGame_lackCreativity" class="rounded text-rose-600"> ขาดจินตนาการและความคิดสร้างสรรค์</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvGame_isolate" class="rounded text-rose-600"> เก็บตัว แยกตัวจากกลุ่มเพื่อน</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvGame_spending" class="rounded text-rose-600"> ใช้จ่ายเงินผิดปกติ</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvGame_group" class="rounded text-rose-600"> อยู่ในกลุ่มเพื่อนเล่นเกม</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvGame_nearShop" class="rounded text-rose-600"> ร้านเกมอยู่ใกล้บ้านหรือโรงเรียน</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvGame_over2Hr" class="rounded text-rose-600"> ใช้เวลาเล่นเกมเกิน 2 ชั่วโมง</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvGame_obsessed" class="rounded text-rose-600"> หมกมุ่น จริงจังในการเล่นเกม</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvGame_steal" class="rounded text-rose-600"> ใช้เงินสิ้นเปลือง โกหก ลักขโมยเงินเพื่อเล่นเกม</label>
              </div>
            </div>

            <!-- 6.10 การเข้าถึงอินเทอร์เน็ต -->
            <div>
              <label class="block font-bold text-slate-700 text-[11px] mb-1">6.10 การเข้าถึงสื่อคอมพิวเตอร์และอินเตอร์เน็ตที่บ้าน:</label>
              <div class="flex flex-wrap gap-4 bg-white p-2 rounded-xl border border-slate-200">
                <label class="flex items-center gap-1.5"><input type="radio" name="hvNetAccess" value="can" checked class="text-purple-600"> สามารถเข้าถึง Internet ได้จากที่บ้าน</label>
                <label class="flex items-center gap-1.5"><input type="radio" name="hvNetAccess" value="cannot" class="text-purple-600"> ไม่สามารถเข้าถึง Internet ได้จากที่บ้าน</label>
              </div>
            </div>

            <!-- 6.11 การใช้สื่ออิเล็กทรอนิกส์ -->
            <div>
              <label class="block font-bold text-slate-700 text-[11px] mb-1">6.11 การใช้เครื่องมือสื่อสารอิเล็กทรอนิกส์ (เลือกได้หลายข้อ):</label>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 bg-white p-2 rounded-xl border border-slate-200">
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvDev_inClass" class="rounded text-rose-600"> เคยใช้โทรศัพท์มือถือในระหว่างการเรียน</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvDev_chat1Hr" class="rounded text-rose-600"> เข้าใช้ LINE/FB/TikTok/X เกินวันละ 1 ชม.</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvDev_inClass23" class="rounded text-rose-600"> ใช้มือถือในระหว่างเรียน 2 - 3 ครั้ง/วัน</label>
                <label class="flex items-center gap-1.5"><input type="checkbox" id="hvDev_chat2Hr" class="rounded text-rose-600"> เข้าใช้ LINE/FB/TikTok/X เกินวันละ 2 ชม.</label>
              </div>
            </div>

            <!-- ผู้ให้ข้อมูลนักเรียน (15 ตัวเลือก) & ลายมือชื่อ -->
            <div class="space-y-2 pt-2 border-t">
              <label class="block font-bold text-slate-800 text-xs">ผู้ให้ข้อมูลนักเรียน (เลือก 1 ข้อ):</label>
              <div class="grid grid-cols-3 sm:grid-cols-5 gap-2 bg-white p-2.5 rounded-xl border border-slate-200 text-[11px] font-bold">
                <label><input type="radio" name="hvInformant" value="บิดา"> บิดา</label>
                <label><input type="radio" name="hvInformant" value="มารดา" checked> มารดา</label>
                <label><input type="radio" name="hvInformant" value="พี่ชาย"> พี่ชาย</label>
                <label><input type="radio" name="hvInformant" value="พี่สาว"> พี่สาว</label>
                <label><input type="radio" name="hvInformant" value="น้า"> น้า</label>
                <label><input type="radio" name="hvInformant" value="อา"> อา</label>
                <label><input type="radio" name="hvInformant" value="ป้า"> ป้า</label>
                <label><input type="radio" name="hvInformant" value="ลุง"> ลุง</label>
                <label><input type="radio" name="hvInformant" value="ปู่"> ปู่</label>
                <label><input type="radio" name="hvInformant" value="ย่า"> ย่า</label>
                <label><input type="radio" name="hvInformant" value="ตา"> ตา</label>
                <label><input type="radio" name="hvInformant" value="ยาย"> ยาย</label>
                <label><input type="radio" name="hvInformant" value="ทวด"> ทวด</label>
                <label><input type="radio" name="hvInformant" value="พ่อเลี้ยง"> พ่อเลี้ยง</label>
                <label><input type="radio" name="hvInformant" value="แม่เลี้ยง"> แม่เลี้ยง</label>
              </div>

              <div>
                <label class="block font-bold text-slate-700 text-[11px] mb-0.5">ลงชื่อผู้ปกครอง/ผู้แทนรับรองข้อมูล</label>
                <input type="text" id="hvParentSignName" placeholder="ชื่อ-สกุลผู้ปกครองผู้ให้ข้อมูล" class="w-full px-3 py-1.5 border rounded-xl font-bold bg-white">
              </div>
            </div>
          </div>
        </div>

        <!-- =================================================================== -->
        <!-- TAB 4 (สอดคล้องกับ หน้า 4/4 ของ สพฐ.) -->
        <!-- =================================================================== -->
        <div id="hvTabPane_4" class="hv-tab-pane hidden space-y-4">
          <div class="p-3 bg-emerald-50 border border-emerald-200 rounded-2xl text-[11px] text-emerald-900 font-bold flex items-center justify-between">
            <span>ตอนที่ 4: ภาพถ่ายบ้านนักเรียน 2 รูป & คำรับรองของครู/ผู้อำนวยการ</span>
            <span>แบบ สพฐ. หน้า 4/4</span>
          </div>

          <div class="p-3.5 bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
            <div class="font-bold text-slate-800 text-xs border-b pb-1.5">ภาพถ่ายบ้านนักเรียนที่ได้รับการเยี่ยมบ้าน</div>

            <!-- กรุณาระบุภาพถ่ายที่แนบมาคือ -->
            <div class="space-y-1">
              <label class="block font-bold text-slate-700 text-[11px]">กรุณาระบุ ภาพถ่ายที่แนบมาคือ (เลือกข้อที่ตรง):</label>
              <div class="space-y-1 bg-white p-2.5 rounded-xl border border-slate-200">
                <label class="flex items-center gap-2">
                  <input type="radio" name="hvPhotoCategory" value="บ้านที่อาศัยอยู่กับพ่อแม่" checked class="text-emerald-600"> บ้านที่อาศัยอยู่กับพ่อแม่ (เป็นเจ้าของ/เช่า)
                </label>
                <label class="flex items-center gap-2">
                  <input type="radio" name="hvPhotoCategory" value="บ้านของญาติ/ผู้ปกครองที่ไม่ใช่ญาติ" class="text-emerald-600"> บ้านของญาติ/ผู้ปกครองที่ไม่ใช่ญาติ
                </label>
                <label class="flex items-center gap-2">
                  <input type="radio" name="hvPhotoCategory" value="บ้านหรือที่พักประเภท วัด มูลนิธิ หอพัก โรงงาน อยู่กับนายจ้าง" class="text-emerald-600"> บ้านหรือที่พักประเภท วัด มูลนิธิ หอพัก โรงงาน อยู่กับนายจ้าง
                </label>
                <label class="flex items-center gap-2">
                  <input type="radio" name="hvPhotoCategory" value="ภาพนักเรียนและป้ายชื่อโรงเรียนเนื่องจากถ่ายภาพบ้านไม่ได้" class="text-emerald-600"> ภาพนักเรียนและป้ายชื่อโรงเรียนเนื่องจากถ่ายภาพบ้านไม่ได้ เพราะบ้านอยู่ต่างอำเภอ/ต่างจังหวัด หรือไม่ได้รับอนุญาตให้ถ่ายภาพ
                </label>
              </div>
            </div>

            <!-- กล่องรูปถ่าย 2 รูป -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <!-- รูปที่ 1 -->
              <div class="p-3 bg-white border border-slate-200 rounded-2xl space-y-2">
                <div class="font-bold text-slate-800 text-xs flex items-center justify-between">
                  <span>รูปที่ 1: สภาพบ้านนักเรียน</span>
                  <span class="text-[10px] text-amber-700 font-bold">(มีหลังคาและฝาบ้านด้วย)</span>
                </div>
                <div class="relative w-full h-40 bg-slate-100 rounded-xl overflow-hidden border border-slate-200 flex items-center justify-center">
                  <img id="hvHousePreview" src="https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=600&q=80" alt="รูปที่ 1 สภาพบ้าน" class="w-full h-full object-cover">
                </div>
                <div class="space-y-1">
                  <input type="file" id="hvPhotoHouseFile" accept="image/*" onchange="previewHvImg(this, 'hvHousePreview', 'hvPhotoHouseUrl')" class="w-full text-[11px] text-slate-600 file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:text-[11px] file:font-bold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100">
                  <input type="url" id="hvPhotoHouseUrl" placeholder="หรือวางลิงก์รูปภาพ https://..." value="https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=600&q=80" oninput="document.getElementById('hvHousePreview').src = this.value" class="w-full px-2 py-1 border rounded-lg text-[10px] font-mono bg-slate-50">
                </div>
              </div>

              <!-- รูปที่ 2 -->
              <div class="p-3 bg-white border border-slate-200 rounded-2xl space-y-2">
                <div class="font-bold text-slate-800 text-xs flex items-center justify-between">
                  <span>รูปที่ 2: ภาพถ่ายภายในบ้านนักเรียน</span>
                  <span class="text-[10px] text-emerald-700 font-bold">(หรือร่วมกับครอบครัว)</span>
                </div>
                <div class="relative w-full h-40 bg-slate-100 rounded-xl overflow-hidden border border-slate-200 flex items-center justify-center">
                  <img id="hvFamilyPreview" src="https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=600&q=80" alt="รูปที่ 2 ภายในบ้าน" class="w-full h-full object-cover">
                </div>
                <div class="space-y-1">
                  <input type="file" id="hvPhotoFamilyFile" accept="image/*" onchange="previewHvImg(this, 'hvFamilyPreview', 'hvPhotoFamilyUrl')" class="w-full text-[11px] text-slate-600 file:mr-2 file:py-1 file:px-2.5 file:rounded-lg file:border-0 file:text-[11px] file:font-bold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100">
                  <input type="url" id="hvPhotoFamilyUrl" placeholder="หรือวางลิงก์รูปภาพ https://..." value="https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=600&q=80" oninput="document.getElementById('hvFamilyPreview').src = this.value" class="w-full px-2 py-1 border rounded-lg text-[10px] font-mono bg-slate-50">
                </div>
              </div>
            </div>

            <!-- ส่วนรับรองของครูหรือผู้อำนวยการโรงเรียน -->
            <div class="p-3 bg-white border border-slate-200 rounded-2xl space-y-2 pt-2 border-t">
              <div class="font-bold text-slate-800 text-xs">ขอรับรองว่าข้อมูล และภาพถ่ายบ้านของนักเรียนเป็นความจริง</div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div>
                  <label class="block text-slate-600 text-[11px] font-bold">ชื่อผู้รับรอง (ครูหรือผู้อำนวยการโรงเรียน) *</label>
                  <input type="text" id="hvTeacherCertName" value="นายอรรถพล ฉาไธสง" required class="w-full px-3 py-1.5 border rounded-xl font-bold bg-white">
                </div>
                <div>
                  <label class="block text-slate-600 text-[11px] font-bold">ตำแหน่ง *</label>
                  <input type="text" id="hvTeacherCertPosition" value="ครูประจำชั้น / ครูผู้เยี่ยมบ้าน" required class="w-full px-3 py-1.5 border rounded-xl font-bold bg-white">
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Modal Footer Navigation & Submit -->
        <div class="pt-3 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <div class="flex gap-2">
            <button type="button" id="hvPrevBtn" onclick="prevHvTab()" class="px-3.5 py-2 border rounded-xl text-slate-600 font-bold hover:bg-slate-100 hidden">
              ← ย้อนกลับ
            </button>
            <button type="button" id="hvNextBtn" onclick="nextHvTab()" class="px-4 py-2 bg-slate-800 text-white rounded-xl font-bold hover:bg-slate-700">
              ถัดไป →
            </button>
          </div>
          <div class="flex gap-2">
            <button type="button" onclick="closeModal('modalNewHomeVisit')" class="px-4 py-2 border rounded-xl text-slate-600 font-bold hover:bg-slate-100">
              ยกเลิก
            </button>
            <button type="submit" class="btn-ega-primary px-5 py-2 rounded-xl font-bold flex items-center gap-1.5 shadow">
              <i data-lucide="save" class="w-4 h-4"></i> บันทึกรายงาน สพฐ. 4 หน้า
            </button>
          </div>
        </div>
      </form>
    </div>
  </div>`;

// 2. Build the JS Logic
const jsLogic = `    // =========================================================================
    // MODULE 15: ระบบงานเยี่ยมบ้านนักเรียนออนไลน์ สพฐ. (ฉบับทางการ 4 หน้า A4)
    // =========================================================================
    let currentHvTab = 1;

    function switchHvTab(tabIndex) {
      currentHvTab = tabIndex;
      for (let i = 1; i <= 4; i++) {
        const pane = document.getElementById('hvTabPane_' + i);
        const btn = document.getElementById('hvTabBtn_' + i);
        if (pane) pane.classList.toggle('hidden', i !== tabIndex);
        if (btn) {
          btn.classList.toggle('active', i === tabIndex);
          btn.classList.toggle('bg-white', i === tabIndex);
          btn.classList.toggle('text-amber-900', i === tabIndex);
          btn.classList.toggle('border-amber-300', i === tabIndex);
          btn.classList.toggle('shadow-2xs', i === tabIndex);
        }
      }
      const prevBtn = document.getElementById('hvPrevBtn');
      const nextBtn = document.getElementById('hvNextBtn');
      if (prevBtn) prevBtn.classList.toggle('hidden', currentHvTab === 1);
      if (nextBtn) nextBtn.classList.toggle('hidden', currentHvTab === 4);
    }

    function nextHvTab() {
      if (currentHvTab < 4) switchHvTab(currentHvTab + 1);
    }

    function prevHvTab() {
      if (currentHvTab > 1) switchHvTab(currentHvTab - 1);
    }

    function toggleNoParent(noParent) {
      const box = document.getElementById('hvParentBox');
      if (!box) return;
      const inputs = box.querySelectorAll('input, select');
      inputs.forEach(inp => {
        if (inp.id !== 'hvNoParent') inp.disabled = noParent;
      });
      box.style.opacity = noParent ? '0.4' : '1';
    }

    function previewHvImg(fileInput, previewId, urlInputId) {
      if (fileInput.files && fileInput.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
          const img = document.getElementById(previewId);
          if (img) img.src = e.target.result;
          const urlInp = document.getElementById(urlInputId);
          if (urlInp) urlInp.value = e.target.result;
        };
        reader.readAsDataURL(fileInput.files[0]);
      }
    }

    function updateHouseholdTableRows(defaultData = null) {
      const tbody = document.getElementById('hvHouseholdTbody');
      if (!tbody) return;
      const count = parseInt(document.getElementById('hvMemberCount')?.value) || 4;
      
      const sampleRelations = ['บิดา', 'มารดา', 'นักเรียน (ตัวนักเรียน)', 'พี่ชาย/น้องชาย', 'ปู่/ย่า/ตา/ยาย', 'ญาติ'];
      const sampleAges = [45, 42, 14, 10, 68, 35];
      const sampleSalaries = [0, 0, 0, 0, 0, 0];
      const sampleAgris = [6000, 4000, 0, 0, 0, 0];
      
      let html = '';
      for (let i = 1; i <= 10; i++) {
        const isEnabled = i <= count;
        const rowData = defaultData?.[i - 1] || {};
        const rel = rowData.relation || (isEnabled ? (sampleRelations[i - 1] || '-') : '-');
        const age = rowData.age !== undefined ? rowData.age : (isEnabled ? (sampleAges[i - 1] || '-') : '-');
        const dis = rowData.disability || '-';
        const salary = rowData.incomeSalary !== undefined ? rowData.incomeSalary : (isEnabled ? (sampleSalaries[i - 1] || 0) : 0);
        const agri = rowData.incomeAgri !== undefined ? rowData.incomeAgri : (isEnabled ? (sampleAgris[i - 1] || 0) : 0);
        const biz = rowData.incomeBiz || 0;
        const gov = rowData.incomeGov || 0;
        const other = rowData.incomeOther || 0;
        const rowSum = Number(salary) + Number(agri) + Number(biz) + Number(gov) + Number(other);

        html += \`
          <tr class="\${isEnabled ? 'bg-white hover:bg-slate-50' : 'bg-slate-50/60 opacity-40'}">
            <td class="p-1 border-r text-center font-bold text-slate-500">\${i}</td>
            <td class="p-1 border-r">
              <input type="text" id="hvMem_rel_\${i}" value="\${rel}" \${isEnabled ? '' : 'disabled'} placeholder="ความสัมพันธ์" class="w-full px-1.5 py-0.5 border rounded text-[11px] bg-transparent">
            </td>
            <td class="p-1 border-r">
              <input type="text" id="hvMem_age_\${i}" value="\${age}" \${isEnabled ? '' : 'disabled'} placeholder="อายุ" class="w-full px-1 py-0.5 border rounded text-[11px] text-center bg-transparent">
            </td>
            <td class="p-1 border-r">
              <input type="text" id="hvMem_dis_\${i}" value="\${dis}" \${isEnabled ? '' : 'disabled'} placeholder="- หรือ ✓" class="w-full px-1 py-0.5 border rounded text-[11px] text-center bg-transparent">
            </td>
            <td class="p-1 border-r">
              <input type="number" id="hvMem_sal_\${i}" value="\${salary}" oninput="calcHouseholdIncome()" \${isEnabled ? '' : 'disabled'} class="w-full px-1 py-0.5 border rounded text-[11px] text-right bg-transparent">
            </td>
            <td class="p-1 border-r">
              <input type="number" id="hvMem_agr_\${i}" value="\${agri}" oninput="calcHouseholdIncome()" \${isEnabled ? '' : 'disabled'} class="w-full px-1 py-0.5 border rounded text-[11px] text-right bg-transparent">
            </td>
            <td class="p-1 border-r">
              <input type="number" id="hvMem_biz_\${i}" value="\${biz}" oninput="calcHouseholdIncome()" \${isEnabled ? '' : 'disabled'} class="w-full px-1 py-0.5 border rounded text-[11px] text-right bg-transparent">
            </td>
            <td class="p-1 border-r">
              <input type="number" id="hvMem_gov_\${i}" value="\${gov}" oninput="calcHouseholdIncome()" \${isEnabled ? '' : 'disabled'} class="w-full px-1 py-0.5 border rounded text-[11px] text-right bg-transparent">
            </td>
            <td class="p-1 border-r">
              <input type="number" id="hvMem_oth_\${i}" value="\${other}" oninput="calcHouseholdIncome()" \${isEnabled ? '' : 'disabled'} class="w-full px-1 py-0.5 border rounded text-[11px] text-right bg-transparent">
            </td>
            <td class="p-1 text-right font-bold text-amber-900 bg-amber-50/50">
              <span id="hvMem_sum_\${i}">\${rowSum.toLocaleString()}</span>
            </td>
          </tr>
        \`;
      }
      tbody.innerHTML = html;
      calcHouseholdIncome();
    }

    function calcHouseholdIncome() {
      const count = parseInt(document.getElementById('hvMemberCount')?.value) || 4;
      let total = 0;
      for (let i = 1; i <= 10; i++) {
        if (i <= count) {
          const s = Number(document.getElementById('hvMem_sal_' + i)?.value) || 0;
          const a = Number(document.getElementById('hvMem_agr_' + i)?.value) || 0;
          const b = Number(document.getElementById('hvMem_biz_' + i)?.value) || 0;
          const g = Number(document.getElementById('hvMem_gov_' + i)?.value) || 0;
          const o = Number(document.getElementById('hvMem_oth_' + i)?.value) || 0;
          const rowSum = s + a + b + g + o;
          const sumEl = document.getElementById('hvMem_sum_' + i);
          if (sumEl) sumEl.textContent = rowSum.toLocaleString();
          total += rowSum;
        } else {
          const sumEl = document.getElementById('hvMem_sum_' + i);
          if (sumEl) sumEl.textContent = '0';
        }
      }
      const perPerson = count > 0 ? (total / count) : 0;
      
      const totLabel = document.getElementById('hvTotalIncomeLabel');
      if (totLabel) totLabel.textContent = total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      
      const perLabel = document.getElementById('hvIncomePerPersonLabel');
      if (perLabel) perLabel.textContent = perPerson.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });

      const perInput = document.getElementById('hvIncomePerPersonText');
      if (perInput) perInput.value = Math.round(perPerson);
    }

    function renderHomeVisitsGrid() {
      const container = document.getElementById('homeVisitCardsContainer');
      if (!container) return;
      initExtendedState();
      const list = state.ext.homeVisits || [];

      if (list.length === 0) {
        container.innerHTML = '<div class="p-8 text-center text-slate-400 col-span-2">ยังไม่มีประวัติการเยี่ยมบ้านนักเรียน กรุณากดปุ่ม "บันทึกการเยี่ยมบ้านใหม่"</div>';
        return;
      }

      container.innerHTML = list.map(v => \`
        <div class="card-3d p-5 rounded-2xl border border-slate-200 bg-white space-y-3.5 shadow-sm">
          <div class="flex justify-between items-start">
            <div class="flex items-center gap-2.5">
              <div class="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                <i data-lucide="home" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="font-bold text-slate-900 text-sm">\${v.title || ''}\${v.name} (\${v.class || '-'})</h4>
                <p class="text-[11px] text-slate-500">เลข ปชช.: \${v.citizenId || '-'} | เลขประจำตัว: \${v.studentId || '-'} | วันที่: \${formatThaiDate(v.visitDate)}</p>
              </div>
            </div>
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
              ✓ แบบฟอร์ม สพฐ. 4 หน้า
            </span>
          </div>

          <div class="grid grid-cols-2 gap-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
            <div><strong>ผู้ปกครอง:</strong> \${v.parentName || '-'} (\${v.parentRelation || 'บิดามารดา'})</div>
            <div><strong>สวัสดิการแห่งรัฐ:</strong> \${v.welfareCard ? '✓ ลงทะเบียนคนจน' : '-'}</div>
            <div><strong>สมาชิกครัวเรือน:</strong> \${v.memberCount || 4} คน</div>
            <div><strong>รายได้เฉลี่ย/คน:</strong> \${Number(v.incomePerPerson || 0).toLocaleString()} บาท/เดือน</div>
            <div class="col-span-2 text-[11px] text-slate-600"><strong>ผู้รับรองข้อมูล:</strong> \${v.teacherCertName || v.teacherName || '-'} (\${v.teacherCertPosition || 'ครูประจำชั้น'})</div>
          </div>

          <div class="grid grid-cols-2 gap-2 pt-1">
            <div class="relative">
              <img src="\${v.photoHouseUrl}" alt="รูปที่ 1 สภาพบ้าน" class="w-full h-24 object-cover rounded-xl border border-slate-200">
              <span class="absolute bottom-1 left-1 px-1.5 py-0.5 bg-black/60 text-white text-[9px] rounded font-semibold">1. สภาพบ้าน</span>
            </div>
            <div class="relative">
              <img src="\${v.photoFamilyUrl}" alt="รูปที่ 2 ภายในบ้าน" class="w-full h-24 object-cover rounded-xl border border-slate-200">
              <span class="absolute bottom-1 left-1 px-1.5 py-0.5 bg-black/60 text-white text-[9px] rounded font-semibold">2. ภายในบ้าน</span>
            </div>
          </div>

          <div class="pt-2 flex flex-wrap justify-end gap-2 border-t border-slate-100">
            <button onclick="downloadHomeVisitWordDoc('\${v.id}')" class="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1.5 shadow transition">
              <i data-lucide="file-down" class="w-3.5 h-3.5 text-blue-200"></i> ดาวน์โหลด Word (.doc)
            </button>
            <button onclick="printSingleHomeVisitReport('\${v.id}')" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center gap-1.5 shadow transition">
              <i data-lucide="printer" class="w-3.5 h-3.5 text-amber-400"></i> พิมพ์แบบรายงาน สพฐ. (4 หน้า)
            </button>
          </div>
        </div>
      \`).join('');
      if (window.lucide) lucide.createIcons();
    }

    function onHomeVisitStudentChanged() {
      const sel = document.getElementById('hvStudentSelect');
      if (!sel) return;
      const stuId = sel.value;
      initExtendedState();
      const stu = (state.ext.dmcStudents || []).find(s => s.studentId === stuId) || 
                  (state.students || []).find(s => s.id === stuId || s.studentId === stuId);
      if (!stu) return;

      const titleInput = document.getElementById('hvTitle');
      const firstInput = document.getElementById('hvFirstName');
      const lastInput = document.getElementById('hvLastName');
      const idInput = document.getElementById('hvStudentId');
      const numInput = document.getElementById('hvNumber');
      const classInput = document.getElementById('hvClass');
      const citInput = document.getElementById('hvCitizenId');
      const pNameInput = document.getElementById('hvParentName');
      const pCitInput = document.getElementById('hvParentCitizenId');

      if (titleInput && stu.title) titleInput.value = stu.title;
      if (firstInput) {
        firstInput.value = stu.firstName || (stu.name ? stu.name.replace(/^(ด\.ช\.|ด\.ญ\.|นาย|นางสาว)\s*/, '').split(' ')[0] : '');
      }
      if (lastInput) {
        lastInput.value = stu.lastName || (stu.name ? stu.name.replace(/^(ด\.ช\.|ด\.ญ\.|นาย|นางสาว)\s*/, '').split(' ').slice(1).join(' ') : '');
      }
      if (idInput) idInput.value = stu.studentId || stu.id || '';
      if (numInput && stu.number) numInput.value = stu.number;
      if (classInput && (stu.classroom || stu.class)) classInput.value = stu.classroom || stu.class;
      if (citInput) citInput.value = (stu.citizenId || '1399900123451').replace(/\\D/g, '');
      if (pNameInput && stu.parentName) pNameInput.value = stu.parentName;
      if (pCitInput && !pCitInput.value) pCitInput.value = '3399900123451';

      const certName = document.getElementById('hvTeacherCertName');
      if (certName && !certName.value) certName.value = state.teachers?.[0]?.name || 'นายอรรถพล ฉาไธสง';
    }

    function fillDefaultObecHomeVisit() {
      document.getElementById('hvSchoolName').value = state.schoolInfo?.schoolName || 'โรงเรียนดงสวรรค์วิทยา';
      document.getElementById('hvSpArea').value = state.schoolInfo?.subTitle?.includes('สพ') ? state.schoolInfo.subTitle : 'สพม.ขอนแก่น';
      document.getElementById('hvCitizenId').value = document.getElementById('hvCitizenId').value || '1399900123451';
      document.getElementById('hvParentName').value = document.getElementById('hvParentName').value || 'นายสมศักดิ์ ดวงใจ';
      document.getElementById('hvParentPhone').value = '089-1234567';
      document.getElementById('hvParentRelation').value = 'บิดา';
      document.getElementById('hvParentJob').value = 'เกษตรกรรม (ทำนา)';
      document.getElementById('hvParentEdu').value = 'ประถมศึกษาปีที่ 6';
      document.getElementById('hvParentCitizenId').value = '3399900123451';
      document.getElementById('hvWelfareCard').checked = true;

      // Table 10 members
      document.getElementById('hvMemberCount').value = 4;
      updateHouseholdTableRows();

      // Burden & Housing
      document.getElementById('hvBurden_disabled').checked = false;
      document.getElementById('hvBurden_elderly').checked = true;
      document.getElementById('hvBurden_singleParent').checked = false;
      document.getElementById('hvBurden_unemployed').checked = false;

      // Relations
      document.getElementById('hvFamilyTogetherHours').value = '4';
      document.getElementById('hvCustodyWhenAway').value = 'ญาติ';
      document.getElementById('hvAllowanceFrom').value = 'บิดามารดา';
      document.getElementById('hvDailySchoolMoney').value = '50';
      document.getElementById('hvParentConcern').value = 'อยากให้นักเรียนตั้งใจเรียน จบชั้น ม.3 แล้วศึกษาต่อสายอาชีพ';

      // Commute
      document.getElementById('hvCommuteDist').value = '4.5';
      document.getElementById('hvCommuteHr').value = '0';
      document.getElementById('hvCommuteMin').value = '15';

      // Informant
      document.getElementById('hvParentSignName').value = 'นายสมศักดิ์ ดวงใจ';
      document.getElementById('hvTeacherCertName').value = state.teachers?.[0]?.name || 'นายอรรถพล ฉาไธสง';
      document.getElementById('hvTeacherCertPosition').value = 'ครูประจำชั้น ม.3/1';

      showToast('กรอกข้อมูลมาตรฐาน สพฐ. 4 หน้า เรียบร้อยแล้ว');
    }

    function openModalNewHomeVisit() {
      document.getElementById('formHomeVisit').reset();
      document.getElementById('hvDate').value = new Date().toISOString().split('T')[0];
      populateStudentSelect('hvStudentSelect');
      onHomeVisitStudentChanged();
      updateHouseholdTableRows();
      switchHvTab(1);
      openModal('modalNewHomeVisit');
    }

    async function handleSaveHomeVisit(e) {
      e.preventDefault();
      initExtendedState();

      const stuId = document.getElementById('hvStudentId')?.value.trim() || document.getElementById('hvStudentSelect')?.value || '';
      const title = document.getElementById('hvTitle')?.value.trim() || '';
      const firstName = document.getElementById('hvFirstName')?.value.trim() || '';
      const lastName = document.getElementById('hvLastName')?.value.trim() || '';
      const fullName = \`\${title}\${firstName} \${lastName}\`.trim() || '-';
      const count = parseInt(document.getElementById('hvMemberCount')?.value) || 4;

      // Read Household table
      const householdMembers = [];
      let totalIncome = 0;
      for (let i = 1; i <= 10; i++) {
        const isEnabled = i <= count;
        const rel = document.getElementById('hvMem_rel_' + i)?.value.trim() || '-';
        const age = document.getElementById('hvMem_age_' + i)?.value.trim() || '-';
        const dis = document.getElementById('hvMem_dis_' + i)?.value.trim() || '-';
        const sal = isEnabled ? (Number(document.getElementById('hvMem_sal_' + i)?.value) || 0) : 0;
        const agr = isEnabled ? (Number(document.getElementById('hvMem_agr_' + i)?.value) || 0) : 0;
        const biz = isEnabled ? (Number(document.getElementById('hvMem_biz_' + i)?.value) || 0) : 0;
        const gov = isEnabled ? (Number(document.getElementById('hvMem_gov_' + i)?.value) || 0) : 0;
        const oth = isEnabled ? (Number(document.getElementById('hvMem_oth_' + i)?.value) || 0) : 0;
        const rowSum = sal + agr + biz + gov + oth;
        if (isEnabled) totalIncome += rowSum;

        householdMembers.push({
          no: i,
          relation: rel,
          age: age,
          disability: dis,
          incomeSalary: sal,
          incomeAgri: agr,
          incomeBiz: biz,
          incomeGov: gov,
          incomeOther: oth,
          total: rowSum
        });
      }

      const incomePerPerson = count > 0 ? (totalIncome / count) : 0;

      // Handle photos
      let housePhotoUrl = document.getElementById('hvPhotoHouseUrl')?.value.trim() || 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=600&q=80';
      let familyPhotoUrl = document.getElementById('hvPhotoFamilyUrl')?.value.trim() || 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=600&q=80';

      const newVisit = {
        id: 'HV' + String(Date.now()).slice(-4),
        schoolName: document.getElementById('hvSchoolName')?.value.trim() || 'โรงเรียนดงสวรรค์วิทยา',
        spArea: document.getElementById('hvSpArea')?.value.trim() || 'สพม.ขอนแก่น',
        studentId: stuId,
        title: title,
        firstName: firstName,
        lastName: lastName,
        name: fullName,
        number: parseInt(document.getElementById('hvNumber')?.value) || 1,
        class: document.getElementById('hvClass')?.value.trim() || 'ม.1/1',
        citizenId: document.getElementById('hvCitizenId')?.value.trim() || '1399900123451',
        photoStudentUrl: document.getElementById('hvPhotoStudentUrl')?.value.trim() || '',
        visitDate: document.getElementById('hvDate')?.value || new Date().toISOString().split('T')[0],

        // 2. ข้อมูลผู้ปกครอง
        noParent: document.getElementById('hvNoParent')?.checked || false,
        parentName: document.getElementById('hvParentName')?.value.trim() || '-',
        parentPhone: document.getElementById('hvParentPhone')?.value.trim() || '-',
        parentRelation: document.getElementById('hvParentRelation')?.value.trim() || 'บิดามารดา',
        parentJob: document.getElementById('hvParentJob')?.value.trim() || 'เกษตรกรรม',
        parentEdu: document.getElementById('hvParentEdu')?.value.trim() || 'ประถมศึกษาปีที่ 6',
        parentCitizenId: document.getElementById('hvParentCitizenId')?.value.trim() || '',
        noParentCitizenId: document.getElementById('hvNoParentCitizenId')?.checked || false,
        welfareCard: document.getElementById('hvWelfareCard')?.checked || false,

        // 3. สมาชิกครัวเรือน (ยากจน)
        memberCount: count,
        householdMembers: householdMembers,
        totalIncome: totalIncome,
        incomePerPerson: incomePerPerson,

        // 4. สถานะครัวเรือน
        burden_disabled: document.getElementById('hvBurden_disabled')?.checked,
        burden_elderly: document.getElementById('hvBurden_elderly')?.checked,
        burden_singleParent: document.getElementById('hvBurden_singleParent')?.checked,
        burden_unemployed: document.getElementById('hvBurden_unemployed')?.checked,
        housingType: document.querySelector('input[name="hvHousingType"]:checked')?.value || 'own',
        cond_dilapidated: document.getElementById('hvCond_dilapidated')?.checked,
        cond_noToilet: document.getElementById('hvCond_noToilet')?.checked,
        veh_car: document.querySelector('input[name="hvVeh_car"]:checked')?.value === 'has',
        veh_pickup: document.querySelector('input[name="hvVeh_pickup"]:checked')?.value === 'has',
        veh_tractor: document.querySelector('input[name="hvVeh_tractor"]:checked')?.value === 'has',
        land_less1Rai: document.getElementById('hvLand_less1Rai')?.checked,
        land_noLand: document.getElementById('hvLand_noLand')?.checked,

        // 5. ความสัมพันธ์ในครอบครัว
        familyTogetherHours: document.getElementById('hvFamilyTogetherHours')?.value || '3.5',
        custodyWhenAway: document.getElementById('hvCustodyWhenAway')?.value || 'ญาติ',
        rel_father: document.querySelector('input[name="hvRel_father"]:checked')?.value || 'สนิทสนม',
        rel_mother: document.querySelector('input[name="hvRel_mother"]:checked')?.value || 'สนิทสนม',
        rel_brother: document.querySelector('input[name="hvRel_brother"]:checked')?.value || 'สนิทสนม',
        rel_sister: document.querySelector('input[name="hvRel_sister"]:checked')?.value || 'สนิทสนม',
        rel_grand: document.querySelector('input[name="hvRel_grand"]:checked')?.value || 'สนิทสนม',
        rel_relative: document.querySelector('input[name="hvRel_relative"]:checked')?.value || 'เฉยๆ',
        rel_other: document.querySelector('input[name="hvRel_other"]:checked')?.value || 'ไม่มี',

        incomePerPersonText: document.getElementById('hvIncomePerPersonText')?.value || String(Math.round(incomePerPerson)),
        allowanceFrom: document.getElementById('hvAllowanceFrom')?.value || 'บิดามารดา',
        studentJob: document.getElementById('hvStudentJob')?.value || 'ไม่มี',
        studentIncomeDaily: document.getElementById('hvStudentIncomeDaily')?.value || '0',
        dailySchoolMoney: document.getElementById('hvDailySchoolMoney')?.value || '50',
        help_study: document.getElementById('hvHelp_study')?.checked,
        help_behavior: document.getElementById('hvHelp_behavior')?.checked,
        help_economy: document.getElementById('hvHelp_economy')?.checked,
        help_other: document.getElementById('hvHelp_other')?.checked,
        welfare_elderly: document.getElementById('hvWelfare_elderly')?.checked,
        welfare_disability: document.getElementById('hvWelfare_disability')?.checked,
        welfare_other: document.getElementById('hvWelfare_other')?.checked,
        parentConcern: document.getElementById('hvParentConcern')?.value || '-',

        // 6. พฤติกรรมและความเสี่ยง (หน้า 2 และ 3)
        risk_weak: document.getElementById('hvRisk_weak')?.checked,
        risk_chronic: document.getElementById('hvRisk_chronic')?.checked,
        risk_malnutrition: document.getElementById('hvRisk_malnutrition')?.checked,
        risk_severe: document.getElementById('hvRisk_severe')?.checked,
        risk_lowFitness: document.getElementById('hvRisk_lowFitness')?.checked,

        safe_divorced: document.getElementById('hvSafe_divorced')?.checked,
        safe_slum: document.getElementById('hvSafe_slum')?.checked,
        safe_illness: document.getElementById('hvSafe_illness')?.checked,
        safe_drug: document.getElementById('hvSafe_drug')?.checked,
        safe_gambling: document.getElementById('hvSafe_gambling')?.checked,
        safe_conflict: document.getElementById('hvSafe_conflict')?.checked,
        safe_noCare: document.getElementById('hvSafe_noCare')?.checked,
        safe_violence: document.getElementById('hvSafe_violence')?.checked,
        safe_abused: document.getElementById('hvSafe_abused')?.checked,
        safe_sexual: document.getElementById('hvSafe_sexual')?.checked,
        safe_selfGamble: document.getElementById('hvSafe_selfGamble')?.checked,

        commuteDist: document.getElementById('hvCommuteDist')?.value || '3.5',
        commuteHr: document.getElementById('hvCommuteHr')?.value || '0',
        commuteMin: document.getElementById('hvCommuteMin')?.value || '20',
        commuteMethod: document.querySelector('input[name="hvCommuteMethod"]:checked')?.value || 'รถจักรยานยนต์',

        chore_house: document.getElementById('hvChore_house')?.checked,
        chore_care: document.getElementById('hvChore_care')?.checked,
        chore_trade: document.getElementById('hvChore_trade')?.checked,
        chore_outside: document.getElementById('hvChore_outside')?.checked,
        chore_farm: document.getElementById('hvChore_farm')?.checked,
        chore_other: document.getElementById('hvChore_other')?.checked,

        hobby_tv: document.getElementById('hvHobby_tv')?.checked,
        hobby_mall: document.getElementById('hvHobby_mall')?.checked,
        hobby_read: document.getElementById('hvHobby_read')?.checked,
        hobby_friends: document.getElementById('hvHobby_friends')?.checked,
        hobby_motorcycle: document.getElementById('hvHobby_motorcycle')?.checked,
        hobby_game: document.getElementById('hvHobby_game')?.checked,
        hobby_park: document.getElementById('hvHobby_park')?.checked,
        hobby_snooker: document.getElementById('hvHobby_snooker')?.checked,
        hobby_other: document.getElementById('hvHobby_other')?.checked,

        drug_friends: document.getElementById('hvDrug_friends')?.checked,
        drug_family: document.getElementById('hvDrug_family')?.checked,
        drug_env: document.getElementById('hvDrug_env')?.checked,
        drug_current: document.getElementById('hvDrug_current')?.checked,
        drug_smokeAlcohol: document.getElementById('hvDrug_smokeAlcohol')?.checked,

        vio_quarrel: document.getElementById('hvVio_quarrel')?.checked,
        vio_bully: document.getElementById('hvVio_bully')?.checked,
        vio_frequent: document.getElementById('hvVio_frequent')?.checked,
        vio_harmOther: document.getElementById('hvVio_harmOther')?.checked,
        vio_harmSelf: document.getElementById('hvVio_harmSelf')?.checked,

        sex_prostituteGroup: document.getElementById('hvSex_prostituteGroup')?.checked,
        sex_longMedia: document.getElementById('hvSex_longMedia')?.checked,
        sex_pregnant: document.getElementById('hvSex_pregnant')?.checked,
        sex_sell: document.getElementById('hvSex_sell')?.checked,
        sex_obsessed: document.getElementById('hvSex_obsessed')?.checked,
        sex_promiscuous: document.getElementById('hvSex_promiscuous')?.checked,

        game_over1Hr: document.getElementById('hvGame_over1Hr')?.checked,
        game_lackCreativity: document.getElementById('hvGame_lackCreativity')?.checked,
        game_isolate: document.getElementById('hvGame_isolate')?.checked,
        game_spending: document.getElementById('hvGame_spending')?.checked,
        game_group: document.getElementById('hvGame_group')?.checked,
        game_nearShop: document.getElementById('hvGame_nearShop')?.checked,
        game_over2Hr: document.getElementById('hvGame_over2Hr')?.checked,
        game_obsessed: document.getElementById('hvGame_obsessed')?.checked,
        game_steal: document.getElementById('hvGame_steal')?.checked,

        netAccess: document.querySelector('input[name="hvNetAccess"]:checked')?.value || 'can',
        dev_inClass: document.getElementById('hvDev_inClass')?.checked,
        dev_chat1Hr: document.getElementById('hvDev_chat1Hr')?.checked,
        dev_inClass23: document.getElementById('hvDev_inClass23')?.checked,
        dev_chat2Hr: document.getElementById('hvDev_chat2Hr')?.checked,

        informant: document.querySelector('input[name="hvInformant"]:checked')?.value || 'มารดา',
        parentSignName: document.getElementById('hvParentSignName')?.value || document.getElementById('hvParentName')?.value || '-',

        // หน้า 4: ภาพถ่าย & การรับรอง
        photoCategory: document.querySelector('input[name="hvPhotoCategory"]:checked')?.value || 'บ้านที่อาศัยอยู่กับพ่อแม่',
        photoHouseUrl: housePhotoUrl,
        photoFamilyUrl: familyPhotoUrl,
        teacherCertName: document.getElementById('hvTeacherCertName')?.value.trim() || state.teachers?.[0]?.name || 'นายอรรถพล ฉาไธสง',
        teacherCertPosition: document.getElementById('hvTeacherCertPosition')?.value.trim() || 'ครูประจำชั้น / ครูผู้เยี่ยมบ้าน'
      };

      state.ext.homeVisits.unshift(newVisit);
      saveExtendedState();
      closeModal('modalNewHomeVisit');
      renderHomeVisitsGrid();
      showToast('บันทึกรายงานการเยี่ยมบ้านนักเรียน (แบบฟอร์ม สพฐ. 4 หน้า) เรียบร้อยแล้ว');
    }

    // =========================================================================
    // ฟังก์ชันสร้างรายงาน HTML 4 หน้า แบบ สพฐ. เป๊ะ 100%
    // =========================================================================
    function getHomeVisitReportHtml(v, isWordDoc = false) {
      const schoolName = v.schoolName || state.schoolInfo?.schoolName || 'โรงเรียนดงสวรรค์วิทยา';
      const spArea = v.spArea || state.schoolInfo?.subTitle || 'สพม.ขอนแก่น';
      const visitDateThai = formatThaiDate(v.visitDate || '2026-05-05');

      const blank = (val, minW = '60px') => {
        const text = (val !== undefined && val !== null && val !== '') ? String(val) : '';
        return \`<span style="border-bottom:1px dotted #000; display:inline-block; min-width:\${minW}; text-align:center; padding:0 4px; font-weight:bold;">\${text || '&nbsp;'}</span>\`;
      };

      const dotBox = (chk, label) => {
        const mark = chk ? '&#9679;' : '&#9675;'; // ○ or ●
        return \`<span style="margin-right:12px; white-space:nowrap;"><span style="font-size:12pt; margin-right:3px;">\${mark}</span>\${label}</span>\`;
      };

      const sqBox = (chk, label) => {
        const mark = chk ? '&#9745;' : '&#9744;'; // ☐ or ☑
        return \`<span style="margin-right:12px; white-space:nowrap;"><span style="font-size:12pt; margin-right:3px;">\${mark}</span>\${label}</span>\`;
      };

      const renderIdBoxes = (idStr) => {
        const digits = (idStr || '').replace(/\\D/g, '').padEnd(13, ' ').slice(0, 13).split('');
        return \`<span style="display:inline-flex; gap:1px; vertical-align:middle; margin-left:4px;">
          \${digits.map(d => \`<span style="display:inline-block; width:15px; height:18px; border:1px solid #000; text-align:center; line-height:18px; font-weight:bold; font-size:11pt; background:#fff;">\${d.trim() || '&nbsp;'}</span>\`).join('')}
        </span>\`;
      };

      // Table 10 members HTML
      const memRows = [];
      const members = v.householdMembers || [];
      for (let i = 1; i <= 10; i++) {
        const m = members[i - 1] || {};
        const isFilled = i <= (v.memberCount || 4);
        memRows.push(\`
          <tr style="height:20px; text-align:center;">
            <td style="border:1px solid #000; font-size:11pt;">\${i}</td>
            <td style="border:1px solid #000; font-size:11pt; text-align:left; padding-left:4px;">\${isFilled ? (m.relation || '-') : ''}</td>
            <td style="border:1px solid #000; font-size:11pt;">\${isFilled ? (m.age || '-') : ''}</td>
            <td style="border:1px solid #000; font-size:11pt;">\${isFilled ? (m.disability || '-') : ''}</td>
            <td style="border:1px solid #000; font-size:11pt; text-align:right; padding-right:4px;">\${isFilled && m.incomeSalary ? Number(m.incomeSalary).toLocaleString() : ''}</td>
            <td style="border:1px solid #000; font-size:11pt; text-align:right; padding-right:4px;">\${isFilled && m.incomeAgri ? Number(m.incomeAgri).toLocaleString() : ''}</td>
            <td style="border:1px solid #000; font-size:11pt; text-align:right; padding-right:4px;">\${isFilled && m.incomeBiz ? Number(m.incomeBiz).toLocaleString() : ''}</td>
            <td style="border:1px solid #000; font-size:11pt; text-align:right; padding-right:4px;">\${isFilled && m.incomeGov ? Number(m.incomeGov).toLocaleString() : ''}</td>
            <td style="border:1px solid #000; font-size:11pt; text-align:right; padding-right:4px;">\${isFilled && m.incomeOther ? Number(m.incomeOther).toLocaleString() : ''}</td>
            <td style="border:1px solid #000; font-size:11pt; text-align:right; padding-right:4px; font-weight:bold;">\${isFilled && m.total ? Number(m.total).toLocaleString() : ''}</td>
          </tr>
        \`);
      }

      return \`
        <div style="font-family:'TH Sarabun PSK', 'TH Sarabun New', 'Sarabun', sans-serif; font-size:13.5pt; color:#000; line-height:1.4; max-width:820px; margin:0 auto; padding:0;">
          
          <style>
            @page { size: A4 portrait; margin: 15mm 15mm 15mm 15mm; }
            .page-break { page-break-after: always; break-after: page; }
            table { border-collapse: collapse; width: 100%; }
          </style>

          <!-- ================================================================= -->
          <!-- หน้า 1 / 4 -->
          <!-- ================================================================= -->
          <div class="page-break" style="min-height:980px; position:relative; margin-bottom:20px;">
            <div style="text-align:right; font-size:12pt; margin-bottom:2px;">หน้า 1/4</div>
            <div style="text-align:center; font-size:17pt; font-weight:bold; border-bottom:1px solid #000; padding-bottom:3px; margin-bottom:8px;">บันทึกการเยี่ยมบ้าน</div>

            <div style="font-size:12.5pt; line-height:1.35; margin-bottom:8px;">
              <strong>คำชี้แจง :</strong>
              <div style="padding-left:14px;">
                • แบบบันทึกการเยี่ยมบ้านฉบับนี้รวมการคัดกรองนักเรียนยากจนเข้าด้วยกัน เพื่อให้คุณครูสามารถลงพื้นที่ได้พร้อมกันในครั้งเดียว<br>
                • การตอบแบบสอบถาม : หากเป็นตัวเลือก &#9675; หมายถึง ให้ตอบเพียงข้อเดียว และ หากเป็นตัวเลือก &#9744; หมายถึง ให้ตอบได้มากกว่า 1 ข้อ
              </div>
            </div>

            <table style="width:100%; margin-bottom:6px;">
              <tr>
                <td style="vertical-align:top; font-size:13.5pt;">
                  โรงเรียน \${blank(schoolName, '220px')} สพป./สพม. \${blank(spArea, '200px')}<br><br>
                  1. ชื่อนักเรียน \${blank(v.title ? v.title + v.firstName : v.name?.split(' ')[0], '140px')} นามสกุล \${blank(v.lastName || v.name?.split(' ').slice(1).join(' '), '140px')} ชั้น \${blank(v.class, '70px')}<br>
                  &nbsp;&nbsp;&nbsp;&nbsp;เลขที่บัตรประชาชน \${renderIdBoxes(v.citizenId)}<br><br>
                  2. ชื่อผู้ปกครองนักเรียน \${blank(v.noParent ? '-' : (v.parentName || '-'), '160px')} เบอร์โทรศัพท์ \${blank(v.noParent ? '-' : (v.parentPhone || '-'), '110px')} \${dotBox(v.noParent, 'ไม่มีผู้ปกครอง')}<br>
                  &nbsp;&nbsp;&nbsp;&nbsp;ความสัมพันธ์ของผู้ปกครองกับนักเรียน \${blank(v.noParent ? '-' : (v.parentRelation || 'บิดามารดา'), '110px')} อาชีพ \${blank(v.noParent ? '-' : (v.parentJob || 'เกษตรกรรม'), '110px')} การศึกษาสูงสุด \${blank(v.noParent ? '-' : (v.parentEdu || 'ประถมศึกษา'), '100px')}<br>
                  &nbsp;&nbsp;&nbsp;&nbsp;เลขที่บัตรประชาชน \${renderIdBoxes(v.noParent ? '' : v.parentCitizenId)} \${dotBox(v.noParentCitizenId, 'ไม่มีบัตรประจำตัวประชาชน')}<br>
                  &nbsp;&nbsp;&nbsp;&nbsp;\${dotBox(v.welfareCard, 'เคยลงทะเบียนเพื่อสวัสดิการแห่งรัฐ (ลงทะเบียนคนจน)')}
                </td>
                <td style="width:95px; text-align:center; vertical-align:top;">
                  <div style="border:1px solid #000; width:90px; height:110px; margin-left:auto; display:flex; flex-direction:column; align-items:center; justify-content:center; font-size:11pt; background:#fafafa;">
                    \${v.photoStudentUrl ? \`<img src="\${v.photoStudentUrl}" style="width:100%; height:100%; object-fit:cover;">\` : 'รูปถ่าย<br>นักเรียน'}
                  </div>
                </td>
              </tr>
            </table>

            <div style="font-size:13pt; margin-bottom:4px;">
              3. จำนวนสมาชิกในครัวเรือน (รวมตัวนักเรียน) \${blank(v.memberCount || 4, '40px')} คน มีรายละเอียดดังนี้ (กรอกเฉพาะนักเรียนยากจนเท่านั้น)
            </div>

            <!-- ตาราง 10 แถว สมาชิกครัวเรือน -->
            <table style="width:100%; border:1px solid #000; margin-bottom:6px; font-size:10.5pt;">
              <thead>
                <tr style="background:#f2f2f2; text-align:center; font-weight:bold; height:24px;">
                  <td rowspan="2" style="border:1px solid #000; width:26px;">คนที่</td>
                  <td rowspan="2" style="border:1px solid #000; width:88px;">ความสัมพันธ์<br>กับนักเรียน</td>
                  <td rowspan="2" style="border:1px solid #000; width:30px;">อายุ</td>
                  <td rowspan="2" style="border:1px solid #000; width:55px;">ความพิการ<br>ทางร่างกาย/สติปัญญา</td>
                  <td colspan="5" style="border:1px solid #000;">รายได้เฉลี่ยต่อเดือนแยกตามประเภท (บาท/เดือน)</td>
                  <td rowspan="2" style="border:1px solid #000; width:72px;">รายได้รวม<br>เฉลี่ยต่อเดือน</td>
                </tr>
                <tr style="background:#f9f9f9; text-align:center; font-size:9.5pt; height:22px;">
                  <td style="border:1px solid #000; width:58px;">ค่าจ้าง<br>เงินเดือน</td>
                  <td style="border:1px solid #000; width:65px;">ประกอบอาชีพ<br>เกษตร (หลังหัก)</td>
                  <td style="border:1px solid #000; width:60px;">ธุรกิจส่วนตัว<br>(หลังหัก)</td>
                  <td style="border:1px solid #000; width:72px;">สวัสดิการรัฐ/เอกชน<br>(บำนาญ,เบี้ยผู้สูงอายุ)</td>
                  <td style="border:1px solid #000; width:68px;">รายได้แหล่งอื่น<br>(เงินโอน,ค่าเช่า)</td>
                </tr>
              </thead>
              <tbody>
                \${memRows.join('')}
                <tr style="height:22px; font-weight:bold; background:#f5f5f5;">
                  <td colspan="4" style="border:1px solid #000; padding-left:6px;">รวมรายได้ครัวเรือน (รายการที่ 1 - 10)</td>
                  <td colspan="6" style="border:1px solid #000; text-align:right; padding-right:8px;">\${Number(v.totalIncome || 0).toLocaleString(undefined, {minimumFractionDigits:2})} บาท</td>
                </tr>
                <tr style="height:22px; font-weight:bold; background:#f5f5f5;">
                  <td colspan="4" style="border:1px solid #000; padding-left:6px;">รายได้ครัวเรือนเฉลี่ยต่อคน (รวมรายได้ครัวเรือน หารด้วยจำนวนสมาชิกทั้งหมด จากข้อ 3)</td>
                  <td colspan="6" style="border:1px solid #000; text-align:right; padding-right:8px;">\${Number(v.incomePerPerson || 0).toLocaleString(undefined, {minimumFractionDigits:2})} บาท</td>
                </tr>
              </tbody>
            </table>

            <!-- ข้อ 4. สถานะของครัวเรือน -->
            <div style="font-size:12.5pt; line-height:1.45;">
              <strong>4. สถานะของครัวเรือน กรอกเฉพาะบุคคลที่อาศัยในบ้านปัจจุบัน</strong><br>
              <div style="padding-left:12px;">
                4.1. ครัวเรือนมีภาระพึ่งพิง ดังนี้ &nbsp;&nbsp;
                \${sqBox(v.burden_disabled, 'มีคนพิการ')}
                \${sqBox(v.burden_elderly, 'มีผู้สูงอายุเกิน 60 ปี')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.burden_singleParent, 'เป็นพ่อ/แม่เลี้ยงเดี่ยว')}
                \${sqBox(v.burden_unemployed, 'มีคนอายุ 15-65 ปีว่างงาน (ที่ไม่ใช่นักเรียน/นักศึกษา)')}<br>
                4.2. ประเภทที่อยู่อาศัย ดังนี้ &nbsp;&nbsp;
                \${dotBox(v.housingType === 'own', 'บ้านของตนเอง')}
                \${dotBox(v.housingType === 'rent', 'บ้านเช่า')}
                \${dotBox(v.housingType === 'other', 'อาศัยอยู่กับผู้อื่น')}<br>
                4.3. สภาพที่อยู่อาศัย ดังนี้ &nbsp;&nbsp;
                \${sqBox(v.cond_dilapidated, 'สภาพบ้านชำรุดทรุดโทรม หรือ บ้านทำจากวัสดุพื้นบ้าน เช่น ไม้ไผ่ ใบจากหรือวัสดุเหลือใช้')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.cond_noToilet, 'ไม่มีห้องส้วมในที่อยู่อาศัยและบริเวณ')}<br>
                4.4. ยานพาหนะของครอบครัว :<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- รถยนต์ส่วนบุคคล &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \${dotBox(v.veh_car, 'มี')} \${dotBox(!v.veh_car, 'ไม่มี')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- รถปิคอัพ/รถบรรทุกเล็ก/รถตู้ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; \${dotBox(v.veh_pickup, 'มี')} \${dotBox(!v.veh_pickup, 'ไม่มี')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- รถไถ/เกี่ยวข้าว/รถอีแต๋น/รถอื่นๆ ประเภทเดียวกัน &nbsp;&nbsp; \${dotBox(v.veh_tractor, 'มี')} \${dotBox(!v.veh_tractor, 'ไม่มี')}<br>
                4.5. เป็นเกษตรกร มีที่ดินทำกิน (รวมเช่า) &nbsp;&nbsp;
                \${sqBox(v.land_less1Rai, 'ไม่เกิน 1 ไร่')}
                \${sqBox(v.land_noLand, 'ไม่มีที่ดินเป็นของตนเอง')}
              </div>
            </div>
          </div>

          <!-- ================================================================= -->
          <!-- หน้า 2 / 4 -->
          <!-- ================================================================= -->
          <div class="page-break" style="min-height:980px; position:relative; margin-bottom:20px;">
            <div style="text-align:right; font-size:12pt; margin-bottom:2px;">หน้า 2/4</div>
            <div style="text-align:center; font-size:17pt; font-weight:bold; border-bottom:1px solid #000; padding-bottom:3px; margin-bottom:10px;">บันทึกการเยี่ยมบ้าน</div>

            <!-- ข้อ 5. ความสัมพันธ์ในครอบครัว -->
            <div style="font-size:13pt; line-height:1.45; margin-bottom:10px;">
              <strong>5. ความสัมพันธ์ในครอบครัว</strong><br>
              <div style="padding-left:14px;">
                5.1. สมาชิกในครอบครัวมีเวลาอยู่ร่วมกันกี่ชั่วโมงต่อวัน \${blank(v.familyTogetherHours || '3.5', '60px')} ชั่วโมง/วัน<br>
                5.2. ความสัมพันธ์ระหว่างนักเรียนกับสมาชิกในครอบครัว :<br>
                <table style="width:100%; border:1px solid #000; margin:4px 0 8px 0; text-align:center; font-size:11.5pt;">
                  <thead>
                    <tr style="background:#f2f2f2; font-weight:bold; height:24px;">
                      <td style="border:1px solid #000; width:180px;">สมาชิก</td>
                      <td style="border:1px solid #000;">สนิทสนม</td>
                      <td style="border:1px solid #000;">เฉยๆ</td>
                      <td style="border:1px solid #000;">ห่างเหิน</td>
                      <td style="border:1px solid #000;">ขัดแย้ง</td>
                      <td style="border:1px solid #000;">ไม่มี</td>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style="height:21px;"><td style="border:1px solid #000; text-align:left; padding-left:12px;">บิดา</td>
                      <td style="border:1px solid #000;">\${v.rel_father === 'สนิทสนม' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_father === 'เฉยๆ' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_father === 'ห่างเหิน' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_father === 'ขัดแย้ง' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_father === 'ไม่มี' ? '&#9679;' : '&#9675;'}</td>
                    </tr>
                    <tr style="height:21px;"><td style="border:1px solid #000; text-align:left; padding-left:12px;">มารดา</td>
                      <td style="border:1px solid #000;">\${v.rel_mother === 'สนิทสนม' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_mother === 'เฉยๆ' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_mother === 'ห่างเหิน' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_mother === 'ขัดแย้ง' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_mother === 'ไม่มี' ? '&#9679;' : '&#9675;'}</td>
                    </tr>
                    <tr style="height:21px;"><td style="border:1px solid #000; text-align:left; padding-left:12px;">พี่ชาย/น้องชาย</td>
                      <td style="border:1px solid #000;">\${v.rel_brother === 'สนิทสนม' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_brother === 'เฉยๆ' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_brother === 'ห่างเหิน' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_brother === 'ขัดแย้ง' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_brother === 'ไม่มี' ? '&#9679;' : '&#9675;'}</td>
                    </tr>
                    <tr style="height:21px;"><td style="border:1px solid #000; text-align:left; padding-left:12px;">พี่สาว/น้องสาว</td>
                      <td style="border:1px solid #000;">\${v.rel_sister === 'สนิทสนม' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_sister === 'เฉยๆ' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_sister === 'ห่างเหิน' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_sister === 'ขัดแย้ง' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_sister === 'ไม่มี' ? '&#9679;' : '&#9675;'}</td>
                    </tr>
                    <tr style="height:21px;"><td style="border:1px solid #000; text-align:left; padding-left:12px;">ปู่/ย่า/ตา/ยาย</td>
                      <td style="border:1px solid #000;">\${v.rel_grand === 'สนิทสนม' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_grand === 'เฉยๆ' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_grand === 'ห่างเหิน' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_grand === 'ขัดแย้ง' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_grand === 'ไม่มี' ? '&#9679;' : '&#9675;'}</td>
                    </tr>
                    <tr style="height:21px;"><td style="border:1px solid #000; text-align:left; padding-left:12px;">ญาติ</td>
                      <td style="border:1px solid #000;">\${v.rel_relative === 'สนิทสนม' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_relative === 'เฉยๆ' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_relative === 'ห่างเหิน' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_relative === 'ขัดแย้ง' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_relative === 'ไม่มี' ? '&#9679;' : '&#9675;'}</td>
                    </tr>
                    <tr style="height:21px;"><td style="border:1px solid #000; text-align:left; padding-left:12px;">อื่นๆ ....................................</td>
                      <td style="border:1px solid #000;">\${v.rel_other === 'สนิทสนม' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_other === 'เฉยๆ' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_other === 'ห่างเหิน' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_other === 'ขัดแย้ง' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">\${v.rel_other === 'ไม่มี' ? '&#9679;' : '&#9675;'}</td>
                    </tr>
                  </tbody>
                </table>
                5.3. กรณีที่ผู้ปกครองไม่อยู่บ้านฝากเด็กนักเรียนอยู่บ้านกับใคร (ตอบเพียง 1 ข้อ)<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${dotBox(v.custodyWhenAway === 'ญาติ', 'ญาติ')}
                \${dotBox(v.custodyWhenAway === 'เพื่อนบ้าน', 'เพื่อนบ้าน')}
                \${dotBox(v.custodyWhenAway === 'นักเรียนอยู่บ้านด้วยตนเอง', 'นักเรียนอยู่บ้านด้วยตนเอง')}
                \${dotBox(v.custodyWhenAway === 'อื่นๆ', 'อื่น ๆ ระบุ ....................................')}<br>
                5.4. รายได้ครัวเรือนเฉลี่ยต่อคน (รวมรายได้ครัวเรือน หารด้วยจำนวนสมาชิกทั้งหมด) \${blank(Number(v.incomePerPerson || v.incomePerPersonText || 2500).toLocaleString(), '90px')} บาท (กรอกเฉพาะกรณีนักเรียนยากจนเท่านั้น)<br>
                5.5. นักเรียนได้รับค่าใช้จ่ายจาก \${blank(v.allowanceFrom || 'บิดามารดา', '160px')} นักเรียนทำงานหารายได้ อาชีพ \${blank(v.studentJob || 'ไม่มี', '140px')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;รายได้วันละ \${blank(v.studentIncomeDaily || '0', '50px')} บาท นักเรียนได้เงินมาโรงเรียนวันละ \${blank(v.dailySchoolMoney || '50', '50px')} บาท<br>
                5.6. สิ่งที่ผู้ปกครองต้องการให้โรงเรียนช่วยเหลือนักเรียน<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.help_study, 'ด้านการเรียน')}
                \${sqBox(v.help_behavior, 'ด้านพฤติกรรม')}
                \${sqBox(v.help_economy, 'ด้านเศรษฐกิจ (เช่น ขอรับทุน)')}
                \${sqBox(v.help_other, 'อื่น ๆ ระบุ ....................................')}<br>
                5.7. ความช่วยเหลือที่ครอบครัวเคยได้รับจากหน่วยงานหรือต้องการได้รับการช่วยเหลือ<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.welfare_elderly, 'เบี้ยผู้สูงอายุ')}
                \${sqBox(v.welfare_disability, 'เบี้ยพิการ')}
                \${sqBox(v.welfare_other, 'อื่น ๆ ระบุ ....................................')}<br>
                5.8. ข้อห่วงใยของผู้ปกครองที่มีต่อนักเรียน :<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${blank(v.parentConcern || 'อยากให้นักเรียนตั้งใจเรียน มีวินัย และจบการศึกษาตามเกณฑ์', '95%')}
              </div>
            </div>

            <!-- ข้อ 6. พฤติกรรมและความเสี่ยง (หน้า 2) -->
            <div style="font-size:13pt; line-height:1.45;">
              <strong>6. พฤติกรรมและความเสี่ยง</strong><br>
              <div style="padding-left:14px;">
                6.1. สุขภาพ<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.risk_weak, 'ร่างกายไม่แข็งแรง')}
                \${sqBox(v.risk_chronic, 'มีโรคประจำตัวหรือเจ็บป่วยบ่อย')}
                \${sqBox(v.risk_malnutrition, 'มีภาวะทุพโภชนาการ')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.risk_severe, 'ป่วยเป็นโรคร้ายแรง/เรื้อรัง')}
                \${sqBox(v.risk_lowFitness, 'สมรรถภาพทางร่างกายต่ำ')}<br>
                6.2. สวัสดิการหรือความปลอดภัย<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.safe_divorced, 'พ่อแม่แยกทางกัน หรือแต่งงานใหม่')}
                \${sqBox(v.safe_slum, 'ที่พักอาศัยอยู่ในชุมชนแออัดหรือใกล้แหล่งมั่วสุม/สถานเริงรมย์')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.safe_illness, 'มีบุคคลในครอบครัวเจ็บป่วยด้วยโรคร้ายแรง/เรื้อรัง/ติดต่อ')}
                \${sqBox(v.safe_drug, 'บุคคลในครอบครัวติดสารเสพติด')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.safe_gambling, 'บุคคลในครอบครัวเล่นการพนัน')}
                \${sqBox(v.safe_conflict, 'มีความขัดแย้ง/ทะเลาะกันในครอบครัว')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.safe_noCare, 'ไม่มีผู้ดูแล')}
                \${sqBox(v.safe_violence, 'มีความขัดแย้งและมีการใช้ความรุนแรงในครอบครัว')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.safe_abused, 'ถูกทารุณ/ทำร้ายจากบุคคลในครอบครัว/เพื่อนบ้าน')}
                \${sqBox(v.safe_sexual, 'ถูกล่วงละเมิดทางเพศ')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.safe_selfGamble, 'เล่นการพนัน')}<br>
                6.3. ระยะทางระหว่างบ้านไปโรงเรียน(ไป/กลับ) \${blank(v.commuteDist || '3.5', '50px')} กิโลเมตร ใช้เวลาเดินทาง \${blank(v.commuteHr || '0', '35px')} ชม. \${blank(v.commuteMin || '20', '35px')} นาที<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;การเดินทางของนักเรียนไปโรงเรียน (ตอบเพียง 1 ข้อ)<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${dotBox(v.commuteMethod === 'ผู้ปกครองมาส่ง', 'ผู้ปกครองมาส่ง')}
                \${dotBox(v.commuteMethod === 'รถโดยสารประจำทาง', 'รถโดยสารประจำทาง')}
                \${dotBox(v.commuteMethod === 'รถจักรยานยนต์', 'รถจักรยานยนต์')}
                \${dotBox(v.commuteMethod === 'รถโรงเรียน', 'รถโรงเรียน')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${dotBox(v.commuteMethod === 'รถยนต์', 'รถยนต์')}
                \${dotBox(v.commuteMethod === 'รถจักรยาน', 'รถจักรยาน')}
                \${dotBox(v.commuteMethod === 'เดิน', 'เดิน')}
                \${dotBox(v.commuteMethod === 'อื่นๆ', 'อื่นๆ ....................................')}
              </div>
            </div>
          </div>

          <!-- ================================================================= -->
          <!-- หน้า 3 / 4 -->
          <!-- ================================================================= -->
          <div class="page-break" style="min-height:980px; position:relative; margin-bottom:20px;">
            <div style="text-align:right; font-size:12pt; margin-bottom:2px;">หน้า 3/4</div>
            <div style="text-align:center; font-size:17pt; font-weight:bold; border-bottom:1px solid #000; padding-bottom:3px; margin-bottom:10px;">บันทึกการเยี่ยมบ้าน</div>

            <div style="font-size:13pt; line-height:1.45;">
              <div style="padding-left:14px;">
                6.4. ภาระงานความรับผิดชอบของนักเรียนที่มีต่อครอบครัว<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.chore_house, 'ช่วยงานบ้าน')}
                \${sqBox(v.chore_care, 'ช่วยดูแลคนเจ็บป่วย/พิการ')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.chore_trade, 'ช่วยค้าขายเล็กๆน้อยๆ')}
                \${sqBox(v.chore_outside, 'ทำงานนอกบ้าน')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.chore_farm, 'ช่วยงานในนาไร่')}
                \${sqBox(v.chore_other, 'อื่น ระบุ ....................................')}<br><br>
                6.5. กิจกรรมยามว่างหรืองานอดิเรก<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.hobby_tv, 'ดูทีวี / ฟังเพลง')}
                \${sqBox(v.hobby_mall, 'ไปเที่ยวห้าง / ดูหนัง')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.hobby_read, 'อ่านหนังสือ')}
                \${sqBox(v.hobby_friends, 'ไปหาเพื่อน / เพื่อน')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.hobby_motorcycle, 'แว้น / สก๊อย')}
                \${sqBox(v.hobby_game, 'เล่นเกม คอม / มือถือ')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.hobby_park, 'ไปสวนสาธารณะ')}
                \${sqBox(v.hobby_snooker, 'ไปร้านสนุกเกอร์')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.hobby_other, 'อื่น ๆ ระบุ ....................................')}<br><br>
                6.6. พฤติกรรมการใช้สารเสพติด<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.drug_friends, 'คบเพื่อนในกลุ่มที่ใช้สารเสพติด')}
                \${sqBox(v.drug_family, 'สมาชิกในครอบครัวเกี่ยวข้องกับสารเสพติด')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.drug_env, 'อยู่ในสภาพแวดล้อมที่ใช้สารเสพติด')}
                \${sqBox(v.drug_current, 'ปัจจุบันเกี่ยวข้องกับสารเสพติด')}
                \${sqBox(v.drug_smokeAlcohol, 'เป็นผู้ติดบุหรี่ สุรา หรือการใช้สารเสพติดอื่นๆ')}<br><br>
                6.7. พฤติกรรมการใช้ความรุนแรง<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.vio_quarrel, 'มีการทะเลาะวิวาท')}
                \${sqBox(v.vio_bully, 'ก้าวร้าว เกเร')}
                \${sqBox(v.vio_frequent, 'ทะเลาะวิวาทเป็นประจำ')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.vio_harmOther, 'ทำร้ายร่างกายผู้อื่น')}
                \${sqBox(v.vio_harmSelf, 'ทำร้ายร่างกายตนเอง')}<br><br>
                6.8. พฤติกรรมทางเพศ<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.sex_prostituteGroup, 'อยู่ในกลุ่มขายบริการ')}
                \${sqBox(v.sex_longMedia, 'ใช้เครื่องมือสื่อสารที่เกี่ยวข้องกับด้านเพศเป็นเวลานานและบ่อยครั้ง')}
                \${sqBox(v.sex_pregnant, 'ตั้งครรภ์')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.sex_sell, 'ขายบริการทางเพศ')}
                \${sqBox(v.sex_obsessed, 'หมกมุ่นในการใช้เครื่องมือสื่อสารที่เกี่ยวข้องทางเพศ')}
                \${sqBox(v.sex_promiscuous, 'มีการมั่วสุมทางเพศ')}<br><br>
                6.9. การติดเกม<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.game_over1Hr, 'เล่นเกมเกินวันละ 1 ชั่วโมง')}
                \${sqBox(v.game_lackCreativity, 'ขาดจินตนาการและความคิดสร้างสรรค์')}
                \${sqBox(v.game_isolate, 'เก็บตัว แยกตัวจากกลุ่มเพื่อน')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.game_spending, 'ใช้จ่ายเงินผิดปกติ')}
                \${sqBox(v.game_group, 'อยู่ในกลุ่มเพื่อนเล่นเกม')}
                \${sqBox(v.game_nearShop, 'ร้านเกมอยู่ใกล้บ้านหรือโรงเรียน')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.game_over2Hr, 'ใช้เวลาเล่นเกมเกิน 2 ชั่วโมง')}
                \${sqBox(v.game_obsessed, 'หมกมุ่น จริงจังในการเล่นเกม')}
                \${sqBox(v.game_steal, 'ใช้เงินสิ้นเปลือง โกหก ลักขโมยเงินเพื่อเล่นเกม')}
                \${sqBox(false, 'อื่นๆ')}<br><br>
                6.10. การเข้าถึงสื่อคอมพิวเตอร์และอินเตอร์เน็ตที่บ้าน<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.netAccess === 'can', 'สามารถเข้าถึง Internet ได้จากที่บ้าน')}
                \${sqBox(v.netAccess === 'cannot', 'ไม่สามารถเข้าถึง Internet ได้จากที่บ้าน')}<br><br>
                6.11. การใช้เครื่องมือสื่อสารอิเล็กทรอนิกส์<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.dev_inClass, 'เคยใช้โทรศัพท์มือถือในระหว่างการเรียน')}
                \${sqBox(v.dev_chat1Hr, 'เข้าใช้ line, Facebook, twitter หรือ chat (เกินวันละ 1 ชั่วโมง)')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.dev_inClass23, 'ใช้โทรศัพท์มือถือในระหว่างเรียน 2 - 3/วัน')}
                \${sqBox(v.dev_chat2Hr, 'เข้าใช้ line, Facebook, twitter หรือ chat (เกินวันละ 2 ชั่วโมง)')}
              </div>
            </div>

            <!-- ผู้ให้ข้อมูลนักเรียน & รับรองข้อมูล -->
            <div style="font-size:13pt; line-height:1.45; margin-top:14px;">
              <strong>ผู้ให้ข้อมูลนักเรียน</strong><br>
              <div style="padding-left:14px; margin-top:4px;">
                \${dotBox(v.informant === 'บิดา', 'บิดา')}
                \${dotBox(v.informant === 'มารดา', 'มารดา')}
                \${dotBox(v.informant === 'พี่ชาย', 'พี่ชาย')}
                \${dotBox(v.informant === 'พี่สาว', 'พี่สาว')}
                \${dotBox(v.informant === 'น้า', 'น้า')}
                \${dotBox(v.informant === 'อา', 'อา')}<br>
                \${dotBox(v.informant === 'ป้า', 'ป้า')}
                \${dotBox(v.informant === 'ลุง', 'ลุง')}
                \${dotBox(v.informant === 'ปู่', 'ปู่')}
                \${dotBox(v.informant === 'ย่า', 'ย่า')}
                \${dotBox(v.informant === 'ตา', 'ตา')}
                \${dotBox(v.informant === 'ยาย', 'ยาย')}<br>
                \${dotBox(v.informant === 'ทวด', 'ทวด')}
                \${dotBox(v.informant === 'พ่อเลี้ยง', 'พ่อเลี้ยง')}
                \${dotBox(v.informant === 'แม่เลี้ยง', 'แม่เลี้ยง')}
              </div>
            </div>

            <div style="margin-top:35px; text-align:right; padding-right:40px; font-size:13.5pt;">
              <div>ขอรับรองว่าข้อมูลดังกล่าวเป็นจริง</div>
              <div style="margin-top:20px;">ลงชื่อผู้ปกครอง/ผู้แทน \${blank(v.parentSignName || v.parentName || '', '180px')}</div>
              <div style="margin-top:4px;">( \${blank(v.parentSignName || v.parentName || '', '180px')} )</div>
            </div>
          </div>

          <!-- ================================================================= -->
          <!-- หน้า 4 / 4 -->
          <!-- ================================================================= -->
          <div style="min-height:980px; position:relative;">
            <div style="text-align:right; font-size:12pt; margin-bottom:2px;">หน้า 4/4</div>
            <div style="text-align:center; font-size:17pt; font-weight:bold; border-bottom:1px solid #000; padding-bottom:3px; margin-bottom:10px;">บันทึกการเยี่ยมบ้าน</div>

            <div style="text-align:center; font-size:15pt; font-weight:bold; margin-bottom:10px;">
              ภาพถ่ายบ้านนักเรียนที่ได้รับการเยี่ยมบ้าน
            </div>

            <div style="font-size:13.5pt; margin-bottom:10px;">
              ชื่อ - นามสกุลนักเรียน \${blank(v.title ? v.title + v.firstName + ' ' + v.lastName : v.name, '320px')}
            </div>

            <div style="font-size:12.5pt; line-height:1.4; margin-bottom:12px;">
              กรุณาระบุ ภาพถ่ายที่แนบมาคือ &nbsp;&nbsp;
              \${sqBox(v.photoCategory === 'บ้านที่อาศัยอยู่กับพ่อแม่', 'บ้านที่อาศัยอยู่กับพ่อแม่ (เป็นเจ้าของ/เช่า)')}<br>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.photoCategory === 'บ้านของญาติ/ผู้ปกครองที่ไม่ใช่ญาติ', 'บ้านของญาติ/ผู้ปกครองที่ไม่ใช่ญาติ')}<br>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.photoCategory === 'บ้านหรือที่พักประเภท วัด มูลนิธิ หอพัก โรงงาน อยู่กับนายจ้าง', 'บ้านหรือที่พักประเภท วัด มูลนิธิ หอพัก โรงงาน อยู่กับนายจ้าง')}<br>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.photoCategory === 'ภาพนักเรียนและป้ายชื่อโรงเรียนเนื่องจากถ่ายภาพบ้านไม่ได้', 'ภาพนักเรียนและป้ายชื่อโรงเรียนเนื่องจากถ่ายภาพบ้านไม่ได้ เพราะบ้านอยู่ต่างอำเภอ/ต่างจังหวัด/ต่างประเทศ หรือไม่ได้รับอนุญาตให้ถ่ายภาพ')}
            </div>

            <!-- รูปที่ 1 -->
            <div style="margin-bottom:14px; text-align:center;">
              <div style="font-size:13pt; font-weight:bold; margin-bottom:4px; text-align:center;">
                รูปที่ 1 ภาพถ่ายสภาพบ้านนักเรียน
              </div>
              <div style="border:1px solid #000; width:100%; height:230px; display:flex; flex-direction:column; align-items:center; justify-content:center; background:#fafafa; overflow:hidden;">
                \${v.photoHouseUrl ? \`<img src="\${v.photoHouseUrl}" style="max-width:100%; max-height:100%; object-fit:contain;">\` : '<div style="color:#666; font-size:12pt;">มีหลังคาและฝาบ้านด้วย</div>'}
              </div>
            </div>

            <!-- รูปที่ 2 -->
            <div style="margin-bottom:14px; text-align:center;">
              <div style="font-size:13pt; font-weight:bold; margin-bottom:4px; text-align:center;">
                รูปที่ 2 ภาพถ่ายภายในบ้านนักเรียน
              </div>
              <div style="border:1px solid #000; width:100%; height:230px; display:flex; flex-direction:column; align-items:center; justify-content:center; background:#fafafa; overflow:hidden;">
                \${v.photoFamilyUrl ? \`<img src="\${v.photoFamilyUrl}" style="max-width:100%; max-height:100%; object-fit:contain;">\` : '<div style="color:#666; font-size:12pt;">ภาพถ่ายภายในบ้าน / ร่วมกับครอบครัว</div>'}
              </div>
            </div>

            <!-- กล่องรับรองด้านล่างของหน้า 4 -->
            <div style="border:1px solid #000; padding:10px 16px; margin-top:8px; font-size:13pt; line-height:1.5;">
              <div style="text-align:center; font-weight:bold;">ขอรับรองว่าข้อมูล และภาพถ่ายบ้านของนักเรียนเป็นความจริง</div>
              <div style="margin-top:12px; text-align:center;">
                (ลงชื่อ) \${blank(v.teacherCertName || 'นายอรรถพล ฉาไธสง', '200px')}<br>
                ( \${blank(v.teacherCertName || 'นายอรรถพล ฉาไธสง', '200px')} )<br>
                ตำแหน่ง \${blank(v.teacherCertPosition || 'ครูประจำชั้น / ครูผู้เยี่ยมบ้าน', '200px')} (ครูหรือผู้อำนวยการโรงเรียน)<br>
                วันที่ \${blank(visitDateThai.split(' ')[0], '40px')} เดือน \${blank(visitDateThai.split(' ')[1], '90px')} พ.ศ. \${blank(visitDateThai.split(' ')[2], '60px')}
              </div>
            </div>

          </div>

        </div>
      \`;
    }

    function printSingleHomeVisitReport(visitId) {
      initExtendedState();
      const v = state.ext.homeVisits.find(x => x.id === visitId);
      if (!v) return;
      const html = getHomeVisitReportHtml(v, false);
      printDocument(html, \`แบบบันทึกการเยี่ยมบ้าน_สพฐ_\${(v.name || '').replace(/\\s+/g, '_')}.pdf\`, 'portrait');
    }

    function downloadHomeVisitWordDoc(visitId) {
      initExtendedState();
      const v = state.ext.homeVisits.find(x => x.id === visitId);
      if (!v) return;

      const docHtml = getHomeVisitReportHtml(v, true);

      const docContent = \`<!DOCTYPE html>
<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
<head>
  <meta charset='utf-8'>
  <title>แบบบันทึกการเยี่ยมบ้าน_สพฐ_\${v.name}</title>
  <!--[if gte mso 9]>
  <xml>
    <w:WordDocument>
      <w:View>Print</w:View>
      <w:Zoom>100</w:Zoom>
      <w:DoNotOptimizeForBrowser/>
    </w:WordDocument>
  </xml>
  <![endif]-->
  <style>
    @page Section1 {
      size: 595.3pt 841.9pt;
      margin: 1.5cm 1.5cm 1.5cm 1.5cm;
      mso-header-margin: 36pt;
      mso-footer-margin: 36pt;
      mso-paper-source: 0;
    }
    div.Section1 { page: Section1; }
    body {
      font-family: 'TH Sarabun PSK', 'TH Sarabun New', 'Sarabun', sans-serif;
      font-size: 14pt;
      line-height: 1.35;
      color: #000;
    }
    .page-break {
      page-break-before: always;
      mso-special-character: line-break;
    }
    table { border-collapse: collapse; width: 100%; }
  </style>
</head>
<body>
  <div class="Section1">
    \${docHtml}
  </div>
</body>
</html>\`;

      const blob = new Blob(['\\ufeff' + docContent], { type: 'application/msword' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = \`แบบบันทึกการเยี่ยมบ้าน_สพฐ_\${(v.name || '').replace(/\\s+/g, '_')}.doc\`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('ดาวน์โหลดเอกสาร Word (.doc) แบบ สพฐ. สำเร็จแล้ว');
    }`;

// 3. Perform the replacement in index.html
let indexContent = fs.readFileSync('index.html', 'utf8');

// Replace tab description in TAB-HOMEVISIT
indexContent = indexContent.replace(
  '<p class="text-xs text-slate-500 mt-0.5">บันทึกข้อมูลสภาพครอบครัว แนบรูปภาพบ้าน/ผู้ปกครอง ลายเซ็นดิจิทัล และพิมพ์รายงาน 2 หน้า A4</p>',
  '<p class="text-xs text-slate-500 mt-0.5">แบบบันทึกการเยี่ยมบ้านตามแนวทาง สพฐ. (บูรณาการคัดกรองนักเรียนยากจน) แนบภาพถ่ายสภาพบ้าน 2 รูป และพิมพ์รายงานทางการ 4 หน้า A4</p>'
);

// Replace modalNewHomeVisit
const modalStart = indexContent.indexOf('<div id="modalNewHomeVisit"');
const modalEnd = indexContent.indexOf('<!-- MODAL: BEHAVIOR RECORD', modalStart);

if (modalStart === -1 || modalEnd === -1) {
  console.error('Failed to locate modalNewHomeVisit');
  process.exit(1);
}

const beforeModal = indexContent.substring(0, modalStart);
const afterModal = indexContent.substring(modalEnd);
indexContent = beforeModal + modalHtml + '\n\n  ' + afterModal;
console.log('1. modalNewHomeVisit replaced successfully!');

// Replace JS functions
const jsStart = indexContent.indexOf('function renderHomeVisitsGrid()');
const jsEnd = indexContent.indexOf('let currentResUploadMode = \'file\';', jsStart);

if (jsStart === -1 || jsEnd === -1) {
  console.error('Failed to locate JS block');
  process.exit(1);
}

const beforeJs = indexContent.substring(0, jsStart);
const afterJs = indexContent.substring(jsEnd);
indexContent = beforeJs + jsLogic + '\n\n    ' + afterJs;
console.log('2. Home Visit JS logic replaced successfully!');

// Write to index.html
fs.writeFileSync('index.html', indexContent, 'utf8');
console.log('3. index.html saved!');

// Sync to public/index.html, เปิดระบบทันที_Double_Click.html, google-apps-script/Index.html
const syncFiles = [
  'public/index.html',
  'เปิดระบบทันที_Double_Click.html',
  'google-apps-script/Index.html'
];

syncFiles.forEach(f => {
  if (fs.existsSync(f)) {
    fs.writeFileSync(f, indexContent, 'utf8');
    console.log(\`   -> Synced to \${f}\`);
  }
});

console.log('All files updated and synced successfully!');
