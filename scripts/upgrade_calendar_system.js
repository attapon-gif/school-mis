const fs = require('fs');
const path = require('path');
const vm = require('vm');

const htmlPath = path.join(__dirname, '..', 'public', 'index.html');
let content = fs.readFileSync(htmlPath, 'utf8');

console.log('Original public/index.html length:', content.length);

// 1. Upgrade Tab 13 (tab-academic-calendar) HTML
const oldTabSection = `    <!-- ================================================================= -->
    <!-- MODULE 13: ปฏิทินวิชาการ & แจ้งเตือน LINE (TAB-ACADEMIC-CALENDAR) [ข้อ 1] -->
    <!-- ================================================================= -->
    <section id="tab-academic-calendar" class="tab-content hidden space-y-6">
      <div class="card-3d p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 border border-slate-200">
        <div class="flex items-center gap-3">
          <div class="w-12 h-12 rounded-2xl bg-yellow-100 text-yellow-700 flex items-center justify-center font-bold text-xl shadow-sm">
            <i data-lucide="calendar-days" class="w-6 h-6"></i>
          </div>
          <div>
            <h2 class="text-xl font-black text-slate-900 tracking-tight">ปฏิทินปฏิบัติงานวิชาการ & แจ้งเตือนกลุ่ม LINE</h2>
            <p class="text-xs text-slate-500 mt-0.5">บันทึกกิจกรรมวิชาการ ตั้งเวลาล่วงหน้า และยิงแจ้งเตือนเข้ากลุ่ม LINE อัตโนมัติ</p>
          </div>
        </div>
        <div class="flex flex-wrap gap-2.5">
          <button type="button" onclick="openModalAddCalendarEvent()" class="btn-ega-primary text-xs sm:text-sm px-4 py-2.5 rounded-xl flex items-center gap-2">
            <i data-lucide="calendar-plus" class="w-4 h-4"></i> เพิ่มกิจกรรมวิชาการ
          </button>
          <button type="button" onclick="openModalLineConfig()" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow">
            <i data-lucide="settings-2" class="w-4 h-4"></i> ตั้งค่า LINE Token
          </button>
          <button type="button" onclick="printAcademicCalendar()" class="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow">
            <i data-lucide="printer" class="w-4 h-4 text-amber-300"></i> พิมพ์ปฏิทิน
          </button>
        </div>
      </div>

      <!-- LINE Status Card -->
      <div class="card-3d p-4 rounded-xl flex items-center justify-between bg-emerald-50 border border-emerald-200 text-xs text-emerald-950">
        <div class="flex items-center gap-3">
          <div class="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold">
            <i data-lucide="message-square" class="w-4 h-4"></i>
          </div>
          <div>
            <div class="font-bold">สถานะการเชื่อมต่อ LINE Notify: <span class="text-emerald-700 font-extrabold">🟢 พร้อมใช้งาน</span></div>
            <div class="text-[11px] text-emerald-700" id="lineTargetChannel">กลุ่มเป้าหมาย: กลุ่มวิชาการโรงเรียนดงสวรรค์วิทยา (สพฐ.)</div>
          </div>
        </div>
        <button type="button" onclick="testSendLineNotifyQuick()" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs transition flex items-center gap-1">
          <i data-lucide="send" class="w-3.5 h-3.5"></i> ทดสอบยิงข้อความ
        </button>
      </div>

      <!-- Calendar Term & Academic Year Filter Bar -->
      <div class="card-3d p-4 rounded-2xl bg-white border border-slate-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
        <div class="flex flex-wrap items-center gap-2">
          <div class="flex items-center gap-1.5 px-3 py-1.5 bg-blue-50/80 border border-blue-200 rounded-xl text-blue-900 font-bold">
            <i data-lucide="calendar" class="w-4 h-4 text-blue-600"></i>
            <span>ภาคเรียน:</span>
            <select id="calFilterTerm" onchange="onCalTermFilterChange(this.value)" class="bg-transparent font-extrabold text-blue-700 outline-none cursor-pointer">
              <option value="2">ภาคเรียนที่ 2</option>
              <option value="1">ภาคเรียนที่ 1</option>
              <option value="all">ทุกภาคเรียน</option>
            </select>
          </div>
          <div class="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-700 font-bold">
            <span>ปีการศึกษา:</span>
            <select id="calFilterYear" onchange="renderAcademicCalendarList()" class="bg-transparent font-extrabold text-slate-800 outline-none cursor-pointer">
              <option value="2569" selected>2569</option>
              <option value="2568">2568</option>
              <option value="2570">2570</option>
              <option value="all">ทุกปีการศึกษา</option>
            </select>
          </div>
          <div class="flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 font-bold">
            <span id="calCurrentActiveBadge">📌 ภาคเรียนที่ 2/2569</span>
          </div>
        </div>

        <div class="flex items-center gap-2">
          <button type="button" onclick="printAcademicCalendar()" class="px-3.5 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm">
            <i data-lucide="printer" class="w-3.5 h-3.5 text-amber-300"></i> พิมพ์ปฏิทิน (ตามเทอมที่เลือก)
          </button>
        </div>
      </div>

      <!-- Calendar Events Agenda List -->
      <div class="card-3d rounded-2xl overflow-hidden border border-slate-200 shadow-md">
        <div class="p-4 bg-slate-50 border-b border-slate-200 text-slate-800 font-bold text-xs flex justify-between items-center">
          <span class="flex items-center gap-2"><i data-lucide="list-checks" class="w-4 h-4 text-amber-600"></i> รายการกิจกรรมวิชาการประจำภาคเรียน</span>
          <span class="text-[11px] text-slate-500 font-medium">ระบบแจ้งเตือนอัตโนมัติ 07.00 น.</span>
        </div>
        <div class="p-4 divide-y divide-slate-100" id="calendarEventsList">
          <!-- Dynamically populated -->
        </div>
      </div>
    </section>`;

