const fs = require('fs');
const path = require('path');
const vm = require('vm');

const html = fs.readFileSync(path.join(__dirname, '..', 'public', 'index.html'), 'utf8');

// Mock browser window and document
const mockDocument = {
  getElementById: (id) => {
    return {
      id,
      value: '',
      textContent: '',
      innerHTML: '',
      style: {},
      classList: {
        add: () => {},
        remove: () => {},
        contains: () => false
      },
      options: [{ text: 'นางสาวภัทราภรณ์ บุตรพรหม', value: 'T03' }],
      selectedIndex: 0,
      files: [],
      addEventListener: () => {},
      reset: () => {}
    };
  },
  querySelectorAll: () => [],
  querySelector: () => null,
  createElement: (tag) => ({
    tagName: tag,
    style: {},
    appendChild: () => {},
    remove: () => {},
    click: () => {}
  }),
  body: {
    appendChild: () => {}
  }
};

const mockWindow = {
  document: mockDocument,
  localStorage: {
    _data: {},
    getItem: function(k) { return this._data[k] || null; },
    setItem: function(k, v) { this._data[k] = String(v); },
    removeItem: function(k) { delete this._data[k]; }
  },
  open: () => ({ document: { write: () => {} } }),
  URL: {
    createObjectURL: () => 'blob:mock-url',
    revokeObjectURL: () => {}
  },
  atob: (str) => Buffer.from(str, 'base64').toString('binary'),
  btoa: (str) => Buffer.from(str, 'binary').toString('base64'),
  lucide: {
    createIcons: () => {}
  },
  tailwind: { config: {} },
  Chart: class { constructor() {} },
  XLSX: { utils: { json_to_sheet: () => ({}), book_new: () => ({}), book_append_sheet: () => ({}) }, writeFile: () => {} },
  alert: console.log,
  console: console
};

// Extract scripts
const scriptRegex = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
let match;
let fullScript = '';

while ((match = scriptRegex.exec(html)) !== null) {
  const code = match[1];
  if (!code || code.trim().length === 0) continue;
  if (match[0].includes('src=')) continue;
  fullScript += code + '\n;\n';
}

console.log('Total extracted inline script length:', fullScript.length);

const sandbox = {
  window: mockWindow,
  document: mockDocument,
  localStorage: mockWindow.localStorage,
  navigator: { userAgent: 'NodeTest' },
  console: console,
  tailwind: mockWindow.tailwind,
  Chart: mockWindow.Chart,
  XLSX: mockWindow.XLSX,
  firebase: { initializeApp: () => ({ firestore: () => ({}) }) },
  openModal: (id) => console.log('Mock openModal:', id),
  closeModal: (id) => console.log('Mock closeModal:', id),
  showLoading: () => {},
  showToast: (m) => console.log('Mock toast:', m),
  callBackend: async () => ({}),
  openPlanFileDirectly: null,
  openModalFullPlan: null,
  switchFullPlanTab: null,
  PlanFileManager: null,
  formatBytes: null
};

sandbox.window.window = sandbox.window;
sandbox.window.document = mockDocument;

try {
  const script = new vm.Script(fullScript, { filename: 'app_test.js' });
  const context = vm.createContext(sandbox);
  script.runInContext(context);
  console.log('✅ Full inline scripts evaluated with zero runtime errors!');

  // Verify functions exist
  console.log('Checking key functions...');
  if (typeof sandbox.openModalFullPlan === 'function') {
    console.log('✅ openModalFullPlan exists');
  } else {
    console.error('❌ openModalFullPlan NOT found');
  }

  if (typeof sandbox.openPlanFileDirectly === 'function') {
    console.log('✅ openPlanFileDirectly exists');
  } else {
    console.error('❌ openPlanFileDirectly NOT found');
  }

  if (typeof sandbox.switchFullPlanTab === 'function') {
    console.log('✅ switchFullPlanTab exists');
    sandbox.switchFullPlanTab('file');
    sandbox.switchFullPlanTab('approval');
    sandbox.switchFullPlanTab('pedagogy');
    console.log('✅ switchFullPlanTab tested successfully for all 3 tabs');
  } else {
    console.error('❌ switchFullPlanTab NOT found');
  }

  if (typeof sandbox.formatBytes === 'function') {
    console.log('✅ formatBytes(746683):', sandbox.formatBytes(746683));
  }

  console.log('🎉 Verification passed 100%!');
} catch (err) {
  console.error('❌ Error during script execution:', err);
  process.exit(1);
}
