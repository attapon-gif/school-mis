const fs = require('fs');
const html = fs.readFileSync('public/index.html', 'utf8');

const scriptRegex = /<script(?![^>]*src=)[^>]*>([\s\S]*?)<\/script>/gi;
let match, count = 0;
while ((match = scriptRegex.exec(html)) !== null) {
  count++;
  if (count === 2) {
    const lines = match[1].split('\n');
    let balance = 0;
    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const openMatches = (line.match(/\{/g) || []).length;
      const closeMatches = (line.match(/\}/g) || []).length;
      balance += (openMatches - closeMatches);
      
      // Look around our modified parts!
      // Part 1 was calStartPos (around line 3500-4500)
      // Part 2 was remStartPos (around line 10000-11000)
      if (line.includes('function ') && balance === 0) {
        // perfect, closed previous function
      } else if (line.trim().startsWith('function ') && balance !== 1) {
        console.log(`Line ${i+1}: Balance is ${balance} at ${line.trim().slice(0, 50)}`);
      }
    }
  }
}
