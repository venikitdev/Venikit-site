export const THEMES = [
  { id: 'auto',   name: '자동', pro: false },
  { id: 'light',  name: '라이트', pro: false },
  { id: 'dark',   name: '다크', pro: false },
  { id: 'sakura', name: '벚꽃', pro: true },
  { id: 'forest', name: '숲', pro: true },
  { id: 'ocean',  name: '심해', pro: true },
  { id: 'retro',  name: '레트로', pro: true },
];

// 결제 연동 지점. 출시 시 웹은 결제대행사 + 서버 검증, 앱은 스토어 인앱결제(비소모성)로 교체.
// 클라이언트 값만으로 잠금을 해제하지 않도록 기본값은 '미보유'.
export const store = {
  available: false,
  async owns(_themeId) { return false; },
  async purchase(_themeId) { throw new Error('결제 준비 중'); },
  async restore() { return []; },
};
