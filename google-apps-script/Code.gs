const DONGSAWAN_TEACHERS = [{"id":"T01","name":"นางสาวศิริพร ดงอนนท์","subject":"คณิตศาสตร์","dept":"กลุ่มสาระฯ คณิตศาสตร์ / หัวหน้างานวิชาการ","phone":""},{"id":"T02","name":"นางสาวจุไรรัตน์ พิมพิศาล","subject":"ครูที่ปรึกษา ม.3/1","dept":"ฝ่ายวิชาการ / งานทะเบียนวัดผล","phone":""},{"id":"T03","name":"นางสาวภัทราภรณ์ บุตรพรหม","subject":"คณิตศาสตร์/วิทยาศาสตร์","dept":"ระดับมัธยมศึกษา (ม.1-3)","phone":""},{"id":"T04","name":"นายธาดา ภูพวก","subject":"รองผู้อำนวยการสถานศึกษา","dept":"ฝ่ายบริหารสถานศึกษา","phone":"083-2846676"},{"id":"T05","name":"นางรัษฎาภรณ์ ศิริมาตย์","subject":"ผู้อำนวยการสถานศึกษา","dept":"ฝ่ายบริหารสถานศึกษา","phone":"088-5635694"},{"id":"T06","name":"นางพิศดา คะสา","subject":"ปฐมวัย","dept":"หัวหน้าระดับชั้นปฐมวัย","phone":""},{"id":"T07","name":"นางสาวชลดา นากา","subject":"ปฐมวัย","dept":"ระดับปฐมวัย","phone":""},{"id":"T08","name":"นางสาวกุสุมา ชัยโยกุล","subject":"ปฐมวัย","dept":"ระดับปฐมวัย","phone":""},{"id":"T09","name":"นางสาวนภัสวรรณ กองเพชร","subject":"ปฐมวัย","dept":"ระดับปฐมวัย","phone":""},{"id":"T10","name":"นางสาวศุภาวรรณ คำสว่าง","subject":"ประถมศึกษาตอนต้น","dept":"หัวหน้าระดับชั้น ป.1-3","phone":""},{"id":"T11","name":"นางเสาวลักษณ์ จันทะชา","subject":"ประถมศึกษาตอนต้น","dept":"ระดับชั้น ป.1-3","phone":""},{"id":"T12","name":"นายอภิสิทธิ์ สิมมะลี","subject":"ประถมศึกษาตอนต้น","dept":"ระดับชั้น ป.1-3","phone":""},{"id":"T13","name":"นางสาวจิรวดี เหลาอินทร์","subject":"ประถมศึกษาตอนต้น","dept":"ระดับชั้น ป.1-3","phone":""},{"id":"T14","name":"นางสาวเนตรดาว วงษ์โท","subject":"ประถมศึกษาตอนต้น","dept":"ระดับชั้น ป.1-3","phone":""},{"id":"T15","name":"นางสาวรุ่งจิต วิเชียร","subject":"ประถมศึกษาตอนต้น","dept":"ระดับชั้น ป.1-3","phone":""},{"id":"T16","name":"นายประณพ บุญประเสริฐ","subject":"ประถมศึกษาตอนปลาย","dept":"หัวหน้าระดับชั้น ป.4-6","phone":""},{"id":"T17","name":"นางอรทัย โม้แพง","subject":"ประถมศึกษาตอนปลาย","dept":"ระดับชั้น ป.4-6","phone":""},{"id":"T18","name":"นางกัญญาณัฐ ถาจัน","subject":"ประถมศึกษาตอนปลาย","dept":"ระดับชั้น ป.4-6","phone":""},{"id":"T19","name":"นางสาวอรอนงค์ อาจมูลตรี","subject":"ประถมศึกษาตอนปลาย","dept":"ระดับชั้น ป.4-6","phone":""},{"id":"T20","name":"นายธนาภิวัฒน์ บุญแสนแผน","subject":"ประถมศึกษาตอนปลาย","dept":"ระดับชั้น ป.4-6","phone":""},{"id":"T21","name":"นางสาวติยาภรณ์ ศรีแพง","subject":"ประถมศึกษาตอนปลาย","dept":"ระดับชั้น ป.4-6","phone":""},{"id":"T22","name":"นางสาวสุธาทิพย์ คำภาศรี","subject":"ประถมศึกษาตอนปลาย","dept":"ระดับชั้น ป.4-6","phone":""},{"id":"T23","name":"นายฐานพัฒน์ แสนศรี","subject":"ประถมศึกษาตอนปลาย","dept":"ระดับชั้น ป.4-6","phone":""},{"id":"T24","name":"นางสาวสุภัค สีมาคำ","subject":"ภาษาไทย/สังคมศึกษา","dept":"หัวหน้าระดับชั้น ม.1-3","phone":""},{"id":"T25","name":"นายนรินทร์ นามโยธา","subject":"สุขศึกษา/พลศึกษา","dept":"ระดับมัธยมศึกษา (ม.1-3)","phone":""},{"id":"T26","name":"นายเดชา นามกันยา","subject":"วิทยาศาสตร์/เทคโนโลยี","dept":"ระดับมัธยมศึกษา (ม.1-3)","phone":""}];

/**
 * ระบบบริหารงานวิชาการโรงเรียน (School Academic MIS)
 * Backend Google Apps Script (GAS)
 * ใช้ Google Sheets เป็นฐานข้อมูล และ Google Drive จัดเก็บไฟล์
 */

const FOLDER_NAME = 'MIS_Academic_Uploads';

// โฟลเดอร์ที่แชร์ (Shared Folder ID):
// หากท่านเข้าถึงอีเมล admin@dws.ac.th ไม่ได้ และต้องการให้ไฟล์ไปเก็บในโฟลเดอร์ที่โรงเรียนแชร์มาให้
// ให้นำ ID ของโฟลเดอร์ที่แชร์มาใส่ที่นี่ เช่น '1a2b3c4d5e...' (ถ้าไม่มี ให้เว้นว่างไว้ '')
const SHARED_FOLDER_ID = '';

// อีเมลโรงเรียนปลายทางที่ต้องการให้ระบบช่วยแชร์โฟลเดอร์และ Google Sheets ให้อัตโนมัติ
const SCHOOL_SHARE_EMAIL = 'admin@dws.ac.th';

// ฟังก์ชันสำหรับกดทดสอบส่ง และกดให้สิทธิ์การเข้าถึง (Authorization)
function testSendLine() {
  var res = sendLineNotifyMessage({
    message: '🎉 ยินดีด้วยครับ! ให้สิทธิ์ Google สำเร็จแล้ว ระบบแจ้งเตือน LINE ใช้งานได้ 100% ✨'
  });
  Logger.log(res);
  return res;
}

// กดรันฟังก์ชันนี้ในหน้า Apps Script เพื่อดูลิงก์ Google Sheets และโฟลเดอร์ Google Drive ของระบบ
function showMyLinks() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var folder = getOrCreateFolder();
  
  // พยายามแชร์ Google Sheets ให้โรงเรียน admin@dws.ac.th
  try {
    if (typeof SCHOOL_SHARE_EMAIL !== 'undefined' && SCHOOL_SHARE_EMAIL && SCHOOL_SHARE_EMAIL.trim() !== '') {
      ss.addEditor(SCHOOL_SHARE_EMAIL.trim());
    }
  } catch(e) {}

  Logger.log('📊 Google Sheets: ' + ss.getUrl());
  Logger.log('📁 Google Drive (' + FOLDER_NAME + '): ' + folder.getUrl());
  return { sheetsUrl: ss.getUrl(), driveUrl: folder.getUrl() };
}

