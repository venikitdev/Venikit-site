// IndexedDB 래퍼. 모든 데이터는 기기에만 저장.
const STORES = ['habits', 'logs', 'categories', 'photos', 'meta'];
let db;
export function open() {
  return new Promise((res, rej) => {
    const r = indexedDB.open('dotday', 1);
    r.onupgradeneeded = () => STORES.forEach(s => r.result.createObjectStore(s, { keyPath: 'id' }));
    r.onsuccess = () => { db = r.result; db.onversionchange = () => db.close(); res(); };
    r.onerror = () => rej(r.error);
  });
}
// ops: [store, 'put'|'delete'|'clear', value] — 하나의 트랜잭션으로 처리
export function write(ops) {
  if (!ops.length) return Promise.resolve();
  return new Promise((res, rej) => {
    const t = db.transaction([...new Set(ops.map(o => o[0]))], 'readwrite');
    t.oncomplete = () => res();
    t.onabort = t.onerror = () => rej(t.error);
    for (const [s, op, v] of ops) op === 'clear' ? t.objectStore(s).clear() : t.objectStore(s)[op](v);
  });
}
const req = r => new Promise((res, rej) => { r.onsuccess = () => res(r.result); r.onerror = () => rej(r.error); });
export const all = s => req(db.transaction(s).objectStore(s).getAll());
export const get = (s, id) => req(db.transaction(s).objectStore(s).get(id));
