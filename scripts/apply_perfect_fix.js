const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
// Load from pristine backup
const backupPath = path.join(rootDir, 'ระบบการลาออนไลน์_และจัดสอนแทน_แยกเดี่ยว', 'index.html');
let html = fs.readFileSync(backupPath, 'utf8');

console.log('Original pristine backup size:', html.length);

// -------------------------------------------------------------
// 1. SIDEBAR: Remove Leave Buttons & Set Badge to 12 ระบบ
// -------------------------------------------------------------
// Remove admin nav-leave button
const navLeaveAdminExact = `<button onclick="switchTab('tab-leave')" id="nav-leave" class="nav-tab flex items-center gap-3 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-700 bg-white/70 hover:bg-white border border-[#e6e4dc] hover:border-[#cfccc0] shadow-2xs hover:shadow-xs transition-all duration-150 w-full text-left">
              <i data-lucide="calendar-check-2" class="w-4 h-4 text-rose-500 flex-shrink-0"></i>
              <span class="flex-1 truncate">ระบบการลา & บันทึกจัดสอนแทน</span>
            </button>`;

if (html.includes(navLeaveAdminExact)) {
  html = html.replace(navLeaveAdminExact, '');
  console.log('✅ Removed nav-leave from Admin sidebar');
} else {
  console.warn('⚠️ Could not find exact navLeaveAdminExact');
}

// Remove teacher nav-leave-teacher button
const navLeaveTeacherExact = `<button onclick="switchTab('tab-leave')" id="nav-leave-teacher" class="nav-tab flex items-center gap-3 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium text-slate-700 bg-white/70 hover:bg-white border border-[#e6e4dc] hover:border-[#cfccc0] shadow-2xs hover:shadow-xs transition-all duration-150 w-full text-left">
              <i data-lucide="calendar-check-2" class="w-4 h-4 text-rose-500 flex-shrink-0"></i>
              <span class="flex-1 truncate">ยื่นใบลาออนไลน์ & บันทึกสอนแทน</span>
            </button>`;

if (html.includes(navLeaveTeacherExact)) {
  html = html.replace(navLeaveTeacherExact, '');
  console.log('✅ Removed nav-leave-teacher from Teacher sidebar');
} else {
  console.warn('⚠️ Could not find exact navLeaveTeacherExact');
}

// Update teacher badge text in HTML from '13 ระบบ' to '12 ระบบ'
html = html.replace(
  'id="badgeCountTeacher" class="text-[9px] bg-emerald-100/80 text-emerald-900 border border-emerald-200/90 px-1.5 py-0.5 rounded font-bold shadow-2xs">13 ระบบ',
  'id="badgeCountTeacher" class="text-[9px] bg-emerald-100/80 text-emerald-900 border border-emerald-200/90 px-1.5 py-0.5 rounded font-bold shadow-2xs">12 ระบบ'
);

// -------------------------------------------------------------
// 2. REQUIREMENT 3: Hide "แอดมินเพิ่มไฟล์วิชาการ" for non-admins
// -------------------------------------------------------------
const oldDownloadBtn = `<button type="button" onclick="openModalAddDownloadResource()" class="btn-ega-primary text-xs sm:text-sm px-4 py-2.5 rounded-xl flex items-center gap-2">
            <i data-lucide="upload-cloud" class="w-4 h-4"></i> แอดมินเพิ่มไฟล์วิชาการ
          </button>`;

const newDownloadBtn = `<button type="button" id="btnAdminAddDownload" onclick="openModalAddDownloadResource()" class="btn-ega-primary text-xs sm:text-sm px-4 py-2.5 rounded-xl flex items-center gap-2" style="display: none;">
            <i data-lucide="upload-cloud" class="w-4 h-4"></i> แอดมินเพิ่มไฟล์วิชาการ
          </button>`;

if (html.includes(oldDownloadBtn)) {
  html = html.replace(oldDownloadBtn, newDownloadBtn);
  console.log('✅ Updated btnAdminAddDownload markup with default display:none');
}

// In openModalAddDownloadResource, guard admin only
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

if (html.includes(oldOpenModalAddDl)) {
  html = html.replace(oldOpenModalAddDl, newOpenModalAddDl);
  console.log('✅ Guarded openModalAddDownloadResource');
}

// -------------------------------------------------------------
// 3. REQUIREMENT 2: Plan Ownership Protection (Hide delete/edit of others)
// -------------------------------------------------------------
const oldPlanCardsButtons = `            <!-- Action buttons -->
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

const newPlanCardsButtons = `            <!-- Action buttons (Ownership Protected) -->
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
                  <span class="text-[10px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded font-bold">สิทธิ์อ่าน</span>
                </div>
              \`}
            </div>`;

if (html.includes(oldPlanCardsButtons)) {
  html = html.replace(oldPlanCardsButtons, newPlanCardsButtons);
  console.log('✅ Updated lesson plan card buttons with ownership protection');
}

