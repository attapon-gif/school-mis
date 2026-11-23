const fs = require('fs');
const path = require('path');
const vm = require('vm');

const htmlPath = path.join(__dirname, '..', 'public', 'index.html');
let content = fs.readFileSync(htmlPath, 'utf8');

console.log('Original public/index.html length:', content.length);

// 1. Upgrade #modalSubmitPlan Form (add rich file & drive url upload section)
const oldSubmitFormPart = `        <div>
          <label class="block text-xs font-bold text-slate-700 mb-1">แนบไฟล์แผนการสอน PDF / Word (ถ้ามี)</label>
          <input type="file" id="planFileInput" class="w-full text-xs text-slate-500 file:mr-2 file:py-2 file:px-3.5 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-blue-50 file:text-blue-700">
        </div>`;

const newSubmitFormPart = `        <!-- File / Cloud Link Submission Box -->
        <div class="p-4 bg-slate-50 rounded-2xl border-2 border-dashed border-blue-200 space-y-3">
          <div class="flex items-center justify-between">
            <span class="text-xs font-extrabold text-blue-950 flex items-center gap-1.5">
              <i data-lucide="file-up" class="w-4 h-4 text-blue-600"></i> แนบไฟล์แผนการสอนของครู (ฉบับจริง)
            </span>
            <span class="text-[10px] text-blue-700 font-bold bg-blue-100/70 px-2 py-0.5 rounded-full">PDF / Word / Drive</span>
          </div>

          <!-- Existing Attached File Info (if editing) -->
          <div id="planCurrentFileInfo" class="hidden p-2.5 bg-emerald-50 rounded-xl border border-emerald-200 text-xs">
            <div class="flex items-center justify-between">
              <span class="font-bold text-emerald-900 flex items-center gap-1.5 truncate">
                <i data-lucide="check-circle" class="w-4 h-4 text-emerald-600 shrink-0"></i>
                <span id="planCurrentFileName" class="truncate">ไฟล์เดิมที่แนบไว้</span>
              </span>
              <button type="button" onclick="previewCurrentPlanFileInModal()" class="text-[11px] text-blue-700 font-bold hover:underline shrink-0">
                เปิดดูไฟล์
              </button>
            </div>
          </div>

          <!-- Option 1: File Upload from Computer -->
          <div>
            <label class="block text-[11px] font-bold text-slate-700 mb-1 flex items-center gap-1">
              <span>วิธีที่ 1: อัปโหลดไฟล์จากเครื่อง</span>
              <span class="text-slate-400 font-normal">(รองรับ .pdf, .docx, .doc, .pptx)</span>
            </label>
            <input type="file" id="planFileInput" accept=".pdf,.doc,.docx,.ppt,.pptx" onchange="handlePlanFileInputChange(event)" class="w-full text-xs text-slate-600 file:mr-2 file:py-2 file:px-3.5 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-blue-600 file:text-white hover:file:bg-blue-700 cursor-pointer">
            <div id="planFileSelectedBadge" class="hidden mt-2 p-2 rounded-xl bg-blue-50 border border-blue-200 text-xs text-blue-900 font-bold flex items-center justify-between">
              <span class="flex items-center gap-1.5 truncate">
                <i data-lucide="file-check" class="w-4 h-4 text-blue-600 shrink-0"></i>
                <span id="planFileSelectedName" class="truncate"></span>
                <span id="planFileSelectedSize" class="text-[10px] text-slate-500 font-normal"></span>
              </span>
              <button type="button" onclick="clearPlanFileInput()" class="text-slate-400 hover:text-red-500 p-1">
                <i data-lucide="x" class="w-3.5 h-3.5"></i>
              </button>
            </div>
          </div>

          <div class="relative flex py-0.5 items-center">
            <div class="flex-grow border-t border-slate-300"></div>
            <span class="flex-shrink mx-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">หรือ</span>
            <div class="flex-grow border-t border-slate-300"></div>
          </div>

          <!-- Option 2: Google Drive / Cloud Link -->
          <div>
            <label class="block text-[11px] font-bold text-slate-700 mb-1 flex items-center gap-1">
              <span>วิธีที่ 2: วางลิงก์ Google Drive / OneDrive / Canva</span>
              <span class="text-blue-600 font-normal">(เปิดดูและตรวจออนไลน์ได้ทันที)</span>
            </label>
            <div class="relative">
              <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <i data-lucide="link-2" class="w-4 h-4"></i>
              </div>
              <input type="url" id="planDriveUrl" placeholder="https://drive.google.com/file/d/... หรือ ลิงก์โฟลเดอร์แผน" class="w-full pl-9 pr-3.5 py-2 border border-slate-300 rounded-xl text-xs bg-white focus:ring-2 focus:ring-blue-500">
            </div>
            <p class="text-[10px] text-slate-400 mt-1">* ครูและผู้บริหารสามารถเปิดดูและดาวน์โหลดเอกสารจริงได้ทันทีหลังส่งแผน</p>
          </div>
        </div>`;

if (content.includes(oldSubmitFormPart)) {
  content = content.replace(oldSubmitFormPart, newSubmitFormPart);
  console.log('✅ 1. Replaced Submit Form file section');
} else {
  console.warn('⚠️ 1. Could not find oldSubmitFormPart in public/index.html');
}

// 2. Upgrade #modalFullPlan to have 3 Tabs
const oldModalFullPlan = `  <!-- MODAL: Full Lesson Plan (แผนการจัดการเรียนรู้ฉบับสมบูรณ์) -->
  <div id="modalFullPlan" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 hidden flex items-center justify-center p-2 sm:p-4">
    <div class="card-3d rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl bg-white overflow-hidden fade-in">
      <!-- Modal Header -->
      <div class="p-4 sm:p-5 border-b border-slate-200 flex justify-between items-center bg-slate-50/90">
        <div class="flex items-center gap-2.5">
          <div class="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shadow-inner">
            <i data-lucide="book-open-check" class="w-5 h-5"></i>
          </div>
          <div>
            <h3 class="font-extrabold text-slate-900 text-base sm:text-lg flex items-center gap-2">
              แผนการจัดการเรียนรู้ฉบับสมบูรณ์
              <span id="fullPlanIdBadge" class="text-xs px-2.5 py-0.5 rounded-full font-mono bg-blue-50 text-blue-700 border border-blue-200 font-bold"></span>
            </h3>
            <p class="text-[11px] text-slate-500">มาตรฐานการจัดการเรียนรู้เชิงรุก (Active Learning) • โรงเรียนดงสวรรค์วิทยา</p>
          </div>
        </div>
        <div class="flex items-center gap-2">
          <a id="btnFullPlanOpenFile" href="#" target="_blank" class="hidden px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg text-xs font-bold transition items-center gap-1.5 border border-blue-200 shadow-sm">
            <i data-lucide="external-link" class="w-3.5 h-3.5"></i> เปิดไฟล์แนบ
          </a>
          <button onclick="printCurrentFullPlan()" class="btn-ega-primary text-xs py-1.5 px-3.5 flex items-center gap-1.5 shadow-sm">
            <i data-lucide="printer" class="w-3.5 h-3.5"></i> พิมพ์แผน (PDF)
          </button>
          <button onclick="closeModal('modalFullPlan')" class="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-200/50 transition">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>
      </div>

      <!-- Modal Body (Scrollable Document Viewer) -->
      <div class="p-5 sm:p-8 overflow-y-auto space-y-6 text-slate-800 bg-white" id="fullPlanModalBody">
        <!-- Dynamically injected via openModalFullPlan(id) -->
      </div>`;

const newModalFullPlan = `  <!-- MODAL: Full Lesson Plan (แผนการจัดการเรียนรู้ฉบับสมบูรณ์) -->
  <div id="modalFullPlan" class="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 hidden flex items-center justify-center p-2 sm:p-4">
    <div class="card-3d rounded-2xl max-w-4xl w-full max-h-[92vh] flex flex-col shadow-2xl bg-white overflow-hidden fade-in">
      <!-- Modal Header -->
      <div class="p-4 sm:p-5 border-b border-slate-200 flex justify-between items-center bg-slate-50/90 shrink-0">
        <div class="flex items-center gap-2.5 min-w-0">
          <div class="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shadow-inner shrink-0">
            <i data-lucide="book-open-check" class="w-5 h-5"></i>
          </div>
          <div class="min-w-0">
            <h3 class="font-extrabold text-slate-900 text-base sm:text-lg flex items-center gap-2 truncate">
              <span id="fullPlanTitleText" class="truncate">แผนการจัดการเรียนรู้ฉบับสมบูรณ์</span>
              <span id="fullPlanIdBadge" class="text-xs px-2.5 py-0.5 rounded-full font-mono bg-blue-50 text-blue-700 border border-blue-200 font-bold shrink-0"></span>
            </h3>
            <p id="fullPlanSubtitleText" class="text-[11px] text-slate-500 truncate">มาตรฐานการจัดการเรียนรู้เชิงรุก (Active Learning) • โรงเรียนดงสวรรค์วิทยา</p>
          </div>
        </div>
        <div class="flex items-center gap-2 shrink-0">
          <button id="btnFullPlanOpenFile" type="button" onclick="openPlanFileDirectly(currentViewingPlanId)" class="hidden px-3 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-700 rounded-lg text-xs font-bold transition items-center gap-1.5 border border-blue-200 shadow-sm">
            <i data-lucide="external-link" class="w-3.5 h-3.5"></i> เปิดไฟล์จริง
          </button>
          <button onclick="printCurrentFullPlan()" class="btn-ega-primary text-xs py-1.5 px-3.5 flex items-center gap-1.5 shadow-sm">
            <i data-lucide="printer" class="w-3.5 h-3.5"></i> พิมพ์แผน (PDF)
          </button>
          <button onclick="closeModal('modalFullPlan')" class="p-1.5 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-200/50 transition">
            <i data-lucide="x" class="w-5 h-5"></i>
          </button>
        </div>
      </div>

      <!-- Multi-Tab Navigation Bar -->
      <div class="flex border-b border-slate-200 bg-slate-100/90 px-4 sm:px-6 pt-2 gap-1.5 overflow-x-auto shrink-0">
        <button id="fullPlanTabBtn_file" type="button" onclick="switchFullPlanTab('file')" class="px-3.5 sm:px-5 py-2.5 text-xs sm:text-sm font-extrabold border-b-2 border-blue-600 text-blue-700 bg-white rounded-t-xl flex items-center gap-2 shadow-xs transition shrink-0">
          <i data-lucide="file-text" class="w-4 h-4 text-blue-600"></i>
          <span>1. เอกสารแผนการสอนจริง (ที่ครูอัปโหลด / ลิงก์ Drive)</span>
        </button>
        <button id="fullPlanTabBtn_approval" type="button" onclick="switchFullPlanTab('approval')" class="px-3.5 sm:px-5 py-2.5 text-xs sm:text-sm font-bold border-b-2 border-transparent text-slate-600 hover:text-slate-900 rounded-t-xl flex items-center gap-2 transition shrink-0">
          <i data-lucide="stamp" class="w-4 h-4 text-emerald-600"></i>
          <span>2. การตรวจอนุมัติ ผอ. & บันทึกหลังสอน</span>
        </button>
        <button id="fullPlanTabBtn_pedagogy" type="button" onclick="switchFullPlanTab('pedagogy')" class="px-3.5 sm:px-5 py-2.5 text-xs sm:text-sm font-bold border-b-2 border-transparent text-slate-600 hover:text-slate-900 rounded-t-xl flex items-center gap-2 transition shrink-0">
          <i data-lucide="layers" class="w-4 h-4 text-indigo-600"></i>
          <span>3. สรุปโครงสร้างสาระสังเขป (9 ด้าน)</span>
        </button>
      </div>

      <!-- Modal Body (Scrollable Multi-Tab Content Container) -->
      <div class="p-4 sm:p-6 overflow-y-auto flex-1 bg-white" id="fullPlanModalBody">
        <!-- Tab 1: File Content Container -->
        <div id="fullPlanContent_file" class="space-y-4"></div>
        <!-- Tab 2: Approval & Post-lesson Container -->
        <div id="fullPlanContent_approval" class="space-y-4 hidden"></div>
        <!-- Tab 3: Pedagogy Structure Container -->
        <div id="fullPlanContent_pedagogy" class="space-y-6 hidden"></div>
      </div>`;

