const fs = require('fs');
const path = require('path');

const targetPath = path.join(__dirname, '../public/index.html');
let content = fs.readFileSync(targetPath, 'utf8');

console.log('Original public/index.html length:', content.length);

// 1. Add id="modalHomeVisitTitle" if not present
if (!content.includes('id="modalHomeVisitTitle"')) {
  content = content.replace(
    '<h3 class="text-base font-black tracking-tight leading-tight">บันทึกการเยี่ยมบ้านนักเรียน (แบบฟอร์ม สพฐ. ครบ 4 หน้า)</h3>',
    '<h3 id="modalHomeVisitTitle" class="text-base font-black tracking-tight leading-tight">บันทึกการเยี่ยมบ้านนักเรียน (แบบฟอร์ม สพฐ. ครบ 4 หน้า)</h3>'
  );
}

// 2. Add <input type="hidden" id="hvEditId" value=""> inside formHomeVisit if not present
if (!content.includes('id="hvEditId"')) {
  content = content.replace(
    '<form id="formHomeVisit" onsubmit="handleSaveHomeVisit(event)" class="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 text-xs text-slate-700">',
    `<form id="formHomeVisit" onsubmit="handleSaveHomeVisit(event)" class="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 text-xs text-slate-700">
        <input type="hidden" id="hvEditId" value="">`
  );
}

// 3. Add id="btnSaveHomeVisitText" to submit button if not present
if (!content.includes('id="btnSaveHomeVisitText"')) {
  content = content.replace(
    '<i data-lucide="save" class="w-4 h-4"></i> บันทึกรายงาน สพฐ. 4 หน้า',
    '<i data-lucide="save" class="w-4 h-4"></i> <span id="btnSaveHomeVisitText">บันทึกรายงาน สพฐ. 4 หน้า</span>'
  );
}

// 4. Update renderHomeVisitsGrid buttons to include Edit and Delete buttons
const oldButtonsBlock = `          <div class="pt-2 flex flex-wrap justify-end gap-2 border-t border-slate-100">
            <button onclick="downloadHomeVisitWordDoc('\${v.id}')" class="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1.5 shadow transition">
              <i data-lucide="file-down" class="w-3.5 h-3.5 text-blue-200"></i> ดาวน์โหลด Word (.doc)
            </button>
            <button onclick="printSingleHomeVisitReport('\${v.id}')" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center gap-1.5 shadow transition">
              <i data-lucide="printer" class="w-3.5 h-3.5 text-amber-400"></i> พิมพ์แบบรายงาน สพฐ. (4 หน้า)
            </button>
          </div>`;

const newButtonsBlock = `          <div class="pt-2 flex flex-wrap justify-between items-center gap-2 border-t border-slate-100">
            <div class="flex items-center gap-1.5">
              <button type="button" onclick="editHomeVisit('\${v.id}')" class="px-2.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs flex items-center gap-1 shadow transition" title="แก้ไขข้อมูลการเยี่ยมบ้านของ \${v.name}">
                <i data-lucide="edit-3" class="w-3.5 h-3.5"></i> แก้ไขข้อมูล
              </button>
              <button type="button" onclick="deleteHomeVisit('\${v.id}')" class="px-2.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-1 shadow transition" title="ลบข้อมูลการเยี่ยมบ้านของ \${v.name}">
                <i data-lucide="trash-2" class="w-3.5 h-3.5"></i> ลบข้อมูล
              </button>
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              <button type="button" onclick="downloadHomeVisitWordDoc('\${v.id}')" class="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1.5 shadow transition">
                <i data-lucide="file-down" class="w-3.5 h-3.5 text-blue-200"></i> ดาวน์โหลด Word (.doc)
              </button>
              <button type="button" onclick="printSingleHomeVisitReport('\${v.id}')" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center gap-1.5 shadow transition">
                <i data-lucide="printer" class="w-3.5 h-3.5 text-amber-400"></i> พิมพ์แบบรายงาน สพฐ. (4 หน้า)
              </button>
            </div>
          </div>`;

if (content.includes(oldButtonsBlock)) {
  content = content.replace(oldButtonsBlock, newButtonsBlock);
  console.log('Successfully updated card buttons to include Edit and Delete!');
} else {
  console.log('Old buttons block not found exactly, searching for alternative match...');
  const altOldBlockRegex = /<div class="pt-2 flex flex-wrap justify-end gap-2 border-t border-slate-100">[\s\S]*?downloadHomeVisitWordDoc[\s\S]*?printSingleHomeVisitReport[\s\S]*?<\/div>/;
  if (altOldBlockRegex.test(content)) {
    content = content.replace(altOldBlockRegex, newButtonsBlock);
    console.log('Replaced using regex successfully!');
  } else {
    console.error('FAILED to locate card action buttons block in renderHomeVisitsGrid');
  }
}

