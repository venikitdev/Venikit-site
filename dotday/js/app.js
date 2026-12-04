import * as C from './core.js';
import * as db from './db.js';
import { THEMES, store } from './themes.js';

const S = { habits: [], logs: [], categories: [], view: 'today', mode: 'cal', month: new Date(), day: C.dateKey(), filter: null, theme: 'auto', persona: 'work', today: C.dateKey() };
const $ = s => document.querySelector(s);
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2, 10));

function h(tag, props = {}, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
    else if (k === 'style') el.style.cssText = v;
    else if (k in el && k !== 'list') el[k] = v;
    else el.setAttribute(k, v);
  }
  el.append(...kids.flat().filter(x => x != null && x !== false));
  return el;
}
const cat = id => S.categories.find(c => c.id === id) || { icon: '•', name: '', color: '#888888' };
const active = () => S.habits.filter(x => !x.archived).sort((a, b) => a.createdAt - b.createdAt);
const label = k => { const d = C.parseKey(k); return `${d.getMonth() + 1}.${d.getDate()} ${'일월화수목금토'[d.getDay()]}`; };

let toastTimer, toastEl;
function toast(msg, action) {
  const t = (toastEl ||= $('#toast'));
  ($('#sheet').open ? $('#sheet') : document.body).append(t); // 모달 위에도 보이게
  t.replaceChildren(msg, ...(action ? [h('button', { onclick: () => { t.hidden = true; action[1](); } }, action[0])] : []));
  t.hidden = false; clearTimeout(toastTimer); toastTimer = setTimeout(() => (t.hidden = true), 3500);
}

async function load() {
  [S.habits, S.logs, S.categories] = await Promise.all(['habits', 'logs', 'categories'].map(db.all));
  if (!S.categories.length) { await db.write(C.DEFAULT_CATEGORIES.map(c => ['categories', 'put', c])); S.categories = [...C.DEFAULT_CATEGORIES]; }
  const order = C.DEFAULT_CATEGORIES.map(c => c.id);
  const rank = c => (order.indexOf(c.id) + 1) || 99;
  S.categories.sort((a, b) => rank(a) - rank(b));
}

async function addLog(entry, photo) {
  const before = C.badges(S.logs, S.habits, C.dateKey()).filter(b => b.earned).map(b => b.id);
  const log = { id: uid(), habitId: null, value: null, memo: '', photoId: null, ts: Date.now(), ...entry };
  const ops = [];
  if (photo) { log.photoId = uid(); ops.push(['photos', 'put', { id: log.photoId, data: photo }]); }
  ops.push(['logs', 'put', log]);
  await db.write(ops); S.logs.push(log); render();
  const got = C.badges(S.logs, S.habits, C.dateKey()).find(b => b.earned && !before.includes(b.id));
  if (got) toast(`${got.icon} ${got.name}`);
  else toast('●', ['↩', () => removeLog(log)]);
}
async function removeLog(log) {
  await db.write([['logs', 'delete', log.id], ...(log.photoId ? [['photos', 'delete', log.photoId]] : [])]);
  S.logs = S.logs.filter(l => l.id !== log.id); render();
}

// ---------- 시트 ----------
function sheet(...content) {
  const d = $('#sheet');
  d.replaceChildren(h('div', { className: 'grab' }), h('button', { className: 'x', type: 'button', 'aria-label': '닫기', onclick: () => d.close() }, '✕'), ...content);
  if (!d.open) d.showModal();
}
const close = () => $('#sheet').close();
const guard = fn => async (...a) => { try { await fn(...a); } catch (e) { console.error(e); toast(e?.name === 'QuotaExceededError' ? '저장 공간 부족' : (e?.message || '오류')); } };

function chips(items, selected, onpick) {
  const box = h('div', { className: 'chips' });
  const draw = sel => box.replaceChildren(...items.map(([v, text]) => h('button', { type: 'button', className: v === sel ? 'chip on' : 'chip', 'aria-pressed': String(v === sel), onclick: () => { draw(v); onpick(v); } }, text)));
  draw(selected); return box;
}

async function shrink(file) {
  const img = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const r = Math.min(1, 1280 / Math.max(img.width, img.height));
  const c = h('canvas', { width: Math.round(img.width * r), height: Math.round(img.height * r) });
  c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
  return c.toDataURL('image/jpeg', 0.8);
}