if (content.includes(oldModalFullPlan)) {
  content = content.replace(oldModalFullPlan, newModalFullPlan);
  console.log('✅ 2. Replaced Modal Full Plan markup with 3 Tabs');
} else {
  console.warn('⚠️ 2. Could not find oldModalFullPlan in public/index.html');
}

// 3. Update initial state LP-5768 in line 195
const oldStateLP5768 = `"planFileUrl": "",
      "fileName": "แผนการสอน_คณิตศาสตร์_ม3_ภัทราภรณ์.pdf",`;
const newStateLP5768 = `"planFileUrl": "แผนการสอน_คณิตศาสตร์_ม3_ภัทราภรณ์.pdf",
      "fileName": "แผนการสอน_คณิตศาสตร์_ม3_ภัทราภรณ์.pdf",
      "fileSize": 746683,
      "fileType": "application/pdf",`;

if (content.includes(oldStateLP5768)) {
  content = content.replace(oldStateLP5768, newStateLP5768);
  console.log('✅ 3. Updated state.lessonPlans LP-5768 file details');
} else {
  console.warn('⚠️ 3. Could not find oldStateLP5768');
}

// 4. Update loadLessonPlans auto-restore LP-5768
const oldAutoRestore = `      // Auto-restore plan LP-5768 (นางสาวภัทราภรณ์ บุตรพรหม ภาค 2/2569)
      const planLP5768Obj = {"id":"LP-5768","teacherId":"T03","teacherName":"นางสาวภัทราภรณ์ บุตรพรหม","subject":"ค23102 คณิตศาสตร์พื้นฐาน","classroom":"ม.3/1","unitTitle":"หน่วยการเรียนรู้ที่ 1 เรื่อง ระบบสมการเชิงเส้นสองตัวแปร","learningHours":12,"planFileUrl":"","fileName":"แผนการสอน_คณิตศาสตร์_ม3_ภัทราภรณ์.pdf","submittedDate":"27 ต.ค. 2569","status":"รออนุมัติ","directorComment":"","approvedDate":"","signatureStampUrl":"","postLesson":{"isRecorded":false,"recordedDate":"","result":"","problem":"","solution":""},"term":"2","semester":"2","academicYear":"2569"};
      if (!lessonPlansData.some(p => p.id === 'LP-5768')) {
        lessonPlansData.unshift(planLP5768Obj);
        saveLessonPlansToStorage();
      }`;

const newAutoRestore = `      // Auto-restore plan LP-5768 (นางสาวภัทราภรณ์ บุตรพรหม ภาค 2/2569)
      const planLP5768Obj = {"id":"LP-5768","teacherId":"T03","teacherName":"นางสาวภัทราภรณ์ บุตรพรหม","subject":"ค23102 คณิตศาสตร์พื้นฐาน","classroom":"ม.3/1","unitTitle":"หน่วยการเรียนรู้ที่ 1 เรื่อง ระบบสมการเชิงเส้นสองตัวแปร","learningHours":12,"planFileUrl":"แผนการสอน_คณิตศาสตร์_ม3_ภัทราภรณ์.pdf","fileName":"แผนการสอน_คณิตศาสตร์_ม3_ภัทราภรณ์.pdf","fileSize":746683,"fileType":"application/pdf","submittedDate":"27 ต.ค. 2569","status":"รออนุมัติ","directorComment":"","approvedDate":"","signatureStampUrl":"","postLesson":{"isRecorded":false,"recordedDate":"","result":"","problem":"","solution":""},"term":"2","semester":"2","academicYear":"2569"};
      const existingLP5768 = lessonPlansData.find(p => p.id === 'LP-5768');
      if (!existingLP5768) {
        lessonPlansData.unshift(planLP5768Obj);
        saveLessonPlansToStorage();
      } else if (!existingLP5768.planFileUrl) {
        existingLP5768.planFileUrl = 'แผนการสอน_คณิตศาสตร์_ม3_ภัทราภรณ์.pdf';
        existingLP5768.fileName = 'แผนการสอน_คณิตศาสตร์_ม3_ภัทราภรณ์.pdf';
        existingLP5768.fileSize = 746683;
        existingLP5768.fileType = 'application/pdf';
        saveLessonPlansToStorage();
      }`;

if (content.includes(oldAutoRestore)) {
  content = content.replace(oldAutoRestore, newAutoRestore);
  console.log('✅ 4. Updated loadLessonPlans LP-5768 auto-restore logic');
} else {
  console.warn('⚠️ 4. Could not find oldAutoRestore');
}

// 5. Update renderLessonPlansGrid card markup
const oldCardMarkup = `              <div class="p-3 bg-slate-50 rounded-xl space-y-1.5 text-xs text-slate-700 border border-slate-200">
                <div class="flex justify-between"><span class="text-slate-500">ครูผู้สอน:</span> <strong class="text-slate-900">\${p.teacherName}</strong></div>
                <div class="flex justify-between"><span class="text-slate-500">ระดับชั้น:</span> <span>\${p.classroom} • \${p.learningHours} ชม.</span></div>
                <div class="flex justify-between"><span class="text-slate-500">วันที่ส่ง:</span> <span class="font-mono text-slate-600">\${p.submittedDate}</span></div>
              </div>

              <!-- Post-lesson status -->
              <div class="p-2.5 rounded-xl border \${isRecorded ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-slate-50 border-slate-200 text-slate-600'} text-xs flex items-center justify-between">
                <span class="flex items-center gap-1.5 font-bold">
                  <i data-lucide="\${isRecorded ? 'check-circle' : 'circle-dashed'}" class="w-4 h-4 \${isRecorded ? 'text-emerald-600' : 'text-slate-400'}"></i>
                  \${isRecorded ? 'บันทึกหลังแผนแล้ว' : 'ยังไม่บันทึกหลังแผน'}
                </span>
                <button onclick="openModalPostLesson('\${p.id}')" class="text-xs font-bold text-blue-700 hover:underline">
                  \${isRecorded ? 'ดู/แก้ไข' : '+ บันทึก'}
                </button>
              </div>

              \${isApproved ? \`
                <div class="p-2.5 bg-emerald-50 rounded-xl border border-emerald-200 text-xs space-y-1">
                  <div class="flex items-center justify-between">
                    <span class="text-emerald-800 font-extrabold flex items-center gap-1 text-[11px]">
                      <i data-lucide="stamp" class="w-3.5 h-3.5 text-emerald-600"></i> ผอ. อนุมัติ & ลงนามแล้ว
                    </span>
                    \${p.signatureStampUrl ? \`<img src="\${p.signatureStampUrl}" class="h-6 object-contain" alt="signature">\` : ''}
                  </div>
                  <p class="text-slate-600 italic text-[11px] line-clamp-1">"\${p.directorComment || 'อนุมัติ'}"</p>
                </div>
              \` : ''}
            </div>

            <!-- Action buttons (Ownership Protected) -->
            <div class="space-y-2 pt-3 border-t border-slate-100">
              <button onclick="openModalFullPlan('\${p.id}')" class="w-full py-2 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm bg-blue-600 hover:bg-blue-700 text-white transition">
                <i data-lucide="book-open-check" class="w-4 h-4"></i> กดดูแผนการสอนฉบับสมบูรณ์
              </button>`;

