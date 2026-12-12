// 브라우저가 기본 지원하지 않는 저장 형식(BMP/TIFF/GIF/ICO/SVG)과 ZIP
const enc = new TextEncoder();
function writer(size) {
  const buf = new Uint8Array(size), v = new DataView(buf.buffer); let p = 0;
  return { buf,
    u8: x => { buf[p++] = x; }, u16: x => { v.setUint16(p, x, true); p += 2; },
    u32: x => { v.setUint32(p, x >>> 0, true); p += 4; }, bytes: b => { buf.set(b, p); p += b.length; } };
}
const pixels = c => c.getContext('2d').getImageData(0, 0, c.width, c.height).data;

export function encodeBMP(c) {
  const { width: w, height: h } = c, d = pixels(c), row = (w * 3 + 3) & ~3, o = writer(54 + row * h);
  o.u16(0x4d42); o.u32(o.buf.length); o.u32(0); o.u32(54);
  o.u32(40); o.u32(w); o.u32(h); o.u16(1); o.u16(24); o.u32(0); o.u32(row * h); o.u32(2835); o.u32(2835); o.u32(0); o.u32(0);
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const s = ((h - 1 - y) * w + x) * 4, t = 54 + y * row + x * 3;
    o.buf[t] = d[s + 2]; o.buf[t + 1] = d[s + 1]; o.buf[t + 2] = d[s];
  }
  return o.buf;
}

export function encodeTIFF(c, dpi) {
  const { width: w, height: h } = c, d = pixels(c), n = w * h * 3, tags = 12;
  const ifd = 8, extra = ifd + 2 + tags * 12 + 4, start = extra + 6 + 8 + 8, o = writer(start + n);
  o.u16(0x4949); o.u16(42); o.u32(ifd); o.u16(tags);
  const tag = (id, type, count, val) => { o.u16(id); o.u16(type); o.u32(count); o.u32(val); };
  tag(256, 4, 1, w); tag(257, 4, 1, h); tag(258, 3, 3, extra); tag(259, 3, 1, 1); tag(262, 3, 1, 2);
  tag(273, 4, 1, start); tag(277, 3, 1, 3); tag(278, 4, 1, h); tag(279, 4, 1, n);
  tag(282, 5, 1, extra + 6); tag(283, 5, 1, extra + 14); tag(296, 3, 1, 2);
  o.u32(0); o.u16(8); o.u16(8); o.u16(8); o.u32(dpi); o.u32(1); o.u32(dpi); o.u32(1);
  for (let i = 0, t = start; i < d.length; i += 4) { o.buf[t++] = d[i]; o.buf[t++] = d[i + 1]; o.buf[t++] = d[i + 2]; }
  return o.buf;
}

// GIF: 6×7×6=252색 고정 팔레트 + 디더링 + LZW
export function encodeGIF(c) {
  const { width: w, height: h } = c, src = Float32Array.from(pixels(c)), idx = new Uint8Array(w * h);
  const levels = [6, 7, 6];
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const p = (y * w + x) * 4, q = [0, 0, 0];
    for (let k = 0; k < 3; k++) {
      const v = Math.max(0, Math.min(255, src[p + k])), step = 255 / (levels[k] - 1);
      q[k] = Math.round(v / step);
      const e = v - q[k] * step;
      if (x + 1 < w) src[p + 4 + k] += e * 7 / 16;
      if (y + 1 < h) {
        if (x > 0) src[p + (w - 1) * 4 + k] += e * 3 / 16;
        src[p + w * 4 + k] += e * 5 / 16;
        if (x + 1 < w) src[p + (w + 1) * 4 + k] += e / 16;
      }
    }
    idx[y * w + x] = q[0] * 42 + q[1] * 6 + q[2];
  }
  const out = [], le = v => out.push(v & 255, v >> 8);
  out.push(...enc.encode('GIF89a')); le(w); le(h); out.push(0xf7, 0, 0);
  for (let i = 0; i < 256; i++) {
    if (i < 252) out.push(Math.round((i / 42 | 0) * 51), Math.round((i / 6 % 7 | 0) * 42.5), (i % 6) * 51);
    else out.push(0, 0, 0);
  }
  out.push(0x2c); le(0); le(0); le(w); le(h); out.push(0, 8);
  let bits = 0, nbits = 0, size = 9, next = 258, block = [], table = new Map();
  const flush = () => { if (block.length) { out.push(block.length); for (const b of block) out.push(b); block = []; } };
  const emit = code => {
    bits |= code << nbits; nbits += size;
    while (nbits >= 8) { block.push(bits & 255); bits >>>= 8; nbits -= 8; if (block.length === 255) flush(); }
  };
  emit(256);
  let cur = idx[0];
  for (let i = 1; i < idx.length; i++) {
    const k = idx[i], key = cur * 256 + k, hit = table.get(key);
    if (hit !== undefined) { cur = hit; continue; }
    emit(cur);
    if (next < 4096) { table.set(key, next); if (next === (1 << size) && size < 12) size++; next++; }
    else { emit(256); table = new Map(); size = 9; next = 258; }
    cur = k;
  }
  emit(cur); emit(257);
  if (nbits > 0) block.push(bits & 255);
  flush(); out.push(0, 0x3b);
  return Uint8Array.from(out);
}

export function encodeICO(png, w, h) {
  const o = writer(22 + png.length);
  o.u16(0); o.u16(1); o.u16(1); o.u8(w >= 256 ? 0 : w); o.u8(h >= 256 ? 0 : h); o.u8(0); o.u8(0);
  o.u16(1); o.u16(32); o.u32(png.length); o.u32(22); o.bytes(png);
  return o.buf;
}

export const encodeSVG = c => enc.encode(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${c.width}" height="${c.height}"><image width="${c.width}" height="${c.height}" href="${c.toDataURL('image/png')}"/></svg>`);

const CRC = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xedb88320 ^ (n >>> 1) : n >>> 1; return n >>> 0; });
const crc32 = d => { let c = ~0; for (let i = 0; i < d.length; i++) c = CRC[(c ^ d[i]) & 255] ^ (c >>> 8); return (~c) >>> 0; };

export function zip(files) { // [{name, data}] 무압축 저장
  const parts = [], central = []; let offset = 0;
  for (const f of files) {
    const name = enc.encode(f.name), crc = crc32(f.data), n = f.data.length;
    const l = writer(30 + name.length);
    l.u32(0x04034b50); l.u16(20); l.u16(0x800); l.u16(0); l.u32(0x00210000); l.u32(crc); l.u32(n); l.u32(n); l.u16(name.length); l.u16(0); l.bytes(name);
    const c = writer(46 + name.length);
    c.u32(0x02014b50); c.u16(20); c.u16(20); c.u16(0x800); c.u16(0); c.u32(0x00210000); c.u32(crc); c.u32(n); c.u32(n);
    c.u16(name.length); c.u16(0); c.u16(0); c.u16(0); c.u16(0); c.u32(0); c.u32(offset); c.bytes(name);
    parts.push(l.buf, f.data); central.push(c.buf); offset += l.buf.length + n;
  }
  const csize = central.reduce((s, c) => s + c.length, 0), e = writer(22);
  e.u32(0x06054b50); e.u16(0); e.u16(0); e.u16(files.length); e.u16(files.length); e.u32(csize); e.u32(offset); e.u16(0);
  return new Blob([...parts, ...central, e.buf], { type: 'application/zip' });
}
