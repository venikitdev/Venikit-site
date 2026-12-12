import { t } from './i18n.js';

// 정규화 좌표(0~1, 좌상단 원점, "화면에 보이는 페이지" 기준) 변환
export const mapRot90 = ([x, y]) => [1 - y, x];      // 시계방향 90°
export const mapFlipH = ([x, y]) => [1 - x, y];
export const mapFlipV = ([x, y]) => [x, 1 - y];

export function transformPageData(page, fn) {
  const rect = r => {
    const a = fn([r.x, r.y]), b = fn([r.x + r.w, r.y + r.h]);
    return { ...r, x: Math.min(a[0], b[0]), y: Math.min(a[1], b[1]),
      w: Math.abs(a[0] - b[0]), h: Math.abs(a[1] - b[1]) };
  };
  page.erase = page.erase.map(rect);
  page.marks = page.marks.map(m => {
    if (m.type === 'pen') return { ...m, pts: m.pts.map(fn) };
    if (m.type === 'memo') { const p = fn([m.x, m.y]); return { ...m, x: p[0], y: p[1] }; }
    return rect(m);
  });
}

// "1-3, 5, 8-" 형태 → 0부터 시작하는 인덱스 묶음
export function parseRanges(text, count) {
  const groups = [];
  for (const part of text.split(',').map(s => s.trim()).filter(Boolean)) {
    const m = part.match(/^(\d+)?\s*(-)?\s*(\d+)?$/);
    if (!m || (!m[1] && !m[3])) throw new Error(t('errFormat', { part }));
    const a = m[1] ? +m[1] : 1;
    const b = m[3] ? +m[3] : (m[2] ? count : a);
    if (a < 1 || b > count || a > b) throw new Error(t('errRange', { part, n: count }));
    groups.push(Array.from({ length: b - a + 1 }, (_, i) => a - 1 + i));
  }
  if (!groups.length) throw new Error(t('errEmpty'));
  return groups;
}