const newTabSection = `    <!-- ================================================================= -->
    <!-- MODULE 13: ปฏิทินปฏิบัติงาน & ปฏิทินวิชาการ (TAB-ACADEMIC-CALENDAR) -->
    <!-- ================================================================= -->
    <section id="tab-academic-calendar" class="tab-content hidden space-y-5">
      <!-- Top Header Card -->
      <div class="card-3d p-5 sm:p-6 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4 border border-slate-200 bg-white shadow-sm">
        <div class="flex items-center gap-3.5">
          <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 via-indigo-600 to-slate-800 text-white flex items-center justify-center font-bold text-xl shadow-md shrink-0">
            <i data-lucide="calendar" class="w-6 h-6"></i>
          </div>
          <div>
            <div class="flex items-center gap-2 flex-wrap">
              <h2 class="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">ปฏิทินปฏิบัติงาน</h2>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
                ปีการศึกษา 2569
              </span>
            </div>
            <p class="text-xs text-slate-500 mt-0.5">วางแผนกิจกรรมวิชาการและงานสถานศึกษา พร้อมระบบตั้งค่าการแจ้งเตือนล่วงหน้า (In-App & LINE)</p>
          </div>
        </div>
        <div class="flex flex-wrap gap-2 items-center">
          <button type="button" onclick="openModalAddCalendarEvent()" class="btn-ega-primary text-xs sm:text-sm px-4 py-2.5 rounded-xl flex items-center gap-2 shadow-md cursor-pointer">
            <i data-lucide="plus-circle" class="w-4 h-4"></i> เพิ่มกิจกรรมใหม่
          </button>
          <button type="button" onclick="toggleCalendarViewMode()" id="btnCalViewModeToggle" class="px-3.5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs rounded-xl transition flex items-center gap-1.5 border border-slate-200 cursor-pointer">
            <i data-lucide="list" class="w-4 h-4"></i> <span id="btnCalViewModeText">มุมมองรายการ</span>
          </button>
          <button type="button" onclick="openModalLineConfig()" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow cursor-pointer">
            <i data-lucide="bell" class="w-4 h-4"></i> ตั้งค่า LINE
          </button>
          <button type="button" onclick="printAcademicCalendar()" class="bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow cursor-pointer">
            <i data-lucide="printer" class="w-4 h-4 text-amber-300"></i> พิมพ์ปฏิทิน
          </button>
        </div>
      </div>

      <!-- Advance Reminder Alert Banner (แจ้งเตือนกิจกรรมล่วงหน้าในอนาคต) -->
      <div id="calUpcomingAlertBanner" class="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-amber-50 via-orange-50 to-amber-50 border border-amber-300 text-amber-950 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-xs">
        <!-- Dynamically injected -->
      </div>

      <!-- Main Layout: 2 Columns (Left: 8 cols grid, Right: 4 cols sidebar) Matching Screenshot 1 -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <!-- LEFT COLUMN: Calendar Grid / List View (8 cols) -->
        <div class="lg:col-span-8 space-y-4">
          <div class="card-3d p-4 sm:p-6 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-4">
            <!-- Month Navigator Header (Matching Screenshot 1) -->
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100">
              <div class="flex items-center gap-2">
                <h3 id="calCurrentMonthYearText" class="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">ตุลาคม 2569</h3>
                <span id="calTermBadgeInMonth" class="text-xs px-2.5 py-0.5 rounded-full font-bold bg-blue-50 text-blue-700 border border-blue-200">
                  ภาคเรียนที่ 2/2569
                </span>
              </div>
              <div class="flex items-center gap-1.5">
                <button type="button" onclick="changeCalMonth(-1)" class="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded-xl text-xs font-bold transition flex items-center gap-1 shadow-2xs cursor-pointer">
                  <i data-lucide="chevron-left" class="w-4 h-4"></i> ก่อนหน้า
                </button>
                <button type="button" onclick="jumpToCurrentCalMonth()" class="btn-ega-primary text-xs py-1.5 px-3.5 rounded-xl font-bold flex items-center gap-1 shadow-xs cursor-pointer">
                  <i data-lucide="calendar" class="w-3.5 h-3.5"></i> เดือนนี้
                </button>
                <button type="button" onclick="changeCalMonth(1)" class="px-3 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded-xl text-xs font-bold transition flex items-center gap-1 shadow-2xs cursor-pointer">
                  ถัดไป <i data-lucide="chevron-right" class="w-4 h-4"></i>
                </button>
              </div>
            </div>

            <!-- Category Filter Tabs (Pills bar matching Screenshot 1) -->
            <div class="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
              <button type="button" onclick="filterCalCategory('all')" id="btnCalCat_all" class="px-3.5 py-1.5 rounded-full font-extrabold bg-slate-900 text-white transition shrink-0 cursor-pointer shadow-xs">
                ทั้งหมด
              </button>
              <button type="button" onclick="filterCalCategory('work')" id="btnCalCat_work" class="px-3.5 py-1.5 rounded-full font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition shrink-0 flex items-center gap-1.5 cursor-pointer">
                <span class="w-2.5 h-2.5 rounded-full bg-blue-600"></span> ปฏิทินปฏิบัติงาน
              </button>
              <button type="button" onclick="filterCalCategory('academic')" id="btnCalCat_academic" class="px-3.5 py-1.5 rounded-full font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition shrink-0 flex items-center gap-1.5 cursor-pointer">
                <span class="w-2.5 h-2.5 rounded-full bg-emerald-600"></span> ปฏิทินวิชาการ
              </button>
              <button type="button" onclick="filterCalCategory('meeting')" id="btnCalCat_meeting" class="px-3.5 py-1.5 rounded-full font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition shrink-0 flex items-center gap-1.5 cursor-pointer">
                <span class="w-2.5 h-2.5 rounded-full bg-purple-600"></span> การประชุม
              </button>
              <button type="button" onclick="filterCalCategory('appointment')" id="btnCalCat_appointment" class="px-3.5 py-1.5 rounded-full font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition shrink-0 flex items-center gap-1.5 cursor-pointer">
                <span class="w-2.5 h-2.5 rounded-full bg-amber-500"></span> การนัดหมาย
              </button>
              <button type="button" onclick="filterCalCategory('holiday')" id="btnCalCat_holiday" class="px-3.5 py-1.5 rounded-full font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition shrink-0 flex items-center gap-1.5 cursor-pointer">
                <span class="w-2.5 h-2.5 rounded-full bg-rose-600"></span> ปฏิทินวันหยุด
              </button>
            </div>

            <!-- 7-Column Monthly Calendar Grid (จ. อ. พ. พฤ. ศ. ส. อา.) -->
            <div id="calMonthGridWrapper" class="border border-slate-200 rounded-2xl overflow-hidden shadow-xs">
              <!-- Days of Week Header -->
              <div class="grid grid-cols-7 bg-slate-50 text-center font-extrabold text-xs text-blue-800 border-b border-slate-200 py-2.5">
                <div>จ.</div>
                <div>อ.</div>
                <div>พ.</div>
                <div>พฤ.</div>
                <div>ศ.</div>
                <div class="text-amber-700">ส.</div>
                <div class="text-rose-700">อา.</div>
              </div>
              <!-- Days Cells Grid -->
              <div id="calMonthDaysGrid" class="grid grid-cols-7 divide-x divide-y divide-slate-100 bg-white">
                <!-- Dynamically populated via renderAcademicCalendarMonthGrid() -->
              </div>
            </div>

            <!-- List View Container (Toggleable) -->
            <div id="calListViewContainer" class="hidden space-y-3">
              <div class="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 flex justify-between items-center">
                <span>รายการกิจกรรมทั้งหมดประจำภาคเรียน</span>
                <span class="text-slate-400 font-normal">เรียงตามวันที่</span>
              </div>
              <div id="calendarEventsList" class="divide-y divide-slate-100">
                <!-- Dynamically populated -->
              </div>
            </div>
          </div>
        </div>

        <!-- RIGHT COLUMN: Sidebar (4 cols) Matching Screenshot 1 -->
        <div class="lg:col-span-4 space-y-4">
          <!-- Card 1: กิจกรรมประจำเดือน (Matching Screenshot 1) -->
          <div class="card-3d rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm">
            <div class="p-3.5 bg-gradient-to-r from-amber-500 to-amber-600 text-white font-extrabold text-xs flex items-center justify-between shadow-xs">
              <span class="flex items-center gap-2">
                <i data-lucide="megaphone" class="w-4 h-4"></i>
                <span id="calSidebarMonthTitle">กิจกรรมเดือน ตุลาคม 2569</span>
              </span>
              <span id="calSidebarEventCountBadge" class="px-2 py-0.5 rounded-full bg-white/20 text-white text-[11px] font-mono">0</span>
            </div>
            <div id="calSidebarEventsList" class="p-3.5 space-y-2.5 max-h-[380px] overflow-y-auto divide-y divide-slate-100">
              <!-- Dynamically populated -->
            </div>
          </div>

          <!-- Card 2: สัญลักษณ์สี (Legend matching Screenshot 1) -->
          <div class="card-3d p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-3">
            <div class="font-extrabold text-xs text-slate-800 flex items-center gap-2 pb-2 border-b border-slate-100">
              <i data-lucide="pin" class="w-4 h-4 text-rose-500"></i>
              <span>สัญลักษณ์สี</span>
            </div>
            <div class="space-y-2 text-xs">
              <div class="flex items-center gap-2.5 text-slate-700">
                <span class="w-3 h-3 rounded-full bg-blue-600 shrink-0"></span>
                <span class="font-bold">ปฏิทินปฏิบัติงาน</span>
              </div>
              <div class="flex items-center gap-2.5 text-slate-700">
                <span class="w-3 h-3 rounded-full bg-emerald-600 shrink-0"></span>
                <span class="font-bold">ปฏิทินวิชาการ</span>
              </div>
              <div class="flex items-center gap-2.5 text-slate-700">
                <span class="w-3 h-3 rounded-full bg-purple-600 shrink-0"></span>
                <span class="font-bold">การประชุม</span>
              </div>
              <div class="flex items-center gap-2.5 text-slate-700">
                <span class="w-3 h-3 rounded-full bg-amber-500 shrink-0"></span>
                <span class="font-bold">การนัดหมาย</span>
              </div>
              <div class="flex items-center gap-2.5 text-slate-700">
                <span class="w-3 h-3 rounded-full bg-rose-600 shrink-0"></span>
                <span class="font-bold">ปฏิทินวันหยุด</span>
              </div>
            </div>
          </div>

          <!-- Card 3: ระบบการแจ้งเตือนล่วงหน้า (Advance Reminders Info) -->
          <div class="card-3d p-4 rounded-2xl bg-gradient-to-br from-indigo-50 to-blue-50 border border-indigo-200 shadow-sm space-y-2.5 text-xs">
            <div class="flex items-center justify-between">
              <span class="font-extrabold text-indigo-950 flex items-center gap-1.5">
                <i data-lucide="bell-ring" class="w-4 h-4 text-indigo-600"></i> แจ้งเตือนล่วงหน้า (Advance Reminders)
              </span>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300">
                เปิดระบบ
              </span>
            </div>
            <p class="text-[11px] text-slate-600 leading-relaxed">
              เมื่อเพิ่มกิจกรรม ระบบจะไม่เด้งเตือนทันที แต่จะตั้งเวลาแจ้งเตือนล่วงหน้า (เช่น 1-7 วัน หรือในวันงาน) และแจ้งเตือนผ่านกระดิ่งในระบบ + LINE เมื่อถึงกำหนด
            </p>
            <button type="button" onclick="checkAndTriggerDueReminders(true)" class="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl text-xs transition flex items-center justify-center gap-1.5 shadow-xs cursor-pointer">
              <i data-lucide="refresh-cw" class="w-3.5 h-3.5"></i> ตรวจสอบกิจกรรมล่วงหน้าตอนนี้
            </button>
          </div>
        </div>
      </div>
    </section>`;

