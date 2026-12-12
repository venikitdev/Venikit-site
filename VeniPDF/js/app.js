import { openPdf, renderPage, displaySize, nativeText, visibleText, drawMarks, drawStamps } from './render.js';
import { buildPdf, stripWatermarkObjects, canvasBytes } from './export.js';
import { detectSkew, makeCanvas } from './filters.js';
import { mapRot90, mapFlipH, mapFlipV, transformPageData, parseRanges } from './geom.js';
import * as enc from './encoders.js';
import { recognize } from './ocr.js';
import { t, lang, setLang, applyI18n, LANGS } from './i18n.js';
import { joinText } from './text.js';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const sources = new Map();
let pages = [], current = null, selected = new Set(), tool = null, history = [], uid = 0;
const freshAdjust = () => ({ brightness: 0, contrast: 0, auto: false, mode: 'color', threshold: 160, denoise: 0, dropColor: null, dropTolerance: 30 });
const newPage = (src, index) => ({ id: ++uid, src, index, rot: 0, flip: false, skew: 0, adjust: freshAdjust(), erase: [], marks: [], ocr: null, v: 0 });

// ---------- 공통 ----------
let toastTimer;
function toast(msg) {
  const el = $('#toast'); el.textContent = msg; el.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => el.hidden = true, 4500);
}
const tick = () => new Promise(r => setTimeout(r, 0));
const progress = text => { $('#busyText').textContent = text; };
let working = false;
async function busy(fn) {
  if (working) return;
  working = true; $('#busy').hidden = false; progress(t('processing'));
  try { await tick(); await fn(); }
  catch (e) { console.error(e); toast(e.message || String(e)); }
  finally { working = false; $('#busy').hidden = true; }
}
async function save(blob, name) {
  const cap = window.Capacitor;
  if (cap?.isNativePlatform?.()) {
    const data = await new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result.split(',')[1]); f.readAsDataURL(blob); });
    const { uri } = await cap.Plugins.Filesystem.writeFile({ path: name, data, directory: 'CACHE' });
    await cap.Plugins.Share.share({ files: [uri] });
    return;
  }
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob); a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 30000);
}
const savePdf = (bytes, name) => save(new Blob([bytes], { type: 'application/pdf' }), name);
const targets = () => selected.size ? pages.filter(p => selected.has(p.id)) : pages.filter(p => p.id === current);
const need = () => { const list = targets(); if (!list.length) throw new Error(t('openFirst')); return list; };
const cur = () => pages.find(p => p.id === current);
const stamp = () => ({ number: $('#number').value, wm: {
  text: $('#wm-text').value.trim(), size: +$('#wm-size').value || 48, opacity: +$('#wm-opacity').value,
  angle: +$('#wm-angle').value || 0, color: $('#wm-color').value, tile: $('#wm-tile').checked } });

function remember() {
  history.push(structuredClone(pages)); if (history.length > 40) history.shift();
  $('#undo').disabled = false;
}
const changed = (list = []) => { list.forEach(p => p.v++); refresh(); };

// ---------- 불러오기 ----------
async function addFiles(files) {
  await busy(async () => {
    for (const file of files) {
      progress(t('opening', { name: file.name }));
      const id = 's' + (++uid);
      try {
        if (file.type === 'application/pdf' || /\.pdf$/i.test(file.name)) {
          const bytes = new Uint8Array(await file.arrayBuffer());
          const { doc, usedPassword } = await openPdf(bytes, reason => prompt(t(reason === 2 ? 'wrongPassword' : 'password', { name: file.name })));
          let rasterOnly = usedPassword;
          if (!rasterOnly) try { await window.PDFLib.PDFDocument.load(bytes, { updateMetadata: false }); } catch { rasterOnly = true; }
          sources.set(id, { kind: 'pdf', name: file.name, bytes, doc, rasterOnly });
          remember();
          for (let i = 0; i < doc.numPages; i++) pages.push(newPage(id, i));
        } else {
          const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
          sources.set(id, { kind: 'image', name: file.name, type: file.type, bitmap, wPt: bitmap.width * .48, hPt: bitmap.height * .48 });
          remember();
          pages.push(newPage(id, 0));
        }
      } catch (e) {
        console.error(e);
        toast(t('cantOpen', { name: file.name }) + (/\.(heic|tiff?)$/i.test(file.name) ? '. ' + t('cantOpenHint') : ''));
      }
    }
    current ??= pages[0]?.id ?? null;
    refresh();
  });
}