// เข้าใช้งานหน้าเว็บ Web App หรือรับคำขอ API (GET)
function doGet(e) {
  if (e && e.parameter && e.parameter.action) {
    var action = e.parameter.action;
    var payload = {};
    if (e.parameter.payload) {
      try { payload = JSON.parse(e.parameter.payload); } catch(err){}
    }
    var result = apiRouter(action, payload);
    return ContentService.createTextOutput(JSON.stringify(result || { success: true }))
      .setMimeType(ContentService.MimeType.JSON);
  }
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('ระบบบริหารงานวิชาการโรงเรียนดงสวรรค์วิทยา (เวอร์ชัน BATA)')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

// รับคำขอ API จากภายนอก (POST สำหรับเชื่อมต่อกับ GitHub Pages หรือเว็บภายนอก)
function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(15000);
  try {
    var data = {};
    if (e && e.postData && e.postData.contents) {
      try {
        data = JSON.parse(e.postData.contents);
      } catch(err) {
        data = e.parameter || {};
      }
    } else if (e && e.parameter) {
      data = e.parameter;
    }
    var action = data.action || (e.parameter && e.parameter.action);
    var payload = data.payload || {};
    if (typeof payload === 'string') {
      try { payload = JSON.parse(payload); } catch(err){}
    }
    var result = apiRouter(action, payload);
    return ContentService.createTextOutput(JSON.stringify(result || { success: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ success: false, error: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

// รวมไฟล์ย่อย (ถ้ามี)
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

/**
 * API Router หลัก: เชื่อมต่อ Frontend กับ Google Sheets & Drive
 */
function apiRouter(action, payload) {
  try {
    switch (action) {
      case 'findDriveFile':
        return findPlanFileInDrive(payload.fileName || payload);
      case 'listPlanDriveFiles':
        return listPlanDriveFiles();
      case 'initSetup':
        return initSetup();
      case 'getInfo':
        return getSystemInfo();
      case 'updateInfo':
        return updateSystemInfo(payload);
      case 'studentLogin':
        return handleStudentLogin(payload);
      case 'getGrades':
        return getGradesList(payload);
      case 'resolveGrade':
        return resolveGrade(payload);
      case 'getPlans':
        return getLessonPlans();
      case 'savePlan':
        return saveLessonPlan(payload);
      case 'reviewPlan':
        return reviewLessonPlan(payload);
      case 'postLessonPlan':
        return postLessonPlan(payload);
      case 'getSupervisions':
        return getSupervisions();
      case 'saveSupervision':
        return saveSupervision(payload);
      case 'evaluateSupervision':
        return evaluateSupervision(payload);
      case 'getTimetables':
        return getTimetablesData();
      case 'validateTimetable':
        return validateTimetableConflict(payload);
      case 'saveTimetable':
        return saveTimetableSlot(payload);
      case 'deleteTimetable':
        return deleteTimetableSlot(payload);
      case 'findFreeTeachers':
        return findFreeTeachers(payload);
      case 'saveSubstitute':
        return saveSubstitute(payload);
      case 'uploadFile':
        return uploadFileToDrive(payload);
      case 'backupToDrive':
        return backupToDrive(payload);
      case 'listDriveBackups':
        return listDriveBackups();
      case 'saveStudent':
        return saveStudent(payload);
      case 'importStudents':
        return importStudentsBatch(payload);
      case 'saveGradeRecord':
        return saveGradeRecord(payload);
      case 'getUsers':
        return getUsersFromSheet();
      case 'saveUser':
        return saveUserToSheet(payload);
      case 'syncUsersBatch':
        return syncUsersBatch(payload);
      case 'saveTeacher':
        return saveTeacher(payload);
      case 'saveClassroom':
        return saveClassroom(payload);
      case 'saveRoom':
        return saveRoom(payload);
      case 'syncCalendarEvents':
        return syncCalendarEvents(payload);
      case 'setupDailyLineTrigger':
        return setupDailyLineNotificationTrigger();
      case 'sendLineNotify':
        return sendLineNotifyMessage(payload);
      default:
        return { success: false, error: 'Unknown action: ' + action };
    }
  } catch (err) {
    return { success: false, error: err.toString() };
  }
}

/**
 * ส่งข้อความแจ้งเตือนผ่าน LINE (รองรับทั้ง LINE Messaging API มาตรฐานใหม่ และ LINE Notify)
 */
function sendLineNotifyMessage(payload) {
  var token = (payload && payload.token && payload.token !== 'LINE_NOTIFY_DEMO_TOKEN_FM_STUDIO') 
    ? payload.token 
    : '9byuGbRAT8DnHw/T9+z9uZ3c9k/YLMAhpu8tQRkVgZ2EhIMir6qXDJCB94fHjC7Vj/05jRIaWafSLVhyYyKnoiBBOtu+BG2VSLRdidZ+bX09yY07xihqLpAU6MvBSivn8GTPxfxeFRSkwxHECt19MQdB04t89/1O/w1cDnyilFU=';
  var message = (payload && payload.message) ? payload.message : '🔔 ทดสอบการส่งแจ้งเตือนจากระบบวิชาการโรงเรียน';
  var targetId = payload ? payload.targetId : '';
  var isAuto = !!(payload && payload.auto && !payload.force);

  // 🛡️ Server-side Deduplication สำหรับการแจ้งเตือนอัตโนมัติ (ส่งได้สูงสุด 1 ครั้ง/วัน/ข้อความ เท่านั้น)
  var dedupKey = '';
  var dedupPropKey = '';
  var dedupMap = null;
  var scriptProps = null;
  if (isAuto) {
    try {
      var todayStr = Utilities.formatDate(new Date(), 'Asia/Bangkok', 'yyyy-MM-dd');
      dedupPropKey = 'auto_line_dedup_' + todayStr;
      dedupKey = (payload && payload.dedupKey)
        ? String(payload.dedupKey).trim()
        : Utilities.base64Encode(Utilities.computeDigest(Utilities.DigestAlgorithm.MD5, todayStr + '::' + message));
      scriptProps = PropertiesService.getScriptProperties();
      dedupMap = JSON.parse(scriptProps.getProperty(dedupPropKey) || '{}');
      if (dedupMap[dedupKey]) {
        Logger.log('Skipped duplicate auto LINE notification for key: ' + dedupKey);
        return { success: true, skipped: true, reason: 'already_sent_today' };
      }
      // จองสิทธิ์ก่อนส่งทันทีเพื่อกันการยิงชนกันพร้อมๆ กันจากหลายเครื่อง
      dedupMap[dedupKey] = true;
      scriptProps.setProperty(dedupPropKey, JSON.stringify(dedupMap));
    } catch (dedupErr) {
      Logger.log('Dedup check warning: ' + dedupErr);
    }
  }

  // 1. ลองส่งแบบ LINE Messaging API (LINE Official Account - Broadcast / Push)
  try {
    var msgEndpoint = targetId ? 'https://api.line.me/v2/bot/message/push' : 'https://api.line.me/v2/bot/message/broadcast';
    var msgBody = targetId ? { to: targetId, messages: [{ type: 'text', text: message }] } : { messages: [{ type: 'text', text: message }] };
    var msgOptions = {
      method: 'post',
      headers: {
        'Authorization': 'Bearer ' + token,
        'Content-Type': 'application/json'
      },
      payload: JSON.stringify(msgBody),
      muteHttpExceptions: true
    };
    var msgRes = UrlFetchApp.fetch(msgEndpoint, msgOptions);
    if (msgRes.getResponseCode() === 200) {
      return { success: true, mode: 'messaging_api', status: 200, response: msgRes.getContentText() };
    }
  } catch (errMsg) {
    // ลอง LINE Notify ต่อไป
  }

  // 2. ลองส่งแบบ LINE Notify เดิม (กรณี Token เก่าที่ยังไม่หมดอายุ)
  try {
    var options = {
      method: 'post',
      headers: {
        'Authorization': 'Bearer ' + token
      },
      payload: {
        'message': message
      },
      muteHttpExceptions: true
    };
    var response = UrlFetchApp.fetch('https://notify-api.line.me/api/notify', options);
    var resCode = response.getResponseCode();
    var resText = response.getContentText();
    return { success: resCode === 200, status: resCode, response: resText };
  } catch (err) {
    return { success: false, error: err.toString() };
  }
}

// ------------------------------------------------------------------
// ระบบจัดการโฟลเดอร์ Google Drive สำหรับเก็บไฟล์
// ------------------------------------------------------------------
function getOrCreateFolder(subfolderName) {
  let rootFolder = null;
  // 1. ตรวจสอบว่ามีการระบุ SHARED_FOLDER_ID หรือไม่ (โฟลเดอร์ที่แชร์มาจากโรงเรียน/ผู้อื่น)
  if (typeof SHARED_FOLDER_ID !== 'undefined' && SHARED_FOLDER_ID && SHARED_FOLDER_ID.trim() !== '') {
    try {
      rootFolder = DriveApp.getFolderById(SHARED_FOLDER_ID.trim());
    } catch(err) {
      Logger.log('ไม่สามารถเข้าถึง SHARED_FOLDER_ID ได้: ' + err);
    }
  }

  // 2. หากไม่ได้ระบุ หรือเข้าถึงไม่ได้ ให้ค้นหาหรือสร้างโฟลเดอร์ใน Drive ของบัญชีปัจจุบัน
  if (!rootFolder) {
    let rootFolders = DriveApp.getFoldersByName(FOLDER_NAME);
    rootFolder = rootFolders.hasNext() ? rootFolders.next() : DriveApp.createFolder(FOLDER_NAME);
  }
  
  // 3. พยายามแชร์สิทธิ์เข้าถึง (Editor) ให้กับอีเมลโรงเรียนโดยอัตโนมัติ
  try {
    if (typeof SCHOOL_SHARE_EMAIL !== 'undefined' && SCHOOL_SHARE_EMAIL && SCHOOL_SHARE_EMAIL.trim() !== '') {
      rootFolder.addEditor(SCHOOL_SHARE_EMAIL.trim());
    }
  } catch(e) {
    // กรณีติดข้อจำกัดข้ามโดเมนของ Google ให้ผู้ใช้กดแชร์เองผ่านหน้าเว็บ Drive
  }
  
  if (!subfolderName) return rootFolder;
  let targetName = subfolderName;
  if (subfolderName === 'research' || subfolderName === 'car') {
    targetName = 'งานวิจัยในชั้นเรียน (CAR)';
  } else if (subfolderName === 'plans') {
    targetName = 'แผนการจัดการเรียนรู้';
  } else if (subfolderName === 'photos') {
    targetName = 'รูปภาพการนิเทศ';
  } else if (subfolderName === 'signatures') {
    targetName = 'ลายเซ็นดิจิทัล';
  } else if (subfolderName === 'homevisit' || subfolderName === 'homevisits') {
    targetName = 'การเยี่ยมบ้านนักเรียน';
  } else if (subfolderName === 'backup' || subfolderName === 'backups') {
    targetName = 'สำรองข้อมูลระบบ (Backups)';
  }
  let subFolders = rootFolder.getFoldersByName(targetName);
  return subFolders.hasNext() ? subFolders.next() : rootFolder.createFolder(targetName);
}

function uploadFileToDrive(payload) {
  const folder = getOrCreateFolder(payload.subfolder || 'general');
  const contentType = payload.mimeType || 'application/octet-stream';
  const decoded = Utilities.base64Decode(payload.base64Data.split(',')[1] || payload.base64Data);
  const blob = Utilities.newBlob(decoded, contentType, payload.fileName);
  const file = folder.createFile(blob);
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
  
  return {
    success: true,
    fileId: file.getId(),
    url: file.getUrl(),
    downloadUrl: `https://drive.google.com/uc?export=view&id=${file.getId()}`
  };
}

/**
 * สำรองข้อมูลระบบทั้งหมดไปยัง Google Drive (สร้างไฟล์ JSON ในโฟลเดอร์สำรองข้อมูล)
 */
function backupToDrive(payload) {
  try {
    const folder = getOrCreateFolder('backup');
    const now = new Date();
    const timeStr = Utilities.formatDate(now, 'Asia/Bangkok', 'yyyyMMdd_HHmmss');
    const thaiDateStr = Utilities.formatDate(now, 'Asia/Bangkok', 'dd/MM/yyyy HH:mm:ss');
    const fileName = (payload && payload.fileName) ? payload.fileName : `academic_mis_backup_${timeStr}.json`;
    
    let content = '';
    if (payload && payload.backupData && typeof payload.backupData === 'object') {
      content = JSON.stringify(payload.backupData, null, 2);
    } else if (payload && typeof payload.jsonString === 'string' && payload.jsonString.trim() !== '') {
      content = payload.jsonString;
    } else if (payload && payload.base64Data) {
      const decoded = Utilities.base64Decode(payload.base64Data.split(',')[1] || payload.base64Data);
      content = Utilities.newBlob(decoded).getDataAsString();
    } else if (payload) {
      content = JSON.stringify(payload, null, 2);
    } else {
      content = JSON.stringify({ app: 'School Academic MIS', createdAt: now.toISOString() }, null, 2);
    }

    const blob = Utilities.newBlob(content, 'application/json;charset=utf-8', fileName);
    const file = folder.createFile(blob);
    try {
      file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);
    } catch(eSharing) {}

    return {
      success: true,
      fileId: file.getId(),
      fileName: fileName,
      url: file.getUrl(),
      downloadUrl: `https://drive.google.com/uc?export=download&id=${file.getId()}`,
      size: file.getSize(),
      folderUrl: folder.getUrl(),
      createdTime: now.toISOString(),
      createdThai: thaiDateStr
    };
  } catch(err) {
    return { success: false, error: err.toString() };
  }
}

/**
 * ดึงรายการไฟล์สำรองข้อมูลล่าสุดจากโฟลเดอร์ Google Drive
 */
function listDriveBackups() {
  try {
    const folder = getOrCreateFolder('backup');
    const files = folder.getFiles();
    const list = [];
    while (files.hasNext()) {
      const f = files.next();
      const fName = f.getName();
      if (fName.endsWith('.json')) {
        list.push({
          id: f.getId(),
          fileName: fName,
          size: f.getSize(),
          url: f.getUrl(),
          downloadUrl: `https://drive.google.com/uc?export=download&id=${f.getId()}`,
          dateCreated: f.getDateCreated().toISOString()
        });
      }
    }
    list.sort((a, b) => new Date(b.dateCreated) - new Date(a.dateCreated));
    return { success: true, backups: list, folderUrl: folder.getUrl() };
  } catch(err) {
    return { success: false, error: err.toString(), backups: [] };
  }
}

// ------------------------------------------------------------------
// Google Sheets Database Helpers
// ------------------------------------------------------------------
function getDbSheet(sheetName) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(sheetName);
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  }
  return sheet;
}

function sheetToObjects(sheetName) {
  const sheet = getDbSheet(sheetName);
  const values = sheet.getDataRange().getValues();
  if (values.length <= 1) return [];
  
  const headers = values[0];
  const results = [];
  for (let i = 1; i < values.length; i++) {
    const row = values[i];
    let obj = {};
    for (let j = 0; j < headers.length; j++) {
      let val = row[j];
      if (typeof val === 'string' && (val.startsWith('{') || val.startsWith('['))) {
        try { val = JSON.parse(val); } catch (e) {}
      }
      obj[headers[j]] = val;
    }
    results.push(obj);
  }
  return results;
}

function appendObjectToSheet(sheetName, obj) {
  const sheet = getDbSheet(sheetName);
  const headers = sheet.getRange(1, 1, 1, sheet.getLastColumn()).getValues()[0];
  const row = headers.map(h => {
    let val = obj[h];
    if (typeof val === 'object' && val !== null) return JSON.stringify(val);
    return val !== undefined ? val : '';
  });
  sheet.appendRow(row);
  return obj;
}

function updateObjectInSheet(sheetName, idKey, idVal, updateData) {
  const sheet = getDbSheet(sheetName);
  const data = sheet.getDataRange().getValues();
  if (data.length <= 1) return false;
  
  const headers = data[0];
  const keyColIdx = headers.indexOf(idKey);
  if (keyColIdx === -1) return false;

  for (let i = 1; i < data.length; i++) {
    if (String(data[i][keyColIdx]) === String(idVal)) {
      headers.forEach((h, j) => {
        if (updateData[h] !== undefined) {
          let val = updateData[h];
          if (typeof val === 'object' && val !== null) val = JSON.stringify(val);
          sheet.getRange(i + 1, j + 1).setValue(val);
        }
      });
      return true;
    }
  }
  return false;
}

function sortClassroomsList(arr) {
  var levelOrder = { 'อ': 1, 'ป': 2, 'ม': 3 };
  var canonical = [
    'อ.2/1', 'อ.2/2', 'อ.3/1', 'อ.3/2',
    'ป.1/1', 'ป.1/2', 'ป.2/1', 'ป.2/2', 'ป.3/1', 'ป.3/2', 'ป.4/1', 'ป.4/2', 'ป.5/1', 'ป.5/2', 'ป.6/1', 'ป.6/2',
    'ม.1/1', 'ม.1/2', 'ม.2/1', 'ม.2/2', 'ม.3/1', 'ม.3/2'
  ];
  var merged = canonical.slice();
  (arr || []).forEach(function(c) {
    if (c && merged.indexOf(c) === -1) merged.push(c);
  });
  return merged.sort(function(a, b) {
    var parse = function(str) {
      var match = String(str).match(/^([อปม])\.(\d+)(?:\/(\d+))?/);
      if (match) {
        return {
          lvl: levelOrder[match[1]] || 99,
          grade: parseInt(match[2] || 0, 10),
          room: parseInt(match[3] || 0, 10)
        };
      }
      return { lvl: 99, grade: 0, room: 0, raw: str };
    };
    var pa = parse(a);
    var pb = parse(b);
    if (pa.lvl !== pb.lvl) return pa.lvl - pb.lvl;
    if (pa.grade !== pb.grade) return pa.grade - pb.grade;
    if (pa.room !== pb.room) return pa.room - pb.room;
    return String(a).localeCompare(String(b), 'th');
  });
}

// ------------------------------------------------------------------
// MODULE: System Info & Settings
// ------------------------------------------------------------------
function getSystemInfo() {
  const sheet = getDbSheet('Config');
  const values = sheet.getDataRange().getValues();
  const info = {};
  for (let i = 0; i < values.length; i++) {
    if (values[i][0]) info[values[i][0]] = values[i][1];
  }

  const teachers = sheetToObjects('Teachers');
  const rawClassrooms = sheetToObjects('Classrooms').map(c => c.name);
  const classrooms = sortClassroomsList(rawClassrooms);
  const rooms = sheetToObjects('Rooms').map(r => r.name);

  const periods = [
    { period: 1, name: "คาบที่ 1", time: "08.30 - 09.20" },
    { period: 2, name: "คาบที่ 2", time: "09.20 - 10.10" },
    { period: 3, name: "คาบที่ 3", time: "10.10 - 11.00" },
    { period: 4, name: "คาบที่ 4", time: "11.00 - 11.50" },
    { period: 5, name: "คาบที่ 5 (พักเที่ยง)", time: "11.50 - 12.50" },
    { period: 6, name: "คาบที่ 6", time: "12.50 - 13.40" },
    { period: 7, name: "คาบที่ 7", time: "13.40 - 14.30" }
  ];
  const days = ["จันทร์", "อังคาร", "พุธ", "พฤหัสบดี", "ศุกร์"];

  return {
    schoolInfo: info,
    teachers,
    classrooms,
    rooms,
    periods,
    days
  };
}

function updateSystemInfo(payload) {
  const sheet = getDbSheet('Config');
  const data = sheet.getDataRange().getValues();
  const existingKeys = data.map(r => r[0]);

  for (let key in payload) {
    const idx = existingKeys.indexOf(key);
    if (idx !== -1) {
      sheet.getRange(idx + 1, 2).setValue(payload[key]);
    } else {
      sheet.appendRow([key, payload[key]]);
      existingKeys.push(key);
    }
  }
  return { success: true };
}

// ------------------------------------------------------------------
// MODULE: จัดการบัญชีผู้ใช้และรหัสผ่าน (Users & Credentials Sync)
// ------------------------------------------------------------------
function getUsersFromSheet() {
  const sheet = getDbSheet('Users');
  const values = sheet.getDataRange().getValues();
  if (values.length <= 1) return { success: true, users: [] };
  const headers = values[0];
  let uIdx = headers.indexOf('Username');
  let pIdx = headers.indexOf('Password (รหัสผ่าน)');
  let nIdx = headers.indexOf('ชื่อ-นามสกุล');
  let rIdx = headers.indexOf('ระดับสิทธิ์ (Role)');
  let dIdx = headers.indexOf('ตำแหน่ง/สังกัด');
  let sIdx = headers.indexOf('สถานะ');
  let idIdx = headers.indexOf('ลำดับ');

  if (uIdx === -1) uIdx = 4;
  if (pIdx === -1) pIdx = 5;
  if (nIdx === -1) nIdx = 1;
  if (rIdx === -1) rIdx = 2;
  if (dIdx === -1) dIdx = 3;
  if (sIdx === -1) sIdx = 6;
  if (idIdx === -1) idIdx = 0;

  const users = [];
  for (let i = 1; i < values.length; i++) {
    const row = values[i];
    const username = String(row[uIdx] || '').trim();
    if (!username) continue;
    const password = String(row[pIdx] || '1234').trim();
    const name = String(row[nIdx] || '').trim();
    const roleRaw = String(row[rIdx] || '').trim();
    const pos = String(row[dIdx] || '').trim();
    const status = String(row[sIdx] || 'ใช้งานปกติ').trim();
    const id = String(row[idIdx] || ('U' + i)).trim();

    let roleKey = 'teacher';
    if (/admin|ผู้ดูแล/i.test(roleRaw) || username === 'admin' || username === 'adminmee') roleKey = 'admin';
    else if (/director|ผู้อำนวย/i.test(roleRaw) || username === 'director') roleKey = 'director';
    else if (/academic|วิชาการ/i.test(roleRaw) || username === 'academic') roleKey = 'academic';
    else if (/registrar|ทะเบียน/i.test(roleRaw) || username === 'registrar') roleKey = 'registrar';
    else if (/supervisor|นิเทศ|รอง/i.test(roleRaw) || username === 'supervisor' || username === 'deputy') roleKey = 'supervisor';
    else if (/student|นักเรียน/i.test(roleRaw) || /^\d{4}$/.test(username)) roleKey = 'student';

    users.push({
      id: id,
      username: username,
      password: password,
      name: name,
      role: roleKey,
      roleDisplay: roleRaw,
      position: pos,
      dept: pos,
      status: status === 'ระงับ' ? 'inactive' : 'active'
    });
  }
  return { success: true, users: users };
}

function saveUserToSheet(payload) {
  if (!payload || !payload.username) return { success: false, error: 'Username is required' };
  const sheet = getDbSheet('Users');
  let values = sheet.getDataRange().getValues();
  if (values.length <= 1) {
    sheet.clear();
    sheet.appendRow(["ลำดับ", "ชื่อ-นามสกุล", "ระดับสิทธิ์ (Role)", "ตำแหน่ง/สังกัด", "Username", "Password (รหัสผ่าน)", "สถานะ"]);
    values = sheet.getDataRange().getValues();
  }
  const headers = values[0];
  let uIdx = headers.indexOf('Username');
  let pIdx = headers.indexOf('Password (รหัสผ่าน)');
  let nIdx = headers.indexOf('ชื่อ-นามสกุล');
  let rIdx = headers.indexOf('ระดับสิทธิ์ (Role)');
  let dIdx = headers.indexOf('ตำแหน่ง/สังกัด');
  let sIdx = headers.indexOf('สถานะ');
  let idIdx = headers.indexOf('ลำดับ');

  if (uIdx === -1) uIdx = 4;
  if (pIdx === -1) pIdx = 5;
  if (nIdx === -1) nIdx = 1;
  if (rIdx === -1) rIdx = 2;
  if (dIdx === -1) dIdx = 3;
  if (sIdx === -1) sIdx = 6;
  if (idIdx === -1) idIdx = 0;

  const targetUsername = String(payload.username).trim().toLowerCase();
  let foundRowIdx = -1;

  for (let i = 1; i < values.length; i++) {
    if (String(values[i][uIdx]).trim().toLowerCase() === targetUsername) {
      foundRowIdx = i + 1; // 1-indexed sheet row
      break;
    }
  }

  let roleDisplay = payload.roleDisplay || '';
  if (!roleDisplay) {
    if (payload.role === 'admin' || targetUsername === 'admin' || targetUsername === 'adminmee') roleDisplay = 'ผู้ดูแลระบบ (Admin)';
    else if (payload.role === 'director' || targetUsername === 'director') roleDisplay = 'ผู้อำนวยการ (Director)';
    else if (payload.role === 'academic' || targetUsername === 'academic') roleDisplay = 'หัวหน้างานวิชาการ (Academic)';
    else if (payload.role === 'registrar' || targetUsername === 'registrar') roleDisplay = 'นายทะเบียนวัดผล (Registrar)';
    else if (payload.role === 'supervisor' || targetUsername === 'supervisor') roleDisplay = 'ผู้นิเทศภายใน (Supervisor)';
    else if (payload.role === 'student' || /^\d{4}$/.test(targetUsername)) roleDisplay = 'นักเรียน (Student)';
    else roleDisplay = 'ครูผู้สอน (Teacher)';
  }

  const statusDisplay = payload.status === 'inactive' ? 'ระงับ' : 'ใช้งานปกติ';

  if (foundRowIdx !== -1) {
    if (payload.name) sheet.getRange(foundRowIdx, nIdx + 1).setValue(payload.name);
    sheet.getRange(foundRowIdx, rIdx + 1).setValue(roleDisplay);
    if (payload.position !== undefined || payload.dept !== undefined) {
      sheet.getRange(foundRowIdx, dIdx + 1).setValue(payload.position || payload.dept || '');
    }
    if (payload.password !== undefined && payload.password !== null && String(payload.password) !== '') {
      sheet.getRange(foundRowIdx, pIdx + 1).setNumberFormat('@').setValue(String(payload.password));
    }
    sheet.getRange(foundRowIdx, sIdx + 1).setValue(statusDisplay);
    return { success: true, action: 'updated', username: payload.username, password: payload.password };
  } else {
    const newId = payload.id || ('U' + values.length);
    const newRow = [];
    newRow[idIdx] = newId;
    newRow[nIdx] = payload.name || payload.username;
    newRow[rIdx] = roleDisplay;
    newRow[dIdx] = payload.position || payload.dept || '';
    newRow[uIdx] = payload.username;
    newRow[pIdx] = String(payload.password || '1234');
    newRow[sIdx] = statusDisplay;
    sheet.appendRow(newRow);
    const lastRow = sheet.getLastRow();
    sheet.getRange(lastRow, pIdx + 1).setNumberFormat('@').setValue(String(payload.password || '1234'));
    return { success: true, action: 'created', username: payload.username };
  }
}

function syncUsersBatch(payload) {
  if (!payload || !Array.isArray(payload.users)) {
    return { success: false, error: 'Users array is required' };
  }
  const sheet = getDbSheet('Users');
  let values = sheet.getDataRange().getValues();
  if (values.length <= 1) {
    sheet.clear();
    sheet.appendRow(["ลำดับ", "ชื่อ-นามสกุล", "ระดับสิทธิ์ (Role)", "ตำแหน่ง/สังกัด", "Username", "Password (รหัสผ่าน)", "สถานะ"]);
    values = sheet.getDataRange().getValues();
  }
  const headers = values[0];
  let uIdx = headers.indexOf('Username');
  let pIdx = headers.indexOf('Password (รหัสผ่าน)');
  let nIdx = headers.indexOf('ชื่อ-นามสกุล');
  let rIdx = headers.indexOf('ระดับสิทธิ์ (Role)');
  let dIdx = headers.indexOf('ตำแหน่ง/สังกัด');
  let sIdx = headers.indexOf('สถานะ');
  let idIdx = headers.indexOf('ลำดับ');

  if (uIdx === -1) uIdx = 4;
  if (pIdx === -1) pIdx = 5;
  if (nIdx === -1) nIdx = 1;
  if (rIdx === -1) rIdx = 2;
  if (dIdx === -1) dIdx = 3;
  if (sIdx === -1) sIdx = 6;
  if (idIdx === -1) idIdx = 0;

  const rowMap = {};
  for (let i = 1; i < values.length; i++) {
    const u = String(values[i][uIdx]).trim().toLowerCase();
    if (u) rowMap[u] = i + 1;
  }

  let updatedCount = 0;
  let createdCount = 0;

  payload.users.forEach(function(u) {
    if (!u || !u.username) return;
    const targetU = String(u.username).trim().toLowerCase();
    const rowIdx = rowMap[targetU];

    let roleDisplay = u.roleDisplay || '';
    if (!roleDisplay) {
      if (u.role === 'admin' || targetU === 'admin' || targetU === 'adminmee') roleDisplay = 'ผู้ดูแลระบบ (Admin)';
      else if (u.role === 'director' || targetU === 'director') roleDisplay = 'ผู้อำนวยการ (Director)';
      else if (u.role === 'academic' || targetU === 'academic') roleDisplay = 'หัวหน้างานวิชาการ (Academic)';
      else if (u.role === 'registrar' || targetU === 'registrar') roleDisplay = 'นายทะเบียนวัดผล (Registrar)';
      else if (u.role === 'supervisor' || targetU === 'supervisor') roleDisplay = 'ผู้นิเทศภายใน (Supervisor)';
      else if (u.role === 'student' || /^\d{4}$/.test(targetU)) roleDisplay = 'นักเรียน (Student)';
      else roleDisplay = 'ครูผู้สอน (Teacher)';
    }
    const statusDisplay = u.status === 'inactive' ? 'ระงับ' : 'ใช้งานปกติ';

    if (rowIdx) {
      if (u.name) sheet.getRange(rowIdx, nIdx + 1).setValue(u.name);
      sheet.getRange(rowIdx, rIdx + 1).setValue(roleDisplay);
      if (u.position !== undefined || u.dept !== undefined) {
        sheet.getRange(rowIdx, dIdx + 1).setValue(u.position || u.dept || '');
      }
      if (u.password !== undefined && u.password !== null && String(u.password) !== '') {
        sheet.getRange(rowIdx, pIdx + 1).setNumberFormat('@').setValue(String(u.password));
      }
      sheet.getRange(rowIdx, sIdx + 1).setValue(statusDisplay);
      updatedCount++;
    } else {
      const newId = u.id || ('U' + (values.length + createdCount));
      const newRow = [];
      newRow[idIdx] = newId;
      newRow[nIdx] = u.name || u.username;
      newRow[rIdx] = roleDisplay;
      newRow[dIdx] = u.position || u.dept || '';
      newRow[uIdx] = u.username;
      newRow[pIdx] = String(u.password || '1234');
      newRow[sIdx] = statusDisplay;
      sheet.appendRow(newRow);
      const lastR = sheet.getLastRow();
      sheet.getRange(lastR, pIdx + 1).setNumberFormat('@').setValue(String(u.password || '1234'));
      rowMap[targetU] = lastR;
      createdCount++;
    }
  });

  return { success: true, updatedCount: updatedCount, createdCount: createdCount };
}

// ------------------------------------------------------------------
// MODULE 1: ผลการเรียน & สรุปยอดแก้ 0, ร, มส
// ------------------------------------------------------------------
function handleStudentLogin(payload) {
  const students = sheetToObjects('Students');
  const stu = students.find(s => String(s.id).trim() === String(payload.studentId).trim() && 
                                 String(s.citizenId).trim() === String(payload.citizenId).trim());
  if (!stu) {
    return { success: false, error: 'ไม่พบข้อมูลนักเรียน หรือเลขประจำตัวประชาชนไม่ถูกต้อง' };
  }

  const allGrades = sheetToObjects('Grades');
  const studentGrades = allGrades.filter(g => String(g.studentId) === String(stu.id));

  let totalCredits = 0;
  let totalPoints = 0;
  studentGrades.forEach(g => {
    const gradeNum = parseFloat(g.grade);
    const cr = parseFloat(g.credits) || 0;
    if (!isNaN(gradeNum)) {
      totalCredits += cr;
      totalPoints += gradeNum * cr;
    }
  });
  const gpa = totalCredits > 0 ? (totalPoints / totalCredits).toFixed(2) : '0.00';

  return {
    success: true,
    student: stu,
    grades: studentGrades,
    gpa,
    schoolInfo: getSystemInfo().schoolInfo
  };
}

function getGradesList(query) {
  const grades = sheetToObjects('Grades');
  const students = sheetToObjects('Students');

  let list = grades.map(g => {
    const stu = students.find(s => String(s.id) === String(g.studentId)) || {};
    const tot = (g.total !== undefined && g.total !== null && g.total !== '') ? g.total : 
                ((g.totalScore !== undefined && g.totalScore !== null && g.totalScore !== '') ? g.totalScore :
                (Number(g.scoreCollect || 0) + Number(g.scoreMid || 0) + Number(g.scoreFinal || 0)));
    return {
      ...g,
      total: tot,
      totalScore: tot,
      studentName: stu.name || g.studentName || '-',
      classroom: stu.classroom || g.classroom || '-',
      studentNumber: stu.number || g.studentNumber || 1
    };
  });

  if (query && query.classroom) {
    list = list.filter(g => g.classroom === query.classroom);
  }

  const zeroCount = grades.filter(g => String(g.grade) === '0').length;
  const rCount = grades.filter(g => String(g.grade) === 'ร').length;
  const msCount = grades.filter(g => String(g.grade) === 'มส').length;
  const passCount = grades.filter(g => !['0', 'ร', 'มส'].includes(String(g.grade))).length;

  if (query && query.statusType) {
    if (query.statusType === '0') list = list.filter(g => String(g.grade) === '0');
    else if (query.statusType === 'ร') list = list.filter(g => String(g.grade) === 'ร');
    else if (query.statusType === 'มส') list = list.filter(g => String(g.grade) === 'มส');
    else if (query.statusType === 'problem') list = list.filter(g => ['0', 'ร', 'มส'].includes(String(g.grade)));
  }

  return {
    grades: list,
    summary: {
      zeroCount,
      rCount,
      msCount,
      totalProblem: zeroCount + rCount + msCount,
      passCount,
      totalCount: grades.length
    }
  };
}

function resolveGrade(payload) {
  const updateData = {};
  if (payload.status) updateData.status = payload.status;
  if (payload.remark !== undefined) updateData.remark = payload.remark;
  if (payload.newGrade) updateData.grade = payload.newGrade;

  const ok = updateObjectInSheet('Grades', 'id', payload.id, updateData);
  return { success: ok };
}

// ------------------------------------------------------------------
// MODULE 2: แผนการสอน + บันทึกหลังแผน + ลายเซ็นผู้บริหาร
// ------------------------------------------------------------------
function getLessonPlans() {
  const plans = sheetToObjects('LessonPlans');
  return { plans };
}

function saveLessonPlan(payload) {
  const plans = sheetToObjects('LessonPlans');
  const newId = 'LP' + Utilities.formatString('%03d', plans.length + 1);

  const planObj = {
    id: newId,
    teacherId: payload.teacherId || 'T01',
    teacherName: payload.teacherName || 'ครูผู้สอน',
    subject: payload.subject,
    classroom: payload.classroom,
    unitTitle: payload.unitTitle,
    learningHours: parseInt(payload.learningHours) || 4,
    planFileUrl: payload.planFileUrl || '',
    fileName: payload.fileName || 'แผนการสอน.pdf',
    submittedDate: Utilities.formatDate(new Date(), 'GMT+7', 'yyyy-MM-dd HH:mm'),
    status: 'รอตรวจ',
    directorComment: '',
    approvedDate: '',
    signatureStampUrl: '',
    postLesson: {
      isRecorded: false,
      recordedDate: '',
      result: '',
      problem: '',
      solution: ''
    }
  };

  appendObjectToSheet('LessonPlans', planObj);
  return { success: true, plan: planObj };
}

function reviewLessonPlan(payload) {
  const info = getSystemInfo().schoolInfo;
  const updateData = {
    status: payload.status,
    directorComment: payload.directorComment || '',
    approvedDate: Utilities.formatDate(new Date(), 'GMT+7', 'yyyy-MM-dd HH:mm')
  };
  if (payload.status === 'อนุมัติแล้ว') {
    updateData.signatureStampUrl = payload.signatureStampUrl || info.signatureUrl || '';
  }

  const ok = updateObjectInSheet('LessonPlans', 'id', payload.id, updateData);
  return { success: ok };
}

function postLessonPlan(payload) {
  const postLessonObj = {
    isRecorded: true,
    recordedDate: Utilities.formatDate(new Date(), 'GMT+7', 'yyyy-MM-dd HH:mm'),
    result: payload.result,
    problem: payload.problem,
    solution: payload.solution
  };

  const ok = updateObjectInSheet('LessonPlans', 'id', payload.id, { postLesson: postLessonObj });
  return { success: ok };
}

// ------------------------------------------------------------------
// MODULE 3: นิเทศภายใน (ปฏิทิน + คะแนน + คลังรูปภาพ)
// ------------------------------------------------------------------
function getSupervisions() {
  const list = sheetToObjects('Supervisions');
  return { supervisions: list };
}

function saveSupervision(payload) {
  const list = sheetToObjects('Supervisions');
  const newId = 'SUP' + Utilities.formatString('%03d', list.length + 1);
  const info = getSystemInfo().schoolInfo;

  const item = {
    id: newId,
    date: payload.date,
    period: payload.period,
    teacherId: payload.teacherId,
    teacherName: payload.teacherName,
    subject: payload.subject,
    classroom: payload.classroom,
    room: payload.room,
    supervisorName: payload.supervisorName || info.headAcademicName || 'หัวหน้าวิชาการ',
    status: 'รอนิเทศ',
    scores: null,
    feedback: '',
    photos: []
  };

  appendObjectToSheet('Supervisions', item);
  return { success: true, supervision: item };
}

function evaluateSupervision(payload) {
  const updateData = {
    status: 'เสร็จสิ้น',
    scores: payload.scores,
    feedback: payload.feedback || '',
    photos: payload.photos || []
  };

  const ok = updateObjectInSheet('Supervisions', 'id', payload.id, updateData);
  return { success: ok };
}

// ------------------------------------------------------------------
// MODULE 4: ตารางสอน (ไม่ซ้ำ) & จัดสอนแทน
// ------------------------------------------------------------------
function getTimetablesData() {
  const timetables = sheetToObjects('Timetables');
  const info = getSystemInfo();
  const substitutes = sheetToObjects('Substitutes');

  return {
    timetables,
    substitutes,
    days: info.days,
    periods: info.periods,
    teachers: info.teachers,
    classrooms: info.classrooms,
    rooms: info.rooms
  };
}

function validateTimetableConflict(payload) {
  const { day, period, teacherId, room, classroom, excludeId } = payload;
  const timetables = sheetToObjects('Timetables');
  const conflicts = [];
  const pNum = parseInt(period);

  const list = timetables.filter(t => t.id !== excludeId && t.day === day && parseInt(t.period) === pNum);

  for (const t of list) {
    if (t.teacherId === teacherId) {
      conflicts.push(`ครูผู้สอน (${t.teacherName}) มีคาบสอนในวัน ${day} คาบ ${t.period} อยู่แล้วที่ห้อง ${t.classroom}`);
    }
    if (t.room === room) {
      conflicts.push(`ห้องเรียน (${room}) มีการเรียนการสอนวิชา ${t.subject} ในวัน ${day} คาบ ${t.period} อยู่แล้ว`);
    }
    if (t.classroom === classroom) {
      conflicts.push(`ชั้นเรียน (${classroom}) มีตารางเรียนวิชา ${t.subject} ในคาบนี้อยู่แล้ว`);
    }
  }

  return {
    hasConflict: conflicts.length > 0,
    conflicts
  };
}

function saveTimetableSlot(payload) {
  const check = validateTimetableConflict(payload);
  if (check.hasConflict) {
    return { success: false, error: check.conflicts.join('\n') };
  }

  const timetables = sheetToObjects('Timetables');
  const newId = 'TT' + Utilities.formatString('%03d', timetables.length + 1);

  const slot = {
    id: newId,
    day: payload.day,
    period: parseInt(payload.period),
    teacherId: payload.teacherId,
    teacherName: payload.teacherName,
    subject: payload.subject,
    classroom: payload.classroom,
    room: payload.room
  };

  appendObjectToSheet('Timetables', slot);
  return { success: true, slot };
}

function deleteTimetableSlot(payload) {
  const sheet = getDbSheet('Timetables');
  const data = sheet.getDataRange().getValues();
  for (let i = 1; i < data.length; i++) {
    if (String(data[i][0]) === String(payload.id)) {
      sheet.deleteRow(i + 1);
      return { success: true };
    }
  }
  return { success: false, error: 'Slot not found' };
}

function findFreeTeachers(payload) {
  const { day, period, absentTeacherId } = payload;
  const pNum = parseInt(period);
  const timetables = sheetToObjects('Timetables');
  const teachers = sheetToObjects('Teachers');

  const busyTeacherIds = timetables
    .filter(t => t.day === day && parseInt(t.period) === pNum)
    .map(t => t.teacherId);

  const freeTeachers = teachers.filter(t => 
    t.id !== absentTeacherId && !busyTeacherIds.includes(t.id)
  );

  return {
    day,
    period: pNum,
    freeTeachers,
    totalFree: freeTeachers.length
  };
}

function saveSubstitute(payload) {
  const subs = sheetToObjects('Substitutes');
  const newId = 'SUB' + Utilities.formatString('%03d', subs.length + 1);

  const subRecord = {
    id: newId,
    date: payload.date,
    day: payload.day,
    period: parseInt(payload.period),
    periodTime: payload.periodTime || 'ตามตารางสอน',
    classroom: payload.classroom,
    subject: payload.subject,
    absentTeacherId: payload.absentTeacherId,
    absentTeacherName: payload.absentTeacherName,
    absentReason: payload.absentReason,
    subTeacherId: payload.subTeacherId,
    subTeacherName: payload.subTeacherName,
    status: 'อนุมัติสอนแทนแล้ว',
    assignedDate: Utilities.formatDate(new Date(), 'GMT+7', 'yyyy-MM-dd HH:mm'),
    remark: payload.remark || ''
  };

  appendObjectToSheet('Substitutes', subRecord);
  return { success: true, substitute: subRecord };
}


// ------------------------------------------------------------------
// ADMIN DATA MANAGEMENT (บันทึกข้อมูลนักเรียน เกรด ครู ห้องเรียน จากหน้าเว็บ)
// ------------------------------------------------------------------
function saveStudent(payload) {
  const students = sheetToObjects('Students');
  const existing = students.find(s => String(s.id).trim() === String(payload.id).trim());
  if (existing) {
    updateObjectInSheet('Students', 'id', payload.id, payload);
  } else {
    appendObjectToSheet('Students', payload);
  }
  return { success: true, student: payload };
}

function importStudentsBatch(payload) {
  const list = payload.students || [];
  if (!Array.isArray(list) || list.length === 0) {
    return { success: false, error: 'No student data provided' };
  }
  let count = 0;
  list.forEach(stu => {
    if (stu && (stu.id || stu.name)) {
      saveStudent(stu);
      count++;
    }
  });
  return { success: true, importedCount: count };
}

function saveGradeRecord(payload) {
  const grades = sheetToObjects('Grades');
  const newId = payload.id || ('G' + Utilities.formatString('%03d', grades.length + 1));
  const tot = (payload.total !== undefined && payload.total !== null && payload.total !== '') ? Number(payload.total) : 
              (Number(payload.scoreCollect || 0) + Number(payload.scoreMid || 0) + Number(payload.scoreFinal || 0));
  
  let grade = payload.grade;
  if (!grade) {
    if (tot >= 80) grade = '4';
    else if (tot >= 75) grade = '3.5';
    else if (tot >= 70) grade = '3';
    else if (tot >= 65) grade = '2.5';
    else if (tot >= 60) grade = '2';
    else if (tot >= 55) grade = '1.5';
    else if (tot >= 50) grade = '1';
    else grade = '0';
  }

  let status = payload.status;
  if (!status) {
    if (grade === '0') status = 'ติด 0';
    else if (grade === 'ร') status = 'ติด ร';
    else if (grade === 'มส') status = 'ติด มส';
    else status = 'ปกติ';
  }

  // บันทึก/อัปเดตข้อมูลนักเรียนควบคู่กัน
  if (payload.studentName && payload.classroom) {
    saveStudent({
      id: payload.studentId,
      citizenId: payload.citizenId || '',
      name: payload.studentName,
      classroom: payload.classroom,
      number: parseInt(payload.studentNumber) || 1
    });
  }

  const record = {
    id: newId,
    studentId: payload.studentId,
    courseCode: payload.courseCode || '',
    courseName: payload.courseName || '',
    credits: parseFloat(payload.credits) || 1.0,
    scoreCollect: Number(payload.scoreCollect || 0),
    scoreMid: Number(payload.scoreMid || 0),
    scoreFinal: Number(payload.scoreFinal || 0),
    total: tot,
    grade: String(grade),
    status: status,
    remark: payload.remark || ''
  };

  appendObjectToSheet('Grades', record);
  return { success: true, grade: record };
}

function saveTeacher(payload) {
  const teachers = sheetToObjects('Teachers');
  const newId = payload.id || ('T' + Utilities.formatString('%02d', teachers.length + 1));
  const teacher = {
    id: newId,
    name: payload.name,
    subject: payload.subject,
    dept: payload.dept,
    phone: payload.phone || ''
  };
  appendObjectToSheet('Teachers', teacher);
  return { success: true, teacher };
}

function saveClassroom(payload) {
  appendObjectToSheet('Classrooms', { name: payload.name });
  return { success: true };
}

function saveRoom(payload) {
  appendObjectToSheet('Rooms', { name: payload.name });
  return { success: true };
}

// ------------------------------------------------------------------
// AUTO INITIALIZE COMPREHENSIVE SAMPLE DATA (สร้างข้อมูลตัวอย่างครบวงจร)
// ------------------------------------------------------------------
function initSetup() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // สร้างหรือเตรียมโฟลเดอร์ Google Drive พร้อมแชร์สิทธิ์เข้าถึงให้อัตโนมัติ
  try {
    getOrCreateFolder();
    if (typeof SCHOOL_SHARE_EMAIL !== 'undefined' && SCHOOL_SHARE_EMAIL && SCHOOL_SHARE_EMAIL.trim() !== '') {
      ss.addEditor(SCHOOL_SHARE_EMAIL.trim());
    }
  } catch(e) {
    Logger.log('สร้างโฟลเดอร์หรือแชร์สิทธิ์: ' + e);
  }

  // 1. Config
  let s = getDbSheet('Config');
  s.clear();
  s.appendRow(['Key', 'Value']);
  s.appendRow(['name', 'โรงเรียนดงสวรรค์วิทยา']);
  s.appendRow(['subTitle', 'สำนักงานคณะกรรมการการศึกษาขั้นพื้นฐาน (สพฐ.)']);
  s.appendRow(['version', 'BATA']);
  s.appendRow(['academicYear', '2569']);
  s.appendRow(['term', '1']);
  s.appendRow(['directorName', 'นางรัษฎาภรณ์ ศิริมาตย์']);
  s.appendRow(['directorPosition', 'ผู้อำนวยการโรงเรียนดงสวรรค์วิทยา']);
  s.appendRow(['directorEmail', 'admin@dws.ac.th']);
  s.appendRow(['schoolEmail', 'admin@dws.ac.th']);
  s.appendRow(['headAcademicName', 'นางสาวศิริพร ดงอนนท์']);
  s.appendRow(['developer', 'โรงเรียนดงสวรรค์วิทยา']);
  s.appendRow(['developerEmail', 'admin@dws.ac.th']);
  s.appendRow(['developerPhone', '095-691-5034, 083-284-6676']);
  s.appendRow(['signatureUrl', 'https://api.iconify.design/lucide:signature.svg']);

  // 2. Teachers (ข้าราชการครูและบุคลากร 32 ท่าน)
  let stInit = getDbSheet("Teachers");
  stInit.clear();
  stInit.appendRow(["id", "name", "subject", "dept", "phone"]);
  const tRowsInit = DONGSAWAN_TEACHERS.map(function(t) {
    return [t.id, t.name, t.subject, t.dept, t.phone || ""];
  });
  if (tRowsInit.length > 0) {
    stInit.getRange(2, 1, tRowsInit.length, tRowsInit[0].length).setValues(tRowsInit);
  }

  // 3. Classrooms
  s = getDbSheet('Classrooms');
  s.clear();
  s.appendRow(['name']);
  [
    'อ.2/1', 'อ.2/2', 'อ.3/1', 'อ.3/2',
    'ป.1/1', 'ป.1/2', 'ป.2/1', 'ป.2/2', 'ป.3/1', 'ป.3/2', 'ป.4/1', 'ป.4/2', 'ป.5/1', 'ป.5/2', 'ป.6/1', 'ป.6/2',
    'ม.1/1', 'ม.1/2', 'ม.2/1', 'ม.2/2', 'ม.3/1', 'ม.3/2'
  ].forEach(c => s.appendRow([c]));

  // 4. Rooms
  s = getDbSheet('Rooms');
  s.clear();
  s.appendRow(['name']);
  ['ห้อง 101', 'ห้อง 102', 'ห้อง 201', 'ห้อง 202', 'ห้องปฏิบัติการคอมพิวเตอร์ 1', 'ห้องปฏิบัติการวิทยาศาสตร์', 'ห้อง Sound Lab'].forEach(r => s.appendRow([r]));

  // 5. นักเรียน 346 คน และผลการเรียนทั้งหมด
  syncAll346Students();

  // 7. LessonPlans (5 แผนการสอน มีทั้ง อนุมัติแล้ว และ รอตรวจ)
  s = getDbSheet('LessonPlans');
  s.clear();
  s.appendRow(['id', 'teacherId', 'teacherName', 'subject', 'classroom', 'unitTitle', 'learningHours', 'planFileUrl', 'fileName', 'submittedDate', 'status', 'directorComment', 'approvedDate', 'signatureStampUrl', 'postLesson']);
  
  s.appendRow([
    'LP001', 'T01', 'นางสาวศิริพร ดงอนนท์', 'วิทยาการคำนวณและดิจิทัล (ว21201)', 'ม.1/1',
    'หน่วยที่ 1: การคิดเชิงคำนวณและผังงานแก้ปัญหา (Flowchart Algorithm)', 8, '', 'แผนการสอน_คณิต_ม3_ศิริพร.pdf',
    '2026-10-01 09:30', 'อนุมัติแล้ว', 'แผนการจัดการเรียนรู้เน้นกระบวนการ Active Learning และฝึกคิดเป็นระบบ ดีเยี่ยมมาก อนุมัติใช้จัดการเรียนรู้ได้', '2026-10-03 14:15',
    'https://api.iconify.design/lucide:signature.svg',
    JSON.stringify({ isRecorded: true, recordedDate: '2026-10-06 16:30', result: 'นักเรียนร้อยละ 88 สามารถเขียนผังงานแก้ปัญหาได้ตามเกณฑ์ประเมิน', problem: 'นักเรียน 3 คนพิมพ์ช้าและยังสับสนสัญลักษณ์เงื่อนไข', solution: 'จัดกิจกรรมบัดดี้คู่หูเพื่อนช่วยเพื่อน และให้แบบฝึกเสริม' })
  ]);

  s.appendRow([
    'LP002', 'T02', 'นางสาวจุไรรัตน์ พิมพิศาล', 'ภาษาไทย 1 (ท21101)', 'ม.1/2',
    'หน่วยที่ 2: วรรณคดีวิจักษ์และบทละครพูดพระร่วง', 6, '', 'แผนแนะแนว_ม3_จุไรรัตน์.pdf',
    '2026-10-04 11:20', 'รอตรวจ', '', '',
    '',
    JSON.stringify({ isRecorded: false, recordedDate: '', result: '', problem: '', solution: '' })
  ]);

  s.appendRow([
    'LP003', 'T03', 'นางสาวภัทราภรณ์ บุตรพรหม', 'คณิตศาสตร์ 1 (ค21101)', 'ม.1/1',
    'หน่วยที่ 1: จำนวนเต็มและสมบัติของจำนวนจริงในชีวิตจริง', 10, '', 'แผนคณิตศาสตร์_ม1_ภัทราภรณ์.pdf',
    '2026-10-02 13:45', 'อนุมัติแล้ว', 'กิจกรรมมีแบบฝึกหัดที่หลากหลาย อนุมัติครับ', '2026-10-04 10:00',
    'https://api.iconify.design/lucide:signature.svg',
    JSON.stringify({ isRecorded: false, recordedDate: '', result: '', problem: '', solution: '' })
  ]);

  s.appendRow([
    'LP004', 'T04', 'นายเดชา นามกันยา', 'วิทยาศาสตร์และฟิสิกส์ (ว22101)', 'ม.2/1',
    'หน่วยที่ 3: แรงและการเคลื่อนที่ผ่านการทดลองเชิงประจักษ์', 8, '', 'แผนวิทย์_ม2_เดชา.pdf',
    '2026-10-05 08:30', 'อนุมัติแล้ว', 'การทดลองออกแบบได้ปลอดภัยและน่าสนใจมาก อนุมัติครับ', '2026-10-06 11:00',
    'https://api.iconify.design/lucide:signature.svg',
    JSON.stringify({ isRecorded: true, recordedDate: '2026-10-07 15:00', result: 'นักเรียนทุกคนได้ลงมือปฏิบัติทดลองและสรุปผลแรงเสียดทานได้ถูกต้อง', problem: 'ชุดตาชั่งสปริงไม่เพียงพอ 1 กลุ่ม', solution: 'หมุนเวียนฐานการทดลอง' })
  ]);

  s.appendRow([
    'LP005', 'T06', 'นายนรินทร์ นามโยธา', 'ภาษาอังกฤษสื่อสาร (อ23101)', 'ม.3/1',
    'Unit 2: Expressing Opinions in Everyday Global Issues', 6, '', 'แผนสุขศึกษา_ม3_นรินทร์.pdf',
    '2026-10-07 14:00', 'รอตรวจ', '', '',
    '',
    JSON.stringify({ isRecorded: false, recordedDate: '', result: '', problem: '', solution: '' })
  ]);

  // 8. Supervisions (4 รายการ มีคะแนน Rubric 5 ด้าน)
  s = getDbSheet('Supervisions');
  s.clear();
  s.appendRow(['id', 'date', 'period', 'teacherId', 'teacherName', 'subject', 'classroom', 'room', 'supervisorName', 'status', 'scores', 'feedback', 'photos']);
  
  s.appendRow([
    'SUP001', '2026-10-15', 'คาบที่ 3 (10.10 - 11.00)', 'T01', 'นางสาวศิริพร ดงอนนท์',
    'วิทยาการคำนวณและดิจิทัล', 'ม.1/1', 'ห้องปฏิบัติการคอมพิวเตอร์ 1', 'นายธาดา ภูพวก (รอง ผอ.)',
    'เสร็จสิ้น',
    JSON.stringify({ pre: 19, active: 20, tech: 20, classroom: 18, measure: 19, total: 96 }),
    'การจัดการเรียนรู้โดดเด่นมาก นักเรียนตื่นตัวและมีส่วนร่วมตลอดคาบ การใช้โปรแกรมจำลองทำให้เห็นผลทันที ขอชมเชย',
    JSON.stringify(['https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80'])
  ]);

  s.appendRow([
    'SUP002', '2026-10-18', 'คาบที่ 2 (09.20 - 10.10)', 'T02', 'นางสาวจุไรรัตน์ พิมพิศาล',
    'ภาษาไทย 1', 'ม.1/2', 'ห้อง 101', 'นายธาดา ภูพวก (รอง ผอ.)',
    'เสร็จสิ้น',
    JSON.stringify({ pre: 18, active: 18, tech: 17, classroom: 19, measure: 18, total: 90 }),
    'บรรยากาศในชั้นเรียนอบอุ่น นักเรียนกล้าแสดงออกในการอ่านบทกลอน แนะนำเพิ่มสื่อดิจิทัลเสริม',
    JSON.stringify([])
  ]);

  s.appendRow([
    'SUP003', '2026-10-22', 'คาบที่ 5 (12.40 - 13.30)', 'T03', 'นางสาวภัทราภรณ์ บุตรพรหม',
    'คณิตศาสตร์ 1', 'ม.1/1', 'ห้อง 101', 'นางรัษฎาภรณ์ ศิริมาตย์ (ผอ.สถานศึกษา)',
    'รอนิเทศ', '', '', '[]'
  ]);

  s.appendRow([
    'SUP004', '2026-10-25', 'คาบที่ 1 (08.30 - 09.20)', 'T06', 'นายนรินทร์ นามโยธา',
    'ภาษาอังกฤษสื่อสาร', 'ม.3/1', 'ห้อง Sound Lab', 'นายธาดา ภูพวก (รอง ผอ.)',
    'รอนิเทศ', '', '', '[]'
  ]);

  // 9. Timetables (จัดเต็มตาราง ม.1/1, ม.1/2)
  s = getDbSheet('Timetables');
  s.clear();
  s.appendRow(['id', 'day', 'period', 'teacherId', 'teacherName', 'subject', 'classroom', 'room']);
  
  // ม.1/1
  s.appendRow(['TT001', 'จันทร์', 1, 'T01', 'นางสาวศิริพร ดงอนนท์', 'วิทยาการคำนวณ', 'ม.1/1', 'ห้องปฏิบัติการคอมพิวเตอร์ 1']);
  s.appendRow(['TT002', 'จันทร์', 2, 'T02', 'นางสาวจุไรรัตน์ พิมพิศาล', 'ภาษาไทย 1', 'ม.1/1', 'ห้อง 101']);
  s.appendRow(['TT003', 'จันทร์', 3, 'T03', 'นางสาวภัทราภรณ์ บุตรพรหม', 'คณิตศาสตร์ 1', 'ม.1/1', 'ห้อง 101']);
  s.appendRow(['TT004', 'จันทร์', 6, 'T05', 'นายนรินทร์ นามโยธา', 'สังคมศึกษา 1', 'ม.1/1', 'ห้อง 101']);
  s.appendRow(['TT005', 'จันทร์', 7, 'T06', 'นายนรินทร์ นามโยธา', 'ภาษาอังกฤษ 1', 'ม.1/1', 'ห้อง Sound Lab']);

  s.appendRow(['TT006', 'อังคาร', 1, 'T03', 'นางสาวภัทราภรณ์ บุตรพรหม', 'คณิตศาสตร์ 1', 'ม.1/1', 'ห้อง 101']);
  s.appendRow(['TT007', 'อังคาร', 2, 'T04', 'นายเดชา นามกันยา', 'วิทยาศาสตร์ 1', 'ม.1/1', 'ห้องปฏิบัติการวิทยาศาสตร์']);
  s.appendRow(['TT008', 'อังคาร', 3, 'T04', 'นายเดชา นามกันยา', 'วิทยาศาสตร์ 1', 'ม.1/1', 'ห้องปฏิบัติการวิทยาศาสตร์']);
  s.appendRow(['TT009', 'อังคาร', 6, 'T07', 'นางสาวรุ่งจิต วิเชียร', 'ศิลปะ 1', 'ม.1/1', 'ห้อง 101']);

  s.appendRow(['TT010', 'พุธ', 1, 'T02', 'นางสาวจุไรรัตน์ พิมพิศาล', 'ภาษาไทย 1', 'ม.1/1', 'ห้อง 101']);
  s.appendRow(['TT011', 'พุธ', 2, 'T06', 'นายนรินทร์ นามโยธา', 'ภาษาอังกฤษ 1', 'ม.1/1', 'ห้อง Sound Lab']);
  s.appendRow(['TT012', 'พุธ', 3, 'T01', 'นางสาวศิริพร ดงอนนท์', 'ดิจิทัลประยุกต์', 'ม.1/1', 'ห้องปฏิบัติการคอมพิวเตอร์ 1']);
  s.appendRow(['TT013', 'พุธ', 7, 'T08', 'นายฐานพัฒน์ แสนศรี', 'พลศึกษา 1', 'ม.1/1', 'โรงยิมเนเซียม']);

  s.appendRow(['TT014', 'พฤหัสบดี', 1, 'T05', 'นายนรินทร์ นามโยธา', 'ประวัติศาสตร์', 'ม.1/1', 'ห้อง 101']);
  s.appendRow(['TT015', 'พฤหัสบดี', 2, 'T03', 'นางสาวภัทราภรณ์ บุตรพรหม', 'คณิตศาสตร์ 1', 'ม.1/1', 'ห้อง 101']);
  s.appendRow(['TT016', 'พฤหัสบดี', 3, 'T02', 'นางสาวจุไรรัตน์ พิมพิศาล', 'ภาษาไทย 1', 'ม.1/1', 'ห้อง 101']);

  s.appendRow(['TT017', 'ศุกร์', 1, 'T06', 'นายนรินทร์ นามโยธา', 'ภาษาอังกฤษ 1', 'ม.1/1', 'ห้อง Sound Lab']);
  s.appendRow(['TT018', 'ศุกร์', 2, 'T04', 'นายเดชา นามกันยา', 'วิทยาศาสตร์ 1', 'ม.1/1', 'ห้อง 101']);
  s.appendRow(['TT019', 'ศุกร์', 6, 'T01', 'นางสาวศิริพร ดงอนนท์', 'แนะแนว/Coding', 'ม.1/1', 'ห้องปฏิบัติการคอมพิวเตอร์ 1']);

  // ม.1/2 ตัวอย่างบางคาบ
  s.appendRow(['TT020', 'จันทร์', 1, 'T02', 'นางสาวจุไรรัตน์ พิมพิศาล', 'ภาษาไทย 1', 'ม.1/2', 'ห้อง 102']);
  s.appendRow(['TT021', 'จันทร์', 2, 'T01', 'นางสาวศิริพร ดงอนนท์', 'วิทยาการคำนวณ', 'ม.1/2', 'ห้องปฏิบัติการคอมพิวเตอร์ 1']);

  // 10. Substitutes (2 รายการประวัติสอนแทน)
  s = getDbSheet('Substitutes');
  s.clear();
  s.appendRow(['id', 'date', 'day', 'period', 'periodTime', 'classroom', 'subject', 'absentTeacherId', 'absentTeacherName', 'absentReason', 'subTeacherId', 'subTeacherName', 'status', 'assignedDate', 'remark']);
  s.appendRow([
    'SUB001', '2026-10-07', 'พุธ', 2, '09.20 - 10.10', 'ม.1/1', 'ภาษาอังกฤษ 1',
    'T06', 'นายนรินทร์ นามโยธา', 'ไปราชการอบรมสัมมนาครูต่างชาติ', 'T01', 'นางสาวศิริพร ดงอนนท์',
    'อนุมัติสอนแทนแล้ว', '2026-10-06 14:30', 'ให้นักเรียนทำแบบฝึกหัดคำศัพท์ในใบงาน Unit 2 หน้า 25'
  ]);
  s.appendRow([
    'SUB002', '2026-10-02', 'ศุกร์', 1, '08.30 - 09.20', 'ม.1/2', 'คณิตศาสตร์ 1',
    'T03', 'นางสาวภัทราภรณ์ บุตรพรหม', 'ลาป่วย (มีใบรับรองแพทย์)', 'T05', 'นายนรินทร์ นามโยธา',
    'อนุมัติสอนแทนแล้ว', '2026-10-01 16:00', 'ให้นักเรียนทำแบบฝึกหัดโจทย์สมการ หน้า 40-42'
  ]);

  return { success: true, message: 'สร้างตารางฐานข้อมูลและข้อมูลตัวอย่างสมบูรณ์แบบเรียบร้อยแล้ว!' };
}

// ------------------------------------------------------------------
// DATA: รายชื่อนักเรียนจริง 346 คน โรงเรียนดงสวรรค์วิทยา
// ------------------------------------------------------------------
const DONGSAWAN_346_STUDENTS = [["6588","1399900727652","ด.ญ.","จันทร์จิรา","มาตย์แสง","หญิง","อ.2/1",1],["6589","1399400131793","ด.ญ.","พัชรีนาฏ","พรแด","หญิง","อ.2/1",2],["6590","1399900728501","ด.ญ.","พิมพ์ภัทรพร","แก่นจันทร์","หญิง","อ.2/1",3],["6591","2007800016133","ด.ญ.","ณัฏฐณิชา","พงค์ทวีชัย","หญิง","อ.2/1",4],["6592","1399400128946","ด.ญ.","สิริยากร","คลังสอน","หญิง","อ.2/1",5],["6593","1399900719897","ด.ญ.","ลัลล์ลลิล","นาใต้","หญิง","อ.2/1",6],["6594","1399400130703","ด.ช.","กตัญญู","มาลัยขวัญ","ชาย","อ.2/1",7],["6595","1399400131432","ด.ช.","เกียรติศักดิ์","จุลจรัญ","ชาย","อ.2/1",8],["6596","1919900916140","ด.ช.","ชลนที","สาผม","ชาย","อ.2/1",9],["6597","1399400129420","ด.ช.","ทัพพ์ภูวิศ","ทัดเทียม","ชาย","อ.2/1",10],["6598","1399900734373","ด.ช.","ธีณพัฒน์","พลมั่น","ชาย","อ.2/1",11],["6599","1749901772071","ด.ช.","พีระพัฒน์","หล้าคำ","ชาย","อ.2/1",12],["6600","1399400131050","ด.ญ.","ชุติกาญจน์","พิมพ์ผา","หญิง","อ.2/2",1],["6601","1399900728063","ด.ญ.","ณัชชา","วิวิชชัย","หญิง","อ.2/2",2],["6602","1399900728934","ด.ญ.","พัชริดา","เทศน้อย","หญิง","อ.2/2",3],["6603","1399900719684","ด.ญ.","พิชชาภา","จันทขาว","หญิง","อ.2/2",4],["6604","1399400129691","ด.ญ.","ลินลดา","อ่อนผา","หญิง","อ.2/2",5],["6605","1399400130525","ด.ญ.","อภิญญา","วงษ์ตาแสง","หญิง","อ.2/2",6],["6606","1399400131700","ด.ช.","ชนกันต์","ศรีอ่อน","ชาย","อ.2/2",7],["6607","1409904975269","ด.ช.","ปกรณ์เกียรติ","พละกล้า","ชาย","อ.2/2",8],["6608","1399900728403","ด.ช.","ปุณธรรม","ชานิตย์","ชาย","อ.2/2",9],["6609","1399400128407","ด.ช.","พีรพัฒน์","ทองเหง้า","ชาย","อ.2/2",10],["6610","1399900734845","ด.ช.","ราเชน","เกตุแก้ว","ชาย","อ.2/2",11],["6611","1508700256106","ด.ช.","อาชวิน","ปะหยี","ชาย","อ.2/2",12],["6541","1399400123901","ด.ญ.","กชกร","อาจหาร","หญิง","อ.3/1",1],["6542","1399900715671","ด.ญ.","จิณณ์ณัฐินี","ศรีจันทร์","หญิง","อ.3/1",2],["6543","1399900706094","ด.ญ.","ภัทรภรณ์","พัดศรีบัว","หญิง","อ.3/1",3],["6544","1399400127371","ด.ญ.","เมษา","กรุงศรี","หญิง","อ.3/1",4],["6545","1399400127354","ด.ญ.","สิรินทร์","ยังนึก","หญิง","อ.3/1",5],["6546","1480501438127","ด.ญ.","สุชาดา","สุพรมมา","หญิง","อ.3/1",6],["6547","1399900696277","ด.ญ.","อลิสา","พลไชย","หญิง","อ.3/1",7],["6548","1819901270350","ด.ช.","กฤตชัย","ชาวนา","ชาย","อ.3/1",8],["6549","1399900698695","ด.ช.","กิตติศักดิ์","สีมูลไทย","ชาย","อ.3/1",9],["6550","1209703415527","ด.ช.","ทินภัทร","พรมดี","ชาย","อ.3/1",10],["6551","1399900699837","ด.ช.","ธนวรรธ","สมรักษ์","ชาย","อ.3/1",11],["6552","1399400126099","ด.ช.","ธีระภัทร","ศาสตสินธ์","ชาย","อ.3/1",12],["6553","1909804764016","ด.ช.","รชน","ปริธิสาร","ชาย","อ.3/1",13],["6555","1399900712752","ด.ช.","อชิรการ","ปัญจมาตย์","ชาย","อ.3/1",14],["6556","1399400125785","ด.ช.","อนันต์ชัย","วงษา","ชาย","อ.3/1",15],["6557","1419903489115","ด.ญ.","จริยาภรณ์","ทิมินกุล","หญิง","อ.3/2",1],["6558","1399400127729","ด.ญ.","จันทร์เพ็ญ","บุดดา","หญิง","อ.3/2",2],["6559","1399900702668","ด.ญ.","ชนัญญา","สมรักษ์","หญิง","อ.3/2",3],["6560","1399400124398","ด.ญ.","ชุติมา","ภูมิประเสริฐ","หญิง","อ.3/2",4],["6561","1399900700100","ด.ญ.","ปณัฏฎา","แซมกระโทก","หญิง","อ.3/2",5],["6563","1399400123618","ด.ญ.","วิยดา","รักษานวน","หญิง","อ.3/2",6],["6564","1399900699772","ด.ช.","กฤตานนท์","อินอุ่นโชติ","ชาย","อ.3/2",7],["6565","1399900712001","ด.ช.","กัณพัฒน์","วิประชา","ชาย","อ.3/2",8],["6566","1399900712299","ด.ช.","จักรเพชร","ดาศรี","ชาย","อ.3/2",9],["6567","1419903472361","ด.ช.","ชนกันต์","ชัยมงคล","ชาย","อ.3/2",10],["6568","1399400127273","ด.ช.","ธนโชติ","เครือสังข์","ชาย","อ.3/2",11],["6569","1399400123677","ด.ช.","ธีรพัฒน์","ดานะ","ชาย","อ.3/2",12],["6570","1399400125866","ด.ช.","นวพล","บุตรจำนงค์","ชาย","อ.3/2",13],["6571","1399400124282","ด.ช.","ภูวดล","บุญคำนึง","ชาย","อ.3/2",14],["6572","1839902667172","ด.ช.","รชานนท์","ศรีอ่อน","ชาย","อ.3/2",15],["6587","1399400126994","ด.ญ.","ณัจฉรียา","หอมอ่อน","หญิง","อ.3/2",16],["6467","1399900679259","ด.ญ.","ธิดารัตน์","ธารีภูมิ","หญิง","ป.1/1",1],["6469","1210800045421","ด.ญ.","พัชรพร","รักษาภักดี","หญิง","ป.1/1",2],["6473","1104301816060","ด.ญ.","อรปรียา","วงศ์วีระขันธ์","หญิง","ป.1/1",3],["6474","1399400120813","ด.ช.","กฤษณะ","ไตรยสุทธิ์","ชาย","ป.1/1",4],["6475","1399900673111","ด.ช.","จักรพงศ์","กุลสังข์","ชาย","ป.1/1",5],["6476","1399400122409","ด.ช.","ณัฐวรรธน์","ฉิมมะลี","ชาย","ป.1/1",6],["6477","1399400120406","ด.ช.","ธนากร","วิวิชชัย","ชาย","ป.1/1",7],["6480","1399900672513","ด.ช.","พิชญุตม์","ลัทธิวาจา","ชาย","ป.1/1",8],["6487","1399900677833","ด.ญ.","ณัฎฐธิดา","มาตย์แสง","หญิง","ป.1/1",9],["6488","1399900676381","ด.ญ.","ณัฏฐณิชา","ขาดรัมย์","หญิง","ป.1/1",10],["6490","1399900681989","ด.ญ.","รินรดา","จันทร์นวน","หญิง","ป.1/1",11],["6491","1399900692433","ด.ญ.","อัจฉราพร","ดอนปัญญากุล","หญิง","ป.1/1",12],["6493","1730301226271","ด.ช.","ธนวัฒน์","บุญภา","ชาย","ป.1/1",13],["6495","1399900672599","ด.ช.","นนทวรรษ","รวยดี","ชาย","ป.1/1",14],["6497","1399900688924","ด.ช.","ปุณยพัฒน์","ผดุงแดน","ชาย","ป.1/1",15],["6500","1399400122689","ด.ช.","ศิวกร","ทินบุตร","ชาย","ป.1/1",16],["6503","1417300105445","ด.ช.","อานุภาพ","ขุนประดง","ชาย","ป.1/1",17],["6520","1399900674061","ด.ญ.","ณัฎฐณิชา","เทียนทัน","หญิง","ป.1/1",18],["6530","1399400120864","ด.ญ.","นิภาพร","ดวงกลาง","หญิง","ป.1/1",19],["6531","1419903391778","ด.ช.","ธีระเดช","ทิมินกุล","ชาย","ป.1/1",20],["6539","1250102070187","ด.ญ.","ณัฐริดา","แทนซิน","หญิง","ป.1/1",21],["6540","1103200489755","ด.ญ.","น้ำหนึ่ง","จันทร์เลื่อน","หญิง","ป.1/1",22],["6582","49051002416","ด.ช.","พายุ","สิวงสา","ชาย","ป.1/1",23],["6464","1209001160944","ด.ญ.","กัญญาณัฐ","คำเลิศ","หญิง","ป.1/2",1],["6465","1398800053934","ด.ญ.","ขวัญชนก","วงษ์จันทร์แดง","หญิง","ป.1/2",2],["6466","1399900690121","ด.ญ.","ณัฐนิชา","ศรีวงษา","หญิง","ป.1/2",3],["6468","1219400084877","ด.ญ.","ปาลิดา","ดวงโนแสน","หญิง","ป.1/2",4],["6470","1399400120996","ด.ญ.","พิมพ์ชนก","เข็มอูป","หญิง","ป.1/2",5],["6471","1399900677345","ด.ญ.","มนัญชยา","มาโค","หญิง","ป.1/2",6],["6478","1399400121216","ด.ช.","ธีระดล","วงษ์ตาแสง","ชาย","ป.1/2",7],["6479","1399000142593","ด.ช.","ปกรณ์","ชะชิกุล","ชาย","ป.1/2",8],["6481","1399400123171","ด.ช.","ศรัณย์ภัทร","จันทะสา","ชาย","ป.1/2",9],["6484","1399900688894","ด.ญ.","กรรณนิกา","แสงชัย","หญิง","ป.1/2",10],["6486","1399900685623","ด.ญ.","กิ่งวรา","จันทรัตน์","หญิง","ป.1/2",11],["6489","1399400121135","ด.ญ.","ณัฐธิดา","พรมดี","หญิง","ป.1/2",12],["6494","1399900675601","ด.ช.","ธนาธร","แพงพรมมา","ชาย","ป.1/2",13],["6496","1130201248317","ด.ช.","นพเก้า","ศรีหานาท","ชาย","ป.1/2",14],["6498","1429500042198","ด.ช.","พิชยดล","บุญตัน","ชาย","ป.1/2",15],["6499","1399900672823","ด.ช.","วุฒิชัย","มูลพิมพ์","ชาย","ป.1/2",16],["6501","1399400121534","ด.ช.","ศุภกรณ์","ยอดยัง","ชาย","ป.1/2",17],["6502","1399900686751","ด.ช.","สุทธิภาคย์","ทัดเทียม","ชาย","ป.1/2",18],["6504","1399400121682","ด.ช.","อิทธิพล","คำเลิศ","ชาย","ป.1/2",19],["6521","G673900000080","ด.ญ.","วาสนา","โคตรศรี","หญิง","ป.1/2",20],["6523","1129902676356","ด.ช.","วรวิทย์","พาสีดา","ชาย","ป.1/2",21],["6533","1104201195047","ด.ช.","พชรพล","เกษรบุบผา","ชาย","ป.1/2",22],["6614","1841701199018","ด.ช.","ธนวัฒน์","แสนคำ","ชาย","ป.1/2",23],["6404","1379900678392","ด.ญ.","โชติกา","ประทุม","หญิง","ป.2/1",1],["6406","1399400119505","ด.ญ.","กมลชนก","คุณบุตร","หญิง","ป.2/1",2],["6407","1399900646831","ด.ญ.","เปรมยุดา","จันไทย","หญิง","ป.2/1",3],["6408","1399400119548","ด.ญ.","พรนัชชา","พัดค้อ","หญิง","ป.2/1",4],["6409","1209703250013","ด.ญ.","อรอุมา","ทัดเทียม","หญิง","ป.2/1",5],["6410","1399400119165","ด.ญ.","ดลินา","บัวภา","หญิง","ป.2/1",6],["6412","1849400034700","ด.ช.","ไชยสิทธิ์","คำสงคราม","ชาย","ป.2/1",7],["6413","1399400119556","ด.ช.","ธันวา","สุพรมมา","ชาย","ป.2/1",8],["6414","1399400119785","ด.ช.","ภูธารา","ทองกระโทก","ชาย","ป.2/1",9],["6415","1399400118151","ด.ช.","ภูผา","ศิริปี","ชาย","ป.2/1",10],["6417","1399900640328","ด.ช.","ธนาธร","มาตรหนองจอก","ชาย","ป.2/1",11],["6418","1399900651401","ด.ช.","จักรภัทร","สารสิน","ชาย","ป.2/1",12],["6419","1399900655511","ด.ช.","ธีทัต","พิลึกเรือง","ชาย","ป.2/1",13],["6421","1399900655431","ด.ช.","ชนะพล","ชัยช่วย","ชาย","ป.2/1",14],["6424","1399900666793","ด.ญ.","ศศิประภา","ดวงกลาง","หญิง","ป.2/1",15],["6425","1399400119408","ด.ญ.","อินภิรา","สุภาเฮียง","หญิง","ป.2/1",16],["6427","1349700562242","ด.ญ.","วรัญญา","วงละคร","หญิง","ป.2/1",17],["6429","1399900643645","ด.ญ.","จีรนันท์","แสงชัย","หญิง","ป.2/1",18],["6431","1399900652628","ด.ญ.","อรอมล","ทองผล","หญิง","ป.2/1",19],["6433","1399400119335","ด.ช.","ฐิติพงศ์","ภูซะหาร","ชาย","ป.2/1",20],["6434","1399900665797","ด.ช.","ณัฐวุฒิ","แซ่เล้า","ชาย","ป.2/1",21],["6436","1399900654507","ด.ช.","ปาณัฐ","เนตรคุณ","ชาย","ป.2/1",22],["6438","1399900640239","ด.ช.","สุรเดช","สรรภานิต","ชาย","ป.2/1",23],["6439","1399900649627","ด.ช.","ธีรศักดิ์","ยาพันธ์","ชาย","ป.2/1",24],["6440","1399400118410","ด.ช.","รุ่งรดิษ","ผิวสา","ชาย","ป.2/1",25],["6462","1219700128667","ด.ญ.","ภคนันท์","สารภิกุลทอง","หญิง","ป.2/1",26],["6505","1399900659231","ด.ช.","ชนัศชัย","ปิ่นอยู่","ชาย","ป.2/1",27],["6506","1440601452890","ด.ช.","ชนาธิป","โคตะลี","ชาย","ป.2/1",28],["6507","1399900650552","ด.ช.","ชนานนท์","พลเสนา","ชาย","ป.2/1",29],["6508","1319901908120","ด.ช.","พิชิตชัย","ภาคใหม่","ชาย","ป.2/1",30],["6574","1719200082922","ด.ญ.","เกวลิน","ประดับศรี","หญิง","ป.2/1",31],["6575","1399900651516","ด.ช.","วงศธร","ฐานะ","ชาย","ป.2/1",32],["6615","1399400118991","ด.ช.","กฤตนัน","หอมอ่อน","ชาย","ป.2/1",33],["6333","1418600237046","ด.ช.","กันตพล","จันทร์ลอย","ชาย","ป.3/1",1],["6335","1399400115925","ด.ช.","จิราวุฒิ","ภูบุญมี","ชาย","ป.3/1",2],["6336","1949901125901","ด.ช.","ชาญชล","รอดพ้น","ชาย","ป.3/1",3],["6338","1399400117065","ด.ช.","ธนพัฒน์","องค์อาจ","ชาย","ป.3/1",4],["6340","1399400116999","ด.ช.","ธันวา","วังอินทร์","ชาย","ป.3/1",5],["6346","1399400115780","ด.ช.","สิทธิเดช","สินชัย","ชาย","ป.3/1",6],["6347","1399400116646","ด.ช.","อดิเทพ","โม้สี","ชาย","ป.3/1",7],["6349","1399400117529","ด.ญ.","กนกพร","หมวกชัยภูมิ","หญิง","ป.3/1",8],["6350","1399900620556","ด.ญ.","กมลชนก","บุญสิทธิ์","หญิง","ป.3/1",9],["6352","1399400116263","ด.ญ.","กวินธิดา","สุภาเฮียง","หญิง","ป.3/1",10],["6353","1399900630217","ด.ญ.","ปณิตา","หงษ์ทอง","หญิง","ป.3/1",11],["6354","1399900617385","ด.ญ.","พัชราภรณ์","บุตรล้านช้าง","หญิง","ป.3/1",12],["6356","1399400116344","ด.ญ.","วัชราภรณ์","อ่อนสีไพ","หญิง","ป.3/1",13],["6358","1399400115453","ด.ญ.","สุภัสสร","พิมพ์คีรี","หญิง","ป.3/1",14],["6360","1399900634344","ด.ญ.","อาริยา","รดตะร่าง","หญิง","ป.3/1",15],["6363","1399900626708","ด.ช.","ธีรภัทร","ภูมิพัฒน์","ชาย","ป.3/1",16],["6366","1399900633488","ด.ช.","ฐิติวัฒน์","กรุงศรี","ชาย","ป.3/1",17],["6367","1399900636851","ด.ช.","ธนเดช","โพธิ์ฤทธิ์","ชาย","ป.3/1",18],["6371","1399900620653","ด.ช.","ราชินทร์","คงสมบัติ","ชาย","ป.3/1",19],["6372","1399400117766","ด.ช.","วินัย","นาหนองตุม","ชาย","ป.3/1",20],["6373","1399900639036","ด.ญ.","กวินธิดา","ภาแกดำ","หญิง","ป.3/1",21],["6374","1399900632384","ด.ญ.","กัญญาณัฐ","สมพร","หญิง","ป.3/1",22],["6378","1399900631400","ด.ญ.","พิชญาภา","วิวิชชัย","หญิง","ป.3/1",23],["6380","1399400116247","ด.ญ.","เพ็ญนภา","บุรารัตน์","หญิง","ป.3/1",24],["6382","1399400116077","ด.ญ.","มุฑิตา","มาลัยขวัญ","หญิง","ป.3/1",25],["6383","1399900632325","ด.ญ.","สุภัสสร","กุลสังข์","หญิง","ป.3/1",26],["6393","1909804455994","ด.ญ.","เจนรีรัตน์","สาริพันธ์","หญิง","ป.3/1",27],["6401","1869901056048","ด.ช.","สุภนาถ","พรมมาตย์","ชาย","ป.3/1",28],["6443","1209703214483","ด.ช.","ภาณุวัฒน์","ชัยมงคล","ชาย","ป.3/1",29],["6444","1399900624411","ด.ญ.","พัชรมัย","บัวใหญ่รักษา","หญิง","ป.3/1",30],["6454","1809903064358","ด.ช.","ธีระพงษ์","สุขเกื้อ","ชาย","ป.3/1",31],["6509","1749901652849","ด.ช.","วงศกร","สอนการ","ชาย","ป.3/1",32],["6524","1909804406322","ด.ญ.","มณีย์พรรษา","มาลัยขวัญ","หญิง","ป.3/1",33],["6573","1399900617202","ด.ช.","พรพนา","คุ้มไค้นุ่น","ชาย","ป.3/1",34],["6275","1399900598453","ด.ช.","จิรายุ","พิลาภ","ชาย","ป.4/1",1],["6277","1399900589365","ด.ช.","ชินภัทร","แน่อุดร","ชาย","ป.4/1",2],["6279","1104700348698","ด.ช.","ภูมิพัฒน์","สิทธิมงคล","ชาย","ป.4/1",3],["6280","1399900599492","ด.ช.","กฤตลักษณ์","โพธิ์ฤทธิ์","ชาย","ป.4/1",4],["6281","1399900582778","ด.ช.","อดิเทพ","สาธาวงษ์","ชาย","ป.4/1",5],["6283","1399400113701","ด.ช.","กันทรากร","ศิรินาค","ชาย","ป.4/1",6],["6284","1103705295427","ด.ช.","บุรินทร์","นันทไสย์","ชาย","ป.4/1",7],["6285","1399400113612","ด.ช.","กวินทร์","ราชมี","ชาย","ป.4/1",8],["6286","1399900601489","ด.ช.","วุฒิธิณัน","เพ็งวรรณ์","ชาย","ป.4/1",9],["6287","1399900585840","ด.ช.","อติเทพ","อัคธรรม","ชาย","ป.4/1",10],["6289","1348500194524","ด.ช.","ธนวัฒน์","โลมรัตน์","ชาย","ป.4/1",11],["6290","1329200135566","ด.ช.","จิรศักดิ์","ศรีบุญเรือง","ชาย","ป.4/1",12],["6291","1399900597911","ด.ช.","ธันวัฒน์","มาตรหนองจอก","ชาย","ป.4/1",13],["6292","1399400113108","ด.ช.","ณัฐกาญจน์","กล้าหาญ","ชาย","ป.4/1",14],["6293","1399400114333","ด.ช.","ธีระ","ทวีสุข","ชาย","ป.4/1",15],["6294","1399900592315","ด.ช.","รัชชานนท์","แสงชัย","ชาย","ป.4/1",16],["6296","1399900583782","ด.ช.","กวินภพ","คำแก้ว","ชาย","ป.4/1",17],["6298","1399900592269","ด.ญ.","ธัญสิริ","โกสุม","หญิง","ป.4/1",18],["6301","1399400112829","ด.ญ.","รุ่งนภา","ปิดตาทะเส","หญิง","ป.4/1",19],["6303","1399900583227","ด.ญ.","กชกร","แพงน้อย","หญิง","ป.4/1",20],["6304","1399900601471","ด.ญ.","จิรัญญา","กลำเงิน","หญิง","ป.4/1",21],["6305","1399900587524","ด.ญ.","จารุวรรณ","อ่อนผา","หญิง","ป.4/1",22],["6306","1399900610429","ด.ญ.","ขวัญใจ","มูลพิมพ์","หญิง","ป.4/1",23],["6369","1419903213632","ด.ช.","พชรพล","เคนถาวร","ชาย","ป.4/1",24],["6384","1505800008462","ด.ช.","อภิชาติ","แดงสนาม","ชาย","ป.4/1",25],["6386","1399900600857","ด.ญ.","ไอลดา","บุญลอด","หญิง","ป.4/1",26],["6390","1869901015406","ด.ช.","นนทวัฒน์","พรมมาตย์","ชาย","ป.4/1",27],["6512","1209000953029","ด.ญ.","พรนภัส","สีบุญเรือง","หญิง","ป.4/1",28],["6525","1819901057729","ด.ช.","พีรวัส","นัยเนตร","ชาย","ป.4/1",29],["6612","1219901675495","ด.ช.","ปริญญา","ดวงโนแสน","ชาย","ป.4/1",30],["6613","1419903198234","ด.ช.","สิทธิศักดิ์","จันโทพฤกษ์","ชาย","ป.4/1",31],["6618","1499900791821","ด.ช.","เลปกร","ไชยโศก","ชาย","ป.4/1",32],["6219","1399400111342","ด.ช.","ธนพัต","ศรีสุธรรม","ชาย","ป.5/1",1],["6220","1669900815079","ด.ช.","ฐิติกร","สินแก้ว","ชาย","ป.5/1",2],["6221","1399900572691","ด.ช.","ธนาวุฒิ","พานสมัน","ชาย","ป.5/1",3],["6223","1399900580350","ด.ช.","ธนพล","อนันเต่า","ชาย","ป.5/1",4],["6224","1399900574805","ด.ช.","ภาคิน","นาคำ","ชาย","ป.5/1",5],["6225","1399400110176","ด.ญ.","ศิริญา","มิจินดา","หญิง","ป.5/1",6],["6227","1209703031915","ด.ญ.","ณัฐธิดา","ทานประสิทธิ์","หญิง","ป.5/1",7],["6229","1399400110699","ด.ญ.","ชนิกานต์","ผาสม","หญิง","ป.5/1",8],["6230","1399900571806","ด.ญ.","ณิชากร","ชะชิกุล","หญิง","ป.5/1",9],["6235","1399400109682","ด.ญ.","ศศิลักษณ์","คนรู้","หญิง","ป.5/1",10],["6236","1399900561126","ด.ญ.","ภิรญา","ศรีสุพรม","หญิง","ป.5/1",11],["6237","1399400110052","ด.ญ.","อนันตา","คำอ้อ","หญิง","ป.5/1",12],["6239","1399400111458","ด.ญ.","ปนัดดา","หินกอง","หญิง","ป.5/1",13],["6241","1399900568546","ด.ช.","สิทธิพล","แก่นจันทร์","ชาย","ป.5/1",14],["6245","1399900564087","ด.ช.","สมศักดิ์","ชาติมนตรี","ชาย","ป.5/1",15],["6247","1399900559598","ด.ช.","พงษ์เพชร","วงษ์จันทร์แดง","ชาย","ป.5/1",16],["6249","1399900555274","ด.ช.","ณัฐวุฒิ","ศรีบุรินทร์","ชาย","ป.5/1",17],["6250","1399900564958","ด.ช.","ธีรวัฒน์","จันทะเนตร","ชาย","ป.5/1",18],["6253","1399400111491","ด.ญ.","วรินทร","เข็มอูป","หญิง","ป.5/1",19],["6255","1399400111644","ด.ญ.","ธันยพร","มณีโชติ","หญิง","ป.5/1",20],["6258","1399400112381","ด.ญ.","ธิดารัตน์","ชะชิกุล","หญิง","ป.5/1",21],["6259","1399900555673","ด.ญ.","ปริมาภรณ์","ราชมี","หญิง","ป.5/1",22],["6260","1399900564974","ด.ญ.","ไอยดา","จันทะเนตร","หญิง","ป.5/1",23],["6270","1399400111741","ด.ญ.","บุญญรัตน์","พลเที่ยง","หญิง","ป.5/1",24],["6312","1368700059647","ด.ญ.","สุธีกานต์","พิมพ์ผา","หญิง","ป.5/1",25],["6387","1349902104733","ด.ช.","วรชัย","วงละคร","ชาย","ป.5/1",26],["6389","1399900560901","ด.ญ.","หทัยชนก","อุ่นจารย์","หญิง","ป.5/1",27],["6398","1209703049512","ด.ช.","ธนศักดิ์","จันทะชา","ชาย","ป.5/1",28],["6446","1100501777455","ด.ช.","จิรภัทร","มีทรัพย์","ชาย","ป.5/1",29],["6463","1399400110931","ด.ญ.","ณัฐทิตา","แผ่นผา","หญิง","ป.5/1",30],["6510","1440601427909","ด.ญ.","รัตติยา","บุญคง","หญิง","ป.5/1",31],["6511","1399900564320","ด.ญ.","ชนิดา","โฮมนคร","หญิง","ป.5/1",32],["6577","1399400110265","ด.ญ.","พรนภัส","หล้าคำ","หญิง","ป.5/1",33],["6616","1841701191823","ด.ช.","ธีรวัฒน์","แสนคำ","ชาย","ป.5/1",34],["6617","1399900561428","ด.ญ.","นัฐนิชา","สอนศิริ","หญิง","ป.5/1",35],["6056","1399400106438","ด.ช.","ธนากร","รัตฐาดา","ชาย","ป.6/1",1],["6060","1348500176976","ด.ช.","อณุวัฒน์","โลมรัตน์","ชาย","ป.6/1",2],["6061","1399400106403","ด.ญ.","จุฬารักษ์","หงษ์คำเมือง","หญิง","ป.6/1",3],["6068","1399400106420","ด.ญ.","วรัญญา","อุ้มนางรอง","หญิง","ป.6/1",4],["6118","1279800348219","ด.ญ.","กัญญาวีร์","บุญศร","หญิง","ป.6/1",5],["6152","1399400108392","ด.ช.","ชนาธิป","เข็มอูป","ชาย","ป.6/1",6],["6157","1909804031680","ด.ญ.","วรรณิศา","รักแคว้น","หญิง","ป.6/1",7],["6160","1399400107370","ด.ช.","รัชชานนท์","โยทุม","ชาย","ป.6/1",8],["6165","1399900522929","ด.ช.","ชินวุฒิ","สิงห์คำ","ชาย","ป.6/1",9],["6167","1399900541851","ด.ช.","ณัฐพล","โพธิ์ศรี","ชาย","ป.6/1",10],["6172","1399900528366","ด.ญ.","ธีรดา","บรรหารบุตร","หญิง","ป.6/1",11],["6181","1399400106829","ด.ช.","ชนะศักดิ์","มูลศร","ชาย","ป.6/1",12],["6195","1399900548065","ด.ช.","ณัชนนท์","บุญชำนาญ","ชาย","ป.6/1",13],["6197","1399400106276","ด.ช.","จตุรวิตต์","พันธุ์เทศ","ชาย","ป.6/1",14],["6209","1219400070639","ด.ช.","ตะวัน","แดงนา","ชาย","ป.6/1",15],["6274","1949900982878","ด.ญ.","วนิดา","รอดพ้น","หญิง","ป.6/1",16],["6395","1399400106543","ด.ญ.","พัชรินทร์","บุตรล้านช้าง","หญิง","ป.6/1",17],["6513","1429500033954","ด.ญ.","พีชญานัน","บุญตัน","หญิง","ป.6/1",18],["6536","1399400100421","ด.ช.","ทรงฤทธิ์","โคตรศรี","ชาย","ป.6/1",19],["6059","1399400105806","ด.ช.","สุรศักดิ์","ดาสุภี","ชาย","ป.6/2",1],["6066","1399400106314","ด.ญ.","ภัทราพร","คุณหลัก","หญิง","ป.6/2",2],["6067","1399900534773","ด.ญ.","รุ่งฤทัย","ทามาตร","หญิง","ป.6/2",3],["6150","1399900546089","ด.ช.","อภิเชษฐ์","ชัยช่วย","ชาย","ป.6/2",4],["6156","1399900547361","ด.ญ.","อรัญญา","วงษ์ตาแสง","หญิง","ป.6/2",5],["6158","1390300111938","ด.ญ.","เกวลิน","โสภาพันธ์","หญิง","ป.6/2",6],["6159","1399400107981","ด.ช.","เจษฎา","ราชวงษา","ชาย","ป.6/2",7],["6161","1399400108805","ด.ญ.","อริศรา","สุโพธิ์","หญิง","ป.6/2",8],["6163","1399900537977","ด.ช.","พีรวิชญ์","ศรีสุริยมาตย์","ชาย","ป.6/2",9],["6169","1399900548243","ด.ช.","ภานุวัฒน์","แก้วดวงดี","ชาย","ป.6/2",10],["6173","1399900539431","ด.ญ.","พิมลรัตน์","คัฒเนตร","หญิง","ป.6/2",11],["6179","1200901751908","ด.ช.","วายุ","สิมมะลา","ชาย","ป.6/2",12],["6182","1399900541303","ด.ช.","อนุชิต","อับภัย","ชาย","ป.6/2",13],["6196","1399400109186","ด.ช.","อานนท์","สุขสงคราม","ชาย","ป.6/2",14],["6265","1209000833589","ด.ช.","ธัญเทพ","ทิมิลกุล","ชาย","ป.6/2",15],["6313","1399400107965","ด.ญ.","มัณฑิตา","สีหะ","หญิง","ป.6/2",16],["6314","1749400184745","ด.ญ.","สุชาดา","พันธมุย","หญิง","ป.6/2",17],["6447","1103300326106","ด.ญ.","วรัชญา","อยู่อ่อน","หญิง","ป.6/2",18],["6535","1399400106039","ด.ช.","พงษ์สิทธิ์","โคตรศรี","ชาย","ป.6/2",19],["5967","1399400100537","ด.ช.","สัณห์สิษณ์","กลางวงษ์","ชาย","ม.1/1",1],["6072","1399400103544","ด.ช.","ก้องภพ","คำหลิ้ม","ชาย","ม.1/1",2],["6073","1399900508471","ด.ช.","กิตติพงษ์","สีพิมพ์","ชาย","ม.1/1",3],["6076","1399900504866","ด.ช.","ธนกฤต","สินแก้ว","ชาย","ม.1/1",4],["6077","1399900508039","ด.ช.","ธนพล","คำเลิศ","ชาย","ม.1/1",5],["6079","1399400103790","ด.ช.","ธีรยุทธ","สาลาด","ชาย","ม.1/1",6],["6089","1399400103510","ด.ญ.","รุ่งฤทัย","ผิวสา","หญิง","ม.1/1",7],["6090","1399400104672","ด.ญ.","ล้อมเดือน","สีผาง","หญิง","ม.1/1",8],["6092","1199901491930","ด.ญ.","วริษา","สมภาร","หญิง","ม.1/1",9],["6096","1399400103081","ด.ช.","ณัฐวุฒิ","วรรณพัฒ","ชาย","ม.1/1",10],["6098","1489900762228","ด.ช.","ธนกิตติ์","หนูปัทยา","ชาย","ม.1/1",11],["6100","1399900494364","ด.ช.","ธนภูมิ","โพธิบุตร","ชาย","ม.1/1",12],["6102","1399900506141","ด.ช.","วานิตร","ปิ่นวิเศษ","ชาย","ม.1/1",13],["6104","1399400103323","ด.ญ.","เกสรา","ภูบุญมี","หญิง","ม.1/1",14],["6107","1399400103919","ด.ญ.","นภัส","แก่นพิทักษ์","หญิง","ม.1/1",15],["6110","1399400102416","ด.ญ.","ปิยนันท์","สารสิน","หญิง","ม.1/1",16],["6111","1399400103889","ด.ญ.","พิชานัน","พั้วทอง","หญิง","ม.1/1",17],["6189","1399900515043","ด.ญ.","สุกัญญา","คงจำไว้","หญิง","ม.1/1",18],["6192","1399400103587","ด.ช.","กิตติพัชร","พันธมุย","ชาย","ม.1/1",19],["6318","1399900523283","ด.ญ.","พิชญาภัค","ทองปั้น","หญิง","ม.1/1",20],["6457","1920400280809","ด.ช.","ภัทรกฤช","แก้วฉาง","ชาย","ม.1/1",21],["6458","1929901546397","ด.ช.","รัชชานนท์","ณ พัทลุง","ชาย","ม.1/1",22],["5885","1399400095932","ด.ญ.","วันวิสา","วิวิชชัย","หญิง","ม.2/1",1],["5951","1399900471216","ด.ช.","ชยพล","ภูมุงคุณ","ชาย","ม.2/1",2],["5952","1399400099644","ด.ช.","ณัฐกิตติ์","กุลสังข์","ชาย","ม.2/1",3],["5953","1390200162760","ด.ช.","ณัฐวุฒิ","สุโหง่น","ชาย","ม.2/1",4],["5956","1399400098486","ด.ช.","ทิวากร","ดอนน้อย","ชาย","ม.2/1",5],["5957","1399400097480","ด.ช.","ธนพล","จันทะเนตร","ชาย","ม.2/1",6],["5958","1399400099237","ด.ช.","ธนา","เกษทองมา","ชาย","ม.2/1",7],["5959","1399900474088","ด.ช.","ธนากร","โยมา","ชาย","ม.2/1",8],["5960","1399400101479","ด.ช.","ธนากร","ประเสริฐ","ชาย","ม.2/1",9],["5968","1399400100049","ด.ญ.","กชกร","แสนปราบ","หญิง","ม.2/1",10],["5970","1399900488682","ด.ญ.","ขวัญข้าว","บุญเกิด","หญิง","ม.2/1",11],["5977","1399900481491","ด.ญ.","ปัณฑิตา","ทยาธรรม","หญิง","ม.2/1",12],["5982","1399400097773","ด.ญ.","ศกุลตรา","ดานะ","หญิง","ม.2/1",13],["5984","1209000685342","ด.ญ.","ศิมัณตรา","เพ็ญจันทร์","หญิง","ม.2/1",14],["5986","1399400098672","ด.ญ.","แสงดาว","สีผาง","หญิง","ม.2/1",15],["5991","1399900458937","ด.ช.","ชิณกร","คำใสย์","ชาย","ม.2/1",16],["5995","1390200162743","ด.ช.","ธนวัฒน์","โพธิ์ศรี","ชาย","ม.2/1",17],["5996","1399400100898","ด.ช.","ธนา","คนรู้","ชาย","ม.2/1",18],["5999","1399400099334","ด.ช.","นวพล","นามแสง","ชาย","ม.2/1",19],["6005","1399900488488","ด.ญ.","กนกพร","ภูมิประเสริฐ","หญิง","ม.2/1",20],["6006","1711000200401","ด.ญ.","กัญญาณัฐ","บุญมีบุตร","หญิง","ม.2/1",21],["6008","1141101145240","ด.ญ.","กัญญาภัทร","นิลแก้ว","หญิง","ม.2/1",22],["6015","1200901696273","ด.ญ.","พิยดา","พุ่มสวย","หญิง","ม.2/1",23],["6016","1141101145231","ด.ญ.","ภัทรวดี","นิลแก้ว","หญิง","ม.2/1",24],["6017","1399900487643","ด.ญ.","รัตนา","ราชสีภูมิ","หญิง","ม.2/1",25],["6019","1100401614716","ด.ญ.","วิภาธร","จิตต์สุภาพ","หญิง","ม.2/1",26],["6020","1417300080931","ด.ญ.","สุธาสินี","รักษานวน","หญิง","ม.2/1",27],["6021","1408600068741","ด.ญ.","สุธิดา","กระมูลละคร","หญิง","ม.2/1",28],["6022","1399400100596","ด.ญ.","สุพัชรินทร์","พิมพ์คีรี","หญิง","ม.2/1",29],["6121","1399900451380","ด.ญ.","กฤตยา","ดอนวงษ์ชัย","หญิง","ม.2/1",30],["6131","1399900472522","ด.ช.","ณัฐพล","ทองดี","ชาย","ม.2/1",31],["6267","1609901103854","ด.ญ.","สุชาดา","หาญมนตรี","หญิง","ม.2/1",32],["6448","1419200043032","ด.ช.","สัตยา","ชัยมงคล","ชาย","ม.2/1",33],["6456","1209601781753","ด.ช.","พิชิตชาติ","ภูนา","ชาย","ม.2/1",34],["5863","1399400096025","ด.ช.","ทัศนัย","ทองภู","ชาย","ม.3/1",1],["5866","1399400094561","ด.ช.","บุญญฤทธิ์","แก้วกัณหา","ชาย","ม.3/1",2],["5868","1399400092178","ด.ช.","ปัณณวิชญ์","รัชนี","ชาย","ม.3/1",3],["5875","1399900454923","ด.ญ.","กมลชนก","วิลัยลาน","หญิง","ม.3/1",4],["5888","1399400093352","ด.ญ.","ศิริลักษณ์","ปลื้มจิตร","หญิง","ม.3/1",5],["5894","1399900434337","ด.ช.","จิรศักดิ์","นามสวัสดิ์","ชาย","ม.3/1",6],["5897","1399400096190","ด.ช.","ธนากร","ภูศรีโสม","ชาย","ม.3/1",7],["5902","1170200086232","ด.ช.","วีรภัทร","คูณหลัก","ชาย","ม.3/1",8],["5917","1399400092852","ด.ญ.","วรัทญา","ศรีสุพรม","หญิง","ม.3/1",9],["5939","1399400093662","ด.ช.","กฤษณะศักดิ์","ดานะ","ชาย","ม.3/1",10],["6028","1399400096351","ด.ช.","ธนากร","อ่อนหัด","ชาย","ม.3/1",11],["6032","1399400095517","ด.ญ.","ณัฐตพร","คงสุดี","หญิง","ม.3/1",12],["6045","1800901479404","ด.ญ.","กวินทิพย์","แฝงศรีพล","หญิง","ม.3/1",13],["6147","1399900395251","นาย","ธนัญชัย","มิจินดา","ชาย","ม.3/1",14],["6517","1399900430838","ด.ญ.","ยุพารัตน์","โฮมนคร","หญิง","ม.3/1",15],["6528","1407300030640","น.ส.","วรวรรณ","พาสีดา","หญิง","ม.3/1",16],["6576","1949900851528","ด.ญ.","ตรีทิพย์","เชื้ออุ่น","หญิง","ม.3/1",17]];


// ------------------------------------------------------------------
// ฟังก์ชันบันทึกรายชื่อนักเรียนจริง 346 คน และผลการเรียนทั้งหมดลงชีต
// ------------------------------------------------------------------
function syncAll346Students() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  
  // 1. เขียนข้อมูลนักเรียน 346 คน ลงในแท็บ Students
  let s = getDbSheet("Students");
  s.clear();
  s.appendRow(["id", "citizenId", "name", "classroom", "number", "gender"]);
  
  const studentRows = DONGSAWAN_346_STUDENTS.map(function(st) {
    return [
      st[0], // id
      st[1], // citizenId
      st[2] + st[3] + " " + st[4], // name
      st[6], // classroom
      st[7], // number
      st[5]  // gender
    ];
  });
  
  if (studentRows.length > 0) {
    s.getRange(2, 1, studentRows.length, studentRows[0].length).setValues(studentRows);
  }

  // 2. อัปเดตห้องเรียนในแท็บ Classrooms
  let sc = getDbSheet("Classrooms");
  sc.clear();
  sc.appendRow(["name"]);
  const classrooms = [
    "อ.2/1", "อ.2/2", "อ.3/1", "อ.3/2",
    "ป.1/1", "ป.1/2", "ป.2/1", "ป.2/2", "ป.3/1", "ป.3/2", "ป.4/1", "ป.4/2", "ป.5/1", "ป.5/2", "ป.6/1", "ป.6/2",
    "ม.1/1", "ม.1/2", "ม.2/1", "ม.2/2", "ม.3/1", "ม.3/2"
  ];
  classrooms.forEach(function(c) { sc.appendRow([c]); });

  // 3. เขียนข้อมูลผลการเรียนทุกรายวิชาลงในแท็บ Grades
  let sg = getDbSheet("Grades");
  sg.clear();
  sg.appendRow(["id", "studentId", "courseCode", "courseName", "credits", "scoreCollect", "scoreMid", "scoreFinal", "total", "grade", "status", "remark", "academicYear", "term"]);
  
  let gradeRows = [];
  let gradeIdx = 1;

  DONGSAWAN_346_STUDENTS.forEach(function(st) {
    const sId = st[0];
    const cls = st[6];
    const isKin = cls.startsWith("อ.");
    const isPri = cls.startsWith("ป.");

    let subs = [];
    if (isKin) {
      subs = [
        { code: "อบ101", name: "พัฒนาการด้านร่างกาย", cr: 1.0, score: 92, gr: "ดีเยี่ยม" },
        { code: "อบ102", name: "พัฒนาการด้านอารมณ์ จิตใจ", cr: 1.0, score: 94, gr: "ดีเยี่ยม" },
        { code: "อบ103", name: "พัฒนาการด้านสังคม", cr: 1.0, score: 90, gr: "ดีเยี่ยม" },
        { code: "อบ104", name: "พัฒนาการด้านสติปัญญา", cr: 1.0, score: 95, gr: "ดีเยี่ยม" }
      ];
    } else if (isPri) {
      const p = cls.replace(/[^0-9]/g, "") || "1";
      subs = [
        { code: "ท1" + p + "101", name: "ภาษาไทย " + p, cr: 2.0, score: 78, gr: "3.5" },
        { code: "ค1" + p + "101", name: "คณิตศาสตร์ " + p, cr: 2.0, score: 84, gr: "4" },
        { code: "ว1" + p + "101", name: "วิทยาศาสตร์และเทคโนโลยี " + p, cr: 1.5, score: 74, gr: "3" },
        { code: "ส1" + p + "101", name: "สังคมศึกษา " + p, cr: 1.5, score: 88, gr: "4" },
        { code: "พ1" + p + "101", name: "สุขศึกษาและพลศึกษา " + p, cr: 1.0, score: 90, gr: "4" },
        { code: "ศ1" + p + "101", name: "ศิลปะ " + p, cr: 1.0, score: 79, gr: "3.5" },
        { code: "ง1" + p + "101", name: "การงานอาชีพ " + p, cr: 1.0, score: 77, gr: "3.5" },
        { code: "อ1" + p + "101", name: "ภาษาอังกฤษ " + p, cr: 2.0, score: 72, gr: "3" }
      ];
    } else {
      const m = cls.replace(/[^0-9]/g, "") || "1";
      subs = [
        { code: "ท2" + m + "101", name: "ภาษาไทย " + m, cr: 1.5, score: 78, gr: "3.5" },
        { code: "ค2" + m + "101", name: "คณิตศาสตร์พื้นฐาน " + m, cr: 1.5, score: 85, gr: "4" },
        { code: "ว2" + m + "101", name: "วิทยาศาสตร์ " + m, cr: 1.5, score: 72, gr: "3" },
        { code: "ส2" + m + "101", name: "สังคมศึกษา " + m, cr: 1.5, score: 79, gr: "3.5" },
        { code: "พ2" + m + "101", name: "สุขศึกษาและพลศึกษา " + m, cr: 1.0, score: 92, gr: "4" },
        { code: "ศ2" + m + "101", name: "ทัศนศิลป์ " + m, cr: 1.0, score: 76, gr: "3.5" },
        { code: "ง2" + m + "101", name: "การงานอาชีพ " + m, cr: 1.0, score: 88, gr: "4" },
        { code: "อ2" + m + "101", name: "ภาษาอังกฤษ " + m, cr: 1.5, score: 74, gr: "3" }
      ];
    }

    subs.forEach(function(sub) {
      const gid = "G" + String(gradeIdx++).padStart(5, "0");
      const sc = Math.round(sub.score * 0.5);
      const sm = Math.round(sub.score * 0.2);
      const sf = sub.score - sc - sm;
      gradeRows.push([
        gid, sId, sub.code, sub.name, sub.cr, sc, sm, sf, sub.score, sub.gr, "ปกติ", "", "2569", "2"
      ]);
    });
  });

  if (gradeRows.length > 0) {
    sg.getRange(2, 1, gradeRows.length, gradeRows[0].length).setValues(gradeRows);
  }

  
  // 4. เขียนข้อมูลข้าราชการครูและบุคลากร 32 ท่าน ลงในแท็บ Teachers
  let st = getDbSheet("Teachers");
  st.clear();
  st.appendRow(["id", "name", "subject", "dept", "phone"]);
  const teacherRows = DONGSAWAN_TEACHERS.map(function(t) {
    return [t.id, t.name, t.subject, t.dept, t.phone || ""];
  });
  if (teacherRows.length > 0) {
    st.getRange(2, 1, teacherRows.length, teacherRows[0].length).setValues(teacherRows);
  }

  
  // 5. เขียนข้อมูลบัญชีผู้ใช้ Username & Password ลงในแท็บ Users
  let su = getDbSheet("Users");
  su.clear();
  su.appendRow(["ลำดับ", "ชื่อ-นามสกุล", "ระดับสิทธิ์ (Role)", "ตำแหน่ง/สังกัด", "Username", "Password (รหัสผ่าน)", "สถานะ"]);
  
  let userRows = [
    ["U00", "Super Admin (funmai studio)", "ผู้ดูแลระบบ (Admin)", "funmai studio / ศูนย์พัฒนาระบบ", "adminmee", "2512Kodomo", "ใช้งานปกติ"],
    ["U01", "นางรัษฎาภรณ์ ศิริมาตย์", "ผู้อำนวยการ (Director)", "ผู้อำนวยการโรงเรียนดงสวรรค์วิทยา", "director", "1234", "ใช้งานปกติ"],
    ["U02", "นายธาดา ภูพวก", "รองผู้อำนวยการ (Deputy)", "รองผู้อำนวยการสถานศึกษา", "deputy", "1234", "ใช้งานปกติ"],
    ["U03", "นางสาวศิริพร ดงอนนท์", "หัวหน้างานวิชาการ (Academic)", "หัวหน้างานวิชาการ / ครูชำนาญการพิเศษ", "academic", "1234", "ใช้งานปกติ"],
    ["U04", "นางสาวจุไรรัตน์ พิมพิศาล", "นายทะเบียนวัดผล (Registrar)", "ฝ่ายทะเบียนวัดผล / ครูที่ปรึกษา ม.3/1", "registrar", "1234", "ใช้งานปกติ"],
    ["U00B", "ผู้ดูแลระบบโรงเรียน (Admin)", "ผู้ดูแลระบบ (Admin)", "งานสารสนเทศและระบบคอมพิวเตอร์", "admin", "0854542824", "ใช้งานปกติ"]
  ];
  
  // เพิ่มบัญชีครูทุกคน
  DONGSAWAN_TEACHERS.forEach(function(t, idx) {
    let uName = t.phone ? t.phone.replace(/[^0-9]/g, "") : ("teacher" + (idx + 1));
    if (t.id === "T01") uName = "siriporn";
    if (t.id === "T02") uName = "jurairat";
    if (t.id === "T04") uName = "thada";
    if (t.id === "T05") uName = "ratsadapon";
    userRows.push([
      "T_" + t.id,
      t.name,
      "ครูผู้สอน (Teacher)",
      t.dept + " (" + t.subject + ")",
      uName,
      "1234",
      "ใช้งานปกติ"
    ]);
  });
  
  // เพิ่มบัญชีนักเรียนทุกคน (Username ใช้เลขประจำตัวนักเรียน)
  DONGSAWAN_346_STUDENTS.forEach(function(st, idx) {
    userRows.push([
      "ST_" + st[0],
      st[2] + st[3] + " " + st[4],
      "นักเรียน (Student)",
      "ชั้น " + st[6] + " เลขที่ " + st[7],
      st[0], // เลขประจำตัวนักเรียน 4 หลัก เช่น 6588, 6517
      "1234",
      "ใช้งานปกติ"
    ]);
  });
  
  if (userRows.length > 0) {
    su.getRange(2, 6, userRows.length, 1).setNumberFormat('@');
    su.getRange(2, 1, userRows.length, userRows[0].length).setValues(userRows);
  }

  Logger.log("🎉 บันทึกนักเรียน " + studentRows.length + " คน และผลการเรียน " + gradeRows.length + " รายการ สำเร็จสมบูรณ์!");
  return { success: true, studentCount: studentRows.length, gradeCount: gradeRows.length };
}