if (content.includes(oldTabSection)) {
  content = content.replace(oldTabSection, newTabSection);
  console.log('✅ 1. Replaced tab-academic-calendar HTML layout with Screenshot 1 Grid & Sidebar');
} else {
  console.warn('⚠️ 1. Could not find oldTabSection');
}

// 2. Upgrade #modalAddCalendarEvent HTML to match Screenshot 2
const oldModalCalEvent = `  <!-- MODAL: ADD/EDIT ACADEMIC CALENDAR EVENT -->
  <div id="modalAddCalendarEvent" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 hidden flex items-center justify-center p-3 sm:p-4">
    <div class="card-3d max-w-md w-full p-5 sm:p-6 space-y-4 shadow-2xl rounded-2xl max-h-[92vh] overflow-y-auto">
      <div class="flex justify-between items-center pb-3 border-b border-slate-200">
        <h3 id="modalCalendarTitle" class="text-base font-black text-slate-900 flex items-center gap-2">
          <i data-lucide="calendar-plus" class="w-5 h-5 text-yellow-600"></i> เพิ่มกิจกรรมปฏิทินวิชาการ
        </h3>
        <button type="button" onclick="closeModal('modalAddCalendarEvent')" class="text-slate-400 hover:text-slate-600"><i data-lucide="x" class="w-5 h-5"></i></button>
      </div>
      <form id="formAddCalendarEvent" onsubmit="handleSaveCalendarEvent(event)" class="space-y-3 text-xs">
        <input type="hidden" id="editCalEventId" value="">

        <!-- Term & Academic Year Row -->
        <div class="grid grid-cols-2 gap-2 bg-blue-50/70 p-2.5 rounded-xl border border-blue-100">
          <div>
            <label class="block font-bold text-blue-900 mb-1">ภาคเรียน *</label>
            <select id="calTerm" class="w-full px-3 py-1.5 border border-blue-200 rounded-lg font-bold bg-white text-blue-950">
              <option value="2">ภาคเรียนที่ 2</option>
              <option value="1">ภาคเรียนที่ 1</option>
            </select>
          </div>
          <div>
            <label class="block font-bold text-blue-900 mb-1">ปีการศึกษา *</label>
            <select id="calYear" class="w-full px-3 py-1.5 border border-blue-200 rounded-lg font-bold bg-white text-blue-950">
              <option value="2569">2569</option>
              <option value="2568">2568</option>
              <option value="2570">2570</option>
            </select>
          </div>
        </div>

        <div>
          <label class="block font-bold text-slate-700 mb-1">ชื่อกิจกรรมวิชาการ *</label>
          <input type="text" id="calTitle" required placeholder="เช่น ประชุมเตรียมความพร้อมก่อนเปิดเรียนภาคเรียนที่ 2" class="w-full px-3 py-2 border rounded-xl font-bold">
        </div>
        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="block font-bold text-slate-700 mb-1">วันที่จัดกิจกรรม *</label>
            <input type="date" id="calDate" required class="w-full px-3 py-2 border rounded-xl font-bold">
          </div>
          <div>
            <label class="block font-bold text-slate-700 mb-1">เวลา</label>
            <input type="text" id="calTime" placeholder="เช่น 09.00 หรือ 08:30 - 15:30" class="w-full px-3 py-2 border rounded-xl font-bold">
          </div>
        </div>
        <div>
          <label class="block font-bold text-slate-700 mb-1">สถานที่จัดกิจกรรม</label>
          <input type="text" id="calLocation" placeholder="เช่น ห้องประชุมหลาบมาลา" class="w-full px-3 py-2 border rounded-xl font-bold">
        </div>
        <div class="grid grid-cols-2 gap-2">
          <div>
            <label class="block font-bold text-slate-700 mb-1">ผู้รับผิดชอบ</label>
            <input type="text" id="calOwner" placeholder="เช่น ครูและบุคลากรทางการศึกษา" class="w-full px-3 py-2 border rounded-xl font-bold">
          </div>
          <div>
            <label class="block font-bold text-slate-700 mb-1">ระดับความสำคัญ</label>
            <select id="calPriority" class="w-full px-3 py-2 border rounded-xl font-bold bg-white">
              <option value="normal">ปกติ (ทั่วไป)</option>
              <option value="medium">ปานกลาง</option>
              <option value="high">สำคัญมาก</option>
              <option value="urgent">ด่วนที่สุด</option>
            </select>
          </div>
        </div>
        <div class="flex items-center gap-2 pt-1">
          <input type="checkbox" id="calNotifyLine" checked class="w-4 h-4 rounded text-emerald-600">
          <label for="calNotifyLine" class="font-bold text-slate-700">ส่งแจ้งเตือนเข้า LINE กลุ่มเมื่อถึงกำหนดเวลา</label>
        </div>
        <div class="pt-2 flex gap-2">
          <button type="submit" id="btnSaveCalEvent" class="flex-1 btn-ega-primary py-2.5 font-bold">บันทึกกิจกรรม</button>
          <button type="button" onclick="closeModal('modalAddCalendarEvent')" class="px-4 py-2.5 border rounded-xl text-slate-600 font-bold">ยกเลิก</button>
        </div>
      </form>
    </div>
  </div>`;