// ---------- 화면 ----------
const thumbCache = new Map();
let thumbRun = 0, previewRun = 0;
const key = p => `${p.id}:${p.v}:${JSON.stringify([p.rot, p.flip, p.skew, p.adjust, p.erase, p.marks])}`;

async function refresh() {
  if (!pages.some(p => p.id === current)) current = pages[0]?.id ?? null;
  selected = new Set([...selected].filter(id => pages.some(p => p.id === id)));
  $('#empty').hidden = pages.length > 0; $('#view').hidden = !pages.length;
  $('#scope').textContent = pages.length ? `${t('total', { n: pages.length })} · ${selected.size ? t('targetSelected', { n: selected.size }) : t('targetCurrent')}` : '';
  syncControls();
  drawThumbs();
  await drawPreview();
}

async function drawThumbs() {
  const run = ++thumbRun, ol = $('#thumbs'), slots = [];
  ol.replaceChildren(...pages.map((p, i) => {
    const li = document.createElement('li');
    li.dataset.id = p.id;
    li.className = (p.id === current ? 'cur ' : '') + (selected.has(p.id) ? 'sel' : '');
    const cb = Object.assign(document.createElement('input'), { type: 'checkbox', checked: selected.has(p.id) });
    cb.setAttribute('aria-label', t('selectPage', { n: i + 1 }));
    const grip = Object.assign(document.createElement('span'), { className: 'grip', textContent: '⠿' });
    const label = Object.assign(document.createElement('small'), { textContent: `${i + 1}${p.ocr ? ' · OCR' : ''}` });
    const holder = document.createElement('div');
    const hit = thumbCache.get(p.id);
    if (hit) holder.append(hit.canvas);
    li.append(cb, grip, holder, label);
    slots.push([p, holder]);
    return li;
  }));
  for (const [p, holder] of slots) {
    const k = key(p);
    if (thumbCache.get(p.id)?.k === k) continue;
    const [w, h] = await displaySize(sources, p);
    const scale = 240 / Math.max(w, h), c = await renderPage(sources, p, scale);
    if (run !== thumbRun) return;
    drawMarks(c.getContext('2d'), c.width, c.height, p, scale);
    thumbCache.set(p.id, { k, canvas: c }); holder.replaceChildren(c);
  }
}

let base = null; // 현재 미리보기의 (주석 제외) 이미지
async function drawPreview() {
  const run = ++previewRun, p = cur();
  if (!p) return;
  const [w, h] = await displaySize(sources, p), box = $('#stage');
  const fit = Math.min((box.clientWidth - 32) / w, (box.clientHeight - 32) / h);
  const scale = Math.max(.2, fit) * Math.min(2, devicePixelRatio || 1);
  const c = await renderPage(sources, p, scale);
  if (run !== previewRun) return;
  base = { canvas: c, unit: c.width / w, page: p };
  paint();
}
function paint(draft) {
  if (!base) return;
  const { canvas, unit, page } = base, view = $('#preview'), ctx = view.getContext('2d');
  view.width = canvas.width; view.height = canvas.height;
  ctx.drawImage(canvas, 0, 0);
  const marks = draft && draft.type !== 'erase' ? [...page.marks, draft] : page.marks;
  drawMarks(ctx, view.width, view.height, { marks }, unit);
  drawStamps(ctx, view.width, view.height, stamp(), pages.indexOf(page) + 1, pages.length, unit);
  if (draft?.type === 'erase') {
    ctx.strokeStyle = '#c2410c'; ctx.setLineDash([6, 4]); ctx.lineWidth = 2;
    ctx.strokeRect(draft.x * view.width, draft.y * view.height, draft.w * view.width, draft.h * view.height);
    ctx.setLineDash([]);
  }
}

function syncControls() {
  const p = cur(), a = p?.adjust ?? freshAdjust();
  for (const el of $$('[data-adj]')) {
    const k = el.dataset.adj;
    if (el.type === 'checkbox') el.checked = a[k]; else el.value = a[k];
    const o = $('#o-' + k); if (o) o.textContent = a[k];
  }
  $('#skew').value = p?.skew ?? 0; $('#o-skew').textContent = p?.skew ?? 0;
}

