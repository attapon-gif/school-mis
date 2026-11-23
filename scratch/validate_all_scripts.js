const fs = require('fs');
const content = fs.readFileSync('index.html', 'utf8');

const scriptRegex = /<script\b[^>]*>([\s\S]*?)<\/script>/gi;
let match;
let scriptIndex = 0;
let errors = 0;

while ((match = scriptRegex.exec(content)) !== null) {
  scriptIndex++;
  const scriptContent = match[1].trim();
  if (!scriptContent) continue; // skip external scripts with src and empty body

  // If script contains type="text/tailwindcss" or module or template, skip
  const openTag = match[0].substring(0, match[0].indexOf('>') + 1);
  if (openTag.includes('type="text/tailwindcss"') || openTag.includes('type="module"') || openTag.includes('src=')) {
    console.log(`Script #${scriptIndex} (${openTag.substring(0, 40)}...) skipped for standard eval`);
    continue;
  }

  try {
    new Function(scriptContent);
    console.log(`Script #${scriptIndex} (${scriptContent.length} chars): Syntax is 100% VALID`);
  } catch (err) {
    errors++;
    console.error(`Script #${scriptIndex} SYNTAX ERROR:`, err.message);
    // Find line number of error
    console.error(err.stack);
  }
}

console.log(`\nValidation complete. Total scripts checked: ${scriptIndex}, Total errors: ${errors}`);
if (errors > 0) process.exit(1);
