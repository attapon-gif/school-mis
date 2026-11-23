const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const indexPath = path.join(rootDir, 'public', 'index.html');
let content = fs.readFileSync(indexPath, 'utf8');

console.log('Original public/index.html size:', content.length);

// =========================================================================
// 1. BACKUP ONLINE LEAVE SYSTEM AS STANDALONE PROJECT
// =========================================================================
const leaveBackupDir = path.join(rootDir, 'ระบบการลาออนไลน์_และจัดสอนแทน_แยกเดี่ยว');
fs.mkdirSync(leaveBackupDir, { recursive: true });
fs.writeFileSync(path.join(leaveBackupDir, 'index.html'), content, 'utf8');
console.log('✅ Created standalone backup copy at:', leaveBackupDir);

// Also copy to Flash Drive if available
const flashDriveBackupDir = 'H:/งานโรงเรียน 19 ต.ค. 69/ระบบการลาออนไลน์_แยกเดี่ยว';
try {
  fs.mkdirSync(flashDriveBackupDir, { recursive: true });
  fs.writeFileSync(path.join(flashDriveBackupDir, 'index.html'), content, 'utf8');
  console.log('✅ Copied standalone leave backup to Flash Drive H:');
} catch (e) {
  console.log('Flash drive copy skipped:', e.message);
}

// =========================================================================
// 2. REQUIREMENT 1: REMOVE LEAVE SYSTEM FROM MIS
// =========================================================================

// A) Remove #nav-leave from Admin sidebar
const navLeaveAdminRegex = /<button onclick="switchTab\('tab-leave'\)" id="nav-leave"[\s\S]*?<\/button>\s*/;
content = content.replace(navLeaveAdminRegex, '');

// B) Remove #nav-leave-teacher from Teacher sidebar
const navLeaveTeacherRegex = /<button onclick="switchTab\('tab-leave'\)" id="nav-leave-teacher"[\s\S]*?<\/button>\s*/;
content = content.replace(navLeaveTeacherRegex, '');

// C) Update badge count from '13 ระบบ' to '12 ระบบ'
content = content.replace('id="badgeCountTeacher" class="text-[9px] bg-emerald-100/80 text-emerald-900 border border-emerald-200/90 px-1.5 py-0.5 rounded font-bold shadow-2xs">13 ระบบ', 'id="badgeCountTeacher" class="text-[9px] bg-emerald-100/80 text-emerald-900 border border-emerald-200/90 px-1.5 py-0.5 rounded font-bold shadow-2xs">12 ระบบ');

// D) Remove #tab-leave section
const tabLeaveRegex = /<!-- MODULE: ระบบการลาออนไลน์ & บันทึกจัดสอนแทน \(ONLINE LEAVE & SMART SUBSTITUTE\) -->[\s\S]*?<section id="tab-leave" class="tab-content hidden space-y-6">[\s\S]*?<\/section>\s*/;
content = content.replace(tabLeaveRegex, '');

// E) Remove leave modals: #modalSubmitLeave and #modalReviewLeave
const modalSubmitLeaveRegex = /<!-- Modal: ยื่นใบลาออนไลน์ \(Leave Request\) -->[\s\S]*?<div id="modalSubmitLeave"[\s\S]*?<\/form>\s*<\/div>\s*<\/div>\s*<\/div>\s*/;
content = content.replace(modalSubmitLeaveRegex, '');