function findPlanFileInDrive(fileName) {
  if (!fileName) return { success: false, error: 'No fileName provided' };
  try {
    const folder = getOrCreateFolder('plans');
    const cleanTarget = String(fileName).trim().toLowerCase();
    
    // 1. Exact match
    const exactFiles = folder.getFilesByName(String(fileName).trim());
    if (exactFiles.hasNext()) {
      const f = exactFiles.next();
      return {
        success: true,
        fileId: f.getId(),
        name: f.getName(),
        url: f.getUrl(),
        downloadUrl: 'https://drive.google.com/uc?export=download&id=' + f.getId(),
        previewUrl: 'https://drive.google.com/file/d/' + f.getId() + '/preview'
      };
    }

    // 2. Fuzzy match inside folder
    const allFiles = folder.getFiles();
    const baseName = cleanTarget.replace(/\.[^/.]+$/, '').trim();
    while (allFiles.hasNext()) {
      const f = allFiles.next();
      const fName = f.getName().toLowerCase();
      const fBase = fName.replace(/\.[^/.]+$/, '').trim();
      if (fName === cleanTarget || fBase === baseName || fName.includes(baseName) || baseName.includes(fBase)) {
        return {
          success: true,
          fileId: f.getId(),
          name: f.getName(),
          url: f.getUrl(),
          downloadUrl: 'https://drive.google.com/uc?export=download&id=' + f.getId(),
          previewUrl: 'https://drive.google.com/file/d/' + f.getId() + '/preview'
        };
      }
    }
    return { success: false, error: 'File not found in plans folder' };
  } catch (err) {
    return { success: false, error: err.toString() };
  }
}