function logSheet({ habit = null, date = C.dateKey() } = {}) {
  let catId = habit?.cat || S.filter || 'look', photo = null, saving = false;
  const value = h('input', { type: 'number', inputMode: 'decimal', step: 'any', min: 0, className: 'big', placeholder: habit?.unit || '123', 'aria-label': '수치' });
  const memo = h('input', { type: 'text', maxLength: 140, placeholder: '✏️', 'aria-label': '메모' });
  const preview = h('span', {}, '📷');
  const file = h('input', { type: 'file', accept: 'image/*', hidden: true, onchange: guard(async () => {
    if (!file.files[0]) return;
    photo = await shrink(file.files[0]); preview.replaceChildren(h('img', { src: photo, alt: '선택한 사진' }));
  }) });
  const step = habit?.type === 'number' ? (habit.target >= 1000 ? 1000 : habit.target >= 50 ? 10 : 1) : 0;
  sheet(
    h('h2', {}, habit ? `${habit.icon} ${habit.name}` : label(date)),
    habit ? null : chips(S.categories.map(c => [c.id, `${c.icon} ${c.name}`]), catId, v => (catId = v)),
    h('form', { onsubmit: guard(async e => {
      e.preventDefault(); if (saving) return;
      const v = value.value === '' ? null : Number(value.value);
      if (habit?.type === 'number' && !(v > 0)) return value.focus();
      if (!habit && v == null && !memo.value.trim() && !photo) return toast('📷 ✏️ 123');
      saving = true;
      try { await addLog({ habitId: habit?.id || null, cat: catId, date, value: v, memo: memo.value.trim() }, photo); close(); } finally { saving = false; }
    }) },
      h('div', { className: 'row' }, value, habit?.unit ? h('b', {}, habit.unit) : null,
        step ? h('button', { type: 'button', className: 'chip', onclick: () => (value.value = Number(value.value || 0) + step) }, `+${step}`) : null),
      memo,
      h('label', { className: 'photo' }, preview, file),
      h('button', { className: 'primary', type: 'submit' }, '● 저장')),
    ...(habit ? [h('h3', {}, label(date)), ...S.logs.filter(l => l.habitId === habit.id && l.date === date).map(card)] : []),
  );
  if (habit?.type === 'number') value.focus();
}

function habitSheet(existing = null) {
  const d = existing ? { ...existing } : { cat: 'life', icon: '', name: '', target: null, unit: '', days: [0,1,2,3,4,5,6] };
  const name = h('input', { type: 'text', required: true, maxLength: 30, value: d.name, placeholder: '목표', 'aria-label': '목표 이름' });
  const icon = h('input', { type: 'text', maxLength: 8, value: d.icon, placeholder: '🙂', className: 'icon', 'aria-label': '아이콘' });
  const target = h('input', { type: 'number', min: 0, step: 'any', value: d.target ?? '', placeholder: '✓', 'aria-label': '하루 목표 수치 (비우면 체크)' });
  const unit = h('input', { type: 'text', maxLength: 8, value: d.unit, placeholder: '단위', 'aria-label': '단위' });
  const week = h('div', { className: 'chips week' });
  const drawWeek = () => week.replaceChildren(...[...'일월화수목금토'].map((w, i) => h('button', { type: 'button', className: d.days.includes(i) ? 'chip on' : 'chip', 'aria-pressed': String(d.days.includes(i)), onclick: () => {
    d.days = d.days.includes(i) ? d.days.filter(x => x !== i) : [...d.days, i].sort(); drawWeek(); } }, w)));
  drawWeek();
  const save = guard(async obj => { await db.write([['habits', 'put', obj]]); S.habits = [...S.habits.filter(x => x.id !== obj.id), obj]; close(); render(); });
  sheet(
    h('h2', {}, existing ? '✎' : '＋ 🎯'),
    existing ? null : recoBox(),
    h('form', { onsubmit: e => {
      e.preventDefault();
      if (!name.value.trim()) return name.focus();
      if (!d.days.length) return toast('요일 선택');
      const t = Number(target.value);
      save({ ...d, id: d.id || uid(), createdAt: d.createdAt || Date.now(), archived: false, name: name.value.trim(), icon: icon.value.trim() || cat(d.cat).icon,
        type: t > 0 ? 'number' : 'check', target: t > 0 ? t : null, unit: t > 0 ? unit.value.trim() : '' });
    } },
      chips(S.categories.map(c => [c.id, `${c.icon} ${c.name}`]), d.cat, v => (d.cat = v)),
      h('div', { className: 'row' }, icon, name),
      h('div', { className: 'row' }, target, unit),
      week,
      h('button', { className: 'primary', type: 'submit' }, '● 저장'),
      existing ? h('button', { className: 'ghost', type: 'button', onclick: () => save({ ...existing, archived: true }) }, '🗄️ 보관 (기록 유지)') : null),
  );
}