const newModalCalEvent = `  <!-- MODAL: ADD/EDIT ACADEMIC CALENDAR EVENT (Matching Screenshot 2) -->
  <div id="modalAddCalendarEvent" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 hidden flex items-center justify-center p-3 sm:p-4">
    <div class="card-3d max-w-md w-full p-6 space-y-4 shadow-2xl rounded-2xl max-h-[92vh] overflow-y-auto bg-white fade-in">
      <div class="flex justify-between items-center pb-2 border-b border-slate-100">
        <h3 id="modalCalendarTitle" class="text-base font-black text-slate-900 flex items-center gap-2">
          เพิ่มกิจกรรมใหม่
        </h3>
        <button type="button" onclick="closeModal('modalAddCalendarEvent')" class="text-slate-400 hover:text-slate-600 p-1 rounded-lg">
          <i data-lucide="x" class="w-5 h-5"></i>
        </button>
      </div>

      <form id="formAddCalendarEvent" onsubmit="handleSaveCalendarEvent(event)" class="space-y-3.5 text-xs">
        <input type="hidden" id="editCalEventId" value="">

        <!-- หัวข้อกิจกรรม (Matching Screenshot 2) -->
        <div>
          <label class="block font-bold text-slate-700 mb-1">หัวข้อกิจกรรม *</label>
          <input type="text" id="calTitle" required placeholder="ระบุชื่อกิจกรรม" class="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-sm font-semibold focus:ring-2 focus:ring-blue-500 bg-white">
        </div>

        <!-- วันที่เริ่ม & วันที่สิ้นสุด (Matching Screenshot 2) -->
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-bold text-slate-700 mb-1">วันที่เริ่ม *</label>
            <input type="date" id="calDate" required onchange="handleCalStartDateChange(this.value)" class="w-full px-3 py-2 border border-slate-300 rounded-xl font-bold bg-white text-xs">
          </div>
          <div>
            <label class="block font-bold text-slate-700 mb-1">วันที่สิ้นสุด</label>
            <input type="date" id="calEndDate" class="w-full px-3 py-2 border border-slate-300 rounded-xl font-bold bg-white text-xs">
          </div>
        </div>

        <!-- ประเภทปฏิทิน (Matching Screenshot 2) -->
        <div>
          <label class="block font-bold text-slate-700 mb-1">ประเภทปฏิทิน *</label>
          <select id="calCategory" class="w-full px-3.5 py-2.5 border border-slate-300 rounded-xl text-xs font-bold bg-white">
            <option value="work">ปฏิทินปฏิบัติงานโรงเรียน</option>
            <option value="academic">ปฏิทินวิชาการ</option>
            <option value="meeting">การประชุม</option>
            <option value="appointment">การนัดหมาย</option>
            <option value="holiday">ปฏิทินวันหยุด</option>
          </select>
        </div>

        <!-- เวลา และ สถานที่ -->
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-bold text-slate-700 mb-1">เวลา (ถ้ามี)</label>
            <input type="text" id="calTime" placeholder="เช่น 08:30 - 15:30 น." class="w-full px-3 py-2 border border-slate-300 rounded-xl font-medium bg-white text-xs">
          </div>
          <div>
            <label class="block font-bold text-slate-700 mb-1">สถานที่</label>
            <input type="text" id="calLocation" placeholder="เช่น ห้องประชุมหลาบมาลา" class="w-full px-3 py-2 border border-slate-300 rounded-xl font-medium bg-white text-xs">
          </div>
        </div>

        <!-- ผู้รับผิดชอบ & ภาคเรียน -->
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block font-bold text-slate-700 mb-1">ผู้รับผิดชอบ</label>
            <input type="text" id="calOwner" placeholder="เช่น ครูทุกคน / กลุ่มวิชาการ" class="w-full px-3 py-2 border border-slate-300 rounded-xl font-medium bg-white text-xs">
          </div>
          <div>
            <label class="block font-bold text-slate-700 mb-1">ภาคเรียน / ปีการศึกษา</label>
            <div class="grid grid-cols-2 gap-1.5">
              <select id="calTerm" class="px-2 py-2 border border-slate-300 rounded-xl text-xs font-bold bg-white">
                <option value="2">ภาค 2</option>
                <option value="1">ภาค 1</option>
              </select>
              <select id="calYear" class="px-2 py-2 border border-slate-300 rounded-xl text-xs font-bold bg-white">
                <option value="2569" selected>2569</option>
                <option value="2568">2568</option>
                <option value="2570">2570</option>
              </select>
            </div>
          </div>
        </div>

        <!-- ⭐ ส่วนสำคัญที่ลูกค้าขอ: การตั้งค่าแจ้งเตือนล่วงหน้า (Advance Reminders) -->
        <div class="p-3.5 bg-gradient-to-br from-amber-50 to-orange-50/60 rounded-2xl border border-amber-200 space-y-2.5">
          <div class="flex items-center justify-between">
            <span class="font-extrabold text-amber-950 flex items-center gap-1.5 text-xs">
              <i data-lucide="bell" class="w-4 h-4 text-amber-600"></i> ตั้งค่าแจ้งเตือนล่วงหน้า (ไม่เด้งเตือนทันที)
            </span>
            <span class="text-[10px] text-amber-800 font-bold bg-amber-200/70 px-2 py-0.5 rounded-full">ตั้งเวลา</span>
          </div>

          <div>
            <label class="block text-[11px] font-bold text-slate-700 mb-1">แจ้งเตือนล่วงหน้าเมื่อใด?</label>
            <select id="calReminderTiming" class="w-full px-3 py-2 border border-amber-300 rounded-xl text-xs font-bold bg-white text-slate-800">
              <option value="none">ไม่ต้องแจ้งเตือน</option>
              <option value="same_day">ในวันที่มีกิจกรรม (เวลา 07.00 น.)</option>
              <option value="1_day" selected>ล่วงหน้า 1 วัน (เวลา 08.00 น.) [แนะนำ]</option>
              <option value="3_days">ล่วงหน้า 3 วัน</option>
              <option value="7_days">ล่วงหน้า 7 วัน (1 สัปดาห์)</option>
              <option value="both_1_and_day">ทั้งล่วงหน้า 1 วัน และในวันที่มีกิจกรรม</option>
            </select>
          </div>

          <div class="space-y-1.5 pt-1 text-[11px]">
            <label class="flex items-center gap-2 text-slate-700 font-semibold cursor-pointer">
              <input type="checkbox" id="calNotifyInApp" checked class="w-4 h-4 rounded text-blue-600">
              <span>แจ้งเตือนบนระบบ MIS (แบนเนอร์ & กระดิ่งแจ้งเตือน)</span>
            </label>
            <label class="flex items-center gap-2 text-slate-700 font-semibold cursor-pointer">
              <input type="checkbox" id="calNotifyLine" checked class="w-4 h-4 rounded text-emerald-600">
              <span>ส่งแจ้งเตือนเข้ากลุ่ม LINE อัตโนมัติเมื่อถึงกำหนด</span>
            </label>
          </div>
          <p class="text-[10px] text-amber-700 italic">* ระบบจะบันทึกกำหนดเวลาไว้และแจ้งเตือนเมื่อถึงกำหนดเวลาล่วงหน้า จะไม่เด้งเตือนทันทีขณะกดบันทึก</p>
        </div>

        <!-- Buttons matching Screenshot 2: "ยกเลิก" and "บันทึกข้อมูล" -->
        <div class="pt-2 flex items-center justify-end gap-2.5">
          <button type="button" onclick="closeModal('modalAddCalendarEvent')" class="px-5 py-2.5 border border-slate-300 rounded-xl text-slate-600 hover:text-slate-800 font-bold transition cursor-pointer">
            ยกเลิก
          </button>
          <button type="submit" id="btnSaveCalEvent" class="btn-ega-primary py-2.5 px-6 font-bold shadow-md cursor-pointer">
            บันทึกข้อมูล
          </button>
        </div>
      </form>
    </div>
  </div>`;

if (content.includes(oldModalCalEvent)) {
  content = content.replace(oldModalCalEvent, newModalCalEvent);
  console.log('✅ 2. Replaced modalAddCalendarEvent HTML to match Screenshot 2 with Advance Reminders');
} else {
  console.warn('⚠️ 2. Could not find oldModalCalEvent');
}

// 3. Replace Calendar JS Functions
const oldCalJsStart = `    function renderAcademicCalendarList() {`;
const oldCalJsEnd = `    function openModalLineConfig() {`;

const idxStart = content.indexOf(oldCalJsStart);
const idxEnd = content.indexOf(oldCalJsEnd);