// ---------- 목록 조작 ----------
let drag = null;
$('#thumbs').addEventListener('pointerdown', e => {
  const li = e.target.closest('li');
  if (!li || e.target.matches('input') || (e.pointerType !== 'mouse' && !e.target.matches('.grip'))) return;
  drag = { id: +li.dataset.id, x: e.clientX, y: e.clientY, moved: false, over: null };
});
addEventListener('pointermove', e => {
  if (!drag) return;
  if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 8) drag.moved = true;
  if (!drag.moved) return;
  $$('#thumbs li').forEach(l => l.classList.remove('drop'));
  drag.over = document.elementFromPoint(e.clientX, e.clientY)?.closest('#thumbs li');
  drag.over?.classList.add('drop');
});
addEventListener('pointerup', () => {
  const d = drag; drag = null;
  if (!d?.moved || !d.over) return;
  const from = pages.findIndex(p => p.id === d.id), to = pages.findIndex(p => p.id === +d.over.dataset.id);
  if (from !== to && to >= 0) { remember(); pages.splice(to, 0, ...pages.splice(from, 1)); refresh(); }
});
$('#thumbs').addEventListener('click', e => {
  const li = e.target.closest('li'); if (!li) return;
  const id = +li.dataset.id;
  if (e.target.matches('input')) e.target.checked ? selected.add(id) : selected.delete(id);
  else current = id;
  refresh();
});

function move(dir) {
  const ids = new Set(need().map(p => p.id)), order = dir < 0 ? pages.map((_, i) => i) : pages.map((_, i) => pages.length - 1 - i);
  remember();
  for (const i of order) {
    const j = i + dir;
    if (ids.has(pages[i].id) && pages[j] && !ids.has(pages[j].id)) [pages[i], pages[j]] = [pages[j], pages[i]];
  }
  refresh();
}

function reorient(kind) {
  const list = need(); remember();
  for (const p of list) {
    if (kind === 'rotR') { p.rot = (p.rot + 90) % 360; transformPageData(p, mapRot90); }
    if (kind === 'rotL') { p.rot = (p.rot + 270) % 360; transformPageData(p, q => mapRot90(mapRot90(mapRot90(q)))); }
    if (kind === 'flipH') { p.rot = (360 - p.rot) % 360; p.flip = !p.flip; p.skew = -p.skew; transformPageData(p, mapFlipH); }
    if (kind === 'flipV') { p.rot = (540 - p.rot) % 360; p.flip = !p.flip; p.skew = -p.skew; transformPageData(p, mapFlipV); }
    p.ocr = null;
  }
  changed(list);
}

async function exportPdf(list, name, compress = null) {
  const bytes = await buildPdf(sources, list, { compress, stamp: stamp(), onProgress: (i, n) => progress(t('makingPdf', { i, n })) });
  await savePdf(bytes, name);
  return bytes;
}
async function split(groups) {
  const files = [];
  for (let g = 0; g < groups.length; g++) {
    progress(t('splitting', { i: g + 1, n: groups.length }));
    files.push({ name: `split-${String(g + 1).padStart(3, '0')}.pdf`, data: await buildPdf(sources, groups[g].map(i => pages[i]), { stamp: stamp() }) });
  }
  await save(enc.zip(files), 'split.zip');
}

// ---------- 텍스트 ----------
async function pageText(p) {
  const items = p.ocr ? visibleText(p, p.ocr, (await displaySize(sources, p))[1]) : await nativeText(sources, p);
  return joinText(items);
}
async function collectText() {
  const out = [];
  for (const p of need()) out.push(`--- ${t('pageHeader', { n: pages.indexOf(p) + 1 })} ---\n${await pageText(p)}`);
  return $('#textOut').value = out.join('\n\n');
}

// ---------- 이미지 저장 ----------
const formats = [['png', 'PNG'], ['jpg', 'JPG / JPEG'], ['webp', 'WebP'], ['bmp', 'BMP'], ['tiff', 'TIFF'], ['gif', 'GIF'], ['ico', 'ICO'], ['svg', 'SVG']];
if (makeCanvas(1, 1).toDataURL('image/avif').startsWith('data:image/avif')) formats.splice(3, 0, ['avif', 'AVIF']);
$('#format').append(...formats.map(([v, label]) => new Option(label, v)));
const labelFormats = () => { for (const [v, k] of [['ico', 'iconFmt'], ['svg', 'svgFmt']]) $(`#format [value=${v}]`).textContent = t(k); };

