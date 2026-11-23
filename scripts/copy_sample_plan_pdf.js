const fs = require('fs');
const path = require('path');

const srcPdf = path.join(__dirname, '..', 'public', 'แผนการสอน_คณิตศาสตร์_ม3_ภัทราภรณ์.pdf');
const rootPdf = path.join(__dirname, '..', 'แผนการสอน_คณิตศาสตร์_ม3_ภัทราภรณ์.pdf');

if (fs.existsSync(srcPdf)) {
  fs.copyFileSync(srcPdf, rootPdf);
  console.log('Successfully copied to root:', rootPdf);
}
