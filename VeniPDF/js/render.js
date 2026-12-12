import * as pdfjs from '../vendor/pdf.min.mjs';
import { makeCanvas, rotateFree, applyAdjust, eraseRects, hasPixelEdits } from './filters.js';
pdfjs.GlobalWorkerOptions.workerSrc = new URL('../vendor/pdf.worker.min.mjs', import.meta.url).href;

const asset = p => new URL('../vendor/' + p, import.meta.url).href;
const MAX_PIXELS = 16e6; // 모바일 브라우저 캔버스 한계 대비

export async function openPdf(bytes, askPassword) {
  let usedPassword = false;
  const task = pdfjs.getDocument({ data: bytes.slice(), cMapUrl: asset('cmaps/'), cMapPacked: true,
    standardFontDataUrl: asset('standard_fonts/'), wasmUrl: asset('wasm/') });
  task.onPassword = (update, reason) => {
    const pw = askPassword(reason);
    if (pw === null) { task.destroy(); return; }
    usedPassword = true; update(pw);
  };
  const doc = await task.promise;
  return { doc, usedPassword };
}

// 원본 1쪽을 "보이는 방향 그대로" 캔버스로. 크기는 pt 단위로 함께 반환
export async function sourceSize(src, index) {
  if (src.kind === 'image') return [src.wPt, src.hPt];
  const vp = (await src.doc.getPage(index + 1)).getViewport({ scale: 1 });
  return [vp.width, vp.height];
}

async function renderSource(src, index, scale) {
  if (src.kind === 'image') {
    const c = makeCanvas(src.wPt * scale, src.hPt * scale), x = c.getContext('2d');
    x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
    x.imageSmoothingQuality = 'high';
    x.drawImage(src.bitmap, 0, 0, c.width, c.height);
    return c;
  }
  const page = await src.doc.getPage(index + 1), viewport = page.getViewport({ scale });
  const c = makeCanvas(viewport.width, viewport.height);
  await page.render({ canvas: c, canvasContext: c.getContext('2d'), viewport, background: '#fff' }).promise;
  return c;
}

function orient(src, rot, flip) {
  if (!rot && !flip) return src;
  const swap = rot % 180 !== 0;
  const c = makeCanvas(swap ? src.height : src.width, swap ? src.width : src.height), x = c.getContext('2d');
  x.translate(c.width / 2, c.height / 2);
  x.rotate(rot * Math.PI / 180);
  if (flip) x.scale(-1, 1);
  x.drawImage(src, -src.width / 2, -src.height / 2);
  return c;
}

export async function displaySize(sources, page) {
  const [w, h] = await sourceSize(sources.get(page.src), page.index);
  return page.rot % 180 ? [h, w] : [w, h];
}

// 편집이 모두 적용된 페이지 이미지 (주석·워터마크 제외)
export async function renderPage(sources, page, scale) {
  const src = sources.get(page.src);
  const [w, h] = await sourceSize(src, page.index);
  scale = Math.min(scale, Math.sqrt(MAX_PIXELS / (w * h)));
  // 보정 필터는 해상도에 민감하므로 최소 150dpi에서 처리한 뒤 줄인다 (미리보기 = 저장 결과)
  const work = hasPixelEdits(page.adjust) ? Math.max(scale, Math.min(150 / 72, Math.sqrt(MAX_PIXELS / (w * h)))) : scale;
  let c = orient(await renderSource(src, page.index, work), page.rot, page.flip);
  c = rotateFree(c, page.skew);
  c = eraseRects(applyAdjust(c, page.adjust), page.erase);
  if (work === scale) return c;
  const small = makeCanvas(c.width * scale / work, c.height * scale / work), x = small.getContext('2d', { willReadFrequently: true });
  x.imageSmoothingQuality = 'high';
  x.drawImage(c, 0, 0, small.width, small.height);
  return small;
}

// PDF 원본의 글자를 정규화 좌표의 "기준선 p0→p1 + 글자크기" 목록으로
export async function nativeText(sources, page) {
  const src = sources.get(page.src);
  // 색 지우기를 한 쪽은 지워진 글자를 가려낼 수 없으므로 원본 글자를 버린다
  if (src.kind !== 'pdf' || page.adjust.dropColor) return [];
  const p = await src.doc.getPage(page.index + 1), vp = p.getViewport({ scale: 1 });
  const tc = await p.getTextContent(), [W, H] = [vp.width, vp.height];
  const [dw, dh] = page.rot % 180 ? [H, W] : [W, H];
  const skew = page.skew * Math.PI / 180;
  const norm = (x, y) => {
    let [u, v] = vp.convertToViewportPoint(x, y);
    u /= W; v /= H;
    if (page.flip) u = 1 - u;
    for (let i = 0; i < page.rot / 90; i++) [u, v] = [1 - v, u];
    if (skew) {
      const X = (u - .5) * dw, Y = (v - .5) * dh;
      u = (X * Math.cos(skew) - Y * Math.sin(skew)) / dw + .5;
      v = (X * Math.sin(skew) + Y * Math.cos(skew)) / dh + .5;
    }
    return [u, v];
  };
  const out = [];
  for (const it of tc.items) {
    if (!it.str || !it.str.trim()) { continue; }
    const [a, b, c, d, e, f] = it.transform, len = Math.hypot(a, b) || 1;
    let p0 = norm(e, f), p1 = norm(e + a / len * it.width, f + b / len * it.width);
    if (page.flip) [p0, p1] = [p1, p0];
    out.push({ t: it.str, p0, p1, size: Math.hypot(c, d), eol: it.hasEOL });
  }
  return visibleText(page, out, dh);
}

