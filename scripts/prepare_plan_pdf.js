const fs = require('fs');
const path = require('path');

const pdfPath = path.join(__dirname, '..', '01_รวมเล่มปพ.5_คณิตศาสตร์ 5.PDF');
if (fs.existsSync(pdfPath)) {
  const stat = fs.statSync(pdfPath);
  console.log('PDF exists, size:', stat.size);
} else {
  console.log('PDF does not exist at', pdfPath);
}