const newCardMarkup = `              <div class="p-3 bg-slate-50 rounded-xl space-y-1.5 text-xs text-slate-700 border border-slate-200">
                <div class="flex justify-between"><span class="text-slate-500">ครูผู้สอน:</span> <strong class="text-slate-900">\${p.teacherName}</strong></div>
                <div class="flex justify-between"><span class="text-slate-500">ระดับชั้น:</span> <span>\${p.classroom} • \${p.learningHours} ชม.</span></div>
                <div class="flex justify-between"><span class="text-slate-500">วันที่ส่ง:</span> <span class="font-mono text-slate-600">\${p.submittedDate}</span></div>
              </div>

              <!-- Attached File Badge & Quick Open Button -->
              \${(() => {
                const hasFile = !!(p.fileName || p.planFileUrl || p.planFileDataUrl || p.driveUrl);
                const isPdf = (p.fileName && p.fileName.toLowerCase().endsWith('.pdf')) || (p.planFileUrl && p.planFileUrl.toLowerCase().endsWith('.pdf'));
                const isDrive = !!p.driveUrl;
                const displayName = p.fileName || (isDrive ? 'Google Drive เอกสารแผน' : 'เอกสารแผนการสอน');

                if (hasFile) {
                  return \`
                    <div class="p-2.5 rounded-xl bg-blue-50/90 border border-blue-200 flex items-center justify-between gap-2">
                      <div class="flex items-center gap-2 min-w-0">
                        <span class="w-7 h-7 rounded-lg \${isPdf ? 'bg-red-100 text-red-600' : (isDrive ? 'bg-amber-100 text-amber-700' : 'bg-blue-100 text-blue-700')} flex items-center justify-center shrink-0">
                          <i data-lucide="\${isPdf ? 'file-text' : (isDrive ? 'cloud' : 'file')}" class="w-4 h-4"></i>
                        </span>
                        <div class="min-w-0">
                          <div class="font-extrabold text-slate-900 text-[11px] truncate" title="\${displayName}">\${displayName}</div>
                          <div class="text-[10px] text-slate-500 flex items-center gap-1">
                            <span class="font-semibold text-blue-700">\${isPdf ? 'PDF' : (isDrive ? 'Drive Cloud' : 'ไฟล์แนบ')}</span>
                            \${p.fileSize ? \`<span>• \${formatBytes(p.fileSize)}</span>\` : ''}
                          </div>
                        </div>
                      </div>
                      <button type="button" onclick="openPlanFileDirectly('\${p.id}')" class="px-2.5 py-1 bg-white hover:bg-blue-600 hover:text-white text-blue-700 border border-blue-300 rounded-lg text-xs font-bold transition shrink-0 flex items-center gap-1 shadow-xs">
                        <i data-lucide="external-link" class="w-3 h-3"></i> เปิดดูไฟล์
                      </button>
                    </div>
                  \`;
                } else {
                  return \`
                    <div class="p-2 rounded-xl bg-slate-50 border border-dashed border-slate-300 flex items-center justify-between text-slate-500 text-xs">
                      <span class="flex items-center gap-1 text-[11px]"><i data-lucide="paperclip" class="w-3.5 h-3.5 text-slate-400"></i> ยังไม่ได้แนบไฟล์</span>
                      \${(isDirectorOrAdmin || isPlanOwner) ? \`
                        <button type="button" onclick="openModalEditPlan('\${p.id}')" class="text-[11px] font-bold text-blue-600 hover:underline">+ แนบไฟล์</button>
                      \` : ''}
                    </div>
                  \`;
                }
              })()}

              <!-- Post-lesson status -->
              <div class="p-2.5 rounded-xl border \${isRecorded ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-slate-50 border-slate-200 text-slate-600'} text-xs flex items-center justify-between">
                <span class="flex items-center gap-1.5 font-bold">
                  <i data-lucide="\${isRecorded ? 'check-circle' : 'circle-dashed'}" class="w-4 h-4 \${isRecorded ? 'text-emerald-600' : 'text-slate-400'}"></i>
                  \${isRecorded ? 'บันทึกหลังแผนแล้ว' : 'ยังไม่บันทึกหลังแผน'}
                </span>
                <button onclick="openModalPostLesson('\${p.id}')" class="text-xs font-bold text-blue-700 hover:underline">
                  \${isRecorded ? 'ดู/แก้ไข' : '+ บันทึก'}
                </button>
              </div>

              \${isApproved ? \`
                <div class="p-2.5 bg-emerald-50 rounded-xl border border-emerald-200 text-xs space-y-1">
                  <div class="flex items-center justify-between">
                    <span class="text-emerald-800 font-extrabold flex items-center gap-1 text-[11px]">
                      <i data-lucide="stamp" class="w-3.5 h-3.5 text-emerald-600"></i> ผอ. อนุมัติ & ลงนามแล้ว
                    </span>
                    \${p.signatureStampUrl ? \`<img src="\${p.signatureStampUrl}" class="h-6 object-contain" alt="signature">\` : ''}
                  </div>
                  <p class="text-slate-600 italic text-[11px] line-clamp-1">"\${p.directorComment || 'อนุมัติ'}"</p>
                </div>
              \` : ''}
            </div>

            <!-- Action buttons (Ownership Protected) -->
            <div class="space-y-2 pt-3 border-t border-slate-100">
              <button onclick="openModalFullPlan('\${p.id}')" class="w-full py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-2 shadow-sm bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white transition">
                <i data-lucide="file-check-2" class="w-4 h-4"></i> ตรวจ & เปิดดูแผนการสอน (ไฟล์จริง)
              </button>`;

if (content.includes(oldCardMarkup)) {
  content = content.replace(oldCardMarkup, newCardMarkup);
  console.log('✅ 5. Updated renderLessonPlansGrid card markup');
} else {
  console.warn('⚠️ 5. Could not find oldCardMarkup in public/index.html');
}

// 6. Replace openModalSubmitPlan, openModalEditPlan, and handleSubmitPlan
const oldFuncsBlock = `    function openModalSubmitPlan() {
      populateCommonDropdowns();
      const form = document.getElementById('formSubmitPlan');
      if (form) form.reset();

      const titleEl = document.getElementById('modalPlanTitle');
      if (titleEl) titleEl.textContent = 'ส่งแผนการจัดการเรียนรู้ใหม่';

      const editIdEl = document.getElementById('editPlanId');
      if (editIdEl) editIdEl.value = '';

      // Default term/year to active filter or state
      const curYear = document.getElementById('planFilterYear')?.value || state.academicYear || '2569';
      const curTerm = document.getElementById('planFilterTerm')?.value || state.term || '1';

      const yearSelect = document.getElementById('planYearSelect');
      if (yearSelect && curYear !== 'all') yearSelect.value = curYear;

      const termSelect = document.getElementById('planTermSelect');
      if (termSelect && curTerm !== 'all') termSelect.value = curTerm;

      // Auto-select logged-in teacher if applicable
      const teacherSelect = document.getElementById('planTeacherSelect');
      if (teacherSelect && state.currentRole === 'teacher' && state.currentUser) {
        for (let i = 0; i < teacherSelect.options.length; i++) {
          const opt = teacherSelect.options[i];
          if (opt.text.includes(state.currentUser.name || '')) {
            teacherSelect.selectedIndex = i;
            break;
          }
        }
      }

      openModal('modalSubmitPlan');
    }

    function openModalEditPlan(id) {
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
      const p = lessonPlansData.find(item => item.id === id);
      if (!p) return;

      const titleEl = document.getElementById('modalPlanTitle');
      if (titleEl) titleEl.textContent = \`แก้ไขแผนการจัดการเรียนรู้ (\${p.id})\`;

      const editIdEl = document.getElementById('editPlanId');
      if (editIdEl) editIdEl.value = p.id;

      const teacherSelect = document.getElementById('planTeacherSelect');
      if (teacherSelect) {
        if (p.teacherId) teacherSelect.value = p.teacherId;
        else {
          for (let i = 0; i < teacherSelect.options.length; i++) {
            if (teacherSelect.options[i].text.includes(p.teacherName)) {
              teacherSelect.selectedIndex = i;
              break;
            }
          }
        }
      }

      const classSelect = document.getElementById('planClassSelect');
      if (classSelect) classSelect.value = p.classroom || '';

      const subjInput = document.getElementById('planSubject');
      if (subjInput) subjInput.value = p.subject || '';

      const unitInput = document.getElementById('planUnitTitle');
      if (unitInput) unitInput.value = p.unitTitle || '';

      const hoursInput = document.getElementById('planHours');
      if (hoursInput) hoursInput.value = p.learningHours || 8;

      const termSelect = document.getElementById('planTermSelect');
      if (termSelect) termSelect.value = p.term || p.semester || '1';

      const yearSelect = document.getElementById('planYearSelect');
      if (yearSelect) yearSelect.value = p.academicYear || '2569';

      openModal('modalSubmitPlan');
    }

    async function handleSubmitPlan(e) {
      e.preventDefault();
      const editId = document.getElementById('editPlanId')?.value;
      const teacherSelect = document.getElementById('planTeacherSelect');
      const teacherName = teacherSelect.options[teacherSelect.selectedIndex]?.text?.split(' (')[0] || '';
      const teacherId = teacherSelect.value;
      const classroom = document.getElementById('planClassSelect')?.value || '';
      const subject = document.getElementById('planSubject')?.value || '';
      const unitTitle = document.getElementById('planUnitTitle')?.value || '';
      const learningHours = Number(document.getElementById('planHours')?.value) || 8;
      const term = document.getElementById('planTermSelect')?.value || state.term || '1';
      const academicYear = document.getElementById('planYearSelect')?.value || state.academicYear || '2569';

      let planFileUrl = '';
      let fileName = 'แผนการสอน.pdf';

      const fileInput = document.getElementById('planFileInput');
      if (fileInput && fileInput.files.length > 0) {
        try {
          showLoading(true, 'กำลังอัปโหลดไฟล์แผนการสอน...');
          const fileObj = await fileToBase64(fileInput.files[0]);
          const uploadRes = await callBackend('uploadFile', { ...fileObj, subfolder: 'plans' });
          if (uploadRes && uploadRes.downloadUrl) {
            planFileUrl = uploadRes.downloadUrl;
            fileName = fileInput.files[0].name;
          }
        } catch (err) {
          console.warn('Upload fallback to mock file', err);
        } finally {
          showLoading(false);
        }
      }

      if (editId) {
        // Edit existing plan
        const idx = lessonPlansData.findIndex(item => item.id === editId);
        if (idx !== -1) {
          lessonPlansData[idx] = {
            ...lessonPlansData[idx],
            teacherId,
            teacherName,
            classroom,
            subject,
            unitTitle,
            learningHours,
            term,
            semester: term,
            academicYear,
            ...(planFileUrl ? { planFileUrl, fileName } : {})
          };
          saveLessonPlansToStorage();
          if (typeof showToast === 'function') {
            showToast(\`✅ บันทึกการแก้ไขแผน \${editId} เรียบร้อยแล้ว\`);
          }
        }
      } else {
        // Create new plan
        const newId = \`LP-\${Date.now().toString().slice(-4)}\`;
        const newPlan = {
          id: newId,
          teacherId,
          teacherName,
          classroom,
          subject,
          unitTitle,
          learningHours,
          term,
          semester: term,
          academicYear,
          submittedDate: new Date().toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric' }),
          status: 'รออนุมัติ',
          planFileUrl,
          fileName,
          directorComment: '',
          signatureStampUrl: '',
          postLesson: { isRecorded: false, result: '', problem: '', solution: '' }
        };
        lessonPlansData.unshift(newPlan);
        saveLessonPlansToStorage();
        if (typeof showToast === 'function') {
          showToast(\`✅ ส่งแผนการจัดการเรียนรู้ \${newId} เรียบร้อยแล้ว\`);
        }
      }

      closeModal('modalSubmitPlan');
      loadLessonPlans();
    }`;

