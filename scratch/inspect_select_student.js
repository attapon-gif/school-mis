const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

const sIdx = content.indexOf('function selectStudentById(');
console.log('selectStudentById index:', sIdx);
if (sIdx !== -1) {
  console.log(content.substring(sIdx, sIdx + 1200));
}
