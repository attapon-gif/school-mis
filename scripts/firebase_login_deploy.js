/**
 * Automated Firebase Login & Deploy Tool for School Academic MIS
 * Targeted Account: meenunkaka@gmail.com
 * Targeted Project: academic-mis
 */

const path = require('path');
const { exec, spawn } = require('child_process');

// 1. Hook the 'open' package used by firebase-tools so it ALWAYS launches the default browser in Windows
const appData = process.env.APPDATA || 'C:/Users/funma/AppData/Roaming';
const firebaseToolsDir = path.join(appData, 'npm/node_modules/firebase-tools');
const openModulePath = require.resolve(path.join(firebaseToolsDir, 'node_modules/open'));
const actualOpen = require(openModulePath);

let openedUrl = null;
require.cache[openModulePath].exports = function (target, options) {
  console.log('\n======================================================');
  console.log('🌐 กำลังเปิดเบราว์เซอร์อัตโนมัติไปที่หน้านี้:');
  console.log(target);
  console.log('======================================================\n');
  openedUrl = target;
  // Windows start command guarantee
  exec(`start "" "${target}"`);
  return actualOpen(target, options);
};

const auth = require(path.join(firebaseToolsDir, 'lib/auth'));
const { configstore } = require(path.join(firebaseToolsDir, 'lib/configstore'));

async function main() {
  console.log('======================================================');
  console.log('🚀 เริ่มต้นระบบเชื่อมต่อ Google Firebase');
  console.log('📌 บัญชีเป้าหมาย: meenunkaka@gmail.com');
  console.log('📌 โครงการ: academic-mis');
  console.log('======================================================\n');

  // Check if already logged in as meenunkaka@gmail.com
  const currentUser = configstore.get('user');
  const tokens = configstore.get('tokens');
  const activeAccounts = configstore.get('activeAccounts') || {};
  const currentProjectAccount = activeAccounts[process.cwd()] || (currentUser && currentUser.email);

  let needLogin = true;
  if (currentProjectAccount === 'meenunkaka@gmail.com' && tokens && tokens.refresh_token) {
    try {
      console.log('🔍 ตรวจสอบเซสชันเดิมของ meenunkaka@gmail.com...');
      const token = await auth.getAccessToken(['https://www.googleapis.com/auth/firebase', 'openid', 'email']);
      if (token) {
        console.log('✅ เซสชันยังใช้งานได้ปกติ ไม่จำเป็นต้องล็อกอินใหม่!');
        needLogin = false;
      }
    } catch (e) {
      console.log('⚠️ เซสชันเดิมหมดอายุ กำลังเตรียมล็อกอินใหม่...');
    }
  }

  if (needLogin) {
    console.log('[ขั้นตอนที่ 1/2] กำลังเปิดหน้าต่าง Google Login...');
    console.log('* เบราว์เซอร์จะเด้งขึ้นมาใน 1-2 วินาที');
    console.log('* กรุณากดเลือกบัญชี: meenunkaka@gmail.com แล้วกด "อนุญาต (Allow)"\n');

    try {
      const result = await auth.loginGoogle(true, 'meenunkaka@gmail.com');
      auth.recordCredentials(result);
      if (result.user && result.user.email) {
        auth.setProjectAccount(process.cwd(), result.user.email);
        try {
          auth.setGlobalDefaultAccount(result.user.email);
        } catch (e) {}
        console.log(`\n🎉 เข้าสู่ระบบสำเร็จด้วยบัญชี: ${result.user.email}`);
      }
    } catch (err) {
      console.error('\n❌ การล็อกอินมีข้อผิดพลาด:', err.message);
      if (openedUrl) {
        console.log('👉 ท่านสามารถคลิกลิงก์นี้โดยตรงในเบราว์เซอร์ได้:');
        console.log(openedUrl);
      }
      process.exit(1);
    }
  }

  // 2. Run Firebase Deploy
  console.log('\n======================================================');
  console.log('[ขั้นตอนที่ 2/2] กำลัง Deploy เว็บไซต์ขึ้น Firebase Hosting...');
  console.log('======================================================\n');

  const firebaseCmd = path.join(appData, 'npm/firebase.cmd');
  const deploy = spawn(firebaseCmd, ['deploy', '--only', 'hosting', '--project', 'academic-mis'], {
    shell: true,
    stdio: 'inherit'
  });

  deploy.on('close', (code) => {
    if (code === 0) {
      console.log('\n======================================================');
      console.log('🎉 Deploy สำเร็จเรียบร้อย 100%!');
      console.log('🌐 เว็บไซต์ออนไลน์พร้อมใช้งานที่:');
      console.log('   👉 https://academic-mis.web.app');
      console.log('   👉 https://academic-mis.firebaseapp.com');
      console.log('======================================================\n');
      exec('start https://academic-mis.web.app');
    } else {
      console.log(`\n⚠️ Firebase deploy เสร็จสิ้นด้วยรหัส: ${code}`);
    }
    process.exit(code);
  });
}

main().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