async function addGoal(goal) {
  const obj = { ...goal, id: uid(), days: [0,1,2,3,4,5,6], createdAt: Date.now(), archived: false };
  await db.write([['habits', 'put', obj]]); S.habits.push(obj);
}
function recoBox(after = render) {
  const list = h('div', { className: 'reco' });
  const roll = () => {
    const items = C.recommend(S.persona, active().map(x => x.name));
    list.replaceChildren(...items.map(it => { const b = h('button', { type: 'button', className: 'chip', onclick: guard(async () => { b.disabled = true; await addGoal(it); b.classList.add('on'); after(); }) }, `${it.icon} ${it.name}${it.target ? ` ${it.target}${it.unit}` : ''}`); return b; }),
      h('button', { type: 'button', className: 'chip', 'aria-label': '다른 추천', onclick: roll }, '🎲'));
  };
  const who = chips(C.PERSONAS.map(p => [p.id, `${p.icon} ${p.name}`]), S.persona, v => { S.persona = v; db.write([['meta', 'put', { id: 'persona', value: v }]]); roll(); });
  roll();
  return h('div', { className: 'recobox' }, who, list);
}

// ---------- 화면 ----------
let onboardingBox = null;
function todayView() {
  const today = C.dateKey(), goals = active();
  const week = Array.from({ length: 7 }, (_, i) => C.addDays(today, i - 6));
  const rs = C.recordStreak(S.logs, today);
  const head = h('div', { className: 'hero' },
    h('div', {}, h('div', { className: 'num' }, `🔥 ${rs.current}`), h('small', {}, label(today))),
    h('div', { className: 'week7' }, week.map(k => h('span', { className: S.logs.some(l => l.date === k) ? 'dot full' : 'dot', title: label(k) }))));
  if (!goals.length) S.onboarding = true;
  if (S.onboarding) { // 추천을 여러 개 고를 수 있도록 '시작'을 누를 때까지 유지
    const start = h('button', { className: 'primary', hidden: !goals.length, onclick: () => { S.onboarding = false; render(); } }, '▶ 시작');
    onboardingBox ||= h('div', { className: 'empty' }, h('div', { className: 'logo' }, '●'), h('p', {}, '점 하나로 시작'), recoBox(() => render()));
    return [head, onboardingBox, start, h('button', { className: 'ghost', onclick: () => { S.onboarding = false; render(); habitSheet(); } }, '＋ 직접 입력')];
  }
  onboardingBox = null;
  return [head, h('div', { className: 'grid' }, goals.map(g => {
    const total = C.dayTotal(g, S.logs, today), need = g.type === 'number' ? g.target : 1, p = Math.min(1, total / need);
    const st = C.streak(C.doneDays(g, S.logs), g.days, today), rest = !g.days.includes(C.weekday(today));
    const tap = guard(async e => {
      if (g.type === 'number') return logSheet({ habit: g });
      const mine = S.logs.filter(l => l.habitId === g.id && l.date === today);
      e.currentTarget.disabled = true;
      if (!mine.length) await addLog({ habitId: g.id, cat: g.cat, date: today });
      else logSheet({ habit: g });
      render();
    });
    return h('div', { className: `tile${p >= 1 ? ' done' : ''}${rest ? ' rest' : ''}`, style: `--c:${cat(g.cat).color};--p:${p}` },
      h('button', { className: 'ring', onclick: tap, 'aria-label': `${g.name} 기록` }, h('span', {}, g.icon)),
      h('button', { className: 'name', onclick: () => habitSheet(g), 'aria-label': `${g.name} 편집` }, g.name),
      h('small', {}, [g.type === 'number' ? `${+total.toFixed(2)}/${g.target}${g.unit}` : (p >= 1 ? '✓' : rest ? '💤' : '○'), st.current ? ` 🔥${st.current}` : ''].join('')));
  }), h('div', { className: 'tile' }, h('button', { className: 'ring add', onclick: () => habitSheet(), 'aria-label': '목표 추가' }, h('span', {}, '＋')), h('small', {}, '목표')))];
}

function card(log) {
  const g = S.habits.find(x => x.id === log.habitId), c = cat(log.cat);
  const img = log.photoId ? h('img', { alt: log.memo || '기록 사진', loading: 'lazy' }) : null;
  if (img) db.get('photos', log.photoId).then(p => p && (img.src = p.data));
  return h('article', { className: 'card', style: `--c:${c.color}` },
    h('header', {}, h('b', {}, `${g?.icon || c.icon} ${g?.name || c.name}`),
      log.value != null ? h('strong', {}, `${log.value}${g?.unit || ''}`) : null,
      h('time', {}, C.dateKey(new Date(log.ts)) === log.date ? new Date(log.ts).toTimeString().slice(0, 5) : ''),
      h('button', { 'aria-label': '삭제', onclick: guard(async e => { const el = e.target.closest('article'); if (confirm('삭제할까요?')) { await removeLog(log); el.remove(); } }) }, '✕')),
    log.memo ? h('p', {}, log.memo) : null, img);
}