const newFuncsBlock = `    // Plan File IndexedDB Manager for persistent large file storage
    const PlanFileManager = {
      dbName: 'SchoolAcademicMIS_PlanFilesDB',
      dbVersion: 1,
      storeName: 'plan_files',
      _db: null,

      async getDB() {
        if (this._db) return this._db;
        return new Promise((resolve, reject) => {
          if (!window.indexedDB) {
            console.warn('IndexedDB not supported');
            return resolve(null);
          }
          const req = indexedDB.open(this.dbName, this.dbVersion);
          req.onupgradeneeded = (e) => {
            const db = e.target.result;
            if (!db.objectStoreNames.contains(this.storeName)) {
              db.createObjectStore(this.storeName, { keyPath: 'planId' });
            }
          };
          req.onsuccess = (e) => {
            this._db = e.target.result;
            resolve(this._db);
          };
          req.onerror = () => resolve(null);
        });
      },

      async saveFile(planId, data) {
        try {
          const db = await this.getDB();
          if (!db) return false;
          return new Promise((resolve) => {
            const tx = db.transaction(this.storeName, 'readwrite');
            const store = tx.objectStore(this.storeName);
            store.put({ planId, ...data, savedAt: new Date().toISOString() });
            tx.oncomplete = () => resolve(true);
            tx.onerror = () => resolve(false);
          });
        } catch (err) {
          console.warn('PlanFileManager saveFile error:', err);
          return false;
        }
      },

      async getFile(planId) {
        try {
          const db = await this.getDB();
          if (!db) return null;
          return new Promise((resolve) => {
            const tx = db.transaction(this.storeName, 'readonly');
            const store = tx.objectStore(this.storeName);
            const req = store.get(planId);
            req.onsuccess = () => resolve(req.result || null);
            req.onerror = () => resolve(null);
          });
        } catch (err) {
          console.warn('PlanFileManager getFile error:', err);
          return null;
        }
      },

      async deleteFile(planId) {
        try {
          const db = await this.getDB();
          if (!db) return false;
          return new Promise((resolve) => {
            const tx = db.transaction(this.storeName, 'readwrite');
            const store = tx.objectStore(this.storeName);
            store.delete(planId);
            tx.oncomplete = () => resolve(true);
            tx.onerror = () => resolve(false);
          });
        } catch (err) {
          return false;
        }
      }
    };

    function formatBytes(bytes, decimals = 1) {
      if (!bytes || bytes === 0) return '0 B';
      const k = 1024;
      const dm = decimals < 0 ? 0 : decimals;
      const sizes = ['B', 'KB', 'MB', 'GB'];
      const i = Math.floor(Math.log(bytes) / Math.log(k));
      return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
    }

    function dataURLtoBlob(dataurl) {
      const arr = dataurl.split(',');
      const mime = arr[0].match(/:(.*?);/)[1];
      const bstr = atob(arr[1]);
      let n = bstr.length;
      const u8arr = new Uint8Array(n);
      while(n--) {
        u8arr[n] = bstr.charCodeAt(n);
      }
      return new Blob([u8arr], {type: mime});
    }

    function convertDriveUrlToEmbed(url) {
      if (!url) return '';
      url = url.trim();
      const driveMatch = url.match(/drive\\.google\\.com\\/file\\/d\\/([a-zA-Z0-9_-]+)/);
      if (driveMatch) return \`https://drive.google.com/file/d/\${driveMatch[1]}/preview\`;
      const docsMatch = url.match(/docs\\.google\\.com\\/document\\/d\\/([a-zA-Z0-9_-]+)/);
      if (docsMatch) return \`https://docs.google.com/document/d/\${docsMatch[1]}/preview\`;
      const slidesMatch = url.match(/docs\\.google\\.com\\/presentation\\/d\\/([a-zA-Z0-9_-]+)/);
      if (slidesMatch) return \`https://docs.google.com/presentation/d/\${slidesMatch[1]}/embed\`;
      const sheetsMatch = url.match(/docs\\.google\\.com\\/spreadsheets\\/d\\/([a-zA-Z0-9_-]+)/);
      if (sheetsMatch) return \`https://docs.google.com/spreadsheets/d/\${sheetsMatch[1]}/preview\`;
      return url;
    }

    function handlePlanFileInputChange(e) {
      const input = e.target;
      if (input && input.files && input.files.length > 0) {
        const file = input.files[0];
        const badge = document.getElementById('planFileSelectedBadge');
        const nameEl = document.getElementById('planFileSelectedName');
        const sizeEl = document.getElementById('planFileSelectedSize');
        if (nameEl) nameEl.textContent = file.name;
        if (sizeEl) sizeEl.textContent = \`(\${formatBytes(file.size)})\`;
        if (badge) badge.classList.remove('hidden');
      }
    }

    function clearPlanFileInput() {
      const input = document.getElementById('planFileInput');
      if (input) input.value = '';
      const badge = document.getElementById('planFileSelectedBadge');
      if (badge) badge.classList.add('hidden');
    }

    function previewCurrentPlanFileInModal() {
      const editId = document.getElementById('editPlanId')?.value;
      if (editId) openPlanFileDirectly(editId);
    }

    function openModalSubmitPlan() {
      populateCommonDropdowns();
      const form = document.getElementById('formSubmitPlan');
      if (form) form.reset();

      const titleEl = document.getElementById('modalSubmitPlanTitle') || document.getElementById('modalPlanTitle');
      if (titleEl) titleEl.textContent = 'ส่งแผนการจัดการเรียนรู้ออนไลน์';

      const btnAction = document.getElementById('btnSubmitPlanModalAction');
      if (btnAction) btnAction.textContent = 'ส่งแผนเพื่อรอตรวจ';

      const editIdEl = document.getElementById('editPlanId');
      if (editIdEl) editIdEl.value = '';

      const currentFileInfo = document.getElementById('planCurrentFileInfo');
      if (currentFileInfo) currentFileInfo.classList.add('hidden');

      clearPlanFileInput();
      const driveInput = document.getElementById('planDriveUrl');
      if (driveInput) driveInput.value = '';

      // Default term/year to active filter or state
      const curYear = document.getElementById('planFilterYear')?.value || state.academicYear || '2569';
      const curTerm = document.getElementById('planFilterTerm')?.value || state.term || '1';

      const yearSelect = document.getElementById('planYearSelect');
      if (yearSelect && curYear !== 'all') yearSelect.value = curYear;

      const termSelect = document.getElementById('planTermSelect');
      if (termSelect && curTerm !== 'all') termSelect.value = curTerm;

      // Auto-select logged-in teacher if applicable
      const teacherSelect = document.getElementById('planTeacherSelect');
      if (teacherSelect && state.currentRole === 'teacher' && state.currentUser) {
        for (let i = 0; i < teacherSelect.options.length; i++) {
          const opt = teacherSelect.options[i];
          if (opt.text.includes(state.currentUser.name || '')) {
            teacherSelect.selectedIndex = i;
            break;
          }
        }
      }

      openModal('modalSubmitPlan');
      if (window.lucide) lucide.createIcons();
    }

    function openModalEditPlan(id) {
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
      const p = lessonPlansData.find(item => item.id === id);
      if (!p) return;

      const titleEl = document.getElementById('modalSubmitPlanTitle') || document.getElementById('modalPlanTitle');
      if (titleEl) titleEl.textContent = \`แก้ไขแผนการจัดการเรียนรู้ (\${p.id})\`;

      const btnAction = document.getElementById('btnSubmitPlanModalAction');
      if (btnAction) btnAction.textContent = 'บันทึกการแก้ไขแผน';

      const editIdEl = document.getElementById('editPlanId');
      if (editIdEl) editIdEl.value = p.id;

      const teacherSelect = document.getElementById('planTeacherSelect');
      if (teacherSelect) {
        if (p.teacherId) teacherSelect.value = p.teacherId;
        else {
          for (let i = 0; i < teacherSelect.options.length; i++) {
            if (teacherSelect.options[i].text.includes(p.teacherName)) {
              teacherSelect.selectedIndex = i;
              break;
            }
          }
        }
      }

      const classSelect = document.getElementById('planClassSelect');
      if (classSelect) classSelect.value = p.classroom || '';

      const subjInput = document.getElementById('planSubject');
      if (subjInput) subjInput.value = p.subject || '';

      const unitInput = document.getElementById('planUnitTitle');
      if (unitInput) unitInput.value = p.unitTitle || '';

      const hoursInput = document.getElementById('planHours');
      if (hoursInput) hoursInput.value = p.learningHours || 8;

      const termSelect = document.getElementById('planTermSelect');
      if (termSelect) termSelect.value = p.term || p.semester || '1';

      const yearSelect = document.getElementById('planYearSelect');
      if (yearSelect) yearSelect.value = p.academicYear || '2569';

      const driveInput = document.getElementById('planDriveUrl');
      if (driveInput) driveInput.value = p.driveUrl || '';

      // Existing attached file info banner
      const currentFileInfo = document.getElementById('planCurrentFileInfo');
      const currentFileName = document.getElementById('planCurrentFileName');
      if (currentFileInfo && currentFileName) {
        if (p.fileName || p.driveUrl) {
          currentFileName.textContent = p.fileName ? \`แนบไฟล์แล้ว: \${p.fileName}\` : \`ลิงก์ Google Drive: \${p.driveUrl}\`;
          currentFileInfo.classList.remove('hidden');
        } else {
          currentFileInfo.classList.add('hidden');
        }
      }

      clearPlanFileInput();
      openModal('modalSubmitPlan');
      if (window.lucide) lucide.createIcons();
    }

    async function handleSubmitPlan(e) {
      e.preventDefault();
      const editId = document.getElementById('editPlanId')?.value;
      const teacherSelect = document.getElementById('planTeacherSelect');
      const teacherName = teacherSelect.options[teacherSelect.selectedIndex]?.text?.split(' (')[0] || '';
      const teacherId = teacherSelect.value;
      const classroom = document.getElementById('planClassSelect')?.value || '';
      const subject = document.getElementById('planSubject')?.value || '';
      const unitTitle = document.getElementById('planUnitTitle')?.value || '';
      const learningHours = Number(document.getElementById('planHours')?.value) || 8;
      const term = document.getElementById('planTermSelect')?.value || state.term || '1';
      const academicYear = document.getElementById('planYearSelect')?.value || state.academicYear || '2569';
      const driveUrl = (document.getElementById('planDriveUrl')?.value || '').trim();

      const planId = editId || \`LP-\${Date.now().toString().slice(-4)}\`;
      let planFileUrl = '';
      let fileName = '';
      let fileSize = 0;
      let fileType = '';
      let planFileDataUrl = '';

      const fileInput = document.getElementById('planFileInput');
      if (fileInput && fileInput.files.length > 0) {
        const file = fileInput.files[0];
        fileName = file.name;
        fileSize = file.size;
        fileType = file.type || 'application/pdf';

        try {
          showLoading(true, 'กำลังบันทึกไฟล์แผนการสอนลงในระบบ...');
          planFileDataUrl = await new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => resolve(reader.result);
            reader.onerror = reject;
            reader.readAsDataURL(file);
          });

          // Save into IndexedDB for persistent local storage
          await PlanFileManager.saveFile(planId, {
            fileName,
            fileType,
            fileSize,
            fileDataUrl: planFileDataUrl
          });

          planFileUrl = planFileDataUrl;
        } catch (err) {
          console.warn('File save error:', err);
        } finally {
          showLoading(false);
        }
      }

      if (editId) {
        // Edit existing plan
        const idx = lessonPlansData.findIndex(item => item.id === editId);
        if (idx !== -1) {
          const prev = lessonPlansData[idx];
          lessonPlansData[idx] = {
            ...prev,
            teacherId,
            teacherName,
            classroom,
            subject,
            unitTitle,
            learningHours,
            term,
            semester: term,
            academicYear,
            ...(driveUrl ? { driveUrl } : (prev.driveUrl ? { driveUrl: prev.driveUrl } : {})),
            ...(planFileDataUrl ? { planFileDataUrl, planFileUrl, fileName, fileSize, fileType } : {})
          };
          saveLessonPlansToStorage();
          if (typeof showToast === 'function') {
            showToast(\`✅ บันทึกการแก้ไขแผน \${editId} เรียบร้อยแล้ว\`);
          }
        }
      } else {
        // Create new plan
        const newPlan = {
          id: planId,
          teacherId,
          teacherName,
          classroom,
          subject,
          unitTitle,
          learningHours,
          term,
          semester: term,
          academicYear,
          submittedDate: new Date().toLocaleDateString('th-TH', { year: 'numeric', month: 'short', day: 'numeric' }),
          status: 'รออนุมัติ',
          planFileUrl: planFileUrl || '',
          planFileDataUrl: planFileDataUrl || '',
          fileName: fileName || (driveUrl ? 'Google Drive เอกสารแผน' : 'แผนการสอน.pdf'),
          fileSize: fileSize || 0,
          fileType: fileType || '',
          driveUrl: driveUrl || '',
          directorComment: '',
          signatureStampUrl: '',
          postLesson: { isRecorded: false, result: '', problem: '', solution: '' }
        };
        lessonPlansData.unshift(newPlan);
        saveLessonPlansToStorage();
        if (typeof showToast === 'function') {
          showToast(\`✅ ส่งแผนการจัดการเรียนรู้ \${planId} เรียบร้อยแล้ว\`);
        }
      }

      closeModal('modalSubmitPlan');
      loadLessonPlans();
    }`;