// Add isPlanOwner calculation in renderLessonPlansGrid
const oldMapHead = `      container.innerHTML = displayPlans.map(p => {
        const isApproved = p.status === 'อนุมัติแล้ว';
        const isRecorded = p.postLesson && p.postLesson.isRecorded;
        const planTerm = p.term || p.semester || '1';
        const planYear = p.academicYear || '2569';`;

const newMapHead = `      container.innerHTML = displayPlans.map(p => {
        const isApproved = p.status === 'อนุมัติแล้ว';
        const isRecorded = p.postLesson && p.postLesson.isRecorded;
        const planTerm = p.term || p.semester || '1';
        const planYear = p.academicYear || '2569';
        
        // Ownership Check: Check if current logged-in user is the teacher of this plan
        const curUserName = (state.currentUser?.name || '').trim();
        const isTeacherRole = (role === 'teacher');
        const isPlanOwner = !isTeacherRole || (curUserName && p.teacherName && (p.teacherName.includes(curUserName) || curUserName.includes(p.teacherName)));`;

if (html.includes(oldMapHead)) {
  html = html.replace(oldMapHead, newMapHead);
  console.log('✅ Added isPlanOwner calculation in renderLessonPlansGrid');
}

// Guard deleteLessonPlan
const oldDeletePlan = `async function deleteLessonPlan(id) {
      if (!confirm('ยืนยันลบแผนการจัดการเรียนรู้นี้ใช่หรือไม่?')) return;`;

const newDeletePlan = `async function deleteLessonPlan(id) {
      const plan = (state.lessonPlans || []).find(p => p.id === id);
      const curRole = state.currentRole || state.currentUser?.role || 'teacher';
      const curUserName = (state.currentUser?.name || '').trim();
      const isTeacherRole = (curRole === 'teacher');
      const isPlanOwner = !isTeacherRole || (curUserName && plan && plan.teacherName && (plan.teacherName.includes(curUserName) || curUserName.includes(plan.teacherName)));

      if (isTeacherRole && !isPlanOwner) {
        alert('⛔ ขออภัย คุณครูสามารถลบได้เฉพาะแผนการสอนของตนเองเท่านั้น');
        return;
      }
      if (!confirm('ยืนยันลบแผนการจัดการเรียนรู้นี้ใช่หรือไม่?')) return;`;

if (html.includes(oldDeletePlan)) {
  html = html.replace(oldDeletePlan, newDeletePlan);
  console.log('✅ Guarded deleteLessonPlan');
}

// Guard openModalEditPlan
const oldEditPlan = `function openModalEditPlan(id) {
      populateCommonDropdowns();
      const p = lessonPlansData.find(item => item.id === id);`;

const newEditPlan = `function openModalEditPlan(id) {
      const plan = (state.lessonPlans || []).find(p => p.id === id);
      const curRole = state.currentRole || state.currentUser?.role || 'teacher';
      const curUserName = (state.currentUser?.name || '').trim();
      const isTeacherRole = (curRole === 'teacher');
      const isPlanOwner = !isTeacherRole || (curUserName && plan && plan.teacherName && (plan.teacherName.includes(curUserName) || curUserName.includes(plan.teacherName)));

      if (isTeacherRole && !isPlanOwner) {
        alert('⛔ ขออภัย คุณครูสามารถแก้ไขได้เฉพาะแผนการสอนของตนเองเท่านั้น');
        return;
      }
      populateCommonDropdowns();
      const p = lessonPlansData.find(item => item.id === id);`;

if (html.includes(oldEditPlan)) {
  html = html.replace(oldEditPlan, newEditPlan);
  console.log('✅ Guarded openModalEditPlan');
}

// Guard postLesson modal & save
const oldPostLessonModal = `function openModalPostLesson(id) {
      selectedPlanId = id;
      const p = lessonPlansData.find(item => item.id === id);
      if (!p) return;
      document.getElementById('postLessonPlanInfo').textContent = \`\${p.subject} | \${p.unitTitle}\`;
      if (p.postLesson) {
        document.getElementById('postLessonResult').value = p.postLesson.result || '';
        document.getElementById('postLessonProblem').value = p.postLesson.problem || '';
        document.getElementById('postLessonSolution').value = p.postLesson.solution || '';
      }
      openModal('modalPostLesson');
    }`;

