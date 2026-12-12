import { renderPage, displaySize, nativeText, visibleText, drawMarks, drawStamps } from './render.js';
import { hasPixelEdits, makeCanvas } from './filters.js';
import { GLYPHLESS_TTF } from './glyphfont.js';
import { t } from './i18n.js';
import { visualOrder } from './text.js';
const L = () => window.PDFLib;

export const canvasBytes = (c, type, q) => new Promise((res, rej) =>
  c.toBlob(async b => b ? res(new Uint8Array(await b.arrayBuffer())) : rej(new Error(t('imageFail'))), type, q));

export const needsRaster = (sources, p) =>
  p.skew !== 0 || hasPixelEdits(p.adjust) || p.erase.length > 0 || sources.get(p.src).rasterOnly;

// 모든 언어를 담는 투명 텍스트용 글꼴(Type0 + 빈 글리프)
function invisibleFont(out) {
  const { PDFName, PDFString } = L(), ctx = out.context, cids = new Map();
  const ref = ctx.nextRef();
  return {
    ref,
    encode(text) {
      let hex = '';
      for (const ch of text) {
        if (!cids.has(ch) && cids.size < 65534) cids.set(ch, cids.size + 1);
        hex += (cids.get(ch) || 0).toString(16).padStart(4, '0');
      }
      return hex;
    },
    finish() {
      const ttf = Uint8Array.from(atob(GLYPHLESS_TTF), c => c.charCodeAt(0));
      const file = ctx.register(ctx.flateStream(ttf, { Length1: ttf.length }));
      const gidMap = new Uint8Array(131072); for (let i = 1; i < gidMap.length; i += 2) gidMap[i] = 1;
      const desc = ctx.register(ctx.obj({ Type: 'FontDescriptor', FontName: 'GlyphLessFont', Flags: 5,
        FontBBox: [0, 0, 500, 1000], Ascent: 1000, Descent: -1, CapHeight: 1000, ItalicAngle: 0, StemV: 80, FontFile2: file }));
      const cidFont = ctx.register(ctx.obj({ Type: 'Font', Subtype: 'CIDFontType2', BaseFont: 'GlyphLessFont',
        CIDSystemInfo: { Registry: PDFString.of('Adobe'), Ordering: PDFString.of('Identity'), Supplement: 0 },
        FontDescriptor: desc, DW: 500, CIDToGIDMap: ctx.register(ctx.flateStream(gidMap)) }));
      const hex4 = n => n.toString(16).padStart(4, '0');
      const rows = [...cids].map(([ch, id]) =>
        `<${hex4(id)}> <${Array.from({ length: ch.length }, (_, i) => hex4(ch.charCodeAt(i))).join('')}>`);
      let body = '';
      for (let i = 0; i < rows.length; i += 100) {
        const part = rows.slice(i, i + 100);
        body += `${part.length} beginbfchar\n${part.join('\n')}\nendbfchar\n`;
      }
      const cmap = `/CIDInit /ProcSet findresource begin\n12 dict begin\nbegincmap\n/CIDSystemInfo << /Registry (Adobe) /Ordering (UCS) /Supplement 0 >> def\n/CMapName /Adobe-Identity-UCS def\n/CMapType 2 def\n1 begincodespacerange\n<0000> <FFFF>\nendcodespacerange\n${body}endcmap\nCMapName currentdict /CMap defineresource pop\nend\nend`;
      ctx.assign(ref, ctx.obj({ Type: 'Font', Subtype: 'Type0', BaseFont: 'GlyphLessFont', Encoding: 'Identity-H',
        DescendantFonts: [cidFont], ToUnicode: ctx.register(ctx.flateStream(cmap)) }));
    }
  };
}

// matrix: 보이는 좌표(좌하단 원점, pt) → 페이지 사용자 좌표
function addText(pdfPage, font, items, matrix, W, H) {
  const { PDFName, PDFOperator, PDFHexString, PDFNumber } = L();
  const n = v => PDFNumber.of(Math.round(v * 1000) / 1000);
  const op = (name, ...args) => PDFOperator.of(name, args);
  pdfPage.node.setFontDictionary(PDFName.of('VeniOCR'), font.ref);
  const ops = [op('q'), op('cm', ...matrix.map(n)), op('BT'), op('Tr', n(3))];
  for (const it of items) {
    const x0 = it.p0[0] * W, y0 = (1 - it.p0[1]) * H, x1 = it.p1[0] * W, y1 = (1 - it.p1[1]) * H;
    const len = Math.hypot(x1 - x0, y1 - y0), count = [...it.t].length;
    if (!len || !count || !it.size) continue;
    const c = (x1 - x0) / len, s = (y1 - y0) / len;
    ops.push(op('Tf', PDFName.of('VeniOCR'), n(it.size)), op('Tz', n(100 * len / (count * .5 * it.size))),
      op('Tm', n(c), n(s), n(-s), n(c), n(x0), n(y0)), op('Tj', PDFHexString.of(font.encode(visualOrder(it.t + ' ')))));
  }
  ops.push(op('ET'), op('Q'));
  pdfPage.pushOperators(...ops);
}

async function addOverlay(out, pdfPage, page, stamp, no, total, matrix, W, H) {
  if (!page.marks.length && !stamp.wm.text && stamp.number === 'none') return;
  const unit = Math.min(2.5, Math.sqrt(12e6 / (W * H))), c = makeCanvas(W * unit, H * unit), ctx = c.getContext('2d');
  drawMarks(ctx, c.width, c.height, page, unit);
  drawStamps(ctx, c.width, c.height, stamp, no, total, unit);
  const img = await out.embedPng(await canvasBytes(c, 'image/png'));
  const { pushGraphicsState, popGraphicsState, concatTransformationMatrix } = L();
  pdfPage.pushOperators(pushGraphicsState(), concatTransformationMatrix(...matrix));
  pdfPage.drawImage(img, { x: 0, y: 0, width: W, height: H });
  pdfPage.pushOperators(popGraphicsState());
}