async function encodeImage(c, fmt, dpi) {
  if (fmt === 'bmp') return enc.encodeBMP(c);
  if (fmt === 'tiff') return enc.encodeTIFF(c, dpi);
  if (fmt === 'gif') return enc.encodeGIF(c);
  if (fmt === 'svg') return enc.encodeSVG(c);
  if (fmt === 'ico') {
    const k = Math.min(1, 256 / Math.max(c.width, c.height)), s = makeCanvas(c.width * k, c.height * k);
    s.getContext('2d').drawImage(c, 0, 0, s.width, s.height);
    return enc.encodeICO(await canvasBytes(s, 'image/png'), s.width, s.height);
  }
  const mime = 'image/' + (fmt === 'jpg' ? 'jpeg' : fmt);
  return canvasBytes(c, mime, .92);
}

// ---------- 버튼 ----------
const actions = {
  selectAll: () => { selected = selected.size === pages.length ? new Set() : new Set(pages.map(p => p.id)); refresh(); },
  moveUp: () => move(-1), moveDown: () => move(1),
  rotL: () => reorient('rotL'), rotR: () => reorient('rotR'), flipH: () => reorient('flipH'), flipV: () => reorient('flipV'),
  duplicate() {
    const list = need(); remember();
    for (const p of list) pages.splice(pages.indexOf(p) + 1, 0, { ...structuredClone(p), id: ++uid });
    refresh();
  },
  remove() { const ids = new Set(need().map(p => p.id)); remember(); pages = pages.filter(p => !ids.has(p.id)); refresh(); },
  extract: () => busy(() => exportPdf(need(), 'extract.pdf')),
  splitRanges: () => busy(async () => { need(); await split(parseRanges($('#ranges').value, pages.length)); }),
  splitEvery: () => busy(async () => {
    need();
    const n = Math.max(1, parseInt($('#every').value) || 1), groups = [];
    for (let i = 0; i < pages.length; i += n) groups.push(pages.slice(i, i + n).map((_, j) => i + j));
    await split(groups);
  }),
  autoSkew: () => busy(async () => {
    const list = need(); remember();
    let fixed = 0;
    for (const [i, p] of list.entries()) {
      progress(t('skewAnalyze', { i: i + 1, n: list.length }));
      const [w, h] = await displaySize(sources, p);
      const angle = detectSkew(await renderPage(sources, { ...p, skew: 0, erase: [] }, 1000 / Math.max(w, h)));
      if (angle !== p.skew) { p.skew = angle; p.ocr = null; fixed++; }
    }
    toast(fixed ? t('skewFixed', { n: fixed }) : t('skewNone'));
    changed(list);
  }),
  resetFix() { const list = need(); remember(); list.forEach(p => { p.adjust = freshAdjust(); p.skew = 0; }); changed(list); },
  resetErase() { const list = need(); remember(); list.forEach(p => { p.erase = []; p.adjust.dropColor = null; }); changed(list); },
  resetMarks() { const list = need(); remember(); list.forEach(p => p.marks = []); changed(list); },
  stripWM: () => busy(async () => {
    const list = need();
    let total = 0;
    for (const id of new Set(list.map(p => p.src))) {
      const s = sources.get(id);
      if (s.kind !== 'pdf' || s.rasterOnly) continue;
      const { removed, bytes } = await stripWatermarkObjects(s.bytes);
      if (!removed) continue;
      total += removed;
      const nid = 's' + (++uid);
      sources.set(nid, { ...s, bytes, doc: (await openPdf(bytes, () => null)).doc });
      remember();
      pages.forEach(p => { if (p.src === id) { p.src = nid; p.v++; } });
    }
    toast(total ? t('stripped', { n: total }) : t('stripNone'));
    refresh();
  }),
  ocr: () => busy(async () => {
    const list = need(); remember();
    let done = 0, skipped = 0;
    for (const [i, p] of list.entries()) {
      const raster = p.skew || p.erase.length || p.adjust.dropColor || sources.get(p.src).rasterOnly;
      if (!raster && (await nativeText(sources, p)).length) { skipped++; continue; }
      const [, h] = await displaySize(sources, p);
      // 사진·스캔 이미지는 원본 해상도가 가장 정확하다 (과한 확대는 인식률을 떨어뜨림)
      const s = sources.get(p.src), c = await renderPage(sources, p, s.kind === 'image' ? s.bitmap.width / s.wPt : 300 / 72);
      const items = await recognize(c, $('#lang').value, m =>
        progress(`OCR ${i + 1}/${list.length} · ${m.status === 'recognizing text' ? Math.round(m.progress * 100) + '%' : t('ocrPrep')}`));
      p.ocr = items.map(({ hPx, ...it }) => ({ ...it, size: hPx * h }));
      p.v++; done++;
    }
    await collectText();
    toast(t('ocrDone', { n: done }) + (skipped ? ' · ' + t('ocrSkipped', { n: skipped }) : ''));
    refresh();
  }),
  copyText: () => busy(async () => { await navigator.clipboard.writeText(await collectText()); toast(t('copied')); }),
  saveText: () => busy(async () => save(new Blob([await collectText()], { type: 'text/plain;charset=utf-8' }), 'text.txt')),
  savePdf: () => busy(async () => { need(); await exportPdf(pages, 'veni.pdf'); }),
  compress: () => busy(async () => {
    need();
    const [dpi, quality] = $('#level').value.split(',').map(Number);
    const before = (await buildPdf(sources, pages, { stamp: stamp() })).length;
    const bytes = await buildPdf(sources, pages, { compress: { dpi, quality }, stamp: stamp(), onProgress: (i, n) => progress(t('compressing', { i, n })) });
    const mb = n => (n / 1048576).toFixed(2) + 'MB';
    if (bytes.length >= before) return toast(t('noShrink', { a: mb(before), b: mb(bytes.length) }));
    await savePdf(bytes, 'veni-small.pdf');
    toast(t('shrunk', { a: mb(before), b: mb(bytes.length), p: Math.round((1 - bytes.length / before) * 100) }));
  }),
  saveImages: () => busy(async () => {
    const list = need(), fmt = $('#format').value, dpi = +$('#dpi').value, files = [];
    for (const [i, p] of list.entries()) {
      progress(t('converting', { i: i + 1, n: list.length }));
      const [w] = await displaySize(sources, p), c = await renderPage(sources, p, dpi / 72), unit = c.width / w;
      drawMarks(c.getContext('2d'), c.width, c.height, p, unit);
      drawStamps(c.getContext('2d'), c.width, c.height, stamp(), pages.indexOf(p) + 1, pages.length, unit);
      files.push({ name: `page-${String(pages.indexOf(p) + 1).padStart(3, '0')}.${fmt}`, data: await encodeImage(c, fmt, dpi) });
      await tick();
    }
    if (files.length === 1) await save(new Blob([files[0].data]), files[0].name);
    else await save(enc.zip(files), `pages-${fmt}.zip`);
  })
};

