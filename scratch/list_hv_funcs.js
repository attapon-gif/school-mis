const fs = require('fs');

const content = fs.readFileSync('index.html', 'utf8');

const startJs = content.indexOf('function renderHomeVisitsGrid()');
const endJs = content.indexOf('function printBehaviorSummaryReport()', startJs);

const jsBlock = content.substring(startJs, endJs);

const funcMatches = [...jsBlock.matchAll(/function\s+([a-zA-Z0-9_]+)\s*\(/g)];
console.log('Functions found in JS block:');
funcMatches.forEach(m => console.log(' - ' + m[1]));
