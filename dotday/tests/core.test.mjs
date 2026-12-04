import test from 'node:test';
import assert from 'node:assert/strict';
import * as C from '../js/core.js';
const all = [0,1,2,3,4,5,6];

test('날짜 계산', () => {
  assert.equal(C.addDays('2026-12-31', 1), '2027-01-01');
  assert.equal(C.addDays('2028-03-01', -1), '2028-02-29');
});
test('오늘 미완료여도 스트릭 유지, 어제 빠지면 끊김', () => {
  const d = new Set(['2026-12-01', '2026-12-02', '2026-12-03']);
  assert.deepEqual(C.streak(d, all, '2026-12-04'), { current: 3, best: 3 });
  assert.deepEqual(C.streak(d, all, '2026-12-05'), { current: 0, best: 3 });
});
test('쉬는 요일은 건너뜀', () => { // 12/4 금, 12/7 월
  assert.equal(C.streak(new Set(['2026-12-04', '2026-12-07']), [1,2,3,4,5], '2026-12-07').current, 2);
});
test('수치 목표는 하루 합계로 판정', () => {
  const g = { id: 'a', type: 'number', target: 6 };
  const log = (date, value) => ({ habitId: 'a', date, value });
  assert.deepEqual([...C.doneDays(g, [log('2026-12-01', 3), log('2026-12-01', 3), log('2026-12-02', 5)])], ['2026-12-01']);
});
test('배지', () => {
  const logs = ['2026-11-01', '2026-11-10', '2026-11-11', '2026-11-12'].map((date, i) => ({ id: 'l' + i, date, cat: 'move' }));
  const got = C.badges(logs, [], '2026-12-04').filter(b => b.earned).map(b => b.id);
  assert.deepEqual(got, ['first', 's3', 'back']);
});
test('추천은 기존 목표 제외', () => {
  const r = C.recommend('work', ['물'], 10);
  assert.equal(r.length, 4); assert.ok(!r.some(x => x.name === '물'));
});
test('백업 검증', () => {
  const base = { app: 'dotday', version: 1, categories: [], habits: [], logs: [], photos: [] };
  assert.doesNotThrow(() => C.parseBackup(JSON.stringify(base)));
  assert.throws(() => C.parseBackup('x'));
  assert.throws(() => C.parseBackup(JSON.stringify({ ...base, photos: [{ id: 'p', data: 'https://evil/x.png' }] })));
  assert.throws(() => C.parseBackup(JSON.stringify({ ...base, logs: [{ id: 'l', cat: 'move', date: '2026-02-30' }] })));
});