function timelineView() {
  const logs = S.logs.filter(l => !S.filter || l.cat === S.filter).sort((a, b) => b.date.localeCompare(a.date) || b.ts - a.ts);
  const out = [h('div', { className: 'chips seg' }, [['cal', '🗓️'], ['feed', '☰']].map(([m, t]) => h('button', { className: S.mode === m ? 'chip on' : 'chip', 'aria-label': m === 'cal' ? '캘린더' : '피드', onclick: () => { S.mode = m; render(); } }, t))),
    h('div', { className: 'chips scroll' }, [{ id: null, icon: '●' }, ...S.categories].map(c => h('button', { className: S.filter === c.id ? 'chip on' : 'chip', 'aria-label': c.name || '전체', onclick: () => { S.filter = c.id; render(); } }, c.icon)))];
  if (S.mode === 'feed') {
    const shown = logs.slice(0, S.limit || 50);
    let last = '';
    for (const l of shown) { if (l.date !== last) out.push(h('h3', {}, label((last = l.date)))); out.push(card(l)); }
    if (logs.length > shown.length) out.push(h('button', { className: 'ghost', onclick: () => { S.limit = shown.length + 50; render(); } }, '⌄'));
    if (!logs.length) out.push(h('div', { className: 'empty' }, h('div', { className: 'logo' }, '○')));
    return out;
  }
  const y = S.month.getFullYear(), m = S.month.getMonth(), today = C.dateKey();
  const move = n => () => { S.month = new Date(y, m + n, 1, 12); render(); };
  out.push(h('div', { className: 'monthbar' }, h('button', { onclick: move(-1), 'aria-label': '이전 달' }, '‹'), h('b', {}, `${y}.${m + 1}`), h('button', { onclick: move(1), 'aria-label': '다음 달' }, '›')),
    h('div', { className: 'cal' }, [...'일월화수목금토'].map(w => h('i', {}, w)), C.monthGrid(y, m).map(k => {
      if (!k) return h('span');
      const mine = logs.filter(l => l.date === k);
      const colors = [...new Set(mine.map(l => cat(l.cat).color))].slice(0, 4);
      return h('button', { className: `cell${k === S.day ? ' sel' : ''}${k === today ? ' now' : ''}`, disabled: k > today, 'aria-label': `${label(k)} 기록 ${mine.length}`, onclick: () => { S.day = k; render(); } },
        h('span', {}, String(Number(k.slice(8)))), h('em', {}, colors.map(c => h('u', { style: `background:${c}` }))));
    })),
    h('h3', {}, label(S.day)), ...logs.filter(l => l.date === S.day).map(card),
    h('button', { className: 'ghost', onclick: () => logSheet({ date: S.day }) }, '＋ 이 날 기록'),
    ...(active().length && S.day < today ? [h('div', { className: 'chips' }, active().map(g => h('button', { className: 'chip', onclick: () => logSheet({ habit: g, date: S.day }) }, `＋ ${g.icon} ${g.name}`)))] : []));
  return out;
}

function badgeView() {
  const today = C.dateKey(), list = C.badges(S.logs, S.habits, today), rs = C.recordStreak(S.logs, today);
  return [h('div', { className: 'stats' }, [['🔥', rs.current, '연속'], ['🏆', rs.best, '최고'], ['●', S.logs.length, '점']].map(([i, n, t]) => h('div', {}, h('b', {}, `${i} ${n}`), h('small', {}, t)))),
    h('div', { className: 'badges' }, list.map(b => h('div', { className: b.earned ? 'badge on' : 'badge' }, h('span', {}, b.icon), h('small', {}, b.name), b.earned ? null : h('progress', { max: b.need, value: b.have }))))];
}

