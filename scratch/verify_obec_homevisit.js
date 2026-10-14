const fs = require('fs');

const content = fs.readFileSync('index.html', 'utf8');

// Test that getHomeVisitReportHtml exists and check its content
console.log('Includes getHomeVisitReportHtml:', content.includes('function getHomeVisitReportHtml(v, isWordDoc = false)'));
console.log('Includes หน้า 1/4:', content.includes('หน้า 1/4'));
console.log('Includes หน้า 2/4:', content.includes('หน้า 2/4'));
console.log('Includes หน้า 3/4:', content.includes('หน้า 3/4'));
console.log('Includes หน้า 4/4:', content.includes('หน้า 4/4'));
console.log('Includes คำชี้แจง สพฐ.:', content.includes('แบบบันทึกการเยี่ยมบ้านฉบับนี้รวมการคัดกรองนักเรียนยากจนเข้าด้วยกัน'));
console.log('Includes ตาราง 10 แถว:', content.includes('รวมรายได้ครัวเรือน (รายการที่ 1 - 10)'));
console.log('Includes รูปที่ 1 สภาพบ้าน:', content.includes('รูปที่ 1 ภาพถ่ายสภาพบ้านนักเรียน'));
console.log('Includes รูปที่ 2 ภายในบ้าน:', content.includes('รูปที่ 2 ภาพถ่ายภายในบ้านนักเรียน'));
console.log('Includes คำรับรองครู/ผู้อำนวยการ:', content.includes('ขอรับรองว่าข้อมูล และภาพถ่ายบ้านของนักเรียนเป็นความจริง'));
