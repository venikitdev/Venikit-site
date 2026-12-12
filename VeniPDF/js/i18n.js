import L from './locales.js';

export const LANGS = { en: 'English', es: 'Español', ja: '日本語', 'zh-Hant': '繁體中文', 'zh-Hans': '简体中文', de: 'Deutsch',
  fr: 'Français', 'pt-BR': 'Português (BR)', ko: '한국어', hi: 'हिन्दी', ar: 'العربية', id: 'Bahasa Indonesia', vi: 'Tiếng Việt' };

function match(tag) {
  const s = String(tag).toLowerCase();
  if (s.startsWith('zh')) return /hant|tw|hk|mo/.test(s) ? 'zh-Hant' : 'zh-Hans';
  if (s.startsWith('pt')) return 'pt-BR';
  const base = s.split('-')[0] === 'in' ? 'id' : s.split('-')[0];
  return Object.keys(LANGS).find(k => k === base);
}

// 우선순위: 주소의 ?lang= → 사용자가 고른 값 → 브라우저 언어 → 영어
export function detect() {
  const q = new URLSearchParams(location.search).get('lang');
  let saved; try { saved = localStorage.getItem('veni-lang'); } catch {}
  for (const tag of [q, saved, ...navigator.languages]) { const m = tag && match(tag); if (m) return m; }
  return 'en';
}

export let lang = detect();
export const t = (key, vars = {}) => (L[lang][key] ?? L.en[key] ?? key).replace(/\{(\w+)\}/g, (m, k) => vars[k] ?? m);

export function applyI18n() {
  const root = document.documentElement;
  root.lang = lang; root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.title = t('title');
  document.querySelector('meta[name=description]').content = t('metaDesc');
  for (const [attr, set] of [['data-i18n', (el, v) => el.textContent = v], ['data-i18n-ph', (el, v) => el.placeholder = v],
    ['data-i18n-title', (el, v) => { el.title = v; el.setAttribute('aria-label', v); }], ['data-i18n-aria', (el, v) => el.setAttribute('aria-label', v)]]) {
    for (const el of document.querySelectorAll(`[${attr}]`)) set(el, t(el.getAttribute(attr)));
  }
}

export function setLang(code) {
  lang = code;
  try { localStorage.setItem('veni-lang', code); } catch {}
  applyI18n();
}
