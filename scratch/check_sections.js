const fs = require('fs');
const html = fs.readFileSync('public/index.html', 'utf8');

const regex = /<section\s+id=["']([^"']+)["'][^>]*>/g;
let m;
const sections = [];
while ((m = regex.exec(html)) !== null) {
  sections.push({ id: m[1], start: m.index });
}

console.log('Total sections found:', sections.length);
for (let i = 0; i < sections.length; i++) {
  const current = sections[i];
  const nextStart = i < sections.length - 1 ? sections[i+1].start : html.indexOf('</main>', current.start);
  const sectionContent = html.substring(current.start, nextStart);
  const closeSectionIdx = sectionContent.indexOf('</section>');
  const openDivs = (sectionContent.match(/<div[\s>]/g) || []).length;
  const closeDivs = (sectionContent.match(/<\/div>/g) || []).length;
  console.log('Section ' + current.id + ': hasCloseTag=' + (closeSectionIdx !== -1) + ', openDivs=' + openDivs + ', closeDivs=' + closeDivs + ', diff=' + (openDivs - closeDivs));
}