if (idxStart !== -1 && idxEnd !== -1) {
  const oldCalJsCode = content.substring(idxStart, idxEnd);
  
  const newCalJsCode = `    // Calendar State for Month View (Default to October 2026 / 2569 matching screenshots)
    state.calViewYear = 2026;
    state.calViewMonth = 9; // 0-indexed: 9 = October
    state.calFilterCategory = 'all';
    state.calViewMode = 'grid'; // 'grid' or 'list'

    // Default Academic Events if empty
    const DEFAULT_ACADEMIC_EVENTS_2569 = [
      {
        id: 'CAL-6901',
        title: 'ประชุมเตรียมความพร้อมก่อนเปิดเรียนภาคเรียนที่ 2',
        date: '2026-10-01',
        endDate: '2026-10-01',
        category: 'meeting',
        time: '09:00 - 12:00 น.',
        location: 'ห้องประชุมหลาบมาลา',
        owner: 'ฝ่ายบริหารและวิชาการ',
        priority: 'high',
        term: '2',
        academicYear: '2569',
        reminderTiming: '1_day',
        notifyInApp: true,
        notifyLine: true,
        notified: true
      },
      {
        id: 'CAL-6902',
        title: 'เปิดเรียนวันแรก ภาคเรียนที่ 2/2569',
        date: '2026-10-05',
        endDate: '2026-10-05',
        category: 'work',
        time: '08:00 - 16:00 น.',
        location: 'โรงเรียนดงสวรรค์วิทยา',
        owner: 'คณะครูและบุคลากรทุกคน',
        priority: 'urgent',
        term: '2',
        academicYear: '2569',
        reminderTiming: '1_day',
        notifyInApp: true,
        notifyLine: true,
        notified: true
      },
      {
        id: 'CAL-6903',
        title: 'วันนวมินทรมหาราช (วันหยุดราชการ)',
        date: '2026-10-13',
        endDate: '2026-10-13',
        category: 'holiday',
        time: 'ตลอดวัน',
        location: 'วันหยุดราชการ',
        owner: 'งานบริหารทั่วไป',
        priority: 'normal',
        term: '2',
        academicYear: '2569',
        reminderTiming: '1_day',
        notifyInApp: true,
        notifyLine: false,
        notified: true
      },
      {
        id: 'CAL-6904',
        title: 'กำหนดส่งแผนการจัดการเรียนรู้ ภาคเรียนที่ 2',
        date: '2026-10-15',
        endDate: '2026-10-15',
        category: 'academic',
        time: 'ภายใน 16:30 น.',
        location: 'กลุ่มบริหารวิชาการ (ระบบ MIS)',
        owner: 'ครูผู้สอนทุกคน',
        priority: 'urgent',
        term: '2',
        academicYear: '2569',
        reminderTiming: '3_days',
        notifyInApp: true,
        notifyLine: true,
        notified: true
      },
      {
        id: 'CAL-6905',
        title: 'นิเทศการจัดการเรียนรู้เชิงรุก (Active Learning) ครั้งที่ 1',
        date: '2026-10-20',
        endDate: '2026-10-22',
        category: 'appointment',
        time: '09:00 - 15:30 น.',
        location: 'ห้องเรียน ม.1 - ม.3',
        owner: 'คณะกรรมการนิเทศภายใน',
        priority: 'high',
        term: '2',
        academicYear: '2569',
        reminderTiming: '1_day',
        notifyInApp: true,
        notifyLine: true,
        notified: true
      },
      {
        id: 'CAL-6906',
        title: 'วันปิยมหาราช (วันหยุดราชการ)',
        date: '2026-10-23',
        endDate: '2026-10-23',
        category: 'holiday',
        time: 'ตลอดวัน',
        location: 'วันหยุดราชการ',
        owner: 'งานบริหารทั่วไป',
        priority: 'normal',
        term: '2',
        academicYear: '2569',
        reminderTiming: '1_day',
        notifyInApp: true,
        notifyLine: false,
        notified: true
      },
      {
        id: 'CAL-6907',
        title: 'ประชุมคณะกรรมการสถานศึกษาขั้นพื้นฐาน',
        date: '2026-10-28',
        endDate: '2026-10-28',
        category: 'meeting',
        time: '13:30 - 16:30 น.',
        location: 'ห้องประชุมหลาบมาลา',
        owner: 'คณะกรรมการสถานศึกษา',
        priority: 'high',
        term: '2',
        academicYear: '2569',
        reminderTiming: '3_days',
        notifyInApp: true,
        notifyLine: true,
        notified: false
      },
      {
        id: 'CAL-6908',
        title: 'สอบวัดผลกลางภาคเรียนที่ 2/2569',
        date: '2026-11-05',
        endDate: '2026-11-06',
        category: 'academic',
        time: '08:30 - 15:30 น.',
        location: 'อาคารเรียน 1-2',
        owner: 'งานวัดและประเมินผล',
        priority: 'urgent',
        term: '2',
        academicYear: '2569',
        reminderTiming: '7_days',
        notifyInApp: true,
        notifyLine: true,
        notified: false
      }
    ];

    function ensureCalendarSeedEvents() {
      initExtendedState();
      if (!Array.isArray(state.ext.academicCalendar) || state.ext.academicCalendar.length === 0) {
        state.ext.academicCalendar = JSON.parse(JSON.stringify(DEFAULT_ACADEMIC_EVENTS_2569));
        saveExtendedState();
      }
    }

    function getCategoryBadgeStyle(cat) {
      switch (cat) {
        case 'work':
        case 'ปฏิทินปฏิบัติงานโรงเรียน':
        case 'ปฏิทินปฏิบัติงาน':
          return {
            name: 'ปฏิทินปฏิบัติงาน',
            badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
            dotClass: 'bg-blue-600',
            colorHex: '#2563eb'
          };
        case 'academic':
        case 'ปฏิทินวิชาการ':
          return {
            name: 'ปฏิทินวิชาการ',
            badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
            dotClass: 'bg-emerald-600',
            colorHex: '#059669'
          };
        case 'meeting':
        case 'การประชุม':
          return {
            name: 'การประชุม',
            badgeClass: 'bg-purple-50 text-purple-700 border-purple-200',
            dotClass: 'bg-purple-600',
            colorHex: '#9333ea'
          };
        case 'appointment':
        case 'การนัดหมาย':
          return {
            name: 'การนัดหมาย',
            badgeClass: 'bg-amber-50 text-amber-800 border-amber-200',
            dotClass: 'bg-amber-500',
            colorHex: '#f59e0b'
          };
        case 'holiday':
        case 'ปฏิทินวันหยุด':
          return {
            name: 'ปฏิทินวันหยุด',
            badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
            dotClass: 'bg-rose-600',
            colorHex: '#e11d48'
          };
        default:
          return {
            name: 'ปฏิทินปฏิบัติงาน',
            badgeClass: 'bg-blue-50 text-blue-700 border-blue-200',
            dotClass: 'bg-blue-600',
            colorHex: '#2563eb'
          };
      }
    }

    function changeCalMonth(delta) {
      if (state.calViewMonth === undefined) state.calViewMonth = 9;
      if (!state.calViewYear) state.calViewYear = 2026;

      state.calViewMonth += delta;
      if (state.calViewMonth < 0) {
        state.calViewMonth = 11;
        state.calViewYear -= 1;
      } else if (state.calViewMonth > 11) {
        state.calViewMonth = 0;
        state.calViewYear += 1;
      }
      renderAcademicCalendarMonthGrid();
      checkAndTriggerDueReminders();
    }

    function jumpToCurrentCalMonth() {
      const now = new Date();
      state.calViewYear = now.getFullYear();
      state.calViewMonth = now.getMonth();
      renderAcademicCalendarMonthGrid();
      checkAndTriggerDueReminders();
    }

    function filterCalCategory(catKey) {
      state.calFilterCategory = catKey;
      const cats = ['all', 'work', 'academic', 'meeting', 'appointment', 'holiday'];
      cats.forEach(c => {
        const btn = document.getElementById(\`btnCalCat_\${c}\`);
        if (btn) {
          if (c === catKey) {
            btn.className = 'px-3.5 py-1.5 rounded-full font-extrabold bg-slate-900 text-white transition shrink-0 cursor-pointer shadow-xs';
          } else {
            btn.className = 'px-3.5 py-1.5 rounded-full font-bold bg-slate-100 hover:bg-slate-200 text-slate-700 transition shrink-0 flex items-center gap-1.5 cursor-pointer';
          }
        }
      });
      renderAcademicCalendarMonthGrid();
    }

    function toggleCalendarViewMode() {
      const grid = document.getElementById('calMonthGridWrapper');
      const list = document.getElementById('calListViewContainer');
      const text = document.getElementById('btnCalViewModeText');

      if (grid && list) {
        if (grid.classList.contains('hidden')) {
          grid.classList.remove('hidden');
          list.classList.add('hidden');
          if (text) text.textContent = 'มุมมองรายการ';
        } else {
          grid.classList.add('hidden');
          list.classList.remove('hidden');
          if (text) text.textContent = 'มุมมองตารางปฏิทิน';
          renderAcademicCalendarList();
        }
      }
      if (window.lucide) lucide.createIcons();
    }

    function renderAcademicCalendarMonthGrid() {
      ensureCalendarSeedEvents();
      const container = document.getElementById('calMonthDaysGrid');
      if (!container) return;

      const curYear = state.calViewYear || 2026;
      const curMonth = (state.calViewMonth !== undefined) ? state.calViewMonth : 9;
      const selectedCat = state.calFilterCategory || 'all';

      const thaiMonths = ['มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน', 'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'];
      const thaiYear = curYear + 543;

      const titleEl = document.getElementById('calCurrentMonthYearText');
      if (titleEl) titleEl.textContent = \`\${thaiMonths[curMonth]} \${thaiYear}\`;

      const sidebarTitleEl = document.getElementById('calSidebarMonthTitle');
      if (sidebarTitleEl) sidebarTitleEl.textContent = \`กิจกรรมเดือน \${thaiMonths[curMonth]} \${thaiYear}\`;

      const termBadge = document.getElementById('calTermBadgeInMonth');
      if (termBadge) {
        const term = (curMonth >= 4 && curMonth <= 9) ? '1' : '2';
        termBadge.textContent = \`ภาคเรียนที่ \${term}/\${thaiYear}\`;
      }

      const firstDay = new Date(curYear, curMonth, 1);
      const lastDay = new Date(curYear, curMonth + 1, 0);
      const totalDays = lastDay.getDate();

      // Monday is 0, Sunday is 6
      const startCol = (firstDay.getDay() + 6) % 7;
      const prevMonthLastDay = new Date(curYear, curMonth, 0).getDate();

      const events = state.ext.academicCalendar || [];
      const today = new Date();
      const isCurrentMonth = (today.getFullYear() === curYear && today.getMonth() === curMonth);
      const todayDate = today.getDate();

      let html = '';

      // Previous month trailing days
      for (let i = startCol - 1; i >= 0; i--) {
        const dayNum = prevMonthLastDay - i;
        html += \`
          <div class="min-h-[90px] sm:min-h-[105px] p-1.5 sm:p-2 bg-slate-50/50 text-slate-300 border-b border-r border-slate-100 flex flex-col justify-between">
            <span class="text-xs font-semibold">\${dayNum}</span>
          </div>
        \`;
      }

      const monthEventsList = [];

      for (let d = 1; d <= totalDays; d++) {
        const dateStr = \`\${curYear}-\${String(curMonth + 1).padStart(2, '0')}-\${String(d).padStart(2, '0')}\`;
        const isToday = isCurrentMonth && (d === todayDate);

        const dayEvents = events.filter(ev => {
          if (!ev.date) return false;
          const startDate = ev.date;
          const endDate = ev.endDate || ev.date;
          const inRange = (dateStr >= startDate && dateStr <= endDate);
          if (!inRange) return false;

          if (selectedCat !== 'all' && ev.category !== selectedCat) return false;
          return true;
        });

        if (dayEvents.length > 0) {
          dayEvents.forEach(ev => {
            if (!monthEventsList.some(x => x.id === ev.id)) {
              monthEventsList.push(ev);
            }
          });
        }

        html += \`
          <div onclick="openModalAddCalendarEventWithDate('\${dateStr}')" class="min-h-[90px] sm:min-h-[105px] p-1.5 sm:p-2 border-b border-r border-slate-100 hover:bg-blue-50/40 transition cursor-pointer flex flex-col justify-between group \${isToday ? 'bg-blue-50/70 ring-2 ring-blue-500 ring-inset' : 'bg-white'}">
            <div class="flex items-center justify-between">
              <span class="text-xs sm:text-sm font-extrabold \${isToday ? 'w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs shadow-xs' : 'text-slate-800'}">
                \${d}
              </span>
              \${isToday ? '<span class="text-[9px] font-bold text-blue-700 bg-blue-100 px-1.5 py-0.2 rounded hidden sm:inline">วันนี้</span>' : ''}
              <button type="button" onclick="event.stopPropagation(); openModalAddCalendarEventWithDate('\${dateStr}')" class="opacity-0 group-hover:opacity-100 text-blue-600 hover:text-blue-800 p-0.5 transition" title="เพิ่มกิจกรรมในวันนี้">
                <i data-lucide="plus" class="w-3.5 h-3.5"></i>
              </button>
            </div>

            <!-- Badges -->
            <div class="space-y-1 mt-1 flex-1 overflow-hidden">
              \${dayEvents.slice(0, 3).map(ev => {
                const catStyle = getCategoryBadgeStyle(ev.category);
                return \`
                  <div onclick="event.stopPropagation(); openModalEditCalendarEvent('\${ev.id}')" class="px-1.5 py-0.5 rounded text-[10px] font-bold truncate flex items-center gap-1 border shadow-2xs hover:scale-[1.02] transition \${catStyle.badgeClass}" title="\${ev.title}">
                    <span class="w-1.5 h-1.5 rounded-full \${catStyle.dotClass} shrink-0"></span>
                    <span class="truncate">\${ev.title}</span>
                  </div>
                \`;
              }).join('')}
              \${dayEvents.length > 3 ? \`<div class="text-[9px] font-bold text-slate-500 pl-1">+อีก \${dayEvents.length - 3} กิจกรรม</div>\` : ''}
            </div>
          </div>
        \`;
      }

      // Remaining cells to fill row
      const totalRendered = startCol + totalDays;
      const remaining = (7 - (totalRendered % 7)) % 7;
      for (let n = 1; n <= remaining; n++) {
        html += \`
          <div class="min-h-[90px] sm:min-h-[105px] p-1.5 sm:p-2 bg-slate-50/50 text-slate-300 border-b border-r border-slate-100 flex flex-col justify-between">
            <span class="text-xs font-semibold">\${n}</span>
          </div>
        \`;
      }

      container.innerHTML = html;

      // Render Sidebar Month Events List
      renderSidebarMonthEvents(monthEventsList);

      if (window.lucide) lucide.createIcons();
    }

    function renderSidebarMonthEvents(eventsList) {
      const container = document.getElementById('calSidebarEventsList');
      const badge = document.getElementById('calSidebarEventCountBadge');
      if (!container) return;

      if (badge) badge.textContent = \`\${eventsList.length} กิจกรรม\`;

      if (eventsList.length === 0) {
        container.innerHTML = \`
          <div class="py-8 text-center text-slate-400 space-y-2">
            <i data-lucide="calendar-check" class="w-8 h-8 mx-auto text-slate-300"></i>
            <div class="text-xs font-bold text-slate-500">ไม่มีกิจกรรมในเดือนนี้</div>
            <p class="text-[11px] text-slate-400">คุณครูสามารถคลิกที่ช่องวันที่เพื่อเพิ่มกิจกรรมได้</p>
          </div>
        \`;
        if (window.lucide) lucide.createIcons();
        return;
      }

      // Sort by date
      eventsList.sort((a, b) => (a.date || '').localeCompare(b.date || ''));

      container.innerHTML = eventsList.map(item => {
        const catStyle = getCategoryBadgeStyle(item.category);
        const dObj = new Date(item.date);
        const dayNum = dObj.getDate();
        const monthShort = dObj.toLocaleDateString('th-TH', { month: 'short' });

        return \`
          <div class="pt-2.5 first:pt-0 space-y-1.5">
            <div class="flex items-start justify-between gap-2">
              <div class="flex items-start gap-2.5 min-w-0">
                <div class="w-9 h-9 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 flex flex-col items-center justify-center font-bold shrink-0">
                  <span class="text-[9px] uppercase font-bold text-slate-500 leading-none">\${monthShort}</span>
                  <span class="text-sm font-black text-slate-900 leading-none mt-0.5">\${dayNum}</span>
                </div>
                <div class="min-w-0">
                  <h4 class="font-extrabold text-xs text-slate-900 leading-snug line-clamp-2 hover:text-blue-700 cursor-pointer" onclick="openModalEditCalendarEvent('\${item.id}')">\${item.title}</h4>
                  <div class="flex items-center gap-1.5 flex-wrap mt-0.5">
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border \${catStyle.badgeClass}">\${catStyle.name}</span>
                    \${item.time ? \`<span class="text-[10px] text-slate-500 font-mono">⏰ \${item.time}</span>\` : ''}
                  </div>
                </div>
              </div>
              <div class="flex items-center gap-1 shrink-0">
                <button type="button" onclick="sendLineAlertForCalendarEvent('\${item.id}')" title="ยิงแจ้งเตือน LINE ทันที" class="p-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 transition cursor-pointer">
                  <i data-lucide="send" class="w-3 h-3"></i>
                </button>
                <button type="button" onclick="openModalEditCalendarEvent('\${item.id}')" title="แก้ไข" class="p-1 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 transition cursor-pointer">
                  <i data-lucide="edit" class="w-3 h-3"></i>
                </button>
                <button type="button" onclick="deleteCalendarEvent('\${item.id}')" title="ลบ" class="p-1 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 transition cursor-pointer">
                  <i data-lucide="trash-2" class="w-3 h-3"></i>
                </button>
              </div>
            </div>
            \${item.location ? \`<div class="text-[10px] text-slate-500 pl-11">📍 \${item.location} \${item.owner ? '• ' + item.owner : ''}</div>\` : ''}
          </div>
        \`;
      }).join('');

      if (window.lucide) lucide.createIcons();
    }

    function checkAndTriggerDueReminders(isManual = false) {
      ensureCalendarSeedEvents();
      const events = state.ext.academicCalendar || [];
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const upcomingSoon = [];
      const upcomingDue = [];

      events.forEach(ev => {
        if (!ev.date) return;
        const evDate = new Date(ev.date);
        evDate.setHours(0, 0, 0, 0);

        const diffTime = evDate.getTime() - today.getTime();
        const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

        if (diffDays >= 0 && diffDays <= 7) {
          upcomingSoon.push({ ...ev, diffDays });

          let isDue = false;
          if (ev.reminderTiming === 'same_day' && diffDays === 0) isDue = true;
          else if (ev.reminderTiming === '1_day' && diffDays <= 1) isDue = true;
          else if (ev.reminderTiming === '3_days' && diffDays <= 3) isDue = true;
          else if (ev.reminderTiming === '7_days' && diffDays <= 7) isDue = true;
          else if (ev.reminderTiming === 'both_1_and_day' && (diffDays === 0 || diffDays === 1)) isDue = true;

          if (isDue && !ev.notified) {
            upcomingDue.push({ ...ev, diffDays });
          }
        }
      });

      renderUpcomingAlertBanner(upcomingSoon, upcomingDue);

      if (isManual) {
        if (upcomingSoon.length > 0) {
          showToast(\`🔔 ตรวจพบกิจกรรมที่กำลังจะมาถึงใน 7 วันข้างหน้า \${upcomingSoon.length} รายการ\`);
        } else {
          showToast('✅ ไม่มีกิจกรรมเร่งด่วนใน 7 วันข้างหน้า');
        }
      }
    }

    function renderUpcomingAlertBanner(upcomingSoon, upcomingDue) {
      const banner = document.getElementById('calUpcomingAlertBanner');
      if (!banner) return;

      if (upcomingSoon.length === 0) {
        banner.innerHTML = \`
          <div class="flex items-center gap-3">
            <div class="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold shrink-0">
              <i data-lucide="calendar-check-2" class="w-5 h-5"></i>
            </div>
            <div>
              <div class="font-extrabold text-xs sm:text-sm text-slate-800">ไม่มีกิจกรรมเร่งด่วนใน 7 วันข้างหน้า</div>
              <div class="text-[11px] text-slate-500">ระบบจะคอยตรวจจับกิจกรรมล่วงหน้าและแจ้งเตือนตามที่คุณครูกำหนดไว้</div>
            </div>
          </div>
          <div class="text-right">
            <span class="text-[10px] text-emerald-800 font-bold bg-emerald-100 px-2.5 py-1 rounded-full border border-emerald-200">
              สถานะ: ปกติ
            </span>
          </div>
        \`;
      } else {
        const itemsSummary = upcomingSoon.map(x => {
          const timingLabel = x.diffDays === 0 ? 'วันนี้!' : (x.diffDays === 1 ? 'พรุ่งนี้' : 'อีก ' + x.diffDays + ' วัน');
          return '<strong>' + x.title + '</strong> (' + timingLabel + ')';
        }).join(' • ');

        banner.innerHTML = \`
          <div class="flex items-center gap-3 min-w-0">
            <div class="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center font-bold shadow-xs shrink-0">
              <i data-lucide="bell" class="w-5 h-5"></i>
            </div>
            <div class="min-w-0">
              <div class="font-extrabold text-xs sm:text-sm text-amber-950 flex items-center gap-2 flex-wrap">
                <span>🔔 กิจกรรมที่กำลังจะมาถึงใน 7 วันข้างหน้า (\${upcomingSoon.length} รายการ)</span>
                \${upcomingDue.length > 0 ? \`<span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500 text-white animate-pulse">ถึงกำหนดแจ้งเตือน \${upcomingDue.length}</span>\` : ''}
              </div>
              <div class="text-[11px] text-amber-900 mt-0.5 truncate max-w-xl">
                \${itemsSummary}
              </div>
            </div>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button type="button" onclick="sendLineAlertForUpcomingBatch()" class="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs flex items-center gap-1.5 shadow-sm transition cursor-pointer">
              <i data-lucide="send" class="w-3.5 h-3.5"></i> ยิงแจ้งเตือน LINE กิจกรรมล่วงหน้า
            </button>
          </div>
        \`;
      }
      if (window.lucide) lucide.createIcons();
    }

    function sendLineAlertForUpcomingBatch() {
      const events = state.ext.academicCalendar || [];
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const upcomingSoon = events.filter(ev => {
        if (!ev.date) return false;
        const evDate = new Date(ev.date);
        evDate.setHours(0, 0, 0, 0);
        const diff = Math.round((evDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
        return diff >= 0 && diff <= 7;
      });

      if (upcomingSoon.length === 0) {
        showToast('ไม่มีกิจกรรมใน 7 วันข้างหน้าที่จะแจ้งเตือน');
        return;
      }

      upcomingSoon.forEach(ev => {
        sendLineAlertForCalendarEvent(ev.id);
        ev.notified = true;
      });
      saveExtendedState();
      checkAndTriggerDueReminders();
      showToast(\`🚀 ยิงแจ้งเตือน LINE สำหรับกิจกรรมล่วงหน้า \${upcomingSoon.length} รายการเรียบร้อยแล้ว\`);
    }

    function renderAcademicCalendarList() {
      ensureCalendarSeedEvents();
      const container = document.getElementById('calendarEventsList');
      if (!container) return;
      const list = state.ext.academicCalendar || [];

      // Sort by date ascending
      const filteredList = [...list].sort((a, b) => (a.date || '').localeCompare(b.date || ''));

      if (filteredList.length === 0) {
        container.innerHTML = \`
          <div class="p-8 text-center text-slate-400">
            <i data-lucide="calendar-x" class="w-10 h-10 mx-auto mb-2 text-slate-300"></i>
            <p class="font-bold text-slate-600 text-sm">ยังไม่มีกิจกรรมในปฏิทิน</p>
            <p class="text-xs text-slate-400 mt-1">คลิกที่ปุ่ม "+ เพิ่มกิจกรรมใหม่" ด้านบนเพื่อบันทึกกิจกรรม</p>
          </div>
        \`;
        if (window.lucide) lucide.createIcons();
        return;
      }

      container.innerHTML = filteredList.map(item => {
        const catStyle = getCategoryBadgeStyle(item.category);
        const dObj = new Date(item.date);
        const monthShort = dObj.toLocaleDateString('th-TH', { month: 'short' });
        const dayNum = dObj.getDate();

        return \`
          <div class="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50 p-3 rounded-xl transition border border-transparent hover:border-slate-200">
            <div class="flex items-start gap-3">
              <div class="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 text-slate-800 flex flex-col items-center justify-center font-bold flex-shrink-0 shadow-2xs">
                <span class="text-[10px] uppercase font-bold text-slate-500">\${monthShort}</span>
                <span class="text-base leading-none font-black text-slate-900 mt-0.5">\${dayNum}</span>
              </div>
              <div>
                <div class="font-bold text-slate-900 text-xs sm:text-sm flex items-center gap-2 flex-wrap">
                  <span>\${item.title}</span>
                  <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border \${catStyle.badgeClass}">\${catStyle.name}</span>
                  <span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-blue-50 text-blue-700 border border-blue-200">
                    ภาค \${item.term || '2'}/\${item.academicYear || '2569'}
                  </span>
                  \${item.reminderTiming && item.reminderTiming !== 'none' ? \`<span class="text-[10px] text-amber-700 font-bold bg-amber-50 border border-amber-200 px-1.5 py-0.5 rounded flex items-center gap-0.5"><i data-lucide="bell" class="w-3 h-3 text-amber-600"></i> แจ้งเตือน: \${item.reminderTiming}</span>\` : ''}
                </div>
                <div class="text-[11px] text-slate-500 mt-1 flex flex-wrap gap-x-3 gap-y-0.5">
                  <span>⏰ \${item.time || 'ไม่ระบุเวลา'}</span>
                  <span>📍 \${item.location || 'ในโรงเรียน'}</span>
                  <span>👤 \${item.owner || '-'}</span>
                </div>
              </div>
            </div>
            <div class="flex items-center gap-1.5 self-end sm:self-center">
              <button onclick="sendLineAlertForCalendarEvent('\${item.id}')" title="ยิงแจ้งเตือนเข้า LINE ทันที" class="px-2.5 py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold text-xs border border-emerald-200 transition flex items-center gap-1 cursor-pointer">
                <i data-lucide="send" class="w-3 h-3"></i> แจ้ง LINE
              </button>
              <button onclick="openModalEditCalendarEvent('\${item.id}')" title="แก้ไขกิจกรรม" class="p-1.5 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 transition cursor-pointer">
                <i data-lucide="edit" class="w-3.5 h-3.5"></i>
              </button>
              <button onclick="deleteCalendarEvent('\${item.id}')" title="ลบกิจกรรม" class="p-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 transition cursor-pointer">
                <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </div>
        \`;
      }).join('');
      if (window.lucide) lucide.createIcons();
    }

    function renderAcademicCalendarAll() {
      renderAcademicCalendarMonthGrid();
      renderAcademicCalendarList();
      checkAndTriggerDueReminders();
    }

    function handleCalStartDateChange(val) {
      const endEl = document.getElementById('calEndDate');
      if (endEl && (!endEl.value || endEl.value < val)) {
        endEl.value = val;
      }
    }

    function openModalAddCalendarEventWithDate(dateStr) {
      openModalAddCalendarEvent();
      if (dateStr) {
        const dateInput = document.getElementById('calDate');
        if (dateInput) dateInput.value = dateStr;
        const endInput = document.getElementById('calEndDate');
        if (endInput) endInput.value = dateStr;
      }
    }

    function openModalAddCalendarEvent() {
      const form = document.getElementById('formAddCalendarEvent');
      if (form) form.reset();

      const titleEl = document.getElementById('modalCalendarTitle');
      if (titleEl) titleEl.textContent = 'เพิ่มกิจกรรมใหม่';

      const editIdEl = document.getElementById('editCalEventId');
      if (editIdEl) editIdEl.value = '';

      const btnSave = document.getElementById('btnSaveCalEvent');
      if (btnSave) btnSave.textContent = 'บันทึกข้อมูล';

      const todayStr = new Date().toISOString().split('T')[0];
      const dateEl = document.getElementById('calDate');
      if (dateEl) dateEl.value = todayStr;
      const endEl = document.getElementById('calEndDate');
      if (endEl) endEl.value = todayStr;

      const catEl = document.getElementById('calCategory');
      if (catEl) {
        if (state.calFilterCategory && state.calFilterCategory !== 'all') {
          catEl.value = state.calFilterCategory;
        } else {
          catEl.value = 'work';
        }
      }

      const reminderSelect = document.getElementById('calReminderTiming');
      if (reminderSelect) reminderSelect.value = '1_day';

      const inAppCb = document.getElementById('calNotifyInApp');
      if (inAppCb) inAppCb.checked = true;

      const lineCb = document.getElementById('calNotifyLine');
      if (lineCb) lineCb.checked = true;

      openModal('modalAddCalendarEvent');
      if (window.lucide) lucide.createIcons();
    }

    function openModalEditCalendarEvent(id) {
      initExtendedState();
      const list = state.ext.academicCalendar || [];
      const item = list.find(x => x.id === id);
      if (!item) return;

      const titleEl = document.getElementById('modalCalendarTitle');
      if (titleEl) titleEl.textContent = \`แก้ไขกิจกรรม (\${item.title})\`;

      const editIdEl = document.getElementById('editCalEventId');
      if (editIdEl) editIdEl.value = item.id;

      const titleInput = document.getElementById('calTitle');
      if (titleInput) titleInput.value = item.title || '';

      const dateInput = document.getElementById('calDate');
      if (dateInput) dateInput.value = item.date || new Date().toISOString().split('T')[0];

      const endDateInput = document.getElementById('calEndDate');
      if (endDateInput) endDateInput.value = item.endDate || item.date || '';

      const catSelect = document.getElementById('calCategory');
      if (catSelect) catSelect.value = item.category || 'work';

      const timeInput = document.getElementById('calTime');
      if (timeInput) timeInput.value = item.time || '';

      const locInput = document.getElementById('calLocation');
      if (locInput) locInput.value = item.location || '';

      const ownerInput = document.getElementById('calOwner');
      if (ownerInput) ownerInput.value = item.owner || '';

      const termSelect = document.getElementById('calTerm');
      if (termSelect) termSelect.value = String(item.term || '2');

      const yearSelect = document.getElementById('calYear');
      if (yearSelect) yearSelect.value = String(item.academicYear || '2569');

      const reminderSelect = document.getElementById('calReminderTiming');
      if (reminderSelect) reminderSelect.value = item.reminderTiming || '1_day';

      const inAppCb = document.getElementById('calNotifyInApp');
      if (inAppCb) inAppCb.checked = (item.notifyInApp !== false);

      const lineCb = document.getElementById('calNotifyLine');
      if (lineCb) lineCb.checked = !!item.notifyLine;

      const btnSave = document.getElementById('btnSaveCalEvent');
      if (btnSave) btnSave.textContent = 'บันทึกการแก้ไข';

      openModal('modalAddCalendarEvent');
      if (window.lucide) lucide.createIcons();
    }

    function handleSaveCalendarEvent(e) {
      e.preventDefault();
      initExtendedState();
      const editId = document.getElementById('editCalEventId')?.value;
      const title = (document.getElementById('calTitle')?.value || '').trim();
      const date = document.getElementById('calDate')?.value || '';
      const endDate = document.getElementById('calEndDate')?.value || date;
      const category = document.getElementById('calCategory')?.value || 'work';
      const time = (document.getElementById('calTime')?.value || '').trim();
      const location = (document.getElementById('calLocation')?.value || '').trim();
      const owner = (document.getElementById('calOwner')?.value || '').trim();
      const term = document.getElementById('calTerm')?.value || state.term || '2';
      const academicYear = document.getElementById('calYear')?.value || state.academicYear || '2569';
      const reminderTiming = document.getElementById('calReminderTiming')?.value || '1_day';
      const notifyInApp = document.getElementById('calNotifyInApp')?.checked !== false;
      const notifyLine = !!document.getElementById('calNotifyLine')?.checked;

      if (!title || !date) {
        alert('กรุณากรอกหัวข้อกิจกรรมและวันที่จัดกิจกรรม');
        return;
      }

      if (editId) {
        // Edit existing
        const idx = state.ext.academicCalendar.findIndex(x => x.id === editId);
        if (idx !== -1) {
          state.ext.academicCalendar[idx] = {
            ...state.ext.academicCalendar[idx],
            title, date, endDate, category, time, location, owner, term, academicYear, reminderTiming, notifyInApp, notifyLine
          };
          saveExtendedState();
          closeModal('modalAddCalendarEvent');
          renderAcademicCalendarAll();
          showToast('✅ บันทึกการแก้ไขกิจกรรมเรียบร้อยแล้ว');
          return;
        }
      }

      // Add new
      const newEvent = {
        id: 'CAL-' + String(Date.now()).slice(-4),
        title,
        date,
        endDate,
        category,
        time,
        location,
        owner,
        term,
        academicYear,
        reminderTiming,
        notifyInApp,
        notifyLine,
        notified: false,
        createdAt: new Date().toISOString()
      };

      if (!Array.isArray(state.ext.academicCalendar)) {
        state.ext.academicCalendar = [];
      }
      state.ext.academicCalendar.push(newEvent);
      saveExtendedState();

      closeModal('modalAddCalendarEvent');
      renderAcademicCalendarAll();

      // ⭐ Client requirement: DO NOT shoot alerts immediately on save!
      // Display polite toast confirming saved advance reminder
      if (reminderTiming && reminderTiming !== 'none') {
        const timingLabels = {
          'same_day': 'ในวันที่มีกิจกรรม',
          '1_day': 'ล่วงหน้า 1 วัน',
          '3_days': 'ล่วงหน้า 3 วัน',
          '7_days': 'ล่วงหน้า 7 วัน',
          'both_1_and_day': 'ล่วงหน้า 1 วันและวันงาน'
        };
        showToast(\`✅ บันทึกกิจกรรมแล้ว (ตั้งเตือน\${timingLabels[reminderTiming] || reminderTiming})\`);
      } else {
        showToast('✅ บันทึกกิจกรรมใหม่เรียบร้อยแล้ว');
      }
    }

    function deleteCalendarEvent(id) {
      if (!confirm('ต้องการลบกิจกรรมนี้ใช่หรือไม่?')) return;
      initExtendedState();
      state.ext.academicCalendar = state.ext.academicCalendar.filter(x => x.id !== id);
      saveExtendedState();
      renderAcademicCalendarAll();
      showToast('ลบกิจกรรมเรียบร้อยแล้ว');
    }

`;

  content = content.replace(oldCalJsCode, newCalJsCode);
  console.log('✅ 3. Replaced Calendar JS code with Month Grid, Sidebar & Advance Reminders Logic');
} else {
  console.warn('⚠️ 3. Could not locate Calendar JS code bounds');
}

