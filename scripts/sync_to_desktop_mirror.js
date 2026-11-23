const fs = require('fs');
const path = require('path');

const srcDir = path.resolve(__dirname, '..');
const targetDir = 'C:\\Users\\funma\\OneDrive\\Desktop\\งานโรงเรียน 19 ต.ค. 69';

if (fs.existsSync(targetDir)) {
  console.log('Target mirror directory found:', targetDir);
  
  const filesToSync = [
    { src: path.join(srcDir, 'public', 'index.html'), dst: path.join(targetDir, 'public', 'index.html') },
    { src: path.join(srcDir, 'public', 'แผนการสอน_คณิตศาสตร์_ม3_ภัทราภรณ์.pdf'), dst: path.join(targetDir, 'public', 'แผนการสอน_คณิตศาสตร์_ม3_ภัทราภรณ์.pdf') },
    { src: path.join(srcDir, 'แผนการสอน_คณิตศาสตร์_ม3_ภัทราภรณ์.pdf'), dst: path.join(targetDir, 'แผนการสอน_คณิตศาสตร์_ม3_ภัทราภรณ์.pdf') },
    { src: path.join(srcDir, 'index.html'), dst: path.join(targetDir, 'index.html') },
    { src: path.join(srcDir, 'เปิดระบบทันที_Double_Click.html'), dst: path.join(targetDir, 'เปิดระบบทันที_Double_Click.html') },
    { src: path.join(srcDir, 'data', 'db.json'), dst: path.join(targetDir, 'data', 'db.json') },
    { src: path.join(srcDir, 'google-apps-script', 'Index.html'), dst: path.join(targetDir, 'google-apps-script', 'Index.html') }
  ];

  filesToSync.forEach(item => {
    if (fs.existsSync(item.src)) {
      const parentDir = path.dirname(item.dst);
      if (!fs.existsSync(parentDir)) fs.mkdirSync(parentDir, { recursive: true });
      fs.copyFileSync(item.src, item.dst);
      console.log('Copied to mirror:', path.relative(targetDir, item.dst));
    }
  });

  // Also sync to targetDir/ทำต่อเครื่องที่ทำงาน if present
  const workDir = path.join(targetDir, 'ทำต่อเครื่องที่ทำงาน');
  if (fs.existsSync(workDir)) {
    const workHtml = path.join(workDir, 'public', 'index.html');
    if (fs.existsSync(path.dirname(workHtml))) {
      fs.copyFileSync(path.join(srcDir, 'public', 'index.html'), workHtml);
      fs.copyFileSync(path.join(srcDir, 'เปิดระบบทันที_Double_Click.html'), path.join(workDir, 'เปิดระบบทันที_Double_Click.html'));
      console.log('Copied to work dir subfolder');
    }
  }

  console.log('🎉 Mirror sync complete!');
} else {
  console.log('Target mirror dir not found at:', targetDir);
}
