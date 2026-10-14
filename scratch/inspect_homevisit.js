const fs = require('fs');

const content = fs.readFileSync('index.html', 'utf8');

const startModal = content.indexOf('<div id="modalNewHomeVisit"');
const endModal = content.indexOf('<!-- MODAL: BEHAVIOR RECORD', startModal);

console.log('Modal start index:', startModal);
console.log('Modal end index:', endModal);
console.log('Modal block length:', endModal - startModal);

const startJs = content.indexOf('function renderHomeVisitsGrid()');
const endJs = content.indexOf('function printBehaviorSummaryReport()', startJs);

console.log('JS start index:', startJs);
console.log('JS end index:', endJs);
console.log('JS block length:', endJs - startJs);
