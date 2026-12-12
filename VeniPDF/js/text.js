// 글자 조각을 사람이 읽는 문자열로. 한자·가나는 단어 사이에 공백을 넣지 않는다
const CJK = /[\u3000-\u30ff\u3400-\u9fff\uf900-\ufaff\uff00-\uff60]/;
export function joinText(items) {
  let out = '';
  items.forEach((it, i) => {
    const next = items[i + 1];
    out += it.t;
    if (it.eol) out += '\n';
    else if (next && !(CJK.test(it.t.at(-1)) && CJK.test(next.t[0]))) out += ' ';
  });
  return out.trim();
}

// PDF 글자층은 화면 순서로 저장해야 아랍어·히브리어가 바르게 검색·복사된다
const RTL = /[\u0590-\u08ff\ufb1d-\ufdff\ufe70-\ufeff]/;
export const visualOrder = s => !RTL.test(s) ? s :
  [...s].reverse().join('').replace(/[0-9A-Za-z\u0660-\u0669]+(?:[.,:\/-][0-9A-Za-z\u0660-\u0669]+)*/g, run => [...run].reverse().join(''));