// 지운 영역에 걸친 글자는 투명층·텍스트 추출에도 남기지 않는다
export function visibleText(page, items, heightPt) {
  return items.filter(({ p0, p1, size }) => {
    const up = size / heightPt;
    const x0 = Math.min(p0[0], p1[0]), x1 = Math.max(p0[0], p1[0]);
    const y0 = Math.min(p0[1], p1[1]) - up, y1 = Math.max(p0[1], p1[1]);
    return !page.erase.some(r => x0 < r.x + r.w && x1 > r.x && y0 < r.y + r.h && y1 > r.y);
  });
}

const dirOf = s => /^[^A-Za-z\u00c0-\u024f]*[\u0590-\u08ff]/.test(s) ? 'rtl' : 'ltr';

export function drawMarks(ctx, W, H, page, unit) {
  for (const m of page.marks) {
    ctx.save();
    ctx.strokeStyle = m.color; ctx.fillStyle = m.color; ctx.lineWidth = 2 * unit;
    ctx.lineCap = ctx.lineJoin = 'round';
    if (m.type === 'highlight') { ctx.globalAlpha = .35; ctx.fillRect(m.x * W, m.y * H, m.w * W, m.h * H); }
    else if (m.type === 'rect') ctx.strokeRect(m.x * W, m.y * H, m.w * W, m.h * H);
    else if (m.type === 'ellipse') {
      ctx.beginPath(); ctx.ellipse((m.x + m.w / 2) * W, (m.y + m.h / 2) * H, m.w * W / 2, m.h * H / 2, 0, 0, 7); ctx.stroke();
    } else if (m.type === 'pen') {
      ctx.beginPath(); m.pts.forEach(([x, y], i) => ctx[i ? 'lineTo' : 'moveTo'](x * W, y * H)); ctx.stroke();
    } else if (m.type === 'memo') {
      ctx.font = `${13 * unit}px sans-serif`; ctx.textBaseline = 'top'; ctx.textAlign = 'left'; ctx.direction = dirOf(m.text);
      const lines = m.text.split('\n'), tw = Math.max(...lines.map(l => ctx.measureText(l).width));
      ctx.fillStyle = '#fff6b3'; ctx.fillRect(m.x * W, m.y * H, tw + 8 * unit, lines.length * 17 * unit + 6 * unit);
      ctx.fillStyle = '#222'; lines.forEach((l, i) => ctx.fillText(l, m.x * W + 4 * unit, m.y * H + 4 * unit + i * 17 * unit));
    }
    ctx.restore();
  }
}

// 워터마크·페이지번호 (unit = 1pt 당 픽셀)
export function drawStamps(ctx, W, H, stamp, no, total, unit) {
  const wm = stamp.wm;
  if (wm.text) {
    ctx.save();
    ctx.globalAlpha = wm.opacity; ctx.fillStyle = wm.color; ctx.direction = dirOf(wm.text);
    ctx.font = `bold ${wm.size * unit}px sans-serif`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    const put = (x, y) => { ctx.save(); ctx.translate(x, y); ctx.rotate(-wm.angle * Math.PI / 180); ctx.fillText(wm.text, 0, 0); ctx.restore(); };
    if (wm.tile) {
      const sx = ctx.measureText(wm.text).width + 80 * unit, sy = wm.size * unit * 5;
      for (let y = sy / 2, row = 0; y < H + sy / 2; y += sy, row++) for (let x = (row % 2) * sx / 2; x < W + sx / 2; x += sx) put(x, y);
    } else put(W / 2, H / 2);
    ctx.restore();
  }
  if (stamp.number !== 'none') {
    ctx.save(); ctx.fillStyle = '#333'; ctx.font = `${11 * unit}px sans-serif`; ctx.textBaseline = 'middle'; ctx.direction = 'ltr';
    const right = stamp.number === 'right';
    ctx.textAlign = right ? 'right' : 'center';
    ctx.fillText(`${no} / ${total}`, right ? W - 28 * unit : W / 2, H - 22 * unit);
    ctx.restore();
  }
}
