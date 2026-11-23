const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const indexPath = path.join(rootDir, 'public', 'index.html');
let content = fs.readFileSync(indexPath, 'utf8');

const planLP5768 = {
  id: 'LP-5768',
  teacherId: 'T03',
  teacherName: 'นางสาวภัทราภรณ์ บุตรพรหม',
  subject: 'ค23102 คณิตศาสตร์พื้นฐาน',
  classroom: 'ม.3/1',
  unitTitle: 'หน่วยการเรียนรู้ที่ 1 เรื่อง ระบบสมการเชิงเส้นสองตัวแปร',
  learningHours: 12,
  planFileUrl: '',
  fileName: 'แผนการสอน_คณิตศาสตร์_ม3_ภัทราภรณ์.pdf',
  submittedDate: '27 ต.ค. 2569',
  status: 'รออนุมัติ',
  directorComment: '',
  approvedDate: '',
  signatureStampUrl: '',
  postLesson: {
    isRecorded: false,
    recordedDate: '',
    result: '',
    problem: '',
    solution: ''
  },
  term: '2',
  semester: '2',
  academicYear: '2569'
};

// 1. Add to DEFAULT_MOCK_DATA.lessonPlans
const oldMockPlans = `lessonPlans: [],`;
const newMockPlans = `lessonPlans: [
      ${JSON.stringify(planLP5768, null, 6)}
    ],`;

if (content.includes(oldMockPlans)) {
  content = content.replace(oldMockPlans, newMockPlans);
  console.log('✅ Added LP-5768 to DEFAULT_MOCK_DATA.lessonPlans');
}

// 2. Add auto-restore logic in loadLessonPlans()
const targetInLoadPlans = `      if (!Array.isArray(lessonPlansData)) {
        lessonPlansData = [];
      }`;

const targetWithAutoRestore = `      if (!Array.isArray(lessonPlansData)) {
        lessonPlansData = [];
      }

      // Auto-restore plan LP-5768 (นางสาวภัทราภรณ์ บุตรพรหม ภาค 2/2569)
      const planLP5768Obj = ${JSON.stringify(planLP5768)};
      if (!lessonPlansData.some(p => p.id === 'LP-5768')) {
        lessonPlansData.unshift(planLP5768Obj);
        saveLessonPlansToStorage();
      }`;

if (content.includes(targetInLoadPlans)) {
  content = content.replace(targetInLoadPlans, targetWithAutoRestore);
  console.log('✅ Injected LP-5768 into loadLessonPlans()');
}

// Write to public/index.html
fs.writeFileSync(indexPath, content, 'utf8');

// 3. Update data/db.json
const dbPath = path.join(rootDir, 'data', 'db.json');
if (fs.existsSync(dbPath)) {
  const db = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
  db.lessonPlans = db.lessonPlans || [];
  if (!db.lessonPlans.some(p => p.id === 'LP-5768')) {
    db.lessonPlans.unshift(planLP5768);
    fs.writeFileSync(dbPath, JSON.stringify(db, null, 2), 'utf8');
    console.log('✅ Added LP-5768 to data/db.json');
  }
}

// 4. Synchronize all targets
const targets = [
  'เปิดระบบทันที_Double_Click.html',
  'index.html',
  'google-apps-script/Index.html',
  'C:/Users/funma/OneDrive/Desktop/งานโรงเรียน 19 ต.ค. 69/เปิดระบบทันที_Double_Click.html',
  'C:/Users/funma/OneDrive/Desktop/งานโรงเรียน 19 ต.ค. 69/index.html'
];

targets.forEach(t => {
  try {
    if (fs.existsSync(path.dirname(t))) {
      fs.copyFileSync(indexPath, t);
      console.log('✅ Synced to:', t);
    }
  } catch (err) {
    console.error('Failed to sync to', t, err.message);
  }
});

console.log('🎉 Plan LP-5768 restored successfully across all systems!');
