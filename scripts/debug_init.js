const fs = require('fs');
const vm = require('vm');
const path = require('path');

const html = fs.readFileSync(path.join(__dirname, '..', 'public', 'index.html'), 'utf8');

const scriptRegex = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
let match;
let fullScript = '';

while ((match = scriptRegex.exec(html)) !== null) {
  if (match[0].includes('src=')) continue;
  fullScript += match[1] + '\n;\n';
}

const mockDoc = {
  getElementById: (id) => ({
    id,
    value: '',
    textContent: '',
    innerHTML: '',
    style: {},
    classList: { add: () => {}, remove: () => {}, contains: () => false },
    options: [],
    files: [],
    addEventListener: () => {}
  }),
  querySelectorAll: () => [],
  querySelector: () => null,
  addEventListener: () => {},
  createElement: () => ({ style: {}, appendChild: () => {}, remove: () => {} }),
  body: { style: {}, appendChild: () => {} }
};

const mockWin = {
  document: mockDoc,
  localStorage: {
    _d: {},
    getItem(k) { return this._d[k] || null; },
    setItem(k, v) { this._d[k] = String(v); },
    removeItem(k) { delete this._d[k]; }
  },
  sessionStorage: {
    _d: {},
    getItem(k) { return this._d[k] || null; },
    setItem(k, v) { this._d[k] = String(v); },
    removeItem(k) { delete this._d[k]; }
  },
  navigator: { userAgent: 'test' },
  location: { search: '', href: '' },
  tailwind: { config: {} },
  lucide: { createIcons: () => {} },
  Chart: class {},
  XLSX: { utils: { json_to_sheet: () => ({}), book_new: () => ({}), book_append_sheet: () => ({}) }, writeFile: () => {} },
  console: console,
  setTimeout: (fn) => { try { fn(); } catch (e) { console.error('setTimeout err:', e); } },
  clearTimeout: () => {},
  setInterval: () => {},
  clearInterval: () => {},
  alert: console.log
};
mockWin.window = mockWin;
mockWin.self = mockWin;

const context = vm.createContext(mockWin);

try {
  vm.runInContext(fullScript, context);
  console.log('Script evaluated into context!');
  
  const fn = vm.runInContext('initApp', context);
  console.log('Got initApp function, invoking...');
  fn().then(() => {
    console.log('✅ initApp promise resolved successfully!');
  }).catch(err => {
    console.error('❌ initApp promise rejected with error:', err);
  });
} catch (err) {
  console.error('❌ CAUGHT ERROR IN SCRIPT EXECUTION:', err);
}