/**
 * opts: { compress: null | {dpi, quality}, stamp, onProgress }
 * 픽셀 편집이 없는 쪽은 원본 벡터·글자를 그대로 보존한다.
 */
export async function buildPdf(sources, pages, opts) {
  const { PDFDocument, degrees } = L();
  const out = await PDFDocument.create(), font = invisibleFont(out), libs = new Map();
  let usedFont = false;

  const lib = async id => {
    if (!libs.has(id)) libs.set(id, await PDFDocument.load(sources.get(id).bytes, { updateMetadata: false }));
    return libs.get(id);
  };
  // 벡터 복사는 원본별로 한 번에 해야 글꼴·이미지가 중복 저장되지 않는다
  const vector = p => !opts.compress && sources.get(p.src).kind === 'pdf' && !needsRaster(sources, p) && !p.flip;
  const copied = new Map();
  for (const id of new Set(pages.filter(vector).map(p => p.src))) {
    const list = pages.filter(p => p.src === id && vector(p));
    const result = await out.copyPages(await lib(id), list.map(p => p.index));
    list.forEach((p, i) => copied.set(p, result[i]));
  }

  for (let i = 0; i < pages.length; i++) {
    const page = pages[i], src = sources.get(page.src);
    opts.onProgress?.(i + 1, pages.length);
    const [W, H] = await displaySize(sources, page);
    let pdfPage, matrix = [1, 0, 0, 1, 0, 0], text = visibleText(page, page.ocr || [], H);

    if (vector(page)) {
      pdfPage = out.addPage(copied.get(page));
      const rot = (((pdfPage.getRotation().angle + page.rot) % 360) + 360) % 360;
      pdfPage.setRotation(degrees(rot));
      const { x, y, width: w, height: h } = pdfPage.getCropBox();
      matrix = { 0: [1, 0, 0, 1, x, y], 90: [0, 1, -1, 0, x + w, y], 180: [-1, 0, 0, -1, x + w, y + h], 270: [0, -1, 1, 0, x, y + h] }[rot];
    } else {
      pdfPage = out.addPage([W, H]);
      const scale = opts.compress ? opts.compress.dpi / 72 : src.kind === 'image' ? src.bitmap.width / src.wPt : 200 / 72;
      const c = await renderPage(sources, page, scale);
      const png = page.adjust.mode === 'bw' || (!opts.compress && src.type === 'image/png');
      const bytes = await canvasBytes(c, png ? 'image/png' : 'image/jpeg', opts.compress?.quality ?? .92);
      const img = png ? await out.embedPng(bytes) : await out.embedJpg(bytes);
      pdfPage.drawImage(img, { x: 0, y: 0, width: W, height: H });
      c.width = c.height = 1;
      if (!page.ocr) text = await nativeText(sources, page); // 이미지화해도 원래 글자는 검색 가능하게
    }
    await addOverlay(out, pdfPage, page, opts.stamp, i + 1, pages.length, matrix, W, H);
    if (text.length) { addText(pdfPage, font, text, matrix, W, H); usedFont = true; }
  }
  if (usedFont) font.finish();
  out.setProducer('Veni PDF');
  return out.save({ useObjectStreams: true });
}

// Acrobat 등이 "워터마크"로 표시해 넣은 객체와 워터마크/스탬프 주석만 제거 (원본 화질 유지)
export async function stripWatermarkObjects(bytes) {
  const { PDFDocument, PDFName, PDFArray, PDFRawStream, decodePDFRawStream } = L();
  const doc = await PDFDocument.load(bytes, { updateMetadata: false });
  let removed = 0;
  const clean = stream => {
    if (!(stream instanceof PDFRawStream)) return null;
    let s = '';
    const raw = decodePDFRawStream(stream).decode();
    for (let i = 0; i < raw.length; i += 32768) s += String.fromCharCode(...raw.subarray(i, i + 32768));
    const start = /\/Artifact\s*<<(?:(?!>>\s*BDC)[\s\S])*?\/Subtype\s*\/Watermark(?:(?!>>\s*BDC)[\s\S])*?>>\s*BDC/;
    let changed = false, m;
    while ((m = start.exec(s))) {
      const re = /\b(BDC|BMC|EMC)\b/g; re.lastIndex = m.index + m[0].length;
      let depth = 1, t;
      while (depth && (t = re.exec(s))) depth += t[1] === 'EMC' ? -1 : 1;
      if (depth) break;
      s = s.slice(0, m.index) + s.slice(re.lastIndex); changed = true; removed++;
    }
    return changed ? Uint8Array.from(s, c => c.charCodeAt(0)) : null;
  };
  for (const page of doc.getPages()) {
    const contents = page.node.Contents();
    const refs = contents instanceof PDFArray ? contents.asArray() : [page.node.get(PDFName.of('Contents'))];
    for (const ref of refs) {
      const data = ref && clean(doc.context.lookup(ref));
      if (data) doc.context.assign(ref, doc.context.flateStream(data));
    }
    const annots = page.node.Annots();
    if (!annots) continue;
    for (let i = annots.size() - 1; i >= 0; i--) {
      const sub = annots.lookup(i)?.get?.(PDFName.of('Subtype'))?.toString();
      if (sub === '/Watermark') { annots.remove(i); removed++; }
    }
  }
  return { removed, bytes: removed ? await doc.save() : bytes };
}