const newPostLessonModal = `function openModalPostLesson(id) {
      selectedPlanId = id;
      const p = lessonPlansData.find(item => item.id === id);
      if (!p) return;
      document.getElementById('postLessonPlanInfo').textContent = \`\${p.subject} | \${p.unitTitle}\`;
      if (p.postLesson) {
        document.getElementById('postLessonResult').value = p.postLesson.result || '';
        document.getElementById('postLessonProblem').value = p.postLesson.problem || '';
        document.getElementById('postLessonSolution').value = p.postLesson.solution || '';
      } else {
        document.getElementById('postLessonResult').value = '';
        document.getElementById('postLessonProblem').value = '';
        document.getElementById('postLessonSolution').value = '';
      }

      // Check ownership
      const curRole = state.currentRole || state.currentUser?.role || 'teacher';
      const curUserName = (state.currentUser?.name || '').trim();
      const isTeacherRole = (curRole === 'teacher');
      const isPlanOwner = !isTeacherRole || (curUserName && p.teacherName && (p.teacherName.includes(curUserName) || curUserName.includes(p.teacherName)));

      const saveBtn = document.querySelector('button[onclick="savePostLesson()"]');
      const resInput = document.getElementById('postLessonResult');
      const probInput = document.getElementById('postLessonProblem');
      const solInput = document.getElementById('postLessonSolution');

      if (saveBtn) saveBtn.style.display = (isPlanOwner || curRole === 'admin') ? '' : 'none';
      if (resInput) resInput.disabled = (!isPlanOwner && curRole !== 'admin');
      if (probInput) probInput.disabled = (!isPlanOwner && curRole !== 'admin');
      if (solInput) solInput.disabled = (!isPlanOwner && curRole !== 'admin');

      openModal('modalPostLesson');
    }`;

if (html.includes(oldPostLessonModal)) {
  html = html.replace(oldPostLessonModal, newPostLessonModal);
  console.log('✅ Guarded openModalPostLesson');
}

// -------------------------------------------------------------
// 4. JAVASCRIPT: Role Permissions & Badges & Button Controls
// -------------------------------------------------------------
// In applyRolePermissions, update badges and toggle btnAdminAddDownload
const oldBadgesBlock = `      if (isTeacher) {
        if (badgeCountNavMain) badgeCountNavMain.textContent = '13 ระบบ';
        if (badgeCountTeacher) badgeCountTeacher.textContent = '13 ระบบ';
        if (badgeCountAdmin) badgeCountAdmin.textContent = '0 ระบบ';
      } else {
        if (badgeCountNavMain) badgeCountNavMain.textContent = isAdmin ? '28 ระบบ' : '22 ระบบ';
        if (badgeCountAdmin) badgeCountAdmin.textContent = isAdmin ? '16 ระบบ' : '10 ระบบ';
        if (badgeCountTeacher) badgeCountTeacher.textContent = '13 ระบบ';
      }`;

const newBadgesBlock = `      if (isTeacher) {
        if (badgeCountNavMain) badgeCountNavMain.textContent = '12 ระบบ';
        if (badgeCountTeacher) badgeCountTeacher.textContent = '12 ระบบ';
        if (badgeCountAdmin) badgeCountAdmin.textContent = '0 ระบบ';
      } else {
        if (badgeCountNavMain) badgeCountNavMain.textContent = isAdmin ? '28 ระบบ' : '22 ระบบ';
        if (badgeCountAdmin) badgeCountAdmin.textContent = isAdmin ? '16 ระบบ' : '10 ระบบ';
        if (badgeCountTeacher) badgeCountTeacher.textContent = '12 ระบบ';
      }

      // Requirement 3: Admin Add Download File button (Visible to Admin only)
      const btnAdminAddDl = document.getElementById('btnAdminAddDownload');
      if (btnAdminAddDl) {
        btnAdminAddDl.style.display = isAdmin ? '' : 'none';
      }`;

if (html.includes(oldBadgesBlock)) {
  html = html.replace(oldBadgesBlock, newBadgesBlock);
  console.log('✅ Updated badges to 12 ระบบ and added btnAdminAddDownload toggle');
}

// Also in renderDownloadsGrid, ensure button display is evaluated
html = html.replace(`function renderDownloadsGrid(filterCat = 'all') {`, `function renderDownloadsGrid(filterCat = 'all') {
      const btnAdminAddDl = document.getElementById('btnAdminAddDownload');
      const isAdminRole = (state.currentRole === 'admin' || (state.currentUser?.role === 'admin'));
      if (btnAdminAddDl) {
        btnAdminAddDl.style.display = isAdminRole ? '' : 'none';
      }`);

// Ensure navLeave / navLeaveTeacher are safe if elements don't exist
// In HTML, navLeave and navLeaveTeacher were removed from DOM, so document.getElementById returns null.
// setNavVisible already checks `if (!el) return;`!
// So lines like `setNavVisible(navLeave, ...)` simply do nothing because `navLeave` is null!
// This is completely safe and causes zero errors.

// Write back to public/index.html
const targetIndexPath = path.join(rootDir, 'public', 'index.html');
fs.writeFileSync(targetIndexPath, html, 'utf8');
console.log('✅ Written perfect public/index.html. Size:', html.length);