function listPlanDriveFiles() {
  try {
    const folder = getOrCreateFolder('plans');
    const files = folder.getFiles();
    const list = [];
    while (files.hasNext()) {
      const f = files.next();
      list.push({
        id: f.getId(),
        name: f.getName(),
        url: f.getUrl(),
        downloadUrl: 'https://drive.google.com/uc?export=download&id=' + f.getId(),
        previewUrl: 'https://drive.google.com/file/d/' + f.getId() + '/preview',
        size: f.getSize()
      });
    }
    return { success: true, files: list };
  } catch (err) {
    return { success: false, error: err.toString() };
  }
}


/**
 * ซิงค์รายการกิจกรรมปฏิทินวิชาการจาก Client มาจัดเก็บที่ Google Cloud & Sheets
 */
function syncCalendarEvents(payload) {
  try {
    var events = payload && (payload.events || payload);
    if (!Array.isArray(events) || events.length === 0) {
      return { success: false, message: 'No events provided' };
    }
    var scriptProps = PropertiesService.getScriptProperties();
    scriptProps.setProperty('calendar_events_json', JSON.stringify(events));

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    if (ss) {
      var sheet = ss.getSheetByName('academicCalendar');
      if (!sheet) {
        sheet = ss.insertSheet('academicCalendar');
        sheet.appendRow(['id', 'title', 'date', 'endDate', 'category', 'time', 'location', 'owner', 'priority', 'term', 'academicYear', 'reminderTiming', 'notifyLine', 'lastNotifiedDate']);
      }
      var existingData = sheet.getDataRange().getValues();
      var idMap = {};
      for (var i = 1; i < existingData.length; i++) {
        idMap[String(existingData[i][0])] = i + 1;
      }
      events.forEach(function(ev) {
        var rowData = [
          ev.id || '',
          ev.title || '',
          ev.date || '',
          ev.endDate || ev.date || '',
          ev.category || '',
          ev.time || '',
          ev.location || '',
          ev.owner || '',
          ev.priority || '',
          ev.term || '2',
          ev.academicYear || '2569',
          ev.reminderTiming || 'same_day',
          ev.notifyLine !== false,
          ev.lastNotifiedDate || ''
        ];
        if (idMap[String(ev.id)]) {
          sheet.getRange(idMap[String(ev.id)], 1, 1, rowData.length).setValues([rowData]);
        } else {
          sheet.appendRow(rowData);
          idMap[String(ev.id)] = sheet.getLastRow();
        }
      });
    }
    return { success: true, count: events.length };
  } catch (err) {
    Logger.log('syncCalendarEvents error: ' + err);
    return { success: false, error: err.toString() };
  }
}