if (content.includes(oldFuncsBlock)) {
  content = content.replace(oldFuncsBlock, newFuncsBlock);
  console.log('✅ 6. Replaced openModalSubmitPlan, openModalEditPlan, and handleSubmitPlan');
} else {
  console.warn('⚠️ 6. Could not find oldFuncsBlock');
}

// 7. Replace openModalFullPlan and add viewer helpers
const oldOpenModalFullPlanBlock = `    function openModalFullPlan(id) {
      currentViewingPlanId = id;
      const p = lessonPlansData.find(item => item.id === id);
      if (!p) return;

      const school = state.schoolInfo || {};
      const ped = getFullPlanPedagogy(p);
      const isApproved = p.status === 'อนุมัติแล้ว';
      const isRecorded = p.postLesson && p.postLesson.isRecorded;

      // Update Header
      const badgeEl = document.getElementById('fullPlanIdBadge');
      if (badgeEl) badgeEl.textContent = p.id;

      const openFileBtn = document.getElementById('btnFullPlanOpenFile');
      if (openFileBtn) {
        if (p.planFileUrl && p.planFileUrl !== '#' && p.planFileUrl.startsWith('http')) {
          openFileBtn.href = p.planFileUrl;
          openFileBtn.classList.remove('hidden');
          openFileBtn.classList.add('flex');
        } else {
          openFileBtn.classList.add('hidden');
          openFileBtn.classList.remove('flex');
        }
      }

      const footerMeta = document.getElementById('fullPlanFooterMeta');
      if (footerMeta) {
        footerMeta.textContent = \`\${p.subject} • ครูผู้สอน: \${p.teacherName} • \${school.name || 'โรงเรียนดงสวรรค์วิทยา'}\`;
      }

      // Render Modal Body
      const body = document.getElementById('fullPlanModalBody');
      if (!body) return;

      body.innerHTML = \`
        <!-- COVER / HEADER BANNER -->
        <div class="p-6 bg-gradient-to-br from-blue-900 via-indigo-900 to-slate-900 text-white rounded-2xl shadow-md border border-blue-800">
          <div class="flex flex-col md:flex-row items-center md:items-start justify-between gap-5">
            <div class="flex items-center gap-4">
              <div class="w-16 h-16 rounded-2xl bg-white p-2 flex items-center justify-center shadow-lg border border-white/20 shrink-0">
                \${school.logoBase64 ? \`<img src="\${school.logoBase64}" class="w-full h-full object-contain" alt="Logo">\` : \`<i data-lucide="graduation-cap" class="w-10 h-10 text-blue-900"></i>\`}
              </div>
              <div>
                <span class="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-500/30 text-blue-200 border border-blue-400/40 mb-1">
                  \${ped.learningArea}
                </span>
                <h2 class="text-xl sm:text-2xl font-black text-white leading-tight">\${p.unitTitle}</h2>
                <p class="text-xs text-blue-200 mt-1">\${school.name || 'โรงเรียนดงสวรรค์วิทยา'} • \${ped.termYear}</p>
              </div>
            </div>
            <div class="flex flex-row md:flex-col items-end gap-2 shrink-0">
              <span class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold \${isApproved ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/40' : 'bg-amber-500/20 text-amber-300 border border-amber-400/40'}">
                <span class="w-2 h-2 rounded-full \${isApproved ? 'bg-emerald-400' : 'bg-amber-400'}"></span> \${p.status}
              </span>
              <span class="text-xs text-slate-300 font-mono">รหัสแผน: \${p.id}</span>
            </div>
          </div>

          <!-- Quick Metadata Grid -->
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5 pt-4 border-t border-white/10 text-xs">
            <div class="bg-white/10 rounded-xl p-2.5">
              <div class="text-blue-200 text-[11px]">รายวิชา / รหัสวิชา</div>
              <div class="font-bold text-white mt-0.5">\${p.subject}</div>
            </div>
            <div class="bg-white/10 rounded-xl p-2.5">
              <div class="text-blue-200 text-[11px]">ระดับชั้น / เวลาเรียน</div>
              <div class="font-bold text-white mt-0.5">\${p.classroom} • \${p.learningHours} ชั่วโมง</div>
            </div>
            <div class="bg-white/10 rounded-xl p-2.5">
              <div class="text-blue-200 text-[11px]">ครูผู้สอน</div>
              <div class="font-bold text-white mt-0.5">\${p.teacherName}</div>
            </div>
            <div class="bg-white/10 rounded-xl p-2.5">
              <div class="text-blue-200 text-[11px]">วันที่ส่งแผน</div>
              <div class="font-bold text-white mt-0.5">\${p.submittedDate}</div>
            </div>
          </div>
        </div>

        <!-- SECTION 1: สาระสำคัญ / ความคิดรวบยอด -->
        <div class="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm">
          <h3 class="text-base font-extrabold text-blue-900 flex items-center gap-2 mb-3">
            <span class="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">1</span>
            สาระสำคัญ / ความคิดรวบยอด (Concept)
          </h3>
          <p class="text-sm text-slate-700 leading-relaxed indent-8 text-justify bg-slate-50 p-4 rounded-xl border border-slate-100">
            \${ped.concept}
          </p>
        </div>

        <!-- SECTION 2: มาตรฐานการเรียนรู้และตัวชี้วัด -->
        <div class="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm">
          <h3 class="text-base font-extrabold text-blue-900 flex items-center gap-2 mb-3">
            <span class="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">2</span>
            มาตรฐานการเรียนรู้และตัวชี้วัด (Standards & Indicators)
          </h3>
          <ul class="space-y-2 text-sm text-slate-700">
            \${ped.standards.map(st => \`
              <li class="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-100">
                <i data-lucide="check-circle-2" class="w-5 h-5 text-emerald-600 shrink-0 mt-0.5"></i>
                <span>\${st}</span>
              </li>
            \`).join('')}
          </ul>
        </div>

        <!-- SECTION 3: จุดประสงค์การเรียนรู้ (K-P-A) -->
        <div class="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm">
          <h3 class="text-base font-extrabold text-blue-900 flex items-center gap-2 mb-3">
            <span class="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">3</span>
            จุดประสงค์การเรียนรู้ (Learning Objectives: K - P - A)
          </h3>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
            <div class="p-4 rounded-xl bg-blue-50/60 border border-blue-200">
              <div class="flex items-center gap-2 font-bold text-blue-900 mb-2">
                <span class="px-2 py-0.5 bg-blue-600 text-white rounded text-xs">K</span> ด้านความรู้ (Knowledge)
              </div>
              <p class="text-slate-700 leading-relaxed">\${ped.kpa.k}</p>
            </div>
            <div class="p-4 rounded-xl bg-indigo-50/60 border border-indigo-200">
              <div class="flex items-center gap-2 font-bold text-indigo-900 mb-2">
                <span class="px-2 py-0.5 bg-indigo-600 text-white rounded text-xs">P</span> ด้านทักษะ/กระบวนการ (Practice)
              </div>
              <p class="text-slate-700 leading-relaxed">\${ped.kpa.p}</p>
            </div>
            <div class="p-4 rounded-xl bg-teal-50/60 border border-teal-200">
              <div class="flex items-center gap-2 font-bold text-teal-900 mb-2">
                <span class="px-2 py-0.5 bg-teal-600 text-white rounded text-xs">A</span> ด้านคุณลักษณะ (Attitude)
              </div>
              <p class="text-slate-700 leading-relaxed">\${ped.kpa.a}</p>
            </div>
          </div>
        </div>

        <!-- SECTION 4: สาระการเรียนรู้ -->
        <div class="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm">
          <h3 class="text-base font-extrabold text-blue-900 flex items-center gap-2 mb-3">
            <span class="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">4</span>
            สาระการเรียนรู้ (Content Outline)
          </h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
            \${ped.contents.map(ct => \`
              <div class="p-3 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-2">
                <i data-lucide="bookmark" class="w-4 h-4 text-blue-600 shrink-0"></i>
                <span class="font-medium text-slate-800">\${ct}</span>
              </div>
            \`).join('')}
          </div>
        </div>

        <!-- SECTION 5: กิจกรรมการจัดการเรียนรู้เชิงรุก (Active Learning 5 ขั้น) -->
        <div class="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm">
          <div class="flex justify-between items-center mb-4">
            <h3 class="text-base font-extrabold text-blue-900 flex items-center gap-2">
              <span class="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">5</span>
              กิจกรรมการจัดการเรียนรู้เชิงรุก (Active Learning 5 ขั้นตอน)
            </h3>
            <span class="px-3 py-1 bg-blue-100 text-blue-800 text-xs font-bold rounded-full">เวลารวม \${p.learningHours * 50 || 120} นาที</span>
          </div>

          <div class="space-y-3">
            \${ped.activities.map((act, idx) => \`
              <div class="p-4 rounded-xl border border-slate-200 bg-slate-50 hover:bg-blue-50/30 transition">
                <div class="flex items-center justify-between gap-2 mb-1.5">
                  <h4 class="font-bold text-slate-900 text-sm flex items-center gap-2">
                    <span class="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-bold">\${idx + 1}</span>
                    \${act.step}
                  </h4>
                  <span class="text-xs font-bold text-blue-700 bg-white px-2.5 py-0.5 rounded-full border border-blue-200">\${act.time}</span>
                </div>
                <p class="text-xs sm:text-sm text-slate-700 leading-relaxed pl-8">\${act.desc}</p>
              </div>
            \`).join('')}
          </div>
        </div>

        <!-- SECTION 6: สื่อ นวัตกรรม แหล่งเรียนรู้ -->
        <div class="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm">
          <h3 class="text-base font-extrabold text-blue-900 flex items-center gap-2 mb-3">
            <span class="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">6</span>
            สื่อ นวัตกรรม และแหล่งการเรียนรู้ (Media & Resources)
          </h3>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
            \${ped.media.map(m => \`
              <div class="flex items-center gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200">
                <i data-lucide="layers" class="w-4 h-4 text-indigo-600 shrink-0"></i>
                <span class="text-slate-800">\${m}</span>
              </div>
            \`).join('')}
          </div>
        </div>

        <!-- SECTION 7: การวัดและประเมินผลการเรียนรู้ -->
        <div class="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm">
          <h3 class="text-base font-extrabold text-blue-900 flex items-center gap-2 mb-3">
            <span class="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">7</span>
            การวัดและประเมินผลการเรียนรู้ (Measurement & Evaluation)
          </h3>
          <div class="overflow-x-auto rounded-xl border border-slate-200">
            <table class="w-full text-left text-xs sm:text-sm">
              <thead class="bg-slate-100 text-slate-700 font-bold">
                <tr>
                  <th class="p-3 border-b">รายการประเมิน</th>
                  <th class="p-3 border-b">วิธีการวัด</th>
                  <th class="p-3 border-b">เครื่องมือวัด</th>
                  <th class="p-3 border-b">เกณฑ์การผ่าน</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-slate-200 text-slate-700">
                \${ped.evaluations.map(ev => \`
                  <tr class="hover:bg-slate-50">
                    <td class="p-3 font-medium">\${ev.item}</td>
                    <td class="p-3">\${ev.method}</td>
                    <td class="p-3">\${ev.tool}</td>
                    <td class="p-3 font-bold text-emerald-700">\${ev.criteria}</td>
                  </tr>
                \`).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- SECTION 8: บันทึกผลหลังการจัดการเรียนรู้ -->
        <div class="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm">
          <div class="flex justify-between items-center mb-3">
            <h3 class="text-base font-extrabold text-blue-900 flex items-center gap-2">
              <span class="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">8</span>
              บันทึกผลหลังการจัดการเรียนรู้ (Post-Lesson Record & Reflection)
            </h3>
            <button onclick="openModalPostLesson('\${p.id}')" class="text-xs font-bold text-blue-700 hover:underline">
              \${isRecorded ? 'แก้ไขบันทึก' : '+ กรอกบันทึกหลังสอน'}
            </button>
          </div>

          <div class="space-y-3 text-xs sm:text-sm">
            <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
              <div class="font-bold text-slate-900 mb-1">1. ผลการจัดกิจกรรมการเรียนรู้:</div>
              <p class="text-slate-700">\${p.postLesson?.result || '<span class="text-slate-400 italic">ยังไม่ได้บันทึกผลการจัดการเรียนรู้</span>'}</p>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <div class="font-bold text-slate-900 mb-1">2. ปัญหาและอุปสรรค:</div>
                <p class="text-slate-700">\${p.postLesson?.problem || '-'}</p>
              </div>
              <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <div class="font-bold text-slate-900 mb-1">3. แนวทางแก้ไข / การพัฒนา:</div>
                <p class="text-slate-700">\${p.postLesson?.solution || '-'}</p>
              </div>
            </div>
            <div class="text-right pt-2 text-xs text-slate-600">
              ลงชื่อ ................................................................ ครูผู้สอน (\${p.teacherName})
              \${p.postLesson?.recordedDate ? \`<div class="text-[11px] text-slate-400 mt-1">บันทึกเมื่อ: \${p.postLesson.recordedDate}</div>\` : ''}
            </div>
          </div>
        </div>

        <!-- SECTION 9: การตรวจและอนุมัติของผู้บริหาร -->
        <div class="bg-emerald-50/60 border-2 border-emerald-300 rounded-2xl p-5 sm:p-6 shadow-sm">
          <div class="flex justify-between items-center mb-3">
            <h3 class="text-base font-extrabold text-emerald-950 flex items-center gap-2">
              <span class="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center text-xs font-bold">9</span>
              การตรวจ กลั่นกรอง และอนุมัติของผู้บริหารสถานศึกษา
            </h3>
            <span class="px-3 py-1 rounded-full text-xs font-bold \${isApproved ? 'bg-emerald-200 text-emerald-900' : 'bg-amber-200 text-amber-900'}">
              สถานะ: \${p.status}
            </span>
          </div>

          <div class="space-y-4">
            <div class="bg-white p-4 rounded-xl border border-emerald-200 text-xs sm:text-sm">
              <div class="font-bold text-emerald-900 mb-1">ความเห็น / คำสั่งของผู้อำนวยการสถานศึกษา:</div>
              <p class="italic text-slate-800 text-sm">
                "\${p.directorComment || (isApproved ? 'อนุมัติให้ใช้จัดการเรียนรู้ได้ตามแผน' : 'อยู่ระหว่างรอการตรวจพิจารณาอนุมัติ')}"
              </p>
            </div>

            <div class="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <div class="text-xs text-slate-500">
                <div>โรงเรียนดงสวรรค์วิทยา สังกัดสำนักงานคณะกรรมการการศึกษาขั้นพื้นฐาน</div>
                <div class="font-mono text-[11px]">Digital Verification ID: \${p.id}-MIS-2569</div>
              </div>
              <div class="text-center">
                \${p.signatureStampUrl ? \`
                  <div class="mb-1"><img src="\${p.signatureStampUrl}" class="h-12 mx-auto object-contain" alt="Signature"></div>
                \` : \`
                  <div class="h-10 text-slate-400 italic text-xs flex items-center justify-center">...................................................</div>
                \`}
                <div class="text-xs font-bold text-slate-900">( \${school.directorName || 'นางรัษฎาภรณ์ ศิริมาตย์'} )</div>
                <div class="text-[11px] text-slate-500">\${school.directorPosition || 'ผู้อำนวยการโรงเรียนดงสวรรค์วิทยา'}</div>
                \${p.approvedDate ? \`<div class="text-[10px] text-emerald-700 font-mono mt-0.5">อนุมัติเมื่อ: \${p.approvedDate}</div>\` : ''}
              </div>
            </div>
          </div>
        </div>
      \`;

      openModal('modalFullPlan');
      if (window.lucide) lucide.createIcons();
    }`;

