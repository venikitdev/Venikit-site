import { t } from './i18n.js';

// tesseract.js는 OCR을 처음 쓸 때만 내려받는다. 이미지는 기기 밖으로 나가지 않는다.
const SRC = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
let worker = null, workerLang = '', progress = () => {};

async function load() {
  if (window.Tesseract) return;
  await new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = SRC; s.onload = res;
    s.onerror = () => { s.remove(); rej(new Error(t('ocrLoadFail'))); };
    document.head.append(s);
  });
}

export async function recognize(canvas, lang, onProgress) {
  progress = onProgress;
  await load();
  if (!worker || workerLang !== lang) {
    await worker?.terminate(); worker = null;
    worker = await window.Tesseract.createWorker(lang, 1, { logger: m => progress(m) });
    workerLang = lang;
  }
  const { data } = await worker.recognize(canvas);
  return toItems(data, canvas.width, canvas.height);
}

// 단어 상자 → 정규화된 기준선 좌표. 글자크기(hPx)는 호출측에서 pt로 환산
export function toItems(data, W, H) {
  const out = [];
  for (const line of data.lines || []) {
    // 한 줄의 단어는 같은 기준선·크기를 써야 복사할 때 줄이 흩어지지 않는다
    const top = line.bbox?.y0 ?? Math.min(...line.words.map(w => w.bbox.y0));
    const bottom = line.bbox?.y1 ?? Math.max(...line.words.map(w => w.bbox.y1));
    const base = bottom - (bottom - top) * 0.15;
    line.words.forEach((w, i) => {
      const { x0, x1 } = w.bbox;
      if (!w.text.trim()) return;
      out.push({ t: w.text, p0: [x0 / W, base / H], p1: [x1 / W, base / H], hPx: (bottom - top) / H, eol: i === line.words.length - 1 });
    });
  }
  return out;
}
