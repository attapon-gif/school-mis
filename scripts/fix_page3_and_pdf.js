const fs = require('fs');
const path = require('path');

const targetPath = path.join(__dirname, '../public/index.html');
let content = fs.readFileSync(targetPath, 'utf8');

console.log('Original public/index.html length:', content.length);

// =========================================================================
// 1. UPDATE CARD BUTTON: Change "ดาวน์โหลด Word (.doc)" to "ดาวน์โหลด PDF (4 หน้า)"
// =========================================================================
const oldWordBtn = `<button type="button" onclick="downloadHomeVisitWordDoc('\${v.id}')" class="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1.5 shadow transition">
                <i data-lucide="file-down" class="w-3.5 h-3.5 text-blue-200"></i> ดาวน์โหลด Word (.doc)
              </button>`;

const newPdfBtn = `<button type="button" onclick="downloadHomeVisitPdf('\${v.id}')" class="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs flex items-center gap-1.5 shadow transition" title="ดาวน์โหลดหรือบันทึกเป็นไฟล์ PDF (4 หน้า A4 สพฐ.)">
                <i data-lucide="file-text" class="w-3.5 h-3.5 text-rose-200"></i> ดาวน์โหลด PDF (4 หน้า)
              </button>`;

if (content.includes(oldWordBtn)) {
  content = content.replace(oldWordBtn, newPdfBtn);
  console.log('✅ Replaced Word button with PDF button in renderHomeVisitsGrid');
} else {
  console.log('Searching regex for Word button...');
  const wordBtnRegex = /<button[^>]*downloadHomeVisitWordDoc[^>]*>[\s\S]*?<\/button>/;
  if (wordBtnRegex.test(content)) {
    content = content.replace(wordBtnRegex, newPdfBtn);
    console.log('✅ Replaced Word button using regex');
  } else {
    console.warn('⚠️ Word button pattern not found');
  }
}

// =========================================================================
// 2. FIX PAGE 1, 2, 4 CONTAINER STYLES (Remove min-height:980px and margin-bottom:20px)
// =========================================================================
content = content.replace(
  '<!-- หน้า 1 / 4 -->\n          <!-- ================================================================= -->\n          <div class="page-break" style="min-height:980px; position:relative; margin-bottom:20px;">',
  '<!-- หน้า 1 / 4 -->\n          <!-- ================================================================= -->\n          <div class="page-break" style="page-break-after:always; break-after:page; position:relative; box-sizing:border-box;">'
);

content = content.replace(
  '<!-- หน้า 2 / 4 -->\n          <!-- ================================================================= -->\n          <div class="page-break" style="min-height:980px; position:relative; margin-bottom:20px;">',
  '<!-- หน้า 2 / 4 -->\n          <!-- ================================================================= -->\n          <div class="page-break" style="page-break-after:always; break-after:page; position:relative; box-sizing:border-box;">'
);

content = content.replace(
  '<!-- หน้า 4 / 4 -->\n          <!-- ================================================================= -->\n          <div style="min-height:980px; position:relative;">',
  '<!-- หน้า 4 / 4 -->\n          <!-- ================================================================= -->\n          <div style="position:relative; box-sizing:border-box;">'
);

// =========================================================================
// 3. REWRITE PAGE 3 IN getHomeVisitReportHtml (Compact layout so it NEVER overflows!)
// =========================================================================
const p3StartTag = '<!-- หน้า 3 / 4 -->';
const p4StartTag = '<!-- หน้า 4 / 4 -->';

const p3Idx = content.indexOf(p3StartTag);
const p4Idx = content.indexOf(p4StartTag);