// 4. Update switchTab branch for tab-academic-calendar
const oldSwitchTabBranch = `else if (tabId === 'tab-academic-calendar') renderAcademicCalendarList();`;
const newSwitchTabBranch = `else if (tabId === 'tab-academic-calendar') renderAcademicCalendarAll();`;

if (content.includes(oldSwitchTabBranch)) {
  content = content.replace(oldSwitchTabBranch, newSwitchTabBranch);
  console.log('✅ 4. Updated switchTab branch for tab-academic-calendar');
} else {
  console.warn('⚠️ 4. Could not find oldSwitchTabBranch');
}

// 5. Also ensure when app boots (initExtendedState or onReady), ensureCalendarSeedEvents is invoked
const oldInitDongsawan = `function initDongsawanData() {`;
const newInitDongsawan = `function initDongsawanData() {
      try {
        if (typeof ensureCalendarSeedEvents === 'function') ensureCalendarSeedEvents();
      } catch (e) {}`;

if (content.includes(oldInitDongsawan)) {
  content = content.replace(oldInitDongsawan, newInitDongsawan);
  console.log('✅ 5. Hooked ensureCalendarSeedEvents in initDongsawanData');
}

// 6. Validate JavaScript syntax
console.log('Validating JavaScript in new HTML...');
const scriptRegex = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
let match;
let scriptIndex = 0;
let hasError = false;