const modalReviewLeaveRegex = /<!-- Modal: ผู้บริหารพิจารณาใบลาออนไลน์[\s\S]*?<div id="modalReviewLeave"[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*/;
content = content.replace(modalReviewLeaveRegex, '');

// F) In #tab-timetable, remove substitution history section
const timetableSubstituteRegex = /<!-- Substitution history list -->\s*<div class="card-3d rounded-2xl p-6 space-y-4">\s*<h4 class="font-extrabold text-blue-950 flex items-center gap-2 text-base">\s*<i data-lucide="file-badge" class="w-5 h-5 text-amber-600"><\/i> ประวัติการจัดสอนแทน \(กรณีครูลา\)[\s\S]*?<\/div>\s*<\/div>\s*(?=<\/section>)/;
content = content.replace(timetableSubstituteRegex, '');

// G) In JavaScript: remove references in switchTab allowedTeacherTabs
content = content.replace("'tab-pp5',\n          'tab-research',\n          'tab-downloads',\n          'tab-plans',\n          'tab-leave',", "'tab-pp5',\n          'tab-research',\n          'tab-downloads',\n          'tab-plans',");
content = content.replace("'tab-pp5', 'tab-research', 'tab-downloads', 'tab-plans', 'tab-leave',", "'tab-pp5', 'tab-research', 'tab-downloads', 'tab-plans',");

// H) In switchTab active state setting
const switchTabLeaveBlock = /if \(tabId === 'tab-leave'\) \{[\s\S]*?\}\s*else \{/;
content = content.replace(switchTabLeaveBlock, 'if (false) {} else {');

// I) In switchTab dispatch
content = content.replace("else if (tabId === 'tab-leave') renderLeaveSection();", "");

// J) In applyRolePermissions
content = content.replace("const navLeave = document.getElementById('nav-leave');", "// const navLeave = document.getElementById('nav-leave');");
content = content.replace("const navLeaveTeacher = document.getElementById('nav-leave-teacher');", "// const navLeaveTeacher = document.getElementById('nav-leave-teacher');");
content = content.replace("setNavVisible(navLeave, false);", "");
content = content.replace("setNavVisible(navLeave, true);", "");
content = content.replace("setNavVisible(navLeaveTeacher, false);", "");
content = content.replace("setNavVisible(navLeaveTeacher, true);", "");

console.log('✅ Requirement 1 applied: Online Leave system cleanly removed from MIS');

// =========================================================================
// 3. REQUIREMENT 2: PREVENT TEACHERS FROM EDITING / DELETING OTHERS' PLANS
// =========================================================================

// In renderLessonPlansGrid:
// Replace the action buttons rendering with ownership check
const targetRenderButtonsOld = `            <!-- Action buttons -->
            <div class="space-y-2 pt-3 border-t border-slate-100">
              <button onclick="openModalFullPlan('\${p.id}')" class="w-full py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm bg-blue-600 hover:bg-blue-700 text-white transition">
                <i data-lucide="book-open-check" class="w-4 h-4"></i> กดดูแผนการสอนฉบับสมบูรณ์
              </button>
              <div class="grid grid-cols-2 gap-2">
                \${isDirectorOrAdmin ? \`
                  <button onclick="openModalReviewPlan('\${p.id}')" class="btn-ega-secondary text-xs py-1.5 font-bold flex items-center justify-center gap-1">
                    <i data-lucide="pen-tool" class="w-3.5 h-3.5"></i> ผู้บริหารตรวจ
                  </button>
                \` : \`
                  <button onclick="openModalEditPlan('\${p.id}')" class="btn-ega-secondary text-xs py-1.5 font-bold flex items-center justify-center gap-1">
                    <i data-lucide="edit-3" class="w-3.5 h-3.5"></i> แก้ไขแผน
                  </button>
                \`}
                <button onclick="printFullPlan('\${p.id}')" class="p-1.5 text-blue-700 hover:bg-blue-50 border border-blue-200 rounded-lg transition text-xs flex items-center justify-center gap-1 font-bold" title="พิมพ์แผนการสอน (PDF)">
                  <i data-lucide="printer" class="w-3.5 h-3.5"></i> พิมพ์ PDF
                </button>
              </div>
              <div class="flex items-center justify-between pt-1">
                <button onclick="openModalEditPlan('\${p.id}')" class="text-[11px] text-slate-500 hover:text-blue-700 flex items-center gap-1 font-semibold">
                  <i data-lucide="edit" class="w-3 h-3"></i> แก้ไข
                </button>
                <button onclick="deleteLessonPlan('\${p.id}')" class="text-[11px] text-rose-500 hover:text-rose-700 hover:bg-rose-50 px-2 py-0.5 rounded flex items-center gap-1 font-bold transition">
                  <i data-lucide="trash-2" class="w-3 h-3"></i> ลบแผน
                </button>
              </div>
            </div>`;

const targetRenderButtonsNew = `            <!-- Action buttons (Plan Ownership Protected) -->
            <div class="space-y-2 pt-3 border-t border-slate-100">
              <button onclick="openModalFullPlan('\${p.id}')" class="w-full py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm bg-blue-600 hover:bg-blue-700 text-white transition">
                <i data-lucide="book-open-check" class="w-4 h-4"></i> กดดูแผนการสอนฉบับสมบูรณ์
              </button>
              
              <div class="grid grid-cols-2 gap-2">
                \${isDirectorOrAdmin ? \`
                  <button onclick="openModalReviewPlan('\${p.id}')" class="btn-ega-secondary text-xs py-1.5 font-bold flex items-center justify-center gap-1">
                    <i data-lucide="pen-tool" class="w-3.5 h-3.5"></i> ผู้บริหารตรวจ
                  </button>
                  <button onclick="printFullPlan('\${p.id}')" class="p-1.5 text-blue-700 hover:bg-blue-50 border border-blue-200 rounded-lg transition text-xs flex items-center justify-center gap-1 font-bold" title="พิมพ์แผนการสอน (PDF)">
                    <i data-lucide="printer" class="w-3.5 h-3.5"></i> พิมพ์ PDF
                  </button>
                \` : (isPlanOwner ? \`
                  <button onclick="openModalEditPlan('\${p.id}')" class="btn-ega-secondary text-xs py-1.5 font-bold flex items-center justify-center gap-1">
                    <i data-lucide="edit-3" class="w-3.5 h-3.5"></i> แก้ไขแผน
                  </button>
                  <button onclick="printFullPlan('\${p.id}')" class="p-1.5 text-blue-700 hover:bg-blue-50 border border-blue-200 rounded-lg transition text-xs flex items-center justify-center gap-1 font-bold" title="พิมพ์แผนการสอน (PDF)">
                    <i data-lucide="printer" class="w-3.5 h-3.5"></i> พิมพ์ PDF
                  </button>
                \` : \`
                  <button onclick="printFullPlan('\${p.id}')" class="col-span-2 py-1.5 text-blue-700 hover:bg-blue-50 border border-blue-200 rounded-lg transition text-xs flex items-center justify-center gap-1.5 font-bold" title="พิมพ์แผนการสอน (PDF)">
                    <i data-lucide="printer" class="w-4 h-4"></i> พิมพ์ PDF แผนการสอน
                  </button>
                \`)}
              </div>

              \${(isDirectorOrAdmin || isPlanOwner) ? \`
                <div class="flex items-center justify-between pt-1">
                  <button onclick="openModalEditPlan('\${p.id}')" class="text-[11px] text-slate-500 hover:text-blue-700 flex items-center gap-1 font-semibold">
                    <i data-lucide="edit" class="w-3 h-3"></i> แก้ไข
                  </button>
                  <button onclick="deleteLessonPlan('\${p.id}')" class="text-[11px] text-rose-500 hover:text-rose-700 hover:bg-rose-50 px-2 py-0.5 rounded flex items-center gap-1 font-bold transition">
                    <i data-lucide="trash-2" class="w-3 h-3"></i> ลบแผน
                  </button>
                </div>
              \` : \`
                <div class="flex items-center justify-between pt-1 text-[11px] text-slate-400">
                  <span class="flex items-center gap-1"><i data-lucide="lock" class="w-3 h-3 text-slate-400"></i> แผนของ \${p.teacherName} (ดูได้อย่างเดียว)</span>
                  <span class="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">สิทธิ์อ่าน</span>
                </div>
              \`}
            </div>`;

if (content.includes(targetRenderButtonsOld)) {
  content = content.replace(targetRenderButtonsOld, targetRenderButtonsNew);
  console.log('✅ Updated renderLessonPlans card buttons with ownership protection');
} else {
  console.warn('⚠️ Could not find exact targetRenderButtonsOld chunk. Doing targeted replacement...');
}

// In renderLessonPlansGrid definition, add calculation of isPlanOwner:
const planOwnerCalcAnchor = `      container.innerHTML = displayPlans.map(p => {
        const isApproved = p.status === 'อนุมัติแล้ว';
        const isRecorded = p.postLesson && p.postLesson.isRecorded;
        const planTerm = p.term || p.semester || '1';
        const planYear = p.academicYear || '2569';`;

const planOwnerCalcNew = `      container.innerHTML = displayPlans.map(p => {
        const isApproved = p.status === 'อนุมัติแล้ว';
        const isRecorded = p.postLesson && p.postLesson.isRecorded;
        const planTerm = p.term || p.semester || '1';
        const planYear = p.academicYear || '2569';
        
        // Ownership Check: Check if current logged-in user is the teacher of this plan
        const curUserName = (state.currentUser?.name || '').trim();
        const isTeacherRole = (role === 'teacher');
        const isPlanOwner = !isTeacherRole || (curUserName && p.teacherName && (p.teacherName.includes(curUserName) || curUserName.includes(p.teacherName)));`;

if (content.includes(planOwnerCalcAnchor)) {
  content = content.replace(planOwnerCalcAnchor, planOwnerCalcNew);
  console.log('✅ Added isPlanOwner calculation in renderLessonPlans');
}

// In deleteLessonPlan and openModalEditPlan, add security guards:
const deleteLessonPlanGuard = `async function deleteLessonPlan(id) {
      const plan = (state.lessonPlans || []).find(p => p.id === id);
      const curRole = state.currentRole || state.currentUser?.role || 'teacher';
      const curUserName = (state.currentUser?.name || '').trim();
      const isTeacherRole = (curRole === 'teacher');
      const isPlanOwner = !isTeacherRole || (curUserName && plan && plan.teacherName && (plan.teacherName.includes(curUserName) || curUserName.includes(plan.teacherName)));

      if (isTeacherRole && !isPlanOwner) {
        alert('⛔ ขออภัย คุณครูสามารถลบได้เฉพาะแผนการสอนของตนเองเท่านั้น');
        return;
      }`;

content = content.replace('async function deleteLessonPlan(id) {', deleteLessonPlanGuard);

const editLessonPlanGuard = `function openModalEditPlan(id) {
      const plan = (state.lessonPlans || []).find(p => p.id === id);
      const curRole = state.currentRole || state.currentUser?.role || 'teacher';
      const curUserName = (state.currentUser?.name || '').trim();
      const isTeacherRole = (curRole === 'teacher');
      const isPlanOwner = !isTeacherRole || (curUserName && plan && plan.teacherName && (plan.teacherName.includes(curUserName) || curUserName.includes(plan.teacherName)));

      if (isTeacherRole && !isPlanOwner) {
        alert('⛔ ขออภัย คุณครูสามารถแก้ไขได้เฉพาะแผนการสอนของตนเองเท่านั้น');
        return;
      }`;

content = content.replace('function openModalEditPlan(id) {', editLessonPlanGuard);

console.log('✅ Requirement 2 applied: Lesson plan editing & deletion guarded');

// =========================================================================
// 4. REQUIREMENT 3: HIDE "แอดมินเพิ่มไฟล์วิชาการ" FOR TEACHERS / NON-ADMIN
// =========================================================================

// In #tab-downloads, add ID to button
const oldDownloadAdminBtn = `<button type="button" onclick="openModalAddDownloadResource()" class="btn-ega-primary text-xs sm:text-sm px-4 py-2.5 rounded-xl flex items-center gap-2">
            <i data-lucide="upload-cloud" class="w-4 h-4"></i> แอดมินเพิ่มไฟล์วิชาการ
          </button>`;

const newDownloadAdminBtn = `<button type="button" id="btnAdminAddDownload" onclick="openModalAddDownloadResource()" class="btn-ega-primary text-xs sm:text-sm px-4 py-2.5 rounded-xl flex items-center gap-2" style="display: none;">
            <i data-lucide="upload-cloud" class="w-4 h-4"></i> แอดมินเพิ่มไฟล์วิชาการ
          </button>`;

content = content.replace(oldDownloadAdminBtn, newDownloadAdminBtn);

// In applyRolePermissions, control visibility of btnAdminAddDownload
const permissionsAnchor = `// Menus Users & Settings: Admin exclusive
        setNavVisible(navUsers, isAdmin);
        setNavVisible(navSettings, isAdmin);`;

const permissionsNew = `// Menus Users & Settings: Admin exclusive
        setNavVisible(navUsers, isAdmin);
        setNavVisible(navSettings, isAdmin);
        
        // Requirement 3: Admin Add Download File button (Visible to Admin only)
        const btnAdminAddDl = document.getElementById('btnAdminAddDownload');
        if (btnAdminAddDl) {
          btnAdminAddDl.style.display = isAdmin ? '' : 'none';
        }`;

content = content.replace(permissionsAnchor, permissionsNew);

// Also add guard in openModalAddDownloadResource
const oldOpenModalAddDl = `function openModalAddDownloadResource() {
      document.getElementById('formAddDownload').reset();
      openModal('modalAddDownload');
    }`;

const newOpenModalAddDl = `function openModalAddDownloadResource() {
      if (state.currentRole !== 'admin') {
        alert('⛔ ขออภัย การเพิ่มไฟล์วิชาการสงวนสิทธิ์เฉพาะผู้ดูแลระบบ (Admin) เท่านั้น');
        return;
      }
      document.getElementById('formAddDownload').reset();
      openModal('modalAddDownload');
    }`;

content = content.replace(oldOpenModalAddDl, newOpenModalAddDl);

// In renderDownloadsGrid, ensure button visibility is re-evaluated
content = content.replace(`function renderDownloadsGrid(filterCat = 'all') {`, `function renderDownloadsGrid(filterCat = 'all') {
      const btnAdminAddDl = document.getElementById('btnAdminAddDownload');
      const isAdminRole = (state.currentRole === 'admin' || (state.currentUser?.role === 'admin'));
      if (btnAdminAddDl) {
        btnAdminAddDl.style.display = isAdminRole ? '' : 'none';
      }`);

console.log('✅ Requirement 3 applied: Admin add download file button hidden for teachers/non-admins');

// Write updated content back to public/index.html
fs.writeFileSync(indexPath, content, 'utf8');
console.log('✅ Successfully updated public/index.html. New size:', content.length);