// 5. Update openModalNewHomeVisit to reset hvEditId, modal title, and button label
const oldOpenModalCode = `    function openModalNewHomeVisit() {
      document.getElementById('formHomeVisit').reset();
      document.getElementById('hvDate').value = new Date().toISOString().split('T')[0];
      populateStudentSelect('hvStudentSelect');
      onHomeVisitStudentChanged();
      updateHouseholdTableRows();
      switchHvTab(1);
      openModal('modalNewHomeVisit');
    }`;

const newOpenModalCode = `    function openModalNewHomeVisit() {
      const form = document.getElementById('formHomeVisit');
      if (form) form.reset();
      
      const editIdInput = document.getElementById('hvEditId');
      if (editIdInput) editIdInput.value = '';

      const titleEl = document.getElementById('modalHomeVisitTitle');
      if (titleEl) titleEl.innerText = 'บันทึกการเยี่ยมบ้านนักเรียน (แบบฟอร์ม สพฐ. ครบ 4 หน้า)';
      const btnSaveText = document.getElementById('btnSaveHomeVisitText');
      if (btnSaveText) btnSaveText.innerText = 'บันทึกรายงาน สพฐ. 4 หน้า';

      const dateInp = document.getElementById('hvDate');
      if (dateInp) dateInp.value = new Date().toISOString().split('T')[0];
      
      populateStudentSelect('hvStudentSelect');
      onHomeVisitStudentChanged();
      updateHouseholdTableRows();
      switchHvTab(1);
      openModal('modalNewHomeVisit');
    }

    function editHomeVisit(id) {
      initExtendedState();
      const list = state.ext.homeVisits || [];
      const v = list.find(item => item.id === id);
      if (!v) {
        showToast('ไม่พบข้อมูลการเยี่ยมบ้านที่ต้องการแก้ไข', 'error');
        return;
      }

      const form = document.getElementById('formHomeVisit');
      if (!form) return;
      form.reset();

      let editIdInput = document.getElementById('hvEditId');
      if (!editIdInput) {
        editIdInput = document.createElement('input');
        editIdInput.type = 'hidden';
        editIdInput.id = 'hvEditId';
        form.appendChild(editIdInput);
      }
      editIdInput.value = v.id;

      const titleEl = document.getElementById('modalHomeVisitTitle');
      const stuFullName = (v.title || '') + (v.firstName ? (v.firstName + ' ' + (v.lastName || '')) : v.name || 'นักเรียน');
      if (titleEl) {
        titleEl.innerHTML = '<span class="text-amber-200">แก้ไขข้อมูล:</span> ' + stuFullName + ' (แบบฟอร์ม สพฐ. 4 หน้า)';
      }
      const btnSaveText = document.getElementById('btnSaveHomeVisitText');
      if (btnSaveText) {
        btnSaveText.innerText = 'บันทึกการแก้ไขข้อมูล';
      }

      const setVal = (elmId, val) => {
        const el = document.getElementById(elmId);
        if (el && val !== undefined && val !== null) el.value = val;
      };
      const setCheck = (elmId, val) => {
        const el = document.getElementById(elmId);
        if (el) el.checked = !!val;
      };
      const setRadio = (name, val) => {
        const el = document.querySelector(\`input[name="\${name}"][value="\${val}"]\`);
        if (el) el.checked = true;
      };

      // 1. ข้อมูลทั่วไป & นักเรียน
      setVal('hvSchoolName', v.schoolName || 'โรงเรียนดงสวรรค์วิทยา');
      setVal('hvSpArea', v.spArea || 'สพม.ขอนแก่น');

      populateStudentSelect('hvStudentSelect');
      setVal('hvStudentSelect', v.studentId || '');
      setVal('hvTitle', v.title || '');
      setVal('hvFirstName', v.firstName || (v.name ? v.name.replace(/^(ด\\.ช\\.|ด\\.ญ\\.|นาย|นางสาว)\\s*/, '').split(' ')[0] : ''));
      setVal('hvLastName', v.lastName || (v.name ? v.name.replace(/^(ด\\.ช\\.|ด\\.ญ\\.|นาย|นางสาว)\\s*/, '').split(' ').slice(1).join(' ') : ''));
      setVal('hvClass', v.class || '');
      setVal('hvCitizenId', v.citizenId || '');
      setVal('hvDate', v.visitDate || new Date().toISOString().split('T')[0]);
      setVal('hvStudentId', v.studentId || '');
      setVal('hvNumber', v.number || 1);
      setVal('hvPhotoStudentUrl', v.photoStudentUrl || '');

      // 2. ข้อมูลผู้ปกครอง
      setCheck('hvNoParent', v.noParent);
      if (typeof toggleNoParent === 'function') toggleNoParent(!!v.noParent);
      setVal('hvParentName', v.parentName || '');
      setVal('hvParentPhone', v.parentPhone || '');
      setVal('hvParentRelation', v.parentRelation || 'บิดามารดา');
      setVal('hvParentJob', v.parentJob || 'เกษตรกรรม');
      setVal('hvParentEdu', v.parentEdu || 'ประถมศึกษาปีที่ 6');
      setVal('hvParentCitizenId', v.parentCitizenId || '');
      setCheck('hvNoParentCitizenId', v.noParentCitizenId);
      if (typeof toggleNoParentCitizenId === 'function') toggleNoParentCitizenId(!!v.noParentCitizenId);
      setCheck('hvWelfareCard', v.welfareCard);

      // 3. สมาชิกครัวเรือน (ยากจน)
      setVal('hvMemberCount', v.memberCount || 4);
      updateHouseholdTableRows(v.householdMembers || null);

      // 4. สถานะครัวเรือน
      setCheck('hvBurden_disabled', v.burden_disabled);
      setCheck('hvBurden_elderly', v.burden_elderly);
      setCheck('hvBurden_singleParent', v.burden_singleParent);
      setCheck('hvBurden_unemployed', v.burden_unemployed);
      setRadio('hvHousingType', v.housingType || 'own');
      setCheck('hvCond_dilapidated', v.cond_dilapidated);
      setCheck('hvCond_noToilet', v.cond_noToilet);
      setRadio('hvVeh_car', v.veh_car ? 'has' : 'none');
      setRadio('hvVeh_pickup', v.veh_pickup ? 'has' : 'none');
      setRadio('hvVeh_tractor', v.veh_tractor ? 'has' : 'none');
      setCheck('hvLand_less1Rai', v.land_less1Rai);
      setCheck('hvLand_noLand', v.land_noLand);

      // 5. ความสัมพันธ์ในครอบครัว (หน้า 2)
      setVal('hvFamilyTogetherHours', v.familyTogetherHours || '3.5');
      setVal('hvCustodyWhenAway', v.custodyWhenAway || 'ญาติ');
      setRadio('hvRel_father', v.rel_father || 'สนิทสนม');
      setRadio('hvRel_mother', v.rel_mother || 'สนิทสนม');
      setRadio('hvRel_brother', v.rel_brother || 'สนิทสนม');
      setRadio('hvRel_sister', v.rel_sister || 'สนิทสนม');
      setRadio('hvRel_grand', v.rel_grand || 'สนิทสนม');
      setRadio('hvRel_relative', v.rel_relative || 'เฉยๆ');
      setRadio('hvRel_other', v.rel_other || 'ไม่มี');

      setVal('hvIncomePerPersonText', v.incomePerPersonText || Math.round(v.incomePerPerson || 2500));
      setVal('hvAllowanceFrom', v.allowanceFrom || 'บิดามารดา');
      setVal('hvStudentJob', v.studentJob || 'ไม่มี');
      setVal('hvStudentIncomeDaily', v.studentIncomeDaily || '0');
      setVal('hvDailySchoolMoney', v.dailySchoolMoney || '50');

      setCheck('hvHelp_study', v.help_study);
      setCheck('hvHelp_behavior', v.help_behavior);
      setCheck('hvHelp_economy', v.help_economy);
      setCheck('hvHelp_other', v.help_other);
      setCheck('hvWelfare_elderly', v.welfare_elderly);
      setCheck('hvWelfare_disability', v.welfare_disability);
      setCheck('hvWelfare_other', v.welfare_other);
      setVal('hvParentConcern', v.parentConcern || '-');

      // 6. พฤติกรรมและความเสี่ยง (หน้า 2 และ 3)
      setCheck('hvRisk_weak', v.risk_weak);
      setCheck('hvRisk_chronic', v.risk_chronic);
      setCheck('hvRisk_malnutrition', v.risk_malnutrition);
      setCheck('hvRisk_severe', v.risk_severe);
      setCheck('hvRisk_lowFitness', v.risk_lowFitness);

      setCheck('hvSafe_divorced', v.safe_divorced);
      setCheck('hvSafe_slum', v.safe_slum);
      setCheck('hvSafe_illness', v.safe_illness);
      setCheck('hvSafe_drug', v.safe_drug);
      setCheck('hvSafe_gambling', v.safe_gambling);
      setCheck('hvSafe_conflict', v.safe_conflict);
      setCheck('hvSafe_noCare', v.safe_noCare);
      setCheck('hvSafe_violence', v.safe_violence);
      setCheck('hvSafe_abused', v.safe_abused);
      setCheck('hvSafe_sexual', v.safe_sexual);
      setCheck('hvSafe_selfGamble', v.safe_selfGamble);

      // การเดินทาง
      setVal('hvCommuteDist', v.commuteDist || '3.5');
      setVal('hvCommuteHr', v.commuteHr || '0');
      setVal('hvCommuteMin', v.commuteMin || '20');
      setRadio('hvCommuteMethod', v.commuteMethod || 'รถจักรยานยนต์');

      setCheck('hvChore_house', v.chore_house);
      setCheck('hvChore_care', v.chore_care);
      setCheck('hvChore_trade', v.chore_trade);
      setCheck('hvChore_outside', v.chore_outside);
      setCheck('hvChore_farm', v.chore_farm);
      setCheck('hvChore_other', v.chore_other);

      setCheck('hvHobby_tv', v.hobby_tv);
      setCheck('hvHobby_mall', v.hobby_mall);
      setCheck('hvHobby_read', v.hobby_read);
      setCheck('hvHobby_friends', v.hobby_friends);
      setCheck('hvHobby_motorcycle', v.hobby_motorcycle);
      setCheck('hvHobby_game', v.hobby_game);
      setCheck('hvHobby_park', v.hobby_park);
      setCheck('hvHobby_snooker', v.hobby_snooker);
      setCheck('hvHobby_other', v.hobby_other);

      setCheck('hvDrug_friends', v.drug_friends);
      setCheck('hvDrug_family', v.drug_family);
      setCheck('hvDrug_env', v.drug_env);
      setCheck('hvDrug_current', v.drug_current);
      setCheck('hvDrug_smokeAlcohol', v.drug_smokeAlcohol);

      setCheck('hvVio_quarrel', v.vio_quarrel);
      setCheck('hvVio_bully', v.vio_bully);
      setCheck('hvVio_frequent', v.vio_frequent);
      setCheck('hvVio_harmOther', v.vio_harmOther);
      setCheck('hvVio_harmSelf', v.vio_harmSelf);

      setCheck('hvSex_prostituteGroup', v.sex_prostituteGroup);
      setCheck('hvSex_longMedia', v.sex_longMedia);
      setCheck('hvSex_pregnant', v.sex_pregnant);
      setCheck('hvSex_sell', v.sex_sell);
      setCheck('hvSex_obsessed', v.sex_obsessed);
      setCheck('hvSex_promiscuous', v.sex_promiscuous);

      setCheck('hvGame_over1Hr', v.game_over1Hr);
      setCheck('hvGame_lackCreativity', v.game_lackCreativity);
      setCheck('hvGame_isolate', v.game_isolate);
      setCheck('hvGame_spending', v.game_spending);
      setCheck('hvGame_group', v.game_group);
      setCheck('hvGame_nearShop', v.game_nearShop);
      setCheck('hvGame_over2Hr', v.game_over2Hr);
      setCheck('hvGame_obsessed', v.game_obsessed);
      setCheck('hvGame_steal', v.game_steal);

      setRadio('hvNetAccess', v.netAccess || 'can');
      setCheck('hvDev_inClass', v.dev_inClass);
      setCheck('hvDev_chat1Hr', v.dev_chat1Hr);
      setCheck('hvDev_inClass23', v.dev_inClass23);
      setCheck('hvDev_chat2Hr', v.dev_chat2Hr);

      setRadio('hvInformant', v.informant || 'มารดา');
      setVal('hvParentSignName', v.parentSignName || v.parentName || '-');

      // 7. หน้า 4: รูปถ่าย & การรับรอง
      setRadio('hvPhotoCategory', v.photoCategory || 'บ้านที่อาศัยอยู่กับพ่อแม่');
      setVal('hvPhotoHouseUrl', v.photoHouseUrl || '');
      const prevHouse = document.getElementById('hvPhotoHousePreview');
      if (prevHouse && v.photoHouseUrl) prevHouse.src = v.photoHouseUrl;

      setVal('hvPhotoFamilyUrl', v.photoFamilyUrl || '');
      const prevFam = document.getElementById('hvPhotoFamilyPreview');
      if (prevFam && v.photoFamilyUrl) prevFam.src = v.photoFamilyUrl;

      setVal('hvTeacherCertName', v.teacherCertName || v.teacherName || '');
      setVal('hvTeacherCertPosition', v.teacherCertPosition || 'ครูประจำชั้น / ครูผู้เยี่ยมบ้าน');

      switchHvTab(1);
      openModal('modalNewHomeVisit');
    }

    function deleteHomeVisit(id) {
      initExtendedState();
      const list = state.ext.homeVisits || [];
      const v = list.find(item => item.id === id);
      if (!v) {
        showToast('ไม่พบข้อมูลการเยี่ยมบ้านที่ต้องการลบ', 'error');
        return;
      }

      const stuName = (v.title || '') + (v.firstName ? (v.firstName + ' ' + (v.lastName || '')) : v.name || 'นักเรียน');
      const confirmDelete = confirm('⚠️ ยืนยันการลบข้อมูลการเยี่ยมบ้าน:\\n\\nชื่อ: ' + stuName + ' (ชั้น ' + (v.class || '-') + ')\\nเลข ปชช.: ' + (v.citizenId || '-') + '\\n\\nคุณต้องการลบข้อมูลนี้ออกจากระบบใช่หรือไม่?\\n* ข้อมูลที่ลบแล้วจะไม่สามารถกู้คืนได้');
      if (!confirmDelete) return;

      state.ext.homeVisits = list.filter(item => item.id !== id);
      saveExtendedState();
      renderHomeVisitsGrid();
      showToast('ลบข้อมูลการเยี่ยมบ้านของ ' + stuName + ' เรียบร้อยแล้ว', 'success');
    }`;