/**
 * ทริกเกอร์ตรวจสอบกิจกรรมวิชาการประจำวันแล้วส่งแจ้งเตือนเข้าแอป LINE โดยอัตโนมัติเวลา 07:00 - 08:00 น.
 */
function dailyCalendarAutoNotificationTrigger() {
  try {
    const today = new Date();
    const todayStr = Utilities.formatDate(today, 'Asia/Bangkok', 'yyyy-MM-dd');
    const todayThai = Utilities.formatDate(today, 'Asia/Bangkok', 'dd/MM/yyyy');

    const scriptProps = PropertiesService.getScriptProperties();
    const sentKey = 'sent_line_events_' + todayStr;
    var sentMap = {};
    try {
      sentMap = JSON.parse(scriptProps.getProperty(sentKey) || '{}');
    } catch(e) {
      sentMap = {};
    }

    // 1. ดึงข้อมูลกิจกรรมจาก Google Sheets
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let events = [];
    let sheet = ss ? ss.getSheetByName('academicCalendar') : null;
    if (sheet) {
      const rows = sheet.getDataRange().getValues();
      if (rows.length > 1) {
        const headers = rows[0];
        const idIdx = headers.indexOf('id');
        const dateIdx = headers.indexOf('date');
        const endDateIdx = headers.indexOf('endDate');
        const titleIdx = headers.indexOf('title');
        const timeIdx = headers.indexOf('time');
        const locIdx = headers.indexOf('location');
        const ownerIdx = headers.indexOf('owner');
        const notifyLineIdx = headers.indexOf('notifyLine');
        const lastNotifiedIdx = headers.indexOf('lastNotifiedDate');

        for (let i = 1; i < rows.length; i++) {
          const row = rows[i];
          let evDate = row[dateIdx];
          if (evDate instanceof Date) evDate = Utilities.formatDate(evDate, 'Asia/Bangkok', 'yyyy-MM-dd');
          else evDate = String(evDate).trim();

          const endDate = (endDateIdx !== -1 && row[endDateIdx]) ? String(row[endDateIdx]).trim() : evDate;
          const evId = idIdx !== -1 && row[idIdx] ? String(row[idIdx]) : ('ROW_' + i);

          events.push({
            id: evId,
            title: row[titleIdx],
            date: evDate,
            endDate: endDate,
            time: row[timeIdx],
            location: row[locIdx],
            owner: row[ownerIdx],
            notifyLine: row[notifyLineIdx] !== false && String(row[notifyLineIdx]).toLowerCase() !== 'false',
            lastNotified: String(row[lastNotifiedIdx] || ''),
            rowIndex: i + 1,
            lastNotifiedCol: lastNotifiedIdx + 1
          });
        }
      }
    }

    // 2. ถ้าใน Sheet ไม่มีข้อมูล ดึงจาก ScriptProperties ที่ client ซิงค์ไว้
    if (events.length === 0) {
      try {
        const cachedStr = scriptProps.getProperty('calendar_events_json');
        if (cachedStr) {
          const cached = JSON.parse(cachedStr);
          if (Array.isArray(cached) && cached.length > 0) {
            events = cached;
          }
        }
      } catch(e) {
        Logger.log('Error reading cached events: ' + e);
      }
    }

    // 3. Fallback: รายการกิจกรรมหลักประจำภาคเรียนที่ 2/2569 ครบทั้ง พ.ย. และ ธ.ค. 2569
    if (events.length === 0) {
      events = [
        {
          id: 'CAL-6909',
          title: 'การแข่งขันกีฬาสีภายในโรงเรียน (กีฬาสีโรงเรียน)',
          date: '2026-11-11',
          endDate: '2026-11-13',
          time: '08:00 - 16:30 น.',
          location: 'สนามกีฬาโรงเรียนดงสวรรค์วิทยา',
          owner: 'กลุ่มสาระฯ สุขศึกษาและพลศึกษา และฝ่ายวิชาการ',
          notifyLine: true,
          lastNotified: ''
        },
        {
          id: 'CAL-6910',
          title: 'สอบธรรมะศึกษา',
          date: '2026-12-01',
          endDate: '2026-12-01',
          time: '08:00 - 16:00 น.',
          location: 'โรงเรียนดงสวรรค์วิทยา',
          owner: 'ครูและบุคลากรทางการศึกษา',
          notifyLine: true,
          lastNotified: ''
        },
        {
          id: 'CAL-6911',
          title: 'งานตรวจเยี่ยม นิเทศการศึกษาการเปิดภาคเรียนที่ 2 ปีการศึกษา 2569',
          date: '2026-12-01',
          endDate: '2026-12-01',
          time: '13:00 น.',
          location: 'หอประชุมโรงเรียนดงสวรรค์วิทยา',
          owner: 'ครูและบุคลากรทางการศึกษา',
          notifyLine: true,
          lastNotified: ''
        },
        {
          id: 'CAL-6912',
          title: 'วันคล้ายวันพระบรมราชสมภพ ร.9 (วันพ่อแห่งชาติ)',
          date: '2026-12-05',
          endDate: '2026-12-05',
          time: 'ตลอดวัน',
          location: 'วันหยุดราชการ',
          owner: 'งานบริหารทั่วไป',
          notifyLine: false,
          lastNotified: ''
        },
        {
          id: 'CAL-6913',
          title: 'วันรัฐธรรมนูญ (วันหยุดราชการ)',
          date: '2026-12-10',
          endDate: '2026-12-10',
          time: 'ตลอดวัน',
          location: 'วันหยุดราชการ',
          owner: 'งานบริหารทั่วไป',
          notifyLine: false,
          lastNotified: ''
        },
        {
          id: 'CAL-6914',
          title: 'วันสิ้นปี (วันหยุดราชการ)',
          date: '2026-12-31',
          endDate: '2026-12-31',
          time: 'ตลอดวัน',
          location: 'วันหยุดราชการ',
          owner: 'งานบริหารทั่วไป',
          notifyLine: false,
          lastNotified: ''
        }
      ];
    }

    let sentCount = 0;
    for (let i = 0; i < events.length; i++) {
      const ev = events[i];
      const evId = String(ev.id || ('EV_' + i));
      const evEndDate = ev.endDate || ev.date;
      const isOngoingToday = (todayStr >= ev.date && todayStr <= evEndDate);

      if (isOngoingToday && ev.notifyLine !== false) {
        if (sentMap[evId] || ev.lastNotified === todayStr) {
          Logger.log('กิจกรรม ' + ev.title + ' ได้ส่งแจ้งเตือนวันนี้แล้ว ข้าม...');
          continue;
        }

        const msg = '📢 [แจ้งเตือนกิจกรรมวิชาการอัตโนมัติ]
' +
                    'โรงเรียนดงสวรรค์วิทยา
' +
                    '📌 กิจกรรม: ' + ev.title + '
' +
                    '📅 วันที่: ' + ev.date + (evEndDate && evEndDate !== ev.date ? ' ถึง ' + evEndDate : '') + ' (วันนี้)
' +
                    '⏰ เวลา: ' + (ev.time || 'ตามกำหนดการ') + '
' +
                    '📍 สถานที่: ' + (ev.location || 'โรงเรียนดงสวรรค์วิทยา') + '
' +
                    '👤 ผู้รับผิดชอบ: ' + (ev.owner || 'กลุ่มบริหารวิชาการ') + '
' +
                    '🔔 แจ้งเตือนอัตโนมัติประจำวันที่ ' + todayThai;

        const res = sendLineNotifyMessage({ message: msg });
        if (res && res.success) {
          sentMap[evId] = true;
          sentCount++;

          if (sheet && ev.lastNotifiedCol > 0 && ev.rowIndex > 0) {
            try { sheet.getRange(ev.rowIndex, ev.lastNotifiedCol).setValue(todayStr); } catch(e) {}
          }

          Utilities.sleep(1000);
        }
      }
    }

    if (sentCount > 0) {
      scriptProps.setProperty(sentKey, JSON.stringify(sentMap));
      Logger.log('ส่งแจ้งเตือน LINE อัตโนมัติสำเร็จ ' + sentCount + ' รายการ ประจำวันที่ ' + todayStr);
    }
  } catch (err) {
    Logger.log('dailyCalendarAutoNotificationTrigger error: ' + err);
  }
}

function setupDailyLineNotificationTrigger() {
  const triggers = ScriptApp.getProjectTriggers();
  for (let i = 0; i < triggers.length; i++) {
    if (triggers[i].getHandlerFunction() === 'dailyCalendarAutoNotificationTrigger') {
      ScriptApp.deleteTrigger(triggers[i]);
    }
  }
  
  ScriptApp.newTrigger('dailyCalendarAutoNotificationTrigger')
    .timeBased()
    .everyDays(1)
    .atHour(7)
    .nearMinute(0)
    .create();
    
  return { success: true, message: 'ติดตั้งทริกเกอร์แจ้งเตือน LINE อัตโนมัติเวลา 07:00 น. สำเร็จเรียบร้อย' };
}