document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.act) try { actions[b.dataset.act](); } catch (err) { toast(err.message); }
  if (b.dataset.tool) setTool(tool === b.dataset.tool ? null : b.dataset.tool);
  if (b.dataset.tab) {
    setTool(null);
    $$('#tabs button').forEach(x => x.classList.toggle('on', x === b));
    $$('.tab').forEach(x => x.hidden = x.dataset.tab !== b.dataset.tab);
    drawPreview();
  }
});
function setTool(name) {
  tool = name;
  $$('[data-tool]').forEach(b => b.classList.toggle('on', b.dataset.tool === name));
  $('#preview').classList.toggle('tool', !!name);
  if (name === 'erase') toast(t('eraseHint'));
  if (name === 'pick') toast(t('pickHint'));
}
$('#undo').onclick = () => { if (!history.length) return; pages = history.pop(); $('#undo').disabled = !history.length; thumbCache.clear(); refresh(); };

// ---------- 보정 값 ----------
for (const el of $$('[data-adj], #skew')) {
  el.addEventListener('input', () => { const o = $('#o-' + (el.dataset.adj || 'skew')); if (o) o.textContent = el.value; });
  el.addEventListener('change', () => {
    const list = targets(); if (!list.length) return;
    remember();
    const k = el.dataset.adj;
    for (const p of list) {
      if (!k) { p.skew = +el.value; p.ocr = null; }
      else p.adjust[k] = el.type === 'checkbox' ? el.checked : k === 'mode' ? el.value : +el.value;
    }
    changed(list);
  });
}
for (const el of $$('[id^=wm-], #number')) el.addEventListener('input', () => paint());

