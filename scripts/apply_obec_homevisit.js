// scripts/apply_obec_homevisit.js
const fs = require('fs');
const path = require('path');

const modalHtml = fs.readFileSync(path.join(__dirname, 'obec_modal.html'), 'utf8');
const jsLogic = fs.readFileSync(path.join(__dirname, 'obec_logic.js'), 'utf8');

let content = fs.readFileSync('index.html', 'utf8');

// 1. Update Tab description in TAB-HOMEVISIT
const oldTabDesc = '<p class="text-xs text-slate-500 mt-0.5">บันทึกข้อมูลสภาพครอบครัว แนบรูปภาพบ้าน/ผู้ปกครอง ลายเซ็นดิจิทัล และพิมพ์รายงาน 2 หน้า A4</p>';
const newTabDesc = '<p class="text-xs text-slate-500 mt-0.5">แบบบันทึกการเยี่ยมบ้านตามแนวทาง สพฐ. (บูรณาการคัดกรองนักเรียนยากจน) แนบภาพถ่ายสภาพบ้าน 2 รูป และพิมพ์รายงานทางการ 4 หน้า A4</p>';

if (content.includes(oldTabDesc)) {
  content = content.replace(oldTabDesc, newTabDesc);
  console.log('1. Updated Tab description in TAB-HOMEVISIT: OK');
} else {
  console.log('1. Tab description already updated or not found');
}

// 2. Replace modalNewHomeVisit
const modalStart = content.indexOf('<div id="modalNewHomeVisit"');
const modalEnd = content.indexOf('<!-- MODAL: BEHAVIOR RECORD', modalStart);

if (modalStart === -1 || modalEnd === -1) {
  console.error('Failed to find modalNewHomeVisit boundaries');
  process.exit(1);
}

const beforeModal = content.substring(0, modalStart);
const afterModal = content.substring(modalEnd);
content = beforeModal + modalHtml.trim() + '\n\n  ' + afterModal;
console.log('2. Replaced modalNewHomeVisit: OK');

// 3. Replace Home Visit JS block
const jsStart = content.indexOf('function renderHomeVisitsGrid()');
const jsEnd = content.indexOf('let currentResUploadMode = \'file\';', jsStart);

if (jsStart === -1 || jsEnd === -1) {
  console.error('Failed to find Home Visit JS block boundaries');
  process.exit(1);
}

const beforeJs = content.substring(0, jsStart);
const afterJs = content.substring(jsEnd);
content = beforeJs + jsLogic.trim() + '\n\n    // -------------------------------------------------------------------------\n    // 7. CLASSROOM ACTION RESEARCH (CAR) WITH GOOGLE DRIVE & RBAC PERMISSIONS (ข้อ 7)\n    // -------------------------------------------------------------------------\n    ' + afterJs;
console.log('3. Replaced Home Visit JS block: OK');

// 4. Save to index.html
fs.writeFileSync('index.html', content, 'utf8');
console.log('4. Saved index.html: OK (Size: ' + content.length + ' bytes)');

// 5. Sync to public/index.html, เปิดระบบทันที_Double_Click.html, google-apps-script/Index.html
const syncTargets = [
  'public/index.html',
  'เปิดระบบทันที_Double_Click.html',
  'google-apps-script/Index.html'
];

syncTargets.forEach(target => {
  if (fs.existsSync(target)) {
    fs.writeFileSync(target, content, 'utf8');
    console.log('   ✓ Synced to: ' + target);
  } else {
    console.warn('   ! File not found: ' + target);
  }
});

console.log('\n🎉 ALL DONE! OBEC 4-Page Home Visit Form is successfully integrated and synchronized!');
