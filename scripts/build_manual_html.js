const fs = require('fs');
const path = require('path');

const md = fs.readFileSync('คู่มือการใช้งาน_ระบบบริหารงานวิชาการสถานศึกษา_ฉบับอบรมครู.md', 'utf8');

function mdToHtml(str) {
  const lines = str.split('\n');
  let inTable = false;
  let tableHtml = '';
  const result = [];

  for (let i = 0; i < lines.length; i++) {
    let line = lines[i];

    // Check table row
    if (line.trim().startsWith('|') && line.trim().endsWith('|')) {
      const cells = line.split('|').filter((c, idx, arr) => idx > 0 && idx < arr.length - 1).map(c => c.trim());
      if (line.includes('---')) {
        continue;
      }
      if (!inTable) {
        inTable = true;
        tableHtml = '<div class="overflow-x-auto my-4 rounded-xl border border-slate-200"><table class="w-full text-left text-xs sm:text-sm border-collapse"><thead class="bg-slate-100 font-bold text-slate-700"><tr>';
        cells.forEach(c => {
          tableHtml += `<th class="p-2.5 border-b border-slate-200">${c}</th>`;
        });
        tableHtml += '</tr></thead><tbody class="divide-y divide-slate-100 bg-white">';
      } else {
        tableHtml += '<tr class="hover:bg-slate-50 transition">';
        cells.forEach(c => {
          let cellText = c.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
          tableHtml += `<td class="p-2.5 border-b border-slate-100">${cellText}</td>`;
        });
        tableHtml += '</tr>';
      }
      continue;
    } else if (inTable) {
      inTable = false;
      tableHtml += '</tbody></table></div>';
      result.push(tableHtml);
      tableHtml = '';
    }

    if (line.startsWith('# ')) {
      result.push(`<h1 class="text-2xl sm:text-3xl font-black text-slate-900 border-b-2 border-blue-600 pb-3 mb-4 mt-2">${line.replace('# ', '')}</h1>`);
    } else if (line.startsWith('## ')) {
      result.push(`<h2 class="text-xl sm:text-2xl font-black text-blue-900 mt-8 mb-3 pb-2 border-b border-slate-200 flex items-center gap-2">${line.replace('## ', '')}</h2>`);
    } else if (line.startsWith('### ')) {
      result.push(`<h3 class="text-lg sm:text-xl font-extrabold text-slate-800 mt-6 mb-2 text-indigo-950">${line.replace('### ', '')}</h3>`);
    } else if (line.startsWith('#### ')) {
      result.push(`<h4 class="text-base font-bold text-slate-800 mt-4 mb-2 text-blue-900">${line.replace('#### ', '')}</h4>`);
    } else if (line.startsWith('> [!TIP]')) {
      const tipText = line.replace('> [!TIP]', '').trim();
      result.push(`<div class="my-4 p-4 rounded-xl bg-blue-50 border-l-4 border-blue-600 text-blue-950 text-sm shadow-2xs">💡 <strong>ข้อแนะนำ:</strong> ${tipText}</div>`);
    } else if (line.startsWith('> [!NOTE]')) {
      const noteText = line.replace('> [!NOTE]', '').trim();
      result.push(`<div class="my-4 p-4 rounded-xl bg-slate-100 border-l-4 border-slate-600 text-slate-900 text-sm">📝 <strong>หมายเหตุ:</strong> ${noteText}</div>`);
    } else if (line.startsWith('> ')) {
      result.push(`<div class="my-3 p-3 bg-slate-50 border-l-4 border-slate-300 text-slate-700 text-sm italic">${line.replace('> ', '')}</div>`);
    } else if (line.trim() === '---') {
      result.push('<hr class="my-6 border-slate-200">');
    } else if (line.startsWith('```mermaid')) {
      // Collect mermaid diagram
      let mLines = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) {
        mLines.push(lines[i]);
        i++;
      }
      result.push(`<div class="my-4 p-4 rounded-xl bg-slate-50 border border-slate-200 text-center"><div class="mermaid">${mLines.join('\n')}</div></div>`);
    } else if (line.trim().startsWith('- ') || line.trim().startsWith('* ')) {
      let lText = line.trim().replace(/^[-*]\s+/, '');
      lText = lText.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-slate-900">$1</strong>');
      lText = lText.replace(/\`([^`]+)\`/g, '<code class="px-1.5 py-0.5 bg-slate-100 text-blue-700 font-mono text-xs rounded border border-slate-200">$1</code>');
      result.push(`<li class="ml-5 list-disc my-1 text-slate-700 text-sm leading-relaxed">${lText}</li>`);
    } else if (/^\d+\.\s+/.test(line.trim())) {
      let lText = line.trim().replace(/^\d+\.\s+/, '');
      lText = lText.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-slate-900">$1</strong>');
      lText = lText.replace(/\`([^`]+)\`/g, '<code class="px-1.5 py-0.5 bg-slate-100 text-blue-700 font-mono text-xs rounded border border-slate-200">$1</code>');
      result.push(`<li class="ml-5 list-decimal my-1 text-slate-700 text-sm leading-relaxed">${lText}</li>`);
    } else if (line.trim().length > 0) {
      let pText = line;
      pText = pText.replace(/\*\*(.*?)\*\*/g, '<strong class="font-bold text-slate-900">$1</strong>');
      pText = pText.replace(/\*(.*?)\*/g, '<em class="italic">$1</em>');
      pText = pText.replace(/\`([^`]+)\`/g, '<code class="px-1.5 py-0.5 bg-slate-100 text-blue-700 font-mono text-xs rounded border border-slate-200">$1</code>');
      result.push(`<p class="my-2.5 text-slate-700 text-sm sm:text-base leading-relaxed">${pText}</p>`);
    }
  }

  if (inTable) {
    tableHtml += '</tbody></table></div>';
    result.push(tableHtml);
  }

  return result.join('\n');
}

const htmlBody = mdToHtml(md);

const fullHtml = `<!DOCTYPE html>
<html lang="th">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>คู่มือการใช้งานระบบบริหารงานวิชาการสถานศึกษา (School Academic MIS) - ฉบับอบรมครู</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <script src="https://cdn.jsdelivr.net/npm/mermaid/dist/mermaid.min.js"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Prompt:wght@300;400;500;600;700;800;900&family=Sarabun:wght@300;400;500;600;700&display=swap" rel="stylesheet">
  <style>
    body { font-family: 'Prompt', sans-serif; }
    .sarabun { font-family: 'Sarabun', sans-serif; }
    @media print {
      .no-print { display: none !important; }
      body { background: white !important; color: black !important; padding: 0 !important; }
      .page-break { page-break-before: always; }
    }
  </style>
  <script>
    document.addEventListener("DOMContentLoaded", function() {
      if (window.mermaid) {
        mermaid.initialize({ startOnLoad: true, theme: 'default' });
      }
    });
  </script>