// ---------- 미리보기 위에서 그리기 ----------
const view = $('#preview');
let stroke = null;
const at = e => { const r = view.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height].map(v => Math.max(0, Math.min(1, v))); };
view.addEventListener('pointerdown', e => {
  const p = cur(); if (!tool || !p || base?.page !== p) return;
  const [x, y] = at(e), color = $('#color').value;
  if (tool === 'pick') {
    const d = base.canvas.getContext('2d').getImageData(Math.min(base.canvas.width - 1, x * base.canvas.width), Math.min(base.canvas.height - 1, y * base.canvas.height), 1, 1).data;
    const list = targets(); remember(); list.forEach(q => q.adjust.dropColor = [d[0], d[1], d[2]]);
    setTool(null); changed(list); return;
  }
  if (tool === 'memo') {
    const text = prompt(t('memoPrompt'));
    if (text) { remember(); p.marks.push({ type: 'memo', x, y, text, color }); changed([p]); }
    return;
  }
  view.setPointerCapture(e.pointerId);
  stroke = tool === 'pen' ? { type: 'pen', pts: [[x, y]], color } : { type: tool, x, y, w: 0, h: 0, color, x0: x, y0: y };
});
view.addEventListener('pointermove', e => {
  if (!stroke) return;
  const [x, y] = at(e);
  if (stroke.type === 'pen') stroke.pts.push([x, y]);
  else Object.assign(stroke, { x: Math.min(x, stroke.x0), y: Math.min(y, stroke.y0), w: Math.abs(x - stroke.x0), h: Math.abs(y - stroke.y0) });
  paint(stroke);
});
view.addEventListener('pointerup', () => {
  const s = stroke; stroke = null;
  if (!s || (s.type !== 'pen' && (s.w < .005 || s.h < .005)) || (s.type === 'pen' && s.pts.length < 2)) return paint();
  remember();
  const { x0, y0, ...mark } = s;
  if (s.type === 'erase') {
    const list = selected.size ? targets() : [cur()];
    list.forEach(p => p.erase.push({ x: s.x, y: s.y, w: s.w, h: s.h }));
    changed(list);
  } else { cur().marks.push(mark); changed([cur()]); }
});

// ---------- 언어 ----------
const ocrLang = { ko: 'kor+eng', en: 'eng', es: 'spa+eng', ja: 'jpn+eng', 'zh-Hant': 'chi_tra+eng', 'zh-Hans': 'chi_sim+eng', de: 'deu+eng',
  fr: 'fra+eng', 'pt-BR': 'por+eng', hi: 'hin+eng', ar: 'ara+eng', id: 'ind+eng', vi: 'vie+eng' };
$('#uiLang').append(...Object.entries(LANGS).map(([v, label]) => new Option(label, v)));
$('#uiLang').value = lang; $('#lang').value = ocrLang[lang];
applyI18n(); labelFormats();
$('#uiLang').onchange = e => {
  setLang(e.target.value); $('#lang').value = ocrLang[e.target.value];
  labelFormats(); $('#textOut').value = ''; $('#toast').hidden = true; refresh();
};

// ---------- 시작 ----------
$('#file').onchange = e => { addFiles([...e.target.files]); e.target.value = ''; };
const stage = $('#stage');
addEventListener('dragover', e => { e.preventDefault(); stage.classList.add('over'); });
addEventListener('dragleave', e => { if (!e.relatedTarget) stage.classList.remove('over'); });
addEventListener('drop', e => { e.preventDefault(); stage.classList.remove('over'); if (e.dataTransfer.files.length) addFiles([...e.dataTransfer.files]); });
let resizeTimer;
addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(drawPreview, 200); });
if ('serviceWorker' in navigator && !window.Capacitor) navigator.serviceWorker.register('sw.js').catch(() => {});