const newOpenModalFullPlanBlock = `    function switchFullPlanTab(tabKey) {
      const tabs = ['file', 'approval', 'pedagogy'];
      tabs.forEach(t => {
        const btn = document.getElementById(\`fullPlanTabBtn_\${t}\`);
        const content = document.getElementById(\`fullPlanContent_\${t}\`);
        if (t === tabKey) {
          if (btn) {
            btn.className = 'px-3.5 sm:px-5 py-2.5 text-xs sm:text-sm font-extrabold border-b-2 border-blue-600 text-blue-700 bg-white rounded-t-xl flex items-center gap-2 shadow-xs transition shrink-0';
          }
          if (content) content.classList.remove('hidden');
        } else {
          if (btn) {
            btn.className = 'px-3.5 sm:px-5 py-2.5 text-xs sm:text-sm font-bold border-b-2 border-transparent text-slate-600 hover:text-slate-900 rounded-t-xl flex items-center gap-2 transition shrink-0';
          }
          if (content) content.classList.add('hidden');
        }
      });
      if (window.lucide) lucide.createIcons();
    }

    async function openPlanFileDirectly(id) {
      const p = (lessonPlansData || []).find(item => item.id === id);
      if (!p) return;

      if (p.driveUrl && p.driveUrl.startsWith('http')) {
        window.open(p.driveUrl, '_blank');
        return;
      }

      let dataUrl = p.planFileDataUrl || p.planFileUrl;
      let fileName = p.fileName || 'แผนการสอน.pdf';

      try {
        const stored = await PlanFileManager.getFile(id);
        if (stored && stored.fileDataUrl) {
          dataUrl = stored.fileDataUrl;
          if (stored.fileName) fileName = stored.fileName;
        }
      } catch (e) {}

      if (dataUrl && dataUrl !== '#') {
        if (dataUrl.startsWith('data:')) {
          try {
            const blob = dataURLtoBlob(dataUrl);
            const blobUrl = URL.createObjectURL(blob);
            window.open(blobUrl, '_blank');
          } catch (e) {
            window.open(dataUrl, '_blank');
          }
        } else {
          window.open(dataUrl, '_blank');
        }
        return;
      }

      openModalFullPlan(id);
    }

    async function openPlanFileFullscreen(id) {
      await openPlanFileDirectly(id);
    }

    async function downloadPlanFile(id) {
      const p = (lessonPlansData || []).find(item => item.id === id);
      if (!p) return;

      let dataUrl = p.planFileDataUrl || p.planFileUrl;
      let fileName = p.fileName || \`\${p.subject}_\${p.unitTitle}.pdf\`;

      try {
        const stored = await PlanFileManager.getFile(id);
        if (stored && stored.fileDataUrl) {
          dataUrl = stored.fileDataUrl;
          if (stored.fileName) fileName = stored.fileName;
        }
      } catch (e) {}

      if (p.driveUrl && (!dataUrl || dataUrl === '#')) {
        window.open(p.driveUrl, '_blank');
        return;
      }

      if (dataUrl && dataUrl.startsWith('data:')) {
        try {
          const blob = dataURLtoBlob(dataUrl);
          const blobUrl = URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = blobUrl;
          a.download = fileName;
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(() => URL.revokeObjectURL(blobUrl), 30000);
        } catch (e) {
          window.open(dataUrl, '_blank');
        }
      } else if (dataUrl && dataUrl !== '#') {
        const a = document.createElement('a');
        a.href = dataUrl;
        a.download = fileName;
        document.body.appendChild(a);
        a.click();
        a.remove();
      } else {
        alert('⚠️ ไม่พบไฟล์แผนการสอนสำหรับดาวน์โหลด คุณครูสามารถแนบไฟล์ใหม่ได้');
      }
    }

    async function openModalFullPlan(id) {
      currentViewingPlanId = id;
      const p = lessonPlansData.find(item => item.id === id);
      if (!p) return;

      const school = state.schoolInfo || {};
      const ped = getFullPlanPedagogy(p);
      const isApproved = p.status === 'อนุมัติแล้ว';
      const isRecorded = p.postLesson && p.postLesson.isRecorded;

      // Update Header
      const badgeEl = document.getElementById('fullPlanIdBadge');
      if (badgeEl) badgeEl.textContent = p.id;

      const titleEl = document.getElementById('fullPlanTitleText');
      if (titleEl) titleEl.textContent = p.unitTitle || 'แผนการจัดการเรียนรู้ฉบับสมบูรณ์';

      const subtitleEl = document.getElementById('fullPlanSubtitleText');
      if (subtitleEl) subtitleEl.textContent = \`\${p.subject} • ครู\${p.teacherName} • \${p.classroom} (\${p.learningHours} ชม.)\`;

      const openFileBtn = document.getElementById('btnFullPlanOpenFile');
      if (openFileBtn) {
        openFileBtn.classList.remove('hidden');
        openFileBtn.classList.add('flex');
      }

      const footerMeta = document.getElementById('fullPlanFooterMeta');
      if (footerMeta) {
        footerMeta.textContent = \`\${p.subject} • ครูผู้สอน: \${p.teacherName} • \${school.name || 'โรงเรียนดงสวรรค์วิทยา'}\`;
      }

      // 1. Fetch file from IndexedDB
      let fileData = null;
      try {
        fileData = await PlanFileManager.getFile(id);
      } catch (e) {}

      const effectiveDataUrl = (fileData && fileData.fileDataUrl) || p.planFileDataUrl || p.planFileUrl || '';
      const effectiveFileName = (fileData && fileData.fileName) || p.fileName || 'แผนการสอน.pdf';
      const effectiveFileSize = (fileData && fileData.fileSize) || p.fileSize || 0;
      const effectiveDriveUrl = p.driveUrl || '';

      // Render Tab 1: 📄 เอกสารแผนการสอนจริง
      const contentFileEl = document.getElementById('fullPlanContent_file');
      if (contentFileEl) {
        if (effectiveDriveUrl) {
          const embedUrl = convertDriveUrlToEmbed(effectiveDriveUrl);
          contentFileEl.innerHTML = \`
            <div class="space-y-3">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 bg-amber-50 rounded-2xl border border-amber-200">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold shrink-0">
                    <i data-lucide="cloud" class="w-5 h-5"></i>
                  </div>
                  <div class="min-w-0">
                    <div class="font-extrabold text-sm text-amber-950 flex items-center gap-1.5">
                      <span>เอกสารแผนการสอน (Google Drive Cloud)</span>
                      <span class="text-[10px] px-2 py-0.5 rounded-full bg-amber-200/70 text-amber-900 font-mono">ออนไลน์</span>
                    </div>
                    <div class="text-xs text-slate-500 truncate max-w-md">\${effectiveDriveUrl}</div>
                  </div>
                </div>
                <div class="flex items-center gap-2 shrink-0">
                  <a href="\${effectiveDriveUrl}" target="_blank" class="btn-ega-primary text-xs py-2 px-3.5 flex items-center gap-1.5 shadow-sm">
                    <i data-lucide="external-link" class="w-4 h-4"></i> เปิดใน Google Drive
                  </a>
                </div>
              </div>
              <div class="rounded-2xl overflow-hidden border border-slate-300 shadow-inner bg-slate-100 h-[68vh]">
                <iframe src="\${embedUrl}" class="w-full h-full border-0" allow="autoplay; encrypted-media" title="Google Drive Viewer"></iframe>
              </div>
            </div>
          \`;
        } else if (effectiveDataUrl && effectiveDataUrl !== '#') {
          const isPdf = effectiveFileName.toLowerCase().endsWith('.pdf') || effectiveDataUrl.includes('application/pdf');

          let previewSrc = effectiveDataUrl;
          if (effectiveDataUrl.startsWith('data:')) {
            try {
              const blob = dataURLtoBlob(effectiveDataUrl);
              previewSrc = URL.createObjectURL(blob);
            } catch (e) {
              previewSrc = effectiveDataUrl;
            }
          }

          contentFileEl.innerHTML = \`
            <div class="space-y-3">
              <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 bg-blue-50/80 rounded-2xl border border-blue-200">
                <div class="flex items-center gap-3">
                  <div class="w-10 h-10 rounded-xl \${isPdf ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-700'} flex items-center justify-center font-bold shrink-0 shadow-xs">
                    <i data-lucide="\${isPdf ? 'file-text' : 'file'}" class="w-5 h-5"></i>
                  </div>
                  <div class="min-w-0">
                    <div class="font-extrabold text-sm text-slate-900 truncate" title="\${effectiveFileName}">\${effectiveFileName}</div>
                    <div class="text-xs text-slate-500 flex items-center gap-2">
                      <span class="font-bold text-blue-700">\${isPdf ? 'เอกสาร PDF แผนการจัดการเรียนรู้' : 'ไฟล์เอกสาร'}</span>
                      \${effectiveFileSize ? \`<span>• \${formatBytes(effectiveFileSize)}</span>\` : ''}
                      <span>• รหัส \${p.id}</span>
                    </div>
                  </div>
                </div>
                <div class="flex items-center gap-2 shrink-0 flex-wrap">
                  <button type="button" onclick="openPlanFileFullscreen('\${p.id}')" class="px-3 py-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-xs">
                    <i data-lucide="maximize-2" class="w-3.5 h-3.5 text-blue-600"></i> เปิดเต็มจอ
                  </button>
                  <button type="button" onclick="downloadPlanFile('\${p.id}')" class="btn-ega-primary text-xs py-2 px-3.5 flex items-center gap-1.5 shadow-xs">
                    <i data-lucide="download" class="w-3.5 h-3.5"></i> ดาวน์โหลดไฟล์
                  </button>
                </div>
              </div>
              <div class="rounded-2xl overflow-hidden border border-slate-300 shadow-inner bg-slate-100 h-[68vh]">
                <iframe src="\${previewSrc}#toolbar=1" class="w-full h-full border-0" title="PDF Document Viewer"></iframe>
              </div>
            </div>
          \`;
        } else {
          // Empty State: No file attached yet
          contentFileEl.innerHTML = \`
            <div class="text-center py-12 px-6 bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl space-y-4">
              <div class="w-16 h-16 rounded-2xl bg-amber-100 text-amber-700 mx-auto flex items-center justify-center shadow-inner">
                <i data-lucide="file-question" class="w-8 h-8"></i>
              </div>
              <div class="space-y-1">
                <h4 class="font-extrabold text-slate-800 text-base">ยังไม่ได้แนบไฟล์เอกสารแผนการสอนสำหรับหน่วยการเรียนรู้นี้</h4>
                <p class="text-xs text-slate-500 max-w-md mx-auto">
                  คุณครูสามารถอัปโหลดไฟล์แผนการสอนฉบับจริง (PDF, Word) หรือวางลิงก์ Google Drive เพื่อให้ผู้บริหารตรวจและเปิดอ่านได้ทันที
                </p>
              </div>
              <div class="pt-2">
                <button type="button" onclick="closeModal('modalFullPlan'); openModalEditPlan('\${p.id}');" class="btn-ega-primary text-xs py-2.5 px-5 font-bold inline-flex items-center gap-2 shadow-md">
                  <i data-lucide="upload" class="w-4 h-4"></i> อัปโหลด / แนบไฟล์แผนการสอนเดี๋ยวนี้
                </button>
              </div>
            </div>
          \`;
        }
      }

      // Render Tab 2: ✍️ การตรวจอนุมัติ ผอ. & บันทึกหลังสอน
      const contentApprovalEl = document.getElementById('fullPlanContent_approval');
      if (contentApprovalEl) {
        contentApprovalEl.innerHTML = \`
          <!-- Approval Section -->
          <div class="bg-emerald-50/70 border-2 border-emerald-300 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
            <div class="flex justify-between items-center">
              <h3 class="text-base font-extrabold text-emerald-950 flex items-center gap-2">
                <span class="w-7 h-7 rounded-lg bg-emerald-600 text-white flex items-center justify-center text-xs font-bold">1</span>
                การตรวจ กลั่นกรอง และอนุมัติของผู้บริหารสถานศึกษา
              </h3>
              <span class="px-3 py-1 rounded-full text-xs font-bold \${isApproved ? 'bg-emerald-200 text-emerald-900 border border-emerald-300' : 'bg-amber-200 text-amber-900 border border-amber-300'}">
                สถานะ: \${p.status}
              </span>
            </div>

            <div class="bg-white p-4 rounded-xl border border-emerald-200 text-xs sm:text-sm">
              <div class="font-bold text-emerald-900 mb-1">ความเห็น / คำสั่งของผู้อำนวยการสถานศึกษา:</div>
              <p class="italic text-slate-800 text-sm">
                "\${p.directorComment || (isApproved ? 'อนุมัติให้ใช้จัดการเรียนรู้ได้ตามแผน' : 'อยู่ระหว่างรอการตรวจพิจารณาอนุมัติ')}"
              </p>
            </div>

            <div class="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <div class="text-xs text-slate-500">
                <div>\${school.name || 'โรงเรียนดงสวรรค์วิทยา'} สังกัดสำนักงานคณะกรรมการการศึกษาขั้นพื้นฐาน</div>
                <div class="font-mono text-[11px] text-slate-400">Digital Verification ID: \${p.id}-MIS-2569</div>
              </div>
              <div class="text-center">
                \${p.signatureStampUrl ? \`
                  <div class="mb-1"><img src="\${p.signatureStampUrl}" class="h-12 mx-auto object-contain" alt="Signature"></div>
                \` : \`
                  <div class="h-10 text-slate-400 italic text-xs flex items-center justify-center">...................................................</div>
                \`}
                <div class="text-xs font-bold text-slate-900">( \${school.directorName || 'นางรัษฎาภรณ์ ศิริมาตย์'} )</div>
                <div class="text-[11px] text-slate-500">\${school.directorPosition || 'ผู้อำนวยการโรงเรียนดงสวรรค์วิทยา'}</div>
                \${p.approvedDate ? \`<div class="text-[10px] text-emerald-700 font-mono mt-0.5">อนุมัติเมื่อ: \${p.approvedDate}</div>\` : ''}
              </div>
            </div>

            \${(state.currentRole === 'director' || state.currentRole === 'admin') ? \`
              <div class="pt-3 border-t border-emerald-200 flex justify-end">
                <button onclick="closeModal('modalFullPlan'); openModalReviewPlan('\${p.id}')" class="btn-ega-primary text-xs py-2 px-4 flex items-center gap-1.5 shadow-sm">
                  <i data-lucide="stamp" class="w-4 h-4"></i> เปิดหน้าต่างตรวจอนุมัติ & ลงนามดิจิทัล
                </button>
              </div>
            \` : ''}
          </div>

          <!-- Post-Lesson Reflection Section -->
          <div class="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-sm space-y-4">
            <div class="flex justify-between items-center">
              <h3 class="text-base font-extrabold text-blue-900 flex items-center gap-2">
                <span class="w-7 h-7 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">2</span>
                บันทึกผลหลังการจัดการเรียนรู้ (Post-Lesson Record & Reflection)
              </h3>
              <button onclick="closeModal('modalFullPlan'); openModalPostLesson('\${p.id}')" class="text-xs font-bold text-blue-700 hover:underline flex items-center gap-1">
                <i data-lucide="edit" class="w-3.5 h-3.5"></i> \${isRecorded ? 'แก้ไขบันทึก' : '+ กรอกบันทึกหลังสอน'}
              </button>
            </div>

            <div class="space-y-3 text-xs sm:text-sm">
              <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                <div class="font-bold text-slate-900 mb-1">1. ผลการจัดกิจกรรมการเรียนรู้:</div>
                <p class="text-slate-700">\${p.postLesson?.result || '<span class="text-slate-400 italic">ยังไม่ได้บันทึกผลการจัดการเรียนรู้</span>'}</p>
              </div>
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                  <div class="font-bold text-slate-900 mb-1">2. ปัญหาและอุปสรรค:</div>
                  <p class="text-slate-700">\${p.postLesson?.problem || '-'}</p>
                </div>
                <div class="p-3.5 bg-slate-50 rounded-xl border border-slate-200">
                  <div class="font-bold text-slate-900 mb-1">3. แนวทางแก้ไข / การพัฒนา:</div>
                  <p class="text-slate-700">\${p.postLesson?.solution || '-'}</p>
                </div>
              </div>
              <div class="text-right pt-2 text-xs text-slate-600">
                ลงชื่อ ................................................................ ครูผู้สอน (\${p.teacherName})
                \${p.postLesson?.recordedDate ? \`<div class="text-[11px] text-slate-400 mt-1">บันทึกเมื่อ: \${p.postLesson.recordedDate}</div>\` : ''}
              </div>
            </div>
          </div>
        \`;
      }

      // Render Tab 3: 📋 สรุปโครงสร้างสาระสังเขป (9 ด้าน)
      const contentPedagogyEl = document.getElementById('fullPlanContent_pedagogy');
      if (contentPedagogyEl) {
        contentPedagogyEl.innerHTML = \`
          <!-- Info Banner -->
          <div class="p-3.5 bg-blue-50 border border-blue-200 rounded-xl text-xs text-blue-900 flex items-center gap-2">
            <i data-lucide="info" class="w-4 h-4 text-blue-600 shrink-0"></i>
            <span>สรุปโครงสร้างสาระสังเขป 9 ด้าน สำหรับเป็นมาตรฐานการจัดการเรียนรู้เชิงรุก (Active Learning) ของโรงเรียน</span>
          </div>

          <!-- SECTION 1: สาระสำคัญ / ความคิดรวบยอด -->
          <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <h3 class="text-sm font-extrabold text-blue-900 flex items-center gap-2 mb-2">
              <span class="w-6 h-6 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">1</span>
              สาระสำคัญ / ความคิดรวบยอด (Concept)
            </h3>
            <p class="text-xs sm:text-sm text-slate-700 leading-relaxed indent-6 text-justify bg-slate-50 p-3.5 rounded-xl border border-slate-100">
              \${ped.concept}
            </p>
          </div>

          <!-- SECTION 2: มาตรฐานการเรียนรู้และตัวชี้วัด -->
          <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <h3 class="text-sm font-extrabold text-blue-900 flex items-center gap-2 mb-2">
              <span class="w-6 h-6 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">2</span>
              มาตรฐานการเรียนรู้และตัวชี้วัด (Standards & Indicators)
            </h3>
            <ul class="space-y-1.5 text-xs sm:text-sm text-slate-700">
              \${ped.standards.map(st => \`
                <li class="flex items-start gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                  <i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"></i>
                  <span>\${st}</span>
                </li>
              \`).join('')}
            </ul>
          </div>

          <!-- SECTION 3: จุดประสงค์การเรียนรู้ (K-P-A) -->
          <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <h3 class="text-sm font-extrabold text-blue-900 flex items-center gap-2 mb-2">
              <span class="w-6 h-6 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">3</span>
              จุดประสงค์การเรียนรู้ (Learning Objectives: K - P - A)
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <div class="p-3 rounded-xl bg-blue-50/60 border border-blue-200">
                <div class="font-bold text-blue-900 mb-1"><span class="px-1.5 py-0.5 bg-blue-600 text-white rounded text-[10px]">K</span> ด้านความรู้</div>
                <p class="text-slate-700 leading-relaxed">\${ped.kpa.k}</p>
              </div>
              <div class="p-3 rounded-xl bg-indigo-50/60 border border-indigo-200">
                <div class="font-bold text-indigo-900 mb-1"><span class="px-1.5 py-0.5 bg-indigo-600 text-white rounded text-[10px]">P</span> ด้านทักษะ/กระบวนการ</div>
                <p class="text-slate-700 leading-relaxed">\${ped.kpa.p}</p>
              </div>
              <div class="p-3 rounded-xl bg-teal-50/60 border border-teal-200">
                <div class="font-bold text-teal-900 mb-1"><span class="px-1.5 py-0.5 bg-teal-600 text-white rounded text-[10px]">A</span> ด้านคุณลักษณะ</div>
                <p class="text-slate-700 leading-relaxed">\${ped.kpa.a}</p>
              </div>
            </div>
          </div>

          <!-- SECTION 4: กิจกรรมการจัดการเรียนรู้เชิงรุก (5 ขั้น) -->
          <div class="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
            <div class="flex justify-between items-center mb-3">
              <h3 class="text-sm font-extrabold text-blue-900 flex items-center gap-2">
                <span class="w-6 h-6 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center text-xs font-bold">4</span>
                กิจกรรมการจัดการเรียนรู้เชิงรุก (Active Learning 5 ขั้นตอน)
              </h3>
              <span class="px-2.5 py-0.5 bg-blue-100 text-blue-800 text-xs font-bold rounded-full">เวลารวม \${p.learningHours * 50 || 120} นาที</span>
            </div>
            <div class="space-y-2.5">
              \${ped.activities.map((act, idx) => \`
                <div class="p-3 rounded-xl border border-slate-200 bg-slate-50">
                  <div class="flex items-center justify-between gap-2 mb-1">
                    <h4 class="font-bold text-slate-900 text-xs sm:text-sm flex items-center gap-2">
                      <span class="w-5 h-5 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-bold">\${idx + 1}</span>
                      \${act.step}
                    </h4>
                    <span class="text-[11px] font-bold text-blue-700 bg-white px-2 py-0.5 rounded-full border border-blue-200">\${act.time}</span>
                  </div>
                  <p class="text-xs text-slate-700 leading-relaxed pl-7">\${act.desc}</p>
                </div>
              \`).join('')}
            </div>
          </div>

          <!-- SECTION 5: สื่อและการวัดผล -->
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div class="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
              <h4 class="font-bold text-slate-900 text-xs mb-2 flex items-center gap-1.5 text-blue-900">
                <i data-lucide="layers" class="w-4 h-4 text-blue-600"></i> สื่อ นวัตกรรม แหล่งเรียนรู้
              </h4>
              <ul class="space-y-1 text-xs text-slate-700">
                \${ped.media.map(m => \`<li class="p-2 bg-slate-50 rounded-lg border border-slate-100">• \${m}</li>\`).join('')}
              </ul>
            </div>
            <div class="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm">
              <h4 class="font-bold text-slate-900 text-xs mb-2 flex items-center gap-1.5 text-blue-900">
                <i data-lucide="check-square" class="w-4 h-4 text-emerald-600"></i> การวัดและประเมินผล
              </h4>
              <ul class="space-y-1 text-xs text-slate-700">
                \${ped.evaluations.map(ev => \`<li class="p-2 bg-slate-50 rounded-lg border border-slate-100"><strong>\${ev.item}:</strong> \${ev.method} (\${ev.criteria})</li>\`).join('')}
              </ul>
            </div>
          </div>
        \`;
      }

      // Default to Tab 1 (File View)
      switchFullPlanTab('file');

      openModal('modalFullPlan');
      if (window.lucide) lucide.createIcons();
    }`;