if (content.includes(oldOpenModalCode)) {
  content = content.replace(oldOpenModalCode, newOpenModalCode);
  console.log('Successfully replaced openModalNewHomeVisit and added editHomeVisit & deleteHomeVisit!');
} else {
  console.error('FAILED to find oldOpenModalCode in content');
}

// 6. Update handleSaveHomeVisit to support edit mode
const oldSaveEnd = `      state.ext.homeVisits.unshift(newVisit);
      saveExtendedState();
      closeModal('modalNewHomeVisit');
      renderHomeVisitsGrid();
      showToast('บันทึกรายงานการเยี่ยมบ้านนักเรียน (แบบฟอร์ม สพฐ. 4 หน้า) เรียบร้อยแล้ว');`;

const newSaveEnd = `      const editId = document.getElementById('hvEditId')?.value?.trim() || '';
      if (editId) {
        const idx = state.ext.homeVisits.findIndex(item => item.id === editId);
        if (idx >= 0) {
          const updatedVisit = {
            ...state.ext.homeVisits[idx],
            ...newVisit,
            id: editId
          };
          state.ext.homeVisits[idx] = updatedVisit;
          saveExtendedState();
          closeModal('modalNewHomeVisit');
          renderHomeVisitsGrid();
          showToast('บันทึกการแก้ไขข้อมูลการเยี่ยมบ้านของ ' + fullName + ' เรียบร้อยแล้ว', 'success');
          return;
        }
      }

      state.ext.homeVisits.unshift(newVisit);
      saveExtendedState();
      closeModal('modalNewHomeVisit');
      renderHomeVisitsGrid();
      showToast('บันทึกรายงานการเยี่ยมบ้านนักเรียน (แบบฟอร์ม สพฐ. 4 หน้า) เรียบร้อยแล้ว', 'success');`;

if (content.includes(oldSaveEnd)) {
  content = content.replace(oldSaveEnd, newSaveEnd);
  console.log('Successfully updated handleSaveHomeVisit for edit support!');
} else {
  console.error('FAILED to find oldSaveEnd in content');
}

// Also ensure functions are attached to window
content = content.replace(
  'window.printSingleHomeVisitReport = printSingleHomeVisitReport;',
  `window.printSingleHomeVisitReport = printSingleHomeVisitReport;
    window.editHomeVisit = editHomeVisit;
    window.deleteHomeVisit = deleteHomeVisit;`
);

// Save updated public/index.html
fs.writeFileSync(targetPath, content, 'utf8');
console.log('Saved public/index.html with new length:', content.length);

// Sync to all other files
const filesToSync = [
  path.join(__dirname, '../index.html'),
  path.join(__dirname, '../เปิดระบบทันที_Double_Click.html'),
  path.join(__dirname, '../google-apps-script/Index.html')
];

for (const f of filesToSync) {
  fs.writeFileSync(f, content, 'utf8');
  console.log('Synced to:', path.basename(f));
}

console.log('ALL FILES UPDATED SUCCESSFULLY!');