if (p3Idx !== -1 && p4Idx !== -1 && p4Idx > p3Idx) {
  const newPage3Html = `<!-- หน้า 3 / 4 -->
          <!-- ================================================================= -->
          <div class="page-break" style="page-break-after:always; break-after:page; position:relative; box-sizing:border-box;">
            <div style="text-align:right; font-size:11pt; margin-bottom:1px;">หน้า 3/4</div>
            <div style="text-align:center; font-size:16pt; font-weight:bold; border-bottom:1px solid #000; padding-bottom:2px; margin-bottom:6px;">บันทึกการเยี่ยมบ้าน</div>

            <div style="font-size:11.5pt; line-height:1.24;">
              <div style="padding-left:14px;">
                6.4. ภาระงานความรับผิดชอบของนักเรียนที่มีต่อครอบครัว<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.chore_house, 'ช่วยงานบ้าน')}
                \${sqBox(v.chore_care, 'ช่วยดูแลคนเจ็บป่วย/พิการ')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.chore_trade, 'ช่วยค้าขายเล็กๆน้อยๆ')}
                \${sqBox(v.chore_outside, 'ทำงานนอกบ้าน')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.chore_farm, 'ช่วยงานในนาไร่')}
                \${sqBox(v.chore_other, 'อื่น ระบุ ....................................')}
                <div style="height:3px;"></div>

                6.5. กิจกรรมยามว่างหรืองานอดิเรก<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.hobby_tv, 'ดูทีวี / ฟังเพลง')}
                \${sqBox(v.hobby_mall, 'ไปเที่ยวห้าง / ดูหนัง')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.hobby_read, 'อ่านหนังสือ')}
                \${sqBox(v.hobby_friends, 'ไปหาเพื่อน / เพื่อน')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.hobby_motorcycle, 'แว้น / สก๊อย')}
                \${sqBox(v.hobby_game, 'เล่นเกม คอม / มือถือ')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.hobby_park, 'ไปสวนสาธารณะ')}
                \${sqBox(v.hobby_snooker, 'ไปร้านสนุกเกอร์')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.hobby_other, 'อื่น ๆ ระบุ ....................................')}
                <div style="height:3px;"></div>

                6.6. พฤติกรรมการใช้สารเสพติด<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.drug_friends, 'คบเพื่อนในกลุ่มที่ใช้สารเสพติด')}
                \${sqBox(v.drug_family, 'สมาชิกในครอบครัวเกี่ยวข้องกับสารเสพติด')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.drug_env, 'อยู่ในสภาพแวดล้อมที่ใช้สารเสพติด')}
                \${sqBox(v.drug_current, 'ปัจจุบันเกี่ยวข้องกับสารเสพติด')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.drug_smokeAlcohol, 'เป็นผู้ติดบุหรี่ สุรา หรือการใช้สารเสพติดอื่นๆ')}
                <div style="height:3px;"></div>

                6.7. พฤติกรรมการใช้ความรุนแรง<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.vio_quarrel, 'มีการทะเลาะวิวาท')}
                \${sqBox(v.vio_bully, 'ก้าวร้าว เกเร')}
                \${sqBox(v.vio_frequent, 'ทะเลาะวิวาทเป็นประจำ')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.vio_harmOther, 'ทำร้ายร่างกายผู้อื่น')}
                \${sqBox(v.vio_harmSelf, 'ทำร้ายร่างกายตนเอง')}
                <div style="height:3px;"></div>

                6.8. พฤติกรรมทางเพศ<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.sex_prostituteGroup, 'อยู่ในกลุ่มขายบริการ')}
                \${sqBox(v.sex_longMedia, 'ใช้เครื่องมือสื่อสารที่เกี่ยวข้องกับด้านเพศเป็นเวลานานและบ่อยครั้ง')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.sex_pregnant, 'ตั้งครรภ์')}
                \${sqBox(v.sex_sell, 'ขายบริการทางเพศ')}
                \${sqBox(v.sex_obsessed, 'หมกมุ่นในการใช้เครื่องมือสื่อสารที่เกี่ยวข้องทางเพศ')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.sex_promiscuous, 'มีการมั่วสุมทางเพศ')}
                <div style="height:3px;"></div>

                6.9. การติดเกม<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.game_over1Hr, 'เล่นเกมเกินวันละ 1 ชั่วโมง')}
                \${sqBox(v.game_lackCreativity, 'ขาดจินตนาการและความคิดสร้างสรรค์')}
                \${sqBox(v.game_isolate, 'เก็บตัว แยกตัวจากกลุ่มเพื่อน')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.game_spending, 'ใช้จ่ายเงินผิดปกติ')}
                \${sqBox(v.game_group, 'อยู่ในกลุ่มเพื่อนเล่นเกม')}
                \${sqBox(v.game_nearShop, 'ร้านเกมอยู่ใกล้บ้านหรือโรงเรียน')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.game_over2Hr, 'ใช้เวลาเล่นเกมเกิน 2 ชั่วโมง')}
                \${sqBox(v.game_obsessed, 'หมกมุ่น จริงจังในการเล่นเกม')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.game_steal, 'ใช้เงินสิ้นเปลือง โกหก ลักขโมยเงินเพื่อเล่นเกม')}
                \${sqBox(false, 'อื่นๆ')}
                <div style="height:3px;"></div>

                6.10. การเข้าถึงสื่อคอมพิวเตอร์และอินเตอร์เน็ตที่บ้าน<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.netAccess === 'can', 'สามารถเข้าถึง Internet ได้จากที่บ้าน')}
                \${sqBox(v.netAccess === 'cannot', 'ไม่สามารถเข้าถึง Internet ได้จากที่บ้าน')}
                <div style="height:3px;"></div>

                6.11. การใช้เครื่องมือสื่อสารอิเล็กทรอนิกส์<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.dev_inClass, 'เคยใช้โทรศัพท์มือถือในระหว่างการเรียน')}
                \${sqBox(v.dev_chat1Hr, 'เข้าใช้ line, Facebook, twitter หรือ chat (เกินวันละ 1 ชั่วโมง)')}<br>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;\${sqBox(v.dev_inClass23, 'ใช้โทรศัพท์มือถือในระหว่างเรียน 2 - 3/วัน')}
                \${sqBox(v.dev_chat2Hr, 'เข้าใช้ line, Facebook, twitter หรือ chat (เกินวันละ 2 ชั่วโมง)')}
              </div>
            </div>

            <!-- ผู้ให้ข้อมูลนักเรียน & รับรองข้อมูล -->
            <div style="font-size:11.5pt; line-height:1.24; margin-top:6px;">
              <strong>ผู้ให้ข้อมูลนักเรียน</strong><br>
              <div style="padding-left:14px; margin-top:2px;">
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

            <div style="margin-top:10px; text-align:right; padding-right:40px; font-size:12pt; line-height:1.35;">
              <div>ขอรับรองว่าข้อมูลดังกล่าวเป็นจริง</div>
              <div style="margin-top:10px;">ลงชื่อผู้ปกครอง/ผู้แทน \${blank(v.parentSignName || v.parentName || '', '180px')}</div>
              <div style="margin-top:2px;">( \${blank(v.parentSignName || v.parentName || '', '180px')} )</div>
            </div>
          </div>

          `;
  content = content.slice(0, p3Idx) + newPage3Html + content.slice(p4Idx);
  console.log('✅ Successfully replaced Page 3 with compact non-overflowing layout!');
} else {
  console.error('❌ Could not find Page 3 delimiters');
}