while ((match = scriptRegex.exec(content)) !== null) {
  scriptIndex++;
  const scriptContent = match[1];
  if (!scriptContent || scriptContent.trim().length === 0) continue;
  try {
    new vm.Script(scriptContent, { filename: `inline_script_${scriptIndex}.js` });
  } catch (err) {
    console.error(`❌ Syntax Error in inline_script_${scriptIndex}:`, err.message);
    hasError = true;
  }
}

if (hasError) {
  console.error('❌ Aborting write due to syntax errors!');
  process.exit(1);
}

console.log('✅ All script blocks passed syntax validation!');

// Write to public/index.html
fs.writeFileSync(htmlPath, content, 'utf8');
console.log('✅ Updated public/index.html, new length:', content.length);

// Also sync to index.html and เปิดระบบทันที_Double_Click.html
const rootIndexPath = path.join(__dirname, '..', 'index.html');
const standalonePath = path.join(__dirname, '..', 'เปิดระบบทันที_Double_Click.html');

fs.writeFileSync(rootIndexPath, content, 'utf8');
console.log('✅ Synced to index.html');

fs.writeFileSync(standalonePath, content, 'utf8');
console.log('✅ Synced to เปิดระบบทันที_Double_Click.html');

// Also sync to google-apps-script/Index.html
const gasPath = path.join(__dirname, '..', 'google-apps-script', 'Index.html');
if (fs.existsSync(gasPath)) {
  fs.writeFileSync(gasPath, content, 'utf8');
  console.log('✅ Synced to google-apps-script/Index.html');
}

// Also sync to Desktop Mirror folder
const targetDir = 'C:\\Users\\funma\\OneDrive\\Desktop\\งานโรงเรียน 19 ต.ค. 69';
if (fs.existsSync(targetDir)) {
  fs.copyFileSync(htmlPath, path.join(targetDir, 'public', 'index.html'));
  fs.copyFileSync(htmlPath, path.join(targetDir, 'index.html'));
  fs.copyFileSync(htmlPath, path.join(targetDir, 'เปิดระบบทันที_Double_Click.html'));
  fs.copyFileSync(htmlPath, path.join(targetDir, 'google-apps-script', 'Index.html'));
  console.log('✅ Synced to Desktop mirror folder');
}

console.log('🎉 Academic Calendar upgrade completed successfully!');
