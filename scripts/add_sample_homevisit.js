// scripts/add_sample_homevisit.js
const fs = require('fs');

let content = fs.readFileSync('index.html', 'utf8');

const sampleStr = `      // 6. Online Home Visits (OBEC Form 4 Pages)
      homeVisits: [
        {
          id: 'HV6701',
          schoolName: 'โรงเรียนดงสวรรค์วิทยา',
          spArea: 'สำนักงานเขตพื้นที่การศึกษามัธยมศึกษาขอนแก่น (สพม.ขอนแก่น)',
          studentId: 'S67001',
          title: 'ด.ช.',
          firstName: 'ธนภัทร',
          lastName: 'วงศ์ษา',
          name: 'ด.ช.ธนภัทร วงศ์ษา',
          number: 1,
          class: 'ม.1/1',
          citizenId: '1399900123451',
          photoStudentUrl: '',
          visitDate: '2026-05-15',
          noParent: false,
          parentName: 'นายสมศักดิ์ วงศ์ษา',
          parentPhone: '089-1234567',
          parentRelation: 'บิดา',
          parentJob: 'เกษตรกรรม (ทำนา/ทำไร่)',
          parentEdu: 'ประถมศึกษาปีที่ 6',
          parentCitizenId: '3399900123451',
          noParentCitizenId: false,
          welfareCard: true,
          memberCount: 4,
          householdMembers: [
            { no: 1, relation: 'บิดา', age: 45, disability: '-', incomeSalary: 0, incomeAgri: 6000, incomeBiz: 0, incomeGov: 0, incomeOther: 0, total: 6000 },
            { no: 2, relation: 'มารดา', age: 42, disability: '-', incomeSalary: 0, incomeAgri: 4000, incomeBiz: 0, incomeGov: 0, incomeOther: 0, total: 4000 },
            { no: 3, relation: 'นักเรียน (ตัวนักเรียน)', age: 13, disability: '-', incomeSalary: 0, incomeAgri: 0, incomeBiz: 0, incomeGov: 0, incomeOther: 0, total: 0 },
            { no: 4, relation: 'น้องสาว', age: 9, disability: '-', incomeSalary: 0, incomeAgri: 0, incomeBiz: 0, incomeGov: 0, incomeOther: 0, total: 0 }
          ],
          totalIncome: 10000,
          incomePerPerson: 2500,
          burden_disabled: false,
          burden_elderly: false,
          burden_singleParent: false,
          burden_unemployed: false,
          housingType: 'own',
          cond_dilapidated: false,
          cond_noToilet: false,
          veh_car: false,
          veh_pickup: false,
          veh_tractor: true,
          land_less1Rai: false,
          land_noLand: true,
          familyTogetherHours: '4',
          custodyWhenAway: 'ญาติ',
          rel_father: 'สนิทสนม',
          rel_mother: 'สนิทสนม',
          rel_brother: 'ไม่มี',
          rel_sister: 'สนิทสนม',
          rel_grand: 'สนิทสนม',
          rel_relative: 'เฉยๆ',
          rel_other: 'ไม่มี',
          incomePerPersonText: '2500',
          allowanceFrom: 'บิดามารดา',
          studentJob: 'ไม่มี',
          studentIncomeDaily: '0',
          dailySchoolMoney: '50',
          help_study: true,
          help_behavior: false,
          help_economy: true,
          help_other: false,
          welfare_elderly: false,
          welfare_disability: false,
          welfare_other: false,
          parentConcern: 'อยากให้นักเรียนตั้งใจเรียน มีระเบียบวินัย และสำเร็จการศึกษาตามเกณฑ์',
          risk_weak: false,
          risk_chronic: false,
          risk_malnutrition: false,
          risk_severe: false,
          risk_lowFitness: false,
          safe_divorced: false,
          safe_slum: false,
          safe_illness: false,
          safe_drug: false,
          safe_gambling: false,
          safe_conflict: false,
          safe_noCare: false,
          safe_violence: false,
          safe_abused: false,
          safe_sexual: false,
          safe_selfGamble: false,
          commuteDist: '3.5',
          commuteHr: '0',
          commuteMin: '15',
          commuteMethod: 'รถจักรยานยนต์',
          chore_house: true,
          chore_care: false,
          chore_trade: false,
          chore_outside: false,
          chore_farm: true,
          chore_other: false,
          hobby_tv: true,
          hobby_mall: false,
          hobby_read: true,
          hobby_friends: true,
          hobby_motorcycle: false,
          hobby_game: false,
          hobby_park: false,
          hobby_snooker: false,
          hobby_other: false,
          drug_friends: false,
          drug_family: false,
          drug_env: false,
          drug_current: false,
          drug_smokeAlcohol: false,
          vio_quarrel: false,
          vio_bully: false,
          vio_frequent: false,
          vio_harmOther: false,
          vio_harmSelf: false,
          sex_prostituteGroup: false,
          sex_longMedia: false,
          sex_pregnant: false,
          sex_sell: false,
          sex_obsessed: false,
          sex_promiscuous: false,
          game_over1Hr: false,
          game_lackCreativity: false,
          game_isolate: false,
          game_spending: false,
          game_group: false,
          game_nearShop: false,
          game_over2Hr: false,
          game_obsessed: false,
          game_steal: false,
          netAccess: 'can',
          dev_inClass: false,
          dev_chat1Hr: false,
          dev_inClass23: false,
          dev_chat2Hr: false,
          informant: 'บิดา',
          parentSignName: 'นายสมศักดิ์ วงศ์ษา',
          photoCategory: 'บ้านที่อาศัยอยู่กับพ่อแม่',
          photoHouseUrl: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=600&q=80',
          photoFamilyUrl: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=600&q=80',
          teacherCertName: 'นายอรรถพล ฉาไธสง',
          teacherCertPosition: 'ครูประจำชั้น ม.1/1'
        }
      ],`;

const target = `      // 6. Online Home Visits (OBEC Form)
      homeVisits: [],`;

if (content.includes(target)) {
  content = content.replace(target, sampleStr);
  fs.writeFileSync('index.html', content, 'utf8');
  console.log('Added sample OBEC Home Visit data to index.html: OK');

  const syncTargets = [
    'public/index.html',
    'เปิดระบบทันที_Double_Click.html',
    'google-apps-script/Index.html'
  ];

  syncTargets.forEach(t => {
    if (fs.existsSync(t)) {
      fs.writeFileSync(t, content, 'utf8');
      console.log('   ✓ Synced to: ' + t);
    }
  });
} else {
  console.log('Target not found or already updated');
}