// =========================================================================
// 4. ADD downloadHomeVisitPdf FUNCTION
// =========================================================================
const downloadPdfFunction = `
    function downloadHomeVisitPdf(visitId) {
      initExtendedState();
      const v = state.ext.homeVisits.find(x => x.id === visitId);
      if (!v) return;
      showToast('📄 กำลังเปิดหน้าต่าง PDF 4 หน้า (เลือก "บันทึกเป็น PDF" ในหน้าต่างที่เปิดขึ้นมา)');
      const html = getHomeVisitReportHtml(v, false);
      printDocument(html, \`แบบบันทึกการเยี่ยมบ้าน_สพฐ_\${(v.name || '').replace(/\\s+/g, '_')}.pdf\`, 'portrait');
    }
`;

if (!content.includes('function downloadHomeVisitPdf')) {
  content = content.replace(
    'function printSingleHomeVisitReport(visitId) {',
    downloadPdfFunction + '\n    function printSingleHomeVisitReport(visitId) {'
  );
  console.log('✅ Added downloadHomeVisitPdf function');
}

// Ensure downloadHomeVisitPdf is attached to window
content = content.replace(
  'window.editHomeVisit = editHomeVisit;',
  `window.editHomeVisit = editHomeVisit;
    window.downloadHomeVisitPdf = downloadHomeVisitPdf;`
);

// =========================================================================
// 5. UPDATE printDocument TO PREVENT ANY MARGIN OVERFLOW & ENHANCE PDF HEADER
// =========================================================================
content = content.replace(
  '<span style="background: #22c55e; color: white; padding: 2px 8px; border-radius: 9999px; font-size: 11px; font-weight: bold;">พร้อมพิมพ์</span>',
  '<span style="background: #e11d48; color: white; padding: 3px 10px; border-radius: 9999px; font-size: 11px; font-weight: bold;">📄 บันทึกเป็น PDF / พร้อมพิมพ์</span>'
);

content = content.replace(
  '<button onclick="window.print()" style="background: #2563eb; color: white; border: none; padding: 6px 16px; border-radius: 6px; font-weight: bold; cursor: pointer;">🖨️ สั่งพิมพ์ (Print)</button>',
  '<button onclick="window.print()" style="background: #e11d48; color: white; border: none; padding: 6px 18px; border-radius: 6px; font-weight: bold; cursor: pointer;">📥 บันทึกเป็น PDF / พิมพ์</button>'
);

// Set print-wrapper padding to 0 in printDocument
content = content.replace(
  '<div style="padding: ${isLandscape ? \'2px 4px\' : \'10px 15px\'};">',
  '<div class="print-wrapper" style="padding: ${isLandscape ? \'2px 4px\' : \'0\'}; margin: 0;">'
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

console.log('🎉 ALL FILES UPDATED AND SYNCHRONIZED SUCCESSFULLY!');