// ---------- 백업 ----------
async function exportBackup() {
  const json = JSON.stringify({ app: 'dotday', version: 1, exportedAt: new Date().toISOString(), categories: S.categories, habits: S.habits, logs: S.logs, photos: await db.all('photos') });
  const name = `dotday-backup-${C.dateKey()}.json`;
  const P = window.Capacitor?.isNativePlatform?.() ? window.Capacitor.Plugins : null;
  if (P) { // 네이티브 빌드: @capacitor/filesystem + @capacitor/share
    const { uri } = await P.Filesystem.writeFile({ path: name, data: json, directory: 'CACHE', encoding: 'utf8' });
    await P.Share.share({ files: [uri] });
  } else {
    const url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
    h('a', { href: url, download: name }).click(); setTimeout(() => URL.revokeObjectURL(url), 10000);
  }
  toast('💾 ✓');
}
async function importBackup(file) {
  const d = C.parseBackup(await file.text());
  if (!confirm(`기록 ${d.logs.length}개를 합칠까요?\n같은 항목은 백업 내용으로 덮어씁니다.`)) return;
  await db.write(['categories', 'habits', 'logs', 'photos'].flatMap(s => d[s].map(v => [s, 'put', v])));
  await load(); render(); toast('✓ 복원');
}

function applyTheme(id) {
  document.documentElement.dataset.theme = id;
  requestAnimationFrame(() => $('meta[name=theme-color]').content = getComputedStyle(document.body).backgroundColor);
}
let previewTimer;
const pickTheme = guard(async t => {
  clearTimeout(previewTimer);
  if (!t.pro || await store.owns(t.id)) { S.theme = t.id; applyTheme(t.id); await db.write([['meta', 'put', { id: 'theme', value: t.id }]]); return render(); }
  applyTheme(t.id); toast('👀 미리보기 · 🔒 출시 예정');
  previewTimer = setTimeout(() => applyTheme(S.theme), 5000);
});

function settingsView() {
  const file = h('input', { type: 'file', accept: '.json,application/json', hidden: true, onchange: guard(async () => { const f = file.files[0]; file.value = ''; if (f) await importBackup(f); }) });
  const archived = S.habits.filter(x => x.archived);
  return [h('h3', {}, '💾 백업 · 무료'),
    h('div', { className: 'row' }, h('button', { className: 'primary', onclick: guard(exportBackup) }, '⬇ 내보내기'), h('label', { className: 'ghost' }, '⬆ 가져오기', file)),
    h('small', {}, '기록은 이 기기에만 저장돼요. 가끔 백업하세요.'),
    h('h3', {}, '🎨 테마'),
    h('div', { className: 'chips' }, THEMES.map(t => h('button', { className: S.theme === t.id ? 'chip on' : 'chip', onclick: () => pickTheme(t) }, `${t.pro ? '🔒 ' : ''}${t.name}`))),
    ...(archived.length ? [h('h3', {}, '🗄️ 보관함'), h('div', { className: 'chips' }, archived.map(g => h('button', { className: 'chip', onclick: guard(async () => { g.archived = false; await db.write([['habits', 'put', g]]); render(); }) }, `↩ ${g.icon} ${g.name}`)))] : []),
    h('h3', {}, 'ℹ️'),
    h('a', { href: './privacy.html', className: 'ghost' }, '개인정보 처리방침'),
    h('button', { className: 'ghost danger', onclick: guard(async () => {
      if (!confirm('모든 기록과 사진을 삭제할까요? 되돌릴 수 없습니다.')) return;
      await db.write(['habits', 'logs', 'categories', 'photos'].map(s => [s, 'clear'])); await load(); render();
    }) }, '🗑️ 전체 삭제')];
}

const VIEWS = { today: todayView, timeline: timelineView, badges: badgeView, settings: settingsView };
function render() {
  $('#app').replaceChildren(...VIEWS[S.view]().filter(Boolean));
  document.querySelectorAll('nav [data-view]').forEach(b => b.setAttribute('aria-current', b.dataset.view === S.view ? 'page' : 'false'));
}

async function main() {
  await db.open(); await load();
  S.theme = (await db.get('meta', 'theme'))?.value || 'auto';
  S.persona = (await db.get('meta', 'persona'))?.value || 'work';
  applyTheme(S.theme);
  document.querySelectorAll('nav [data-view]').forEach(b => b.addEventListener('click', () => { S.view = b.dataset.view; S.day = C.dateKey(); S.month = new Date(); render(); scrollTo(0, 0); }));
  $('#fab').addEventListener('click', () => logSheet());
  document.addEventListener('visibilitychange', () => { // 자정 넘김 / 다른 탭 변경 반영
    if (document.visibilityState !== 'visible') return;
    load().then(() => { if (S.today !== C.dateKey()) S.day = S.today = C.dateKey(); render(); });
  });
  render();
  navigator.storage?.persist?.();
  if ('serviceWorker' in navigator && !window.Capacitor?.isNativePlatform?.()) navigator.serviceWorker.register('./sw.js').catch(console.warn);
}
main().catch(e => { console.error(e); $('#app').textContent = '저장소를 열 수 없어요. 시크릿 모드를 끄고 다시 시도하세요.'; });
