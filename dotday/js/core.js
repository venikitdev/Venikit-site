// 순수 로직 (DOM/저장소 의존 없음)
export const DEFAULT_CATEGORIES = [
  { id: 'move',  icon: '🏃', name: '운동', color: '#ff6b4a' },
  { id: 'food',  icon: '🥗', name: '식단', color: '#43b581' },
  { id: 'plant', icon: '🪴', name: '식물', color: '#2f9e9e' },
  { id: 'study', icon: '📚', name: '공부', color: '#4c7ef3' },
  { id: 'life',  icon: '🌙', name: '생활', color: '#9b6ef3' },
  { id: 'look',  icon: '👀', name: '관찰', color: '#e0a100' },
];

const g = (cat, icon, name, target = null, unit = '') => ({ cat, icon, name, target, unit, type: target ? 'number' : 'check' });
export const PERSONAS = [
  { id: 'work', icon: '💼', name: '직장인', goals: [g('life','💧','물',6,'잔'), g('move','🚶','걷기',6000,'보'), g('life','🧘','스트레칭'), g('food','☕','커피 절제'), g('life','📝','오늘 한 줄')] },
  { id: 'student', icon: '🎒', name: '학생', goals: [g('study','📖','독서',10,'쪽'), g('study','⏱️','집중',50,'분'), g('study','🔤','단어',20,'개'), g('life','🛌','12시 전 취침'), g('move','🤸','스트레칭')] },
  { id: 'fit', icon: '💪', name: '운동', goals: [g('move','🏋️','스쿼트',30,'회'), g('move','🏃','러닝',2,'km'), g('move','🧱','플랭크',60,'초'), g('look','⚖️','체중 기록'), g('life','💧','물',8,'잔')] },
  { id: 'food', icon: '🍱', name: '식단', goals: [g('food','🥦','채소 먹기'), g('food','📸','식사 사진'), g('food','🥚','단백질 챙기기'), g('food','🍬','단 음료 쉬기'), g('life','💧','물',8,'잔')] },
  { id: 'plant', icon: '🪴', name: '반려식물', goals: [g('plant','👀','잎 살피기'), g('plant','🚿','흙 확인'), g('plant','📸','성장 사진'), g('plant','📏','키 재기'), g('plant','🌬️','환기')] },
  { id: 'min', icon: '⚪', name: '미니멀', goals: [g('life','🎯','핵심 1개'), g('life','🧹','5분 정리'), g('life','📵','폰 없는 30분'), g('life','🌤️','햇빛 보기'), g('look','✨','발견 하나')] },
];

export function recommend(personaId, existingNames = [], count = 3, rand = Math.random) {
  const p = PERSONAS.find(x => x.id === personaId) || PERSONAS[0];
  const pool = p.goals.filter(x => !existingNames.includes(x.name));
  for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
  return pool.slice(0, count);
}

const pad = n => String(n).padStart(2, '0');
export const dateKey = (d = new Date()) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
export const parseKey = k => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d, 12); };
export const addDays = (k, n) => { const d = parseKey(k); d.setDate(d.getDate() + n); return dateKey(d); };
export const weekday = k => parseKey(k).getDay();

export function dayTotal(habit, logs, key) {
  let n = 0;
  for (const l of logs) if (l.habitId === habit.id && l.date === key) n += habit.type === 'number' ? (l.value || 0) : 1;
  return n;
}

export function doneDays(habit, logs) {
  const sum = new Map();
  for (const l of logs) if (l.habitId === habit.id) sum.set(l.date, (sum.get(l.date) || 0) + (habit.type === 'number' ? (l.value || 0) : 1));
  const need = habit.type === 'number' ? habit.target : 1;
  return new Set([...sum].filter(([, v]) => v >= need - 1e-9).map(([k]) => k));
}

// 쉬는 요일은 스트릭을 끊지 않음. 오늘은 아직 못 했어도 유지.
export function streak(done, days, today) {
  if (!done.size || !days.length) return { current: 0, best: 0 };
  const start = [...done].sort()[0];
  let run = 0, best = 0;
  for (let k = start; k <= today; k = addDays(k, 1)) {
    if (done.has(k)) run++;
    else if (k !== today && days.includes(weekday(k))) run = 0;
    if (run > best) best = run;
  }
  return { current: run, best };
}

