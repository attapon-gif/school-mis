const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

const initAppIdx = content.indexOf('function initApp(');
console.log('initApp index:', initAppIdx);
if (initAppIdx !== -1) {
  console.log(content.substring(initAppIdx, initAppIdx + 700));
}

const switchTabIdx = content.indexOf('function switchTab(');
console.log('switchTab index:', switchTabIdx);
if (switchTabIdx !== -1) {
  console.log(content.substring(switchTabIdx, switchTabIdx + 700));
}
