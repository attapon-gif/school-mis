    // =========================================================================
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

        html += `
          <tr class="${isEnabled ? 'bg-white hover:bg-slate-50' : 'bg-slate-50/60 opacity-40'}">
            <td class="p-1 border-r text-center font-bold text-slate-500">${i}</td>
            <td class="p-1 border-r">
              <input type="text" id="hvMem_rel_${i}" value="${rel}" ${isEnabled ? '' : 'disabled'} placeholder="ความสัมพันธ์" class="w-full px-1.5 py-0.5 border rounded text-[11px] bg-transparent">
            </td>
            <td class="p-1 border-r">
              <input type="text" id="hvMem_age_${i}" value="${age}" ${isEnabled ? '' : 'disabled'} placeholder="อายุ" class="w-full px-1 py-0.5 border rounded text-[11px] text-center bg-transparent">
            </td>
            <td class="p-1 border-r">
              <input type="text" id="hvMem_dis_${i}" value="${dis}" ${isEnabled ? '' : 'disabled'} placeholder="- หรือ ✓" class="w-full px-1 py-0.5 border rounded text-[11px] text-center bg-transparent">
            </td>
            <td class="p-1 border-r">
              <input type="number" id="hvMem_sal_${i}" value="${salary}" oninput="calcHouseholdIncome()" ${isEnabled ? '' : 'disabled'} class="w-full px-1 py-0.5 border rounded text-[11px] text-right bg-transparent">
            </td>
            <td class="p-1 border-r">
              <input type="number" id="hvMem_agr_${i}" value="${agri}" oninput="calcHouseholdIncome()" ${isEnabled ? '' : 'disabled'} class="w-full px-1 py-0.5 border rounded text-[11px] text-right bg-transparent">
            </td>
            <td class="p-1 border-r">
              <input type="number" id="hvMem_biz_${i}" value="${biz}" oninput="calcHouseholdIncome()" ${isEnabled ? '' : 'disabled'} class="w-full px-1 py-0.5 border rounded text-[11px] text-right bg-transparent">
            </td>
            <td class="p-1 border-r">
              <input type="number" id="hvMem_gov_${i}" value="${gov}" oninput="calcHouseholdIncome()" ${isEnabled ? '' : 'disabled'} class="w-full px-1 py-0.5 border rounded text-[11px] text-right bg-transparent">
            </td>
            <td class="p-1 border-r">
              <input type="number" id="hvMem_oth_${i}" value="${other}" oninput="calcHouseholdIncome()" ${isEnabled ? '' : 'disabled'} class="w-full px-1 py-0.5 border rounded text-[11px] text-right bg-transparent">
            </td>
            <td class="p-1 text-right font-bold text-amber-900 bg-amber-50/50">
              <span id="hvMem_sum_${i}">${rowSum.toLocaleString()}</span>
            </td>
          </tr>
        `;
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

      container.innerHTML = list.map(v => `
        <div class="card-3d p-5 rounded-2xl border border-slate-200 bg-white space-y-3.5 shadow-sm">
          <div class="flex justify-between items-start">
            <div class="flex items-center gap-2.5">
              <div class="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                <i data-lucide="home" class="w-5 h-5"></i>
              </div>
              <div>
                <h4 class="font-bold text-slate-900 text-sm">${v.title || ''}${v.name} (${v.class || '-'})</h4>
                <p class="text-[11px] text-slate-500">เลข ปชช.: ${v.citizenId || '-'} | เลขประจำตัว: ${v.studentId || '-'} | วันที่: ${formatThaiDate(v.visitDate)}</p>
              </div>
            </div>
            <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
              ✓ แบบฟอร์ม สพฐ. 4 หน้า
            </span>
          </div>

          <div class="grid grid-cols-2 gap-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-100">
            <div><strong>ผู้ปกครอง:</strong> ${v.parentName || '-'} (${v.parentRelation || 'บิดามารดา'})</div>
            <div><strong>สวัสดิการแห่งรัฐ:</strong> ${v.welfareCard ? '✓ ลงทะเบียนคนจน' : '-'}</div>
            <div><strong>สมาชิกครัวเรือน:</strong> ${v.memberCount || 4} คน</div>
            <div><strong>รายได้เฉลี่ย/คน:</strong> ${Number(v.incomePerPerson || 0).toLocaleString()} บาท/เดือน</div>
            <div class="col-span-2 text-[11px] text-slate-600"><strong>ผู้รับรองข้อมูล:</strong> ${v.teacherCertName || v.teacherName || '-'} (${v.teacherCertPosition || 'ครูประจำชั้น'})</div>
          </div>

          <div class="grid grid-cols-2 gap-2 pt-1">
            <div class="relative">
              <img src="${v.photoHouseUrl}" alt="รูปที่ 1 สภาพบ้าน" class="w-full h-24 object-cover rounded-xl border border-slate-200">
              <span class="absolute bottom-1 left-1 px-1.5 py-0.5 bg-black/60 text-white text-[9px] rounded font-semibold">1. สภาพบ้าน</span>
            </div>
            <div class="relative">
              <img src="${v.photoFamilyUrl}" alt="รูปที่ 2 ภายในบ้าน" class="w-full h-24 object-cover rounded-xl border border-slate-200">
              <span class="absolute bottom-1 left-1 px-1.5 py-0.5 bg-black/60 text-white text-[9px] rounded font-semibold">2. ภายในบ้าน</span>
            </div>
          </div>

          <div class="pt-2 flex flex-wrap justify-end gap-2 border-t border-slate-100">
            <button onclick="downloadHomeVisitWordDoc('${v.id}')" class="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1.5 shadow transition">
              <i data-lucide="file-down" class="w-3.5 h-3.5 text-blue-200"></i> ดาวน์โหลด Word (.doc)
            </button>
            <button onclick="printSingleHomeVisitReport('${v.id}')" class="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center gap-1.5 shadow transition">
              <i data-lucide="printer" class="w-3.5 h-3.5 text-amber-400"></i> พิมพ์แบบรายงาน สพฐ. (4 หน้า)
            </button>
          </div>
        </div>
      `).join('');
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
      if (citInput) citInput.value = (stu.citizenId || '1399900123451').replace(/\D/g, '');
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
      const fullName = `${title}${firstName} ${lastName}`.trim() || '-';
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
        return `<span style="border-bottom:1px dotted #000; display:inline-block; min-width:${minW}; text-align:center; padding:0 4px; font-weight:bold;">${text || '&nbsp;'}</span>`;
      };

      const dotBox = (chk, label) => {
        const mark = chk ? '&#9679;' : '&#9675;'; // ○ or ●
        return `<span style="margin-right:12px; white-space:nowrap;"><span style="font-size:12pt; margin-right:3px;">${mark}</span>${label}</span>`;
      };

      const sqBox = (chk, label) => {
        const mark = chk ? '&#9745;' : '&#9744;'; // ☐ or ☑
        return `<span style="margin-right:12px; white-space:nowrap;"><span style="font-size:12pt; margin-right:3px;">${mark}</span>${label}</span>`;
      };

      const renderIdBoxes = (idStr) => {
        const digits = (idStr || '').replace(/\D/g, '').padEnd(13, ' ').slice(0, 13).split('');
        return `<span style="display:inline-flex; gap:1px; vertical-align:middle; margin-left:4px;">
          ${digits.map(d => `<span style="display:inline-block; width:15px; height:18px; border:1px solid #000; text-align:center; line-height:18px; font-weight:bold; font-size:11pt; background:#fff;">${d.trim() || '&nbsp;'}</span>`).join('')}
        </span>`;
      };

      // Table 10 members HTML
      const memRows = [];
      const members = v.householdMembers || [];
      for (let i = 1; i <= 10; i++) {
        const m = members[i - 1] || {};
        const isFilled = i <= (v.memberCount || 4);
        memRows.push(`
          <tr style="height:20px; text-align:center;">
            <td style="border:1px solid #000; font-size:11pt;">${i}</td>
            <td style="border:1px solid #000; font-size:11pt; text-align:left; padding-left:4px;">${isFilled ? (m.relation || '-') : ''}</td>
            <td style="border:1px solid #000; font-size:11pt;">${isFilled ? (m.age || '-') : ''}</td>
            <td style="border:1px solid #000; font-size:11pt;">${isFilled ? (m.disability || '-') : ''}</td>
            <td style="border:1px solid #000; font-size:11pt; text-align:right; padding-right:4px;">${isFilled && m.incomeSalary ? Number(m.incomeSalary).toLocaleString() : ''}</td>
            <td style="border:1px solid #000; font-size:11pt; text-align:right; padding-right:4px;">${isFilled && m.incomeAgri ? Number(m.incomeAgri).toLocaleString() : ''}</td>
            <td style="border:1px solid #000; font-size:11pt; text-align:right; padding-right:4px;">${isFilled && m.incomeBiz ? Number(m.incomeBiz).toLocaleString() : ''}</td>
            <td style="border:1px solid #000; font-size:11pt; text-align:right; padding-right:4px;">${isFilled && m.incomeGov ? Number(m.incomeGov).toLocaleString() : ''}</td>
            <td style="border:1px solid #000; font-size:11pt; text-align:right; padding-right:4px;">${isFilled && m.incomeOther ? Number(m.incomeOther).toLocaleString() : ''}</td>
            <td style="border:1px solid #000; font-size:11pt; text-align:right; padding-right:4px; font-weight:bold;">${isFilled && m.total ? Number(m.total).toLocaleString() : ''}</td>
          </tr>
        `);
      }

      return `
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
                  โรงเรียน ${blank(schoolName, '220px')} สพป./สพม. ${blank(spArea, '200px')}<br><br>
                  1. ชื่อนักเรียน ${blank(v.title ? v.title + v.firstName : v.name?.split(' ')[0], '140px')} นามสกุล ${blank(v.lastName || v.name?.split(' ').slice(1).join(' '), '140px')} ชั้น ${blank(v.class, '70px')}<br>
                  &nbsp;&nbsp;&nbsp;&nbsp;เลขที่บัตรประชาชน ${renderIdBoxes(v.citizenId)}<br><br>
                  2. ชื่อผู้ปกครองนักเรียน ${blank(v.noParent ? '-' : (v.parentName || '-'), '160px')} เบอร์โทรศัพท์ ${blank(v.noParent ? '-' : (v.parentPhone || '-'), '110px')} ${dotBox(v.noParent, 'ไม่มีผู้ปกครอง')}<br>
                  &nbsp;&nbsp;&nbsp;&nbsp;ความสัมพันธ์ของผู้ปกครองกับนักเรียน ${blank(v.noParent ? '-' : (v.parentRelation || 'บิดามารดา'), '110px')} อาชีพ ${blank(v.noParent ? '-' : (v.parentJob || 'เกษตรกรรม'), '110px')} การศึกษาสูงสุด ${blank(v.noParent ? '-' : (v.parentEdu || 'ประถมศึกษา'), '100px')}<br>
                  &nbsp;&nbsp;&nbsp;&nbsp;เลขที่บัตรประชาชน ${renderIdBoxes(v.noParent ? '' : v.parentCitizenId)} ${dotBox(v.noParentCitizenId, 'ไม่มีบัตรประจำตัวประชาชน')}<br>
                  &nbsp;&nbsp;&nbsp;&nbsp;${dotBox(v.welfareCard, 'เคยลงทะเบียนเพื่อสวัสดิการแห่งรัฐ (ลงทะเบียนคนจน)')}
                </td>
                <td style="width:95px; text-align:center; vertical-align:top;">
                  <div style="border:1px solid #000; width:90px; height:110px; margin-left:auto; display:flex; flex-direction:column; align-items:center; justify-content:center; font-size:11pt; background:#fafafa;">
                    ${v.photoStudentUrl ? `<img src="${v.photoStudentUrl}" style="width:100%; height:100%; object-fit:cover;">` : 'รูปถ่าย<br>นักเรียน'}
                  </div>
                </td>
              </tr>
            </table>

            <div style="font-size:13pt; margin-bottom:4px;">
              3. จำนวนสมาชิกในครัวเรือน (รวมตัวนักเรียน) ${blank(v.memberCount || 4, '40px')} คน มีรายละเอียดดังนี้ (กรอกเฉพาะนักเรียนยากจนเท่านั้น)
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
                ${memRows.join('')}
                <tr style="height:22px; font-weight:bold; background:#f5f5f5;">
                  <td colspan="4" style="border:1px solid #000; padding-left:6px;">รวมรายได้ครัวเรือน (รายการที่ 1 - 10)</td>
                  <td colspan="6" style="border:1px solid #000; text-align:right; padding-right:8px;">${Number(v.totalIncome || 0).toLocaleString(undefined, {minimumFractionDigits:2})} บาท</td>
                </tr>
                <tr style="height:22px; font-weight:bold; background:#f5f5f5;">
                  <td colspan="4" style="border:1px solid #000; padding-left:6px;">รายได้ครัวเรือนเฉลี่ยต่อคน (รวมรายได้ครัวเรือน หารด้วยจำนวนสมาชิกทั้งหมด จากข้อ 3)</td>
                  <td colspan="6" style="border:1px solid #000; text-align:right; padding-right:8px;">${Number(v.incomePerPerson || 0).toLocaleString(undefined, {minimumFractionDigits:2})} บาท</td>
                </tr>
              </tbody>
            </table>

            <!-- ข้อ 4. สถานะของครัวเรือน -->
            <div style="font-size:12.5pt; line-height:1.45;">
              <strong>4. สถานะของครัวเรือน กรอกเฉพาะบุคคลที่อาศัยในบ้านปัจจุบัน</strong><br>
              <div style="padding-left:12px;">
                4.1. ครัวเรือนมีภาระพึ่งพิง ดังนี้ &nbsp;&nbsp;
                ${sqBox(v.burden_disabled, 'มีคนพิการ')}
                ${sqBox(v.burden_elderly, 'มีผู้สูงอายุเกิน 60 ปี')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.burden_singleParent, 'เป็นพ่อ/แม่เลี้ยงเดี่ยว')}
                ${sqBox(v.burden_unemployed, 'มีคนอายุ 15-65 ปีว่างงาน (ที่ไม่ใช่นักเรียน/นักศึกษา)')}<br>
                4.2. ประเภทที่อยู่อาศัย ดังนี้ &nbsp;&nbsp;
                ${dotBox(v.housingType === 'own', 'บ้านของตนเอง')}
                ${dotBox(v.housingType === 'rent', 'บ้านเช่า')}
                ${dotBox(v.housingType === 'other', 'อาศัยอยู่กับผู้อื่น')}<br>
                4.3. สภาพที่อยู่อาศัย ดังนี้ &nbsp;&nbsp;
                ${sqBox(v.cond_dilapidated, 'สภาพบ้านชำรุดทรุดโทรม หรือ บ้านทำจากวัสดุพื้นบ้าน เช่น ไม้ไผ่ ใบจากหรือวัสดุเหลือใช้')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.cond_noToilet, 'ไม่มีห้องส้วมในที่อยู่อาศัยและบริเวณ')}<br>
                4.4. ยานพาหนะของครอบครัว :<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- รถยนต์ส่วนบุคคล &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${dotBox(v.veh_car, 'มี')} ${dotBox(!v.veh_car, 'ไม่มี')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- รถปิคอัพ/รถบรรทุกเล็ก/รถตู้ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ${dotBox(v.veh_pickup, 'มี')} ${dotBox(!v.veh_pickup, 'ไม่มี')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;- รถไถ/เกี่ยวข้าว/รถอีแต๋น/รถอื่นๆ ประเภทเดียวกัน &nbsp;&nbsp; ${dotBox(v.veh_tractor, 'มี')} ${dotBox(!v.veh_tractor, 'ไม่มี')}<br>
                4.5. เป็นเกษตรกร มีที่ดินทำกิน (รวมเช่า) &nbsp;&nbsp;
                ${sqBox(v.land_less1Rai, 'ไม่เกิน 1 ไร่')}
                ${sqBox(v.land_noLand, 'ไม่มีที่ดินเป็นของตนเอง')}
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
                5.1. สมาชิกในครอบครัวมีเวลาอยู่ร่วมกันกี่ชั่วโมงต่อวัน ${blank(v.familyTogetherHours || '3.5', '60px')} ชั่วโมง/วัน<br>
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
                      <td style="border:1px solid #000;">${v.rel_father === 'สนิทสนม' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_father === 'เฉยๆ' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_father === 'ห่างเหิน' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_father === 'ขัดแย้ง' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_father === 'ไม่มี' ? '&#9679;' : '&#9675;'}</td>
                    </tr>
                    <tr style="height:21px;"><td style="border:1px solid #000; text-align:left; padding-left:12px;">มารดา</td>
                      <td style="border:1px solid #000;">${v.rel_mother === 'สนิทสนม' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_mother === 'เฉยๆ' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_mother === 'ห่างเหิน' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_mother === 'ขัดแย้ง' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_mother === 'ไม่มี' ? '&#9679;' : '&#9675;'}</td>
                    </tr>
                    <tr style="height:21px;"><td style="border:1px solid #000; text-align:left; padding-left:12px;">พี่ชาย/น้องชาย</td>
                      <td style="border:1px solid #000;">${v.rel_brother === 'สนิทสนม' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_brother === 'เฉยๆ' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_brother === 'ห่างเหิน' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_brother === 'ขัดแย้ง' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_brother === 'ไม่มี' ? '&#9679;' : '&#9675;'}</td>
                    </tr>
                    <tr style="height:21px;"><td style="border:1px solid #000; text-align:left; padding-left:12px;">พี่สาว/น้องสาว</td>
                      <td style="border:1px solid #000;">${v.rel_sister === 'สนิทสนม' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_sister === 'เฉยๆ' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_sister === 'ห่างเหิน' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_sister === 'ขัดแย้ง' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_sister === 'ไม่มี' ? '&#9679;' : '&#9675;'}</td>
                    </tr>
                    <tr style="height:21px;"><td style="border:1px solid #000; text-align:left; padding-left:12px;">ปู่/ย่า/ตา/ยาย</td>
                      <td style="border:1px solid #000;">${v.rel_grand === 'สนิทสนม' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_grand === 'เฉยๆ' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_grand === 'ห่างเหิน' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_grand === 'ขัดแย้ง' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_grand === 'ไม่มี' ? '&#9679;' : '&#9675;'}</td>
                    </tr>
                    <tr style="height:21px;"><td style="border:1px solid #000; text-align:left; padding-left:12px;">ญาติ</td>
                      <td style="border:1px solid #000;">${v.rel_relative === 'สนิทสนม' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_relative === 'เฉยๆ' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_relative === 'ห่างเหิน' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_relative === 'ขัดแย้ง' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_relative === 'ไม่มี' ? '&#9679;' : '&#9675;'}</td>
                    </tr>
                    <tr style="height:21px;"><td style="border:1px solid #000; text-align:left; padding-left:12px;">อื่นๆ ....................................</td>
                      <td style="border:1px solid #000;">${v.rel_other === 'สนิทสนม' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_other === 'เฉยๆ' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_other === 'ห่างเหิน' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_other === 'ขัดแย้ง' ? '&#9679;' : '&#9675;'}</td>
                      <td style="border:1px solid #000;">${v.rel_other === 'ไม่มี' ? '&#9679;' : '&#9675;'}</td>
                    </tr>
                  </tbody>
                </table>
                5.3. กรณีที่ผู้ปกครองไม่อยู่บ้านฝากเด็กนักเรียนอยู่บ้านกับใคร (ตอบเพียง 1 ข้อ)<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${dotBox(v.custodyWhenAway === 'ญาติ', 'ญาติ')}
                ${dotBox(v.custodyWhenAway === 'เพื่อนบ้าน', 'เพื่อนบ้าน')}
                ${dotBox(v.custodyWhenAway === 'นักเรียนอยู่บ้านด้วยตนเอง', 'นักเรียนอยู่บ้านด้วยตนเอง')}
                ${dotBox(v.custodyWhenAway === 'อื่นๆ', 'อื่น ๆ ระบุ ....................................')}<br>
                5.4. รายได้ครัวเรือนเฉลี่ยต่อคน (รวมรายได้ครัวเรือน หารด้วยจำนวนสมาชิกทั้งหมด) ${blank(Number(v.incomePerPerson || v.incomePerPersonText || 2500).toLocaleString(), '90px')} บาท (กรอกเฉพาะกรณีนักเรียนยากจนเท่านั้น)<br>
                5.5. นักเรียนได้รับค่าใช้จ่ายจาก ${blank(v.allowanceFrom || 'บิดามารดา', '160px')} นักเรียนทำงานหารายได้ อาชีพ ${blank(v.studentJob || 'ไม่มี', '140px')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;รายได้วันละ ${blank(v.studentIncomeDaily || '0', '50px')} บาท นักเรียนได้เงินมาโรงเรียนวันละ ${blank(v.dailySchoolMoney || '50', '50px')} บาท<br>
                5.6. สิ่งที่ผู้ปกครองต้องการให้โรงเรียนช่วยเหลือนักเรียน<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.help_study, 'ด้านการเรียน')}
                ${sqBox(v.help_behavior, 'ด้านพฤติกรรม')}
                ${sqBox(v.help_economy, 'ด้านเศรษฐกิจ (เช่น ขอรับทุน)')}
                ${sqBox(v.help_other, 'อื่น ๆ ระบุ ....................................')}<br>
                5.7. ความช่วยเหลือที่ครอบครัวเคยได้รับจากหน่วยงานหรือต้องการได้รับการช่วยเหลือ<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.welfare_elderly, 'เบี้ยผู้สูงอายุ')}
                ${sqBox(v.welfare_disability, 'เบี้ยพิการ')}
                ${sqBox(v.welfare_other, 'อื่น ๆ ระบุ ....................................')}<br>
                5.8. ข้อห่วงใยของผู้ปกครองที่มีต่อนักเรียน :<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${blank(v.parentConcern || 'อยากให้นักเรียนตั้งใจเรียน มีวินัย และจบการศึกษาตามเกณฑ์', '95%')}
              </div>
            </div>

            <!-- ข้อ 6. พฤติกรรมและความเสี่ยง (หน้า 2) -->
            <div style="font-size:13pt; line-height:1.45;">
              <strong>6. พฤติกรรมและความเสี่ยง</strong><br>
              <div style="padding-left:14px;">
                6.1. สุขภาพ<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.risk_weak, 'ร่างกายไม่แข็งแรง')}
                ${sqBox(v.risk_chronic, 'มีโรคประจำตัวหรือเจ็บป่วยบ่อย')}
                ${sqBox(v.risk_malnutrition, 'มีภาวะทุพโภชนาการ')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.risk_severe, 'ป่วยเป็นโรคร้ายแรง/เรื้อรัง')}
                ${sqBox(v.risk_lowFitness, 'สมรรถภาพทางร่างกายต่ำ')}<br>
                6.2. สวัสดิการหรือความปลอดภัย<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.safe_divorced, 'พ่อแม่แยกทางกัน หรือแต่งงานใหม่')}
                ${sqBox(v.safe_slum, 'ที่พักอาศัยอยู่ในชุมชนแออัดหรือใกล้แหล่งมั่วสุม/สถานเริงรมย์')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.safe_illness, 'มีบุคคลในครอบครัวเจ็บป่วยด้วยโรคร้ายแรง/เรื้อรัง/ติดต่อ')}
                ${sqBox(v.safe_drug, 'บุคคลในครอบครัวติดสารเสพติด')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.safe_gambling, 'บุคคลในครอบครัวเล่นการพนัน')}
                ${sqBox(v.safe_conflict, 'มีความขัดแย้ง/ทะเลาะกันในครอบครัว')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.safe_noCare, 'ไม่มีผู้ดูแล')}
                ${sqBox(v.safe_violence, 'มีความขัดแย้งและมีการใช้ความรุนแรงในครอบครัว')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.safe_abused, 'ถูกทารุณ/ทำร้ายจากบุคคลในครอบครัว/เพื่อนบ้าน')}
                ${sqBox(v.safe_sexual, 'ถูกล่วงละเมิดทางเพศ')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.safe_selfGamble, 'เล่นการพนัน')}<br>
                6.3. ระยะทางระหว่างบ้านไปโรงเรียน(ไป/กลับ) ${blank(v.commuteDist || '3.5', '50px')} กิโลเมตร ใช้เวลาเดินทาง ${blank(v.commuteHr || '0', '35px')} ชม. ${blank(v.commuteMin || '20', '35px')} นาที<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;การเดินทางของนักเรียนไปโรงเรียน (ตอบเพียง 1 ข้อ)<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${dotBox(v.commuteMethod === 'ผู้ปกครองมาส่ง', 'ผู้ปกครองมาส่ง')}
                ${dotBox(v.commuteMethod === 'รถโดยสารประจำทาง', 'รถโดยสารประจำทาง')}
                ${dotBox(v.commuteMethod === 'รถจักรยานยนต์', 'รถจักรยานยนต์')}
                ${dotBox(v.commuteMethod === 'รถโรงเรียน', 'รถโรงเรียน')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${dotBox(v.commuteMethod === 'รถยนต์', 'รถยนต์')}
                ${dotBox(v.commuteMethod === 'รถจักรยาน', 'รถจักรยาน')}
                ${dotBox(v.commuteMethod === 'เดิน', 'เดิน')}
                ${dotBox(v.commuteMethod === 'อื่นๆ', 'อื่นๆ ....................................')}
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
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.chore_house, 'ช่วยงานบ้าน')}
                ${sqBox(v.chore_care, 'ช่วยดูแลคนเจ็บป่วย/พิการ')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.chore_trade, 'ช่วยค้าขายเล็กๆน้อยๆ')}
                ${sqBox(v.chore_outside, 'ทำงานนอกบ้าน')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.chore_farm, 'ช่วยงานในนาไร่')}
                ${sqBox(v.chore_other, 'อื่น ระบุ ....................................')}<br><br>
                6.5. กิจกรรมยามว่างหรืองานอดิเรก<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.hobby_tv, 'ดูทีวี / ฟังเพลง')}
                ${sqBox(v.hobby_mall, 'ไปเที่ยวห้าง / ดูหนัง')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.hobby_read, 'อ่านหนังสือ')}
                ${sqBox(v.hobby_friends, 'ไปหาเพื่อน / เพื่อน')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.hobby_motorcycle, 'แว้น / สก๊อย')}
                ${sqBox(v.hobby_game, 'เล่นเกม คอม / มือถือ')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.hobby_park, 'ไปสวนสาธารณะ')}
                ${sqBox(v.hobby_snooker, 'ไปร้านสนุกเกอร์')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.hobby_other, 'อื่น ๆ ระบุ ....................................')}<br><br>
                6.6. พฤติกรรมการใช้สารเสพติด<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.drug_friends, 'คบเพื่อนในกลุ่มที่ใช้สารเสพติด')}
                ${sqBox(v.drug_family, 'สมาชิกในครอบครัวเกี่ยวข้องกับสารเสพติด')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.drug_env, 'อยู่ในสภาพแวดล้อมที่ใช้สารเสพติด')}
                ${sqBox(v.drug_current, 'ปัจจุบันเกี่ยวข้องกับสารเสพติด')}
                ${sqBox(v.drug_smokeAlcohol, 'เป็นผู้ติดบุหรี่ สุรา หรือการใช้สารเสพติดอื่นๆ')}<br><br>
                6.7. พฤติกรรมการใช้ความรุนแรง<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.vio_quarrel, 'มีการทะเลาะวิวาท')}
                ${sqBox(v.vio_bully, 'ก้าวร้าว เกเร')}
                ${sqBox(v.vio_frequent, 'ทะเลาะวิวาทเป็นประจำ')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.vio_harmOther, 'ทำร้ายร่างกายผู้อื่น')}
                ${sqBox(v.vio_harmSelf, 'ทำร้ายร่างกายตนเอง')}<br><br>
                6.8. พฤติกรรมทางเพศ<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.sex_prostituteGroup, 'อยู่ในกลุ่มขายบริการ')}
                ${sqBox(v.sex_longMedia, 'ใช้เครื่องมือสื่อสารที่เกี่ยวข้องกับด้านเพศเป็นเวลานานและบ่อยครั้ง')}
                ${sqBox(v.sex_pregnant, 'ตั้งครรภ์')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.sex_sell, 'ขายบริการทางเพศ')}
                ${sqBox(v.sex_obsessed, 'หมกมุ่นในการใช้เครื่องมือสื่อสารที่เกี่ยวข้องทางเพศ')}
                ${sqBox(v.sex_promiscuous, 'มีการมั่วสุมทางเพศ')}<br><br>
                6.9. การติดเกม<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.game_over1Hr, 'เล่นเกมเกินวันละ 1 ชั่วโมง')}
                ${sqBox(v.game_lackCreativity, 'ขาดจินตนาการและความคิดสร้างสรรค์')}
                ${sqBox(v.game_isolate, 'เก็บตัว แยกตัวจากกลุ่มเพื่อน')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.game_spending, 'ใช้จ่ายเงินผิดปกติ')}
                ${sqBox(v.game_group, 'อยู่ในกลุ่มเพื่อนเล่นเกม')}
                ${sqBox(v.game_nearShop, 'ร้านเกมอยู่ใกล้บ้านหรือโรงเรียน')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.game_over2Hr, 'ใช้เวลาเล่นเกมเกิน 2 ชั่วโมง')}
                ${sqBox(v.game_obsessed, 'หมกมุ่น จริงจังในการเล่นเกม')}
                ${sqBox(v.game_steal, 'ใช้เงินสิ้นเปลือง โกหก ลักขโมยเงินเพื่อเล่นเกม')}
                ${sqBox(false, 'อื่นๆ')}<br><br>
                6.10. การเข้าถึงสื่อคอมพิวเตอร์และอินเตอร์เน็ตที่บ้าน<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.netAccess === 'can', 'สามารถเข้าถึง Internet ได้จากที่บ้าน')}
                ${sqBox(v.netAccess === 'cannot', 'ไม่สามารถเข้าถึง Internet ได้จากที่บ้าน')}<br><br>
                6.11. การใช้เครื่องมือสื่อสารอิเล็กทรอนิกส์<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.dev_inClass, 'เคยใช้โทรศัพท์มือถือในระหว่างการเรียน')}
                ${sqBox(v.dev_chat1Hr, 'เข้าใช้ line, Facebook, twitter หรือ chat (เกินวันละ 1 ชั่วโมง)')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.dev_inClass23, 'ใช้โทรศัพท์มือถือในระหว่างเรียน 2 - 3/วัน')}
                ${sqBox(v.dev_chat2Hr, 'เข้าใช้ line, Facebook, twitter หรือ chat (เกินวันละ 2 ชั่วโมง)')}
              </div>
            </div>

            <!-- ผู้ให้ข้อมูลนักเรียน & รับรองข้อมูล -->
            <div style="font-size:13pt; line-height:1.45; margin-top:14px;">
              <strong>ผู้ให้ข้อมูลนักเรียน</strong><br>
              <div style="padding-left:14px; margin-top:4px;">
                ${dotBox(v.informant === 'บิดา', 'บิดา')}
                ${dotBox(v.informant === 'มารดา', 'มารดา')}
                ${dotBox(v.informant === 'พี่ชาย', 'พี่ชาย')}
                ${dotBox(v.informant === 'พี่สาว', 'พี่สาว')}
                ${dotBox(v.informant === 'น้า', 'น้า')}
                ${dotBox(v.informant === 'อา', 'อา')}<br>
                ${dotBox(v.informant === 'ป้า', 'ป้า')}
                ${dotBox(v.informant === 'ลุง', 'ลุง')}
                ${dotBox(v.informant === 'ปู่', 'ปู่')}
                ${dotBox(v.informant === 'ย่า', 'ย่า')}
                ${dotBox(v.informant === 'ตา', 'ตา')}
                ${dotBox(v.informant === 'ยาย', 'ยาย')}<br>
                ${dotBox(v.informant === 'ทวด', 'ทวด')}
                ${dotBox(v.informant === 'พ่อเลี้ยง', 'พ่อเลี้ยง')}
                ${dotBox(v.informant === 'แม่เลี้ยง', 'แม่เลี้ยง')}
              </div>
            </div>

            <div style="margin-top:35px; text-align:right; padding-right:40px; font-size:13.5pt;">
              <div>ขอรับรองว่าข้อมูลดังกล่าวเป็นจริง</div>
              <div style="margin-top:20px;">ลงชื่อผู้ปกครอง/ผู้แทน ${blank(v.parentSignName || v.parentName || '', '180px')}</div>
              <div style="margin-top:4px;">( ${blank(v.parentSignName || v.parentName || '', '180px')} )</div>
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
              ชื่อ - นามสกุลนักเรียน ${blank(v.title ? v.title + v.firstName + ' ' + v.lastName : v.name, '320px')}
            </div>

            <div style="font-size:12.5pt; line-height:1.4; margin-bottom:12px;">
              กรุณาระบุ ภาพถ่ายที่แนบมาคือ &nbsp;&nbsp;
              ${sqBox(v.photoCategory === 'บ้านที่อาศัยอยู่กับพ่อแม่', 'บ้านที่อาศัยอยู่กับพ่อแม่ (เป็นเจ้าของ/เช่า)')}<br>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.photoCategory === 'บ้านของญาติ/ผู้ปกครองที่ไม่ใช่ญาติ', 'บ้านของญาติ/ผู้ปกครองที่ไม่ใช่ญาติ')}<br>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.photoCategory === 'บ้านหรือที่พักประเภท วัด มูลนิธิ หอพัก โรงงาน อยู่กับนายจ้าง', 'บ้านหรือที่พักประเภท วัด มูลนิธิ หอพัก โรงงาน อยู่กับนายจ้าง')}<br>
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;${sqBox(v.photoCategory === 'ภาพนักเรียนและป้ายชื่อโรงเรียนเนื่องจากถ่ายภาพบ้านไม่ได้', 'ภาพนักเรียนและป้ายชื่อโรงเรียนเนื่องจากถ่ายภาพบ้านไม่ได้ เพราะบ้านอยู่ต่างอำเภอ/ต่างจังหวัด/ต่างประเทศ หรือไม่ได้รับอนุญาตให้ถ่ายภาพ')}
            </div>

            <!-- รูปที่ 1 -->
            <div style="margin-bottom:14px; text-align:center;">
              <div style="font-size:13pt; font-weight:bold; margin-bottom:4px; text-align:center;">
                รูปที่ 1 ภาพถ่ายสภาพบ้านนักเรียน
              </div>
              <div style="border:1px solid #000; width:100%; height:230px; display:flex; flex-direction:column; align-items:center; justify-content:center; background:#fafafa; overflow:hidden;">
                ${v.photoHouseUrl ? `<img src="${v.photoHouseUrl}" style="max-width:100%; max-height:100%; object-fit:contain;">` : '<div style="color:#666; font-size:12pt;">มีหลังคาและฝาบ้านด้วย</div>'}
              </div>
            </div>

            <!-- รูปที่ 2 -->
            <div style="margin-bottom:14px; text-align:center;">
              <div style="font-size:13pt; font-weight:bold; margin-bottom:4px; text-align:center;">
                รูปที่ 2 ภาพถ่ายภายในบ้านนักเรียน
              </div>
              <div style="border:1px solid #000; width:100%; height:230px; display:flex; flex-direction:column; align-items:center; justify-content:center; background:#fafafa; overflow:hidden;">
                ${v.photoFamilyUrl ? `<img src="${v.photoFamilyUrl}" style="max-width:100%; max-height:100%; object-fit:contain;">` : '<div style="color:#666; font-size:12pt;">ภาพถ่ายภายในบ้าน / ร่วมกับครอบครัว</div>'}
              </div>
            </div>

            <!-- กล่องรับรองด้านล่างของหน้า 4 -->
            <div style="border:1px solid #000; padding:10px 16px; margin-top:8px; font-size:13pt; line-height:1.5;">
              <div style="text-align:center; font-weight:bold;">ขอรับรองว่าข้อมูล และภาพถ่ายบ้านของนักเรียนเป็นความจริง</div>
              <div style="margin-top:12px; text-align:center;">
                (ลงชื่อ) ${blank(v.teacherCertName || 'นายอรรถพล ฉาไธสง', '200px')}<br>
                ( ${blank(v.teacherCertName || 'นายอรรถพล ฉาไธสง', '200px')} )<br>
                ตำแหน่ง ${blank(v.teacherCertPosition || 'ครูประจำชั้น / ครูผู้เยี่ยมบ้าน', '200px')} (ครูหรือผู้อำนวยการโรงเรียน)<br>
                วันที่ ${blank(visitDateThai.split(' ')[0], '40px')} เดือน ${blank(visitDateThai.split(' ')[1], '90px')} พ.ศ. ${blank(visitDateThai.split(' ')[2], '60px')}
              </div>
            </div>

          </div>

        </div>
      `;
    }

    function printSingleHomeVisitReport(visitId) {
      initExtendedState();
      const v = state.ext.homeVisits.find(x => x.id === visitId);
      if (!v) return;
      const html = getHomeVisitReportHtml(v, false);
      printDocument(html, `แบบบันทึกการเยี่ยมบ้าน_สพฐ_${(v.name || '').replace(/\s+/g, '_')}.pdf`, 'portrait');
    }

    function downloadHomeVisitWordDoc(visitId) {
      initExtendedState();
      const v = state.ext.homeVisits.find(x => x.id === visitId);
      if (!v) return;

      const docHtml = getHomeVisitReportHtml(v, true);

      const docContent = `<!DOCTYPE html>
<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
<head>
  <meta charset='utf-8'>
  <title>แบบบันทึกการเยี่ยมบ้าน_สพฐ_${v.name}</title>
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
    ${docHtml}
  </div>
</body>
</html>`;

      const blob = new Blob(['\ufeff' + docContent], { type: 'application/msword' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `แบบบันทึกการเยี่ยมบ้าน_สพฐ_${(v.name || '').replace(/\s+/g, '_')}.doc`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showToast('ดาวน์โหลดเอกสาร Word (.doc) แบบ สพฐ. สำเร็จแล้ว');
    }
