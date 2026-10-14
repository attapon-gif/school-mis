const fs = require('fs');

const content = fs.readFileSync('index.html', 'utf8');

const scriptRegex = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
let match;
let count = 0;

while ((match = scriptRegex.exec(content)) !== null) {
  count++;
  const code = match[1];
  if (!code.trim()) continue;
  try {
    new Function(code);
    console.log(`Script block #${count}: Syntax OK (${code.length} chars)`);
  } catch (err) {
    console.error(`Script block #${count} Error:`, err.message);
  }
}