</head>
<body class="bg-slate-100 text-slate-800 antialiased p-3 sm:p-8">
  <div class="max-w-4xl mx-auto bg-white rounded-2xl shadow-md border border-slate-200 p-6 sm:p-10">
    <div class="no-print flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-6 border-b border-slate-200 mb-8">
      <div class="flex items-center gap-2 text-xs font-bold text-blue-700 bg-blue-50 px-3.5 py-1.5 rounded-full border border-blue-200">
        <span>🏫 ระบบบริหารงานวิชาการสถานศึกษา (School Academic MIS)</span>
      </div>
      <div class="flex items-center gap-2">
        <a href="https://academic-mis.web.app" target="_blank" class="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1 transition">
          🌐 เปิดระบบออนไลน์
        </a>
        <button onclick="window.print()" class="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-sm transition cursor-pointer">
          🖨️ พิมพ์คู่มือ / บันทึกเป็น PDF
        </button>
      </div>
    </div>

    <div class="manual-content">
${htmlBody}
    </div>

    <div class="mt-12 pt-6 border-t border-slate-200 text-center text-xs text-slate-500">
      © 2569 โรงเรียนดงสวรรค์วิทยา | พัฒนาระบบและออกแบบคู่มือโดย นายอรรถพล ฉาไธสง (funmai studio / วชช.หนองบัวลำภู)
    </div>
  </div>
</body>
</html>`;

fs.writeFileSync('คู่มือการใช้งาน_ฉบับอบรมครู.html', fullHtml, 'utf8');
console.log('✅ 1. Created คู่มือการใช้งาน_ฉบับอบรมครู.html');

const desktopFolder = 'C:/Users/funma/OneDrive/Desktop/งานโรงเรียน 19 ต.ค. 69';
if (fs.existsSync(desktopFolder)) {
  fs.writeFileSync(path.join(desktopFolder, 'คู่มือการใช้งาน_ฉบับอบรมครู.html'), fullHtml, 'utf8');
  console.log('✅ 2. Synced HTML manual to Desktop: ' + desktopFolder);
}

const hFolder = 'H:/งานโรงเรียน 19 ต.ค. 69';
if (fs.existsSync(hFolder)) {
  fs.writeFileSync(path.join(hFolder, 'คู่มือการใช้งาน_ฉบับอบรมครู.html'), fullHtml, 'utf8');
  console.log('✅ 3. Synced HTML manual to Flash Drive H: ' + hFolder);
}
