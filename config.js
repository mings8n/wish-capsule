window.SITE_CONFIG = {
  // 타임캡슐이 열리는 시각 (한국 시간). 바꾸면 firestore.rules의 openAt()도 똑같이 바꿔야 해요.
  openAt: '2027-12-31T00:00:00+09:00',

  // 타임캡슐 묻기와 수정이 끝나는 시각 (2026년 12월 31일 밤 12시). 바꾸면 firestore.rules의 sealAt()도 똑같이 바꿔야 해요.
  sealAt: '2027-01-01T00:00:00+09:00',

  // 등불을 받는 중이면 true, 마감이면 false. 바꾸면 firestore.rules의 lanternsOpen()도 똑같이 바꿔야 해요.
  lanternsOpen: false,

  // 한 사람당 날릴 수 있는 등불 수. 바꾸면 firestore.rules의 lanternLimit()도 똑같이 바꿔야 해요.
  lanternLimit: 3,

  // Firebase 콘솔 > 프로젝트 설정 > 내 앱(웹)에 나오는 값을 붙여넣으세요.
  // 이 값들은 공개되어도 되는 값이고, 실제 보호는 firestore.rules가 해요.
  firebase: {
    apiKey: 'AIzaSyAa09NP0PqtEivdm_RUdUfRq0-2qKmM6RQ',
    authDomain: 'wish-capsule-95225.firebaseapp.com',
    projectId: 'wish-capsule-95225',
    appId: '1:522564050351:web:87d847c712f843ccff235a'
  }
};
