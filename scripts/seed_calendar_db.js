const fs = require('fs');
const path = require('path');

const dbPath = path.join(__dirname, '..', 'data', 'db.json');
if (fs.existsSync(dbPath)) {
  const dbData = JSON.parse(fs.readFileSync(dbPath, 'utf8'));
  const events = [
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

  dbData.academicCalendar = events;
  fs.writeFileSync(dbPath, JSON.stringify(dbData, null, 2), 'utf8');
  console.log('✅ Seeded academicCalendar into data/db.json');

  const mirrorDb = 'C:\\Users\\funma\\OneDrive\\Desktop\\งานโรงเรียน 19 ต.ค. 69\\data\\db.json';
  if (fs.existsSync(mirrorDb)) {
    fs.writeFileSync(mirrorDb, JSON.stringify(dbData, null, 2), 'utf8');
    console.log('✅ Synced to desktop mirror db.json');
  }
}