if (content.includes(oldOpenModalFullPlanBlock)) {
  content = content.replace(oldOpenModalFullPlanBlock, newOpenModalFullPlanBlock);
  console.log('✅ 7. Replaced openModalFullPlan and added viewer helpers');
} else {
  console.warn('⚠️ 7. Could not find oldOpenModalFullPlanBlock');
}

// 8. Validate syntax of all script tags in the new HTML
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

// Also update data/db.json
const dbPath = path.join(__dirname, '..', 'data', 'db.json');
if (fs.existsSync(dbPath)) {
  try {
    const dbData = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
    if (Array.isArray(dbData.lessonPlans)) {
      const pIndex = dbData.lessonPlans.findIndex(p => p.id === 'LP-5768');
      if (pIndex !== -1) {
        dbData.lessonPlans[pIndex].planFileUrl = 'แผนการสอน_คณิตศาสตร์_ม3_ภัทราภรณ์.pdf';
        dbData.lessonPlans[pIndex].fileName = 'แผนการสอน_คณิตศาสตร์_ม3_ภัทราภรณ์.pdf';
        dbData.lessonPlans[pIndex].fileSize = 746683;
        dbData.lessonPlans[pIndex].fileType = 'application/pdf';
        fs.writeFileSync(dbPath, JSON.stringify(dbData, null, 2), 'utf8');
        console.log('✅ Updated data/db.json LP-5768');
      }
    }
  } catch (err) {
    console.warn('Error updating db.json:', err);
  }
}

console.log('🎉 Upgrade completed successfully!');