const ALL_DAYS = [0, 1, 2, 3, 4, 5, 6];
export const recordStreak = (logs, today) => streak(new Set(logs.map(l => l.date)), ALL_DAYS, today);

export function badges(logs, habits, today) {
  const dates = [...new Set(logs.map(l => l.date).filter(d => d <= today))].sort();
  const past = logs.filter(l => l.date <= today);
  const best = recordStreak(past, today).best;
  const photos = past.filter(l => l.photoId).length;
  const cats = new Map();
  for (const l of past) { if (!cats.has(l.date)) cats.set(l.date, new Set()); cats.get(l.date).add(l.cat); }
  const maxCats = Math.max(0, ...[...cats.values()].map(s => s.size));
  const comeback = dates.some((d, i) => i && addDays(dates[i - 1], 4) <= d);
  const goalBest = Math.max(0, ...habits.map(h => streak(doneDays(h, past), h.days, today).best));
  const mk = (id, icon, name, have, need) => ({ id, icon, name, have: Math.min(have, need), need, earned: have >= need });
  return [
    mk('first', '🌱', '첫 점', past.length, 1),
    mk('s3', '🔥', '3일 연속', best, 3),
    mk('s7', '⚡', '7일 연속', best, 7),
    mk('s30', '🌕', '30일 연속', best, 30),
    mk('s100', '👑', '100일 연속', best, 100),
    mk('g14', '🎯', '목표 14연속', goalBest, 14),
    mk('n10', '🔟', '점 10개', past.length, 10),
    mk('n100', '💯', '점 100개', past.length, 100),
    mk('n500', '🌌', '점 500개', past.length, 500),
    mk('p10', '📷', '사진 10장', photos, 10),
    mk('mix', '🎨', '하루 3색', maxCats, 3),
    mk('back', '🪃', '다시 시작', comeback ? 1 : 0, 1),
  ];
}

export function monthGrid(year, month) { // month: 0~11
  const first = new Date(year, month, 1, 12).getDay();
  const last = new Date(year, month + 1, 0, 12).getDate();
  return [...Array(first).fill(null), ...Array.from({ length: last }, (_, i) => dateKey(new Date(year, month, i + 1, 12)))];
}

// ---- 백업 파일 검증 (외부 파일은 신뢰하지 않음) ----
const isId = s => typeof s === 'string' && /^[\w-]{1,64}$/.test(s);
const str = (s, n) => (typeof s === 'string' ? s.slice(0, n) : '');
const isDate = s => typeof s === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(s) && dateKey(parseKey(s)) === s;
const num = v => (typeof v === 'number' && Number.isFinite(v) ? v : null);

export function parseBackup(text) {
  let d;
  try { d = JSON.parse(text); } catch { throw new Error('파일 형식 오류'); }
  if (!d || d.app !== 'dotday' || d.version !== 1) throw new Error('DotDay 백업이 아님');
  for (const k of ['habits', 'logs', 'categories', 'photos']) if (!Array.isArray(d[k])) throw new Error('손상된 백업');
  const need = (ok) => { if (!ok) throw new Error('손상된 백업'); };
  return {
    categories: d.categories.map(c => { need(c && isId(c.id) && /^#[0-9a-f]{6}$/i.test(c.color));
      return { id: c.id, icon: str(c.icon, 8), name: str(c.name, 20), color: c.color }; }),
    habits: d.habits.map(h => { need(h && isId(h.id) && isId(h.cat));
      const target = num(h.target), type = h.type === 'number' && target > 0 ? 'number' : 'check';
      return { id: h.id, cat: h.cat, icon: str(h.icon, 8), name: str(h.name, 30), type, target: type === 'number' ? target : null,
        unit: str(h.unit, 8), days: Array.isArray(h.days) ? ALL_DAYS.filter(x => h.days.includes(x)) : ALL_DAYS,
        createdAt: num(h.createdAt) || 0, archived: !!h.archived }; }),
    logs: d.logs.map(l => { need(l && isId(l.id) && isId(l.cat) && isDate(l.date));
      return { id: l.id, habitId: isId(l.habitId) ? l.habitId : null, cat: l.cat, date: l.date, ts: num(l.ts) || 0,
        value: num(l.value), memo: str(l.memo, 140), photoId: isId(l.photoId) ? l.photoId : null }; }),
    photos: d.photos.map(p => { need(p && isId(p.id) && typeof p.data === 'string' && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(p.data));
      return { id: p.id, data: p.data }; }),
  };
}
