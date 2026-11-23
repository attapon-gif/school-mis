const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

const needle = 'id="tab-student"';
const idx = content.indexOf(needle);
console.log('Section tab-student start:', idx);
if (idx !== -1) {
  const secStart = content.lastIndexOf('<section', idx);
  const nextSection = content.indexOf('<section', idx + 20);
  console.log('Section boundaries:', secStart, nextSection);
  console.log(content.slice(secStart, secStart + 2000));
}
