// 픽셀 처리: 모두 ImageData/canvas 기반, 기기 안에서만 동작
export function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h));
  return c;
}

export function rotateFree(src, deg) {
  if (!deg) return src;
  const c = makeCanvas(src.width, src.height), x = c.getContext('2d');
  x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height);
  x.translate(c.width / 2, c.height / 2); x.rotate(deg * Math.PI / 180);
  x.imageSmoothingQuality = 'high';
  x.drawImage(src, -src.width / 2, -src.height / 2);
  return c;
}

// 투영 프로파일 방식: 글줄이 수평일 때 행별 잉크량의 분산이 최대가 된다
export function detectSkew(src) {
  const k = Math.min(1, 800 / Math.max(src.width, src.height));
  const c = makeCanvas(src.width * k, src.height * k), x = c.getContext('2d', { willReadFrequently: true });
  x.drawImage(src, 0, 0, c.width, c.height);
  const { data, width: w, height: h } = x.getImageData(0, 0, c.width, c.height);
  const lum = new Float32Array(w * h); let mean = 0;
  for (let i = 0; i < w * h; i++) {
    lum[i] = 0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2]; mean += lum[i];
  }
  mean /= w * h;
  const pts = [];
  for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) if (lum[y * w + i] < mean * 0.7) pts.push(i - w / 2, y - h / 2);
  if (pts.length < 100) return 0;
  const step = Math.max(1, Math.floor(pts.length / 2 / 40000)) * 2;
  const score = deg => {
    const t = deg * Math.PI / 180, s = Math.sin(t), co = Math.cos(t), bins = new Float64Array(h * 2);
    for (let i = 0; i < pts.length; i += step) bins[Math.round(pts[i] * s + pts[i + 1] * co) + h] += 1;
    let v = 0; for (const b of bins) v += b * b; return v;
  };
  let best = 0, top = score(0);
  for (let d = -15; d <= 15; d += 0.5) { const v = score(d); if (v > top) { top = v; best = d; } }
  for (let d = best - 0.5, end = best + 0.5; d <= end; d += 0.1) { const v = score(d); if (v > top) { top = v; best = d; } }
  return Math.round(best * 10) / 10;   // rotateFree에 그대로 넣으면 보정되는 각도
}

function median3(img) {
  const { width: w, height: h, data } = img, out = new Uint8ClampedArray(data), v = new Uint8Array(9);
  for (let y = 1; y < h - 1; y++) for (let x = 1; x < w - 1; x++) for (let ch = 0; ch < 3; ch++) {
    let n = 0;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
      const val = data[((y + dy) * w + x + dx) * 4 + ch];
      let j = n++; while (j > 0 && v[j - 1] > val) { v[j] = v[j - 1]; j--; } v[j] = val;
    }
    out[(y * w + x) * 4 + ch] = v[4];
  }
  data.set(out);
}

export const hasPixelEdits = a =>
  a.brightness !== 0 || a.contrast !== 0 || a.auto || a.mode !== 'color' || a.denoise > 0 || a.dropColor !== null;

export function applyAdjust(canvas, a) {
  if (!hasPixelEdits(a)) return canvas;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const img = ctx.getImageData(0, 0, canvas.width, canvas.height), d = img.data;
  for (let i = 0; i < a.denoise; i++) median3(img);

  // 색상 기반 워터마크 제거: 지정 색과 가까운 픽셀을 흰색으로
  if (a.dropColor) {
    const [r, g, b] = a.dropColor, t2 = a.dropTolerance ** 2 * 3;
    for (let i = 0; i < d.length; i += 4) {
      if ((d[i] - r) ** 2 + (d[i + 1] - g) ** 2 + (d[i + 2] - b) ** 2 <= t2) d[i] = d[i + 1] = d[i + 2] = 255;
    }
  }

  let lo = 0, hi = 255;
  if (a.auto) {
    const hist = new Uint32Array(256);
    for (let i = 0; i < d.length; i += 4) hist[(d[i] * 77 + d[i + 1] * 150 + d[i + 2] * 29) >> 8]++;
    const cut = d.length / 4 * 0.01;
    for (let s = 0; lo < 255 && (s += hist[lo]) <= cut; lo++);
    for (let s = 0; hi > 0 && (s += hist[hi]) <= cut; hi--);
    if (hi - lo < 16) { lo = 0; hi = 255; }
  }
  const f = (259 * (a.contrast + 255)) / (255 * (259 - a.contrast));
  const lut = new Uint8ClampedArray(256);
  for (let v = 0; v < 256; v++) lut[v] = f * ((v - lo) * 255 / (hi - lo) - 128) + 128 + a.brightness;
  for (let i = 0; i < d.length; i += 4) {
    let r = lut[d[i]], g = lut[d[i + 1]], b = lut[d[i + 2]];
    if (a.mode !== 'color') {
      let y = (r * 77 + g * 150 + b * 29) >> 8;
      if (a.mode === 'bw') y = y > a.threshold ? 255 : 0;
      r = g = b = y;
    }
    d[i] = r; d[i + 1] = g; d[i + 2] = b;
  }
  ctx.putImageData(img, 0, 0);
  return canvas;
}

// 선택 영역을 주변색으로 채워 지운다
export function eraseRects(canvas, rects) {
  const ctx = canvas.getContext('2d', { willReadFrequently: true }), W = canvas.width, H = canvas.height;
  for (const r of rects) {
    const x = Math.floor(r.x * W), y = Math.floor(r.y * H), w = Math.ceil(r.w * W), h = Math.ceil(r.h * H);
    const ox = Math.max(0, x - 4), oy = Math.max(0, y - 4);
    const ow = Math.min(W - ox, w + 8), oh = Math.min(H - oy, h + 8);
    if (ow < 1 || oh < 1) continue;
    const d = ctx.getImageData(ox, oy, ow, oh).data, rs = [], gs = [], bs = [];
    for (let j = 0; j < oh; j++) for (let i = 0; i < ow; i++) {
      if (i < 3 || j < 3 || i >= ow - 3 || j >= oh - 3) {
        const p = (j * ow + i) * 4; rs.push(d[p]); gs.push(d[p + 1]); bs.push(d[p + 2]);
      }
    }
    const med = a => a.sort((p, q) => p - q)[a.length >> 1];
    ctx.fillStyle = `rgb(${med(rs)},${med(gs)},${med(bs)})`;
    ctx.fillRect(x, y, w, h);
  }
  return canvas;
}
