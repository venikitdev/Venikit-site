/*! Venikit apps links | https://venikit.com/venikit-apps.js
 *  기본 동작: 화면에 아무것도 띄우지 않고, Venikit 웹앱의 이름·주소 목록만 제공합니다.
 *  사이트가 표시한 자리에 링크를 채워 줍니다. 디자인은 각 사이트의 CSS로 정합니다.
 *    <script src="https://venikit.com/venikit-apps.js" defer></script>
 *    <ul data-venikit-apps></ul>            → <li><a href>이름</a></li> 목록
 *    <nav data-venikit-apps></nav>          → <a href>이름</a> 링크들 (div, span 등도 동일)
 *    <select data-venikit-apps></select>    → 드롭다운(선택하면 이동)
 *  자리 옵션(속성): data-lang="ko"  data-include-home="false"  data-exclude-current="true"  data-target="_blank"
 *    data-name-format="en-local|local|en" (기본 en-local: "PixelMaker (픽셀만들기)", 영어는 "PixelMaker" 하나)
 *  코드에서: VenikitApps.list({lang, includeHome, excludeCurrent, format}) → [{id, name, en, local, url, current}], VenikitApps.refresh()
 *  <html lang> 가 바뀌면(언어 전환) 자동으로 다시 그립니다. 목록은 영어 이름 알파벳순(홈이 맨 앞)입니다.
 *  준비되면 document 에 'venikit-apps:ready' 이벤트가 발생합니다.
 *  예전처럼 떠 있는 드롭다운이 필요하면 script 태그에 data-ui="dropdown" (data-position, data-theme 선택).
 *  이 파일은 src/build.py 가 자동 생성합니다. 직접 고치지 마세요. */
(function () {
  "use strict";
  var DATA = {"version":2,"updated":"2026-12-12","format":"en-local","home":{"url":"https://venikit.com/","en":"Venikit Home","local":{"ko":"홈","es":"Inicio","ja":"ホーム","zh-Hans":"首页","zh-Hant":"首頁","de":"Start","fr":"Accueil","pt":"Início","hi":"होम","ar":"الرئيسية","id":"Beranda","vi":"Trang chủ"},"label":{"en":"Venikit Home","ko":"Venikit Home (홈)","es":"Venikit Home (Inicio)","ja":"Venikit Home (ホーム)","zh-Hans":"Venikit Home (首页)","zh-Hant":"Venikit Home (首頁)","de":"Venikit Home (Start)","fr":"Venikit Home (Accueil)","pt":"Venikit Home (Início)","hi":"Venikit Home (होम)","ar":"Venikit Home (الرئيسية)","id":"Venikit Home (Beranda)","vi":"Venikit Home (Trang chủ)"}},"label":{"ko":"웹앱","en":"Web apps","es":"Apps web","ja":"ウェブアプリ","zh-Hans":"网页应用","zh-Hant":"網頁應用","de":"Web-Apps","fr":"Applis web","pt":"Apps web","hi":"वेब ऐप्स","ar":"تطبيقات الويب","id":"Aplikasi web","vi":"Ứng dụng web"},"apps":[{"id":"dotday","url":"https://dotday.venikit.com","en":"DotDay","local":{"ko":"닷데이","es":"Registro de hábitos","ja":"習慣記録","zh-Hans":"习惯记录","zh-Hant":"習慣紀錄","de":"Gewohnheits-Tracker","fr":"Suivi d’habitudes","pt":"Registro de hábitos","hi":"आदत ट्रैकर","ar":"متتبّع العادات","id":"Pelacak kebiasaan","vi":"Theo dõi thói quen"},"label":{"en":"DotDay","ko":"DotDay (닷데이)","es":"DotDay (Registro de hábitos)","ja":"DotDay (習慣記録)","zh-Hans":"DotDay (习惯记录)","zh-Hant":"DotDay (習慣紀錄)","de":"DotDay (Gewohnheits-Tracker)","fr":"DotDay (Suivi d’habitudes)","pt":"DotDay (Registro de hábitos)","hi":"DotDay (आदत ट्रैकर)","ar":"DotDay (متتبّع العادات)","id":"DotDay (Pelacak kebiasaan)","vi":"DotDay (Theo dõi thói quen)"}},{"id":"html","url":"https://html.venikit.com","en":"HTML Runner","local":{"ko":"HTML 실행기","es":"Ejecutar HTML","ja":"HTML実行","zh-Hans":"运行 HTML","zh-Hant":"執行 HTML","de":"HTML ausführen","fr":"Exécuter du HTML","pt":"Executar HTML","hi":"HTML चलाएँ","ar":"تشغيل HTML","id":"Jalankan HTML","vi":"Chạy HTML"},"label":{"en":"HTML Runner","ko":"HTML Runner (HTML 실행기)","es":"HTML Runner (Ejecutar HTML)","ja":"HTML Runner (HTML実行)","zh-Hans":"HTML Runner (运行 HTML)","zh-Hant":"HTML Runner (執行 HTML)","de":"HTML Runner (HTML ausführen)","fr":"HTML Runner (Exécuter du HTML)","pt":"HTML Runner (Executar HTML)","hi":"HTML Runner (HTML चलाएँ)","ar":"HTML Runner (تشغيل HTML)","id":"HTML Runner (Jalankan HTML)","vi":"HTML Runner (Chạy HTML)"}},{"id":"kuji","url":"https://kuji.venikit.com","en":"Pinball Kuji","local":{"ko":"핀볼 쿠지","es":"Sorteo con pinball","ja":"ピンボールくじ","zh-Hans":"弹珠抽签","zh-Hant":"彈珠抽籤","de":"Pinball-Verlosung","fr":"Tirage au sort pinball","pt":"Sorteio de pinball","hi":"पिनबॉल पर्ची","ar":"قرعة البنبال","id":"Undian pinball","vi":"Bốc thăm pinball"},"label":{"en":"Pinball Kuji","ko":"Pinball Kuji (핀볼 쿠지)","es":"Pinball Kuji (Sorteo con pinball)","ja":"Pinball Kuji (ピンボールくじ)","zh-Hans":"Pinball Kuji (弹珠抽签)","zh-Hant":"Pinball Kuji (彈珠抽籤)","de":"Pinball Kuji (Pinball-Verlosung)","fr":"Pinball Kuji (Tirage au sort pinball)","pt":"Pinball Kuji (Sorteio de pinball)","hi":"Pinball Kuji (पिनबॉल पर्ची)","ar":"Pinball Kuji (قرعة البنبال)","id":"Pinball Kuji (Undian pinball)","vi":"Pinball Kuji (Bốc thăm pinball)"}},{"id":"pixelmaker","url":"https://pixel.venikit.com","en":"PixelMaker","local":{"ko":"픽셀만들기","es":"Creador de pixel art","ja":"ドット絵メーカー","zh-Hans":"像素画生成器","zh-Hant":"像素畫產生器","de":"Pixelart-Generator","fr":"Créateur de pixel art","pt":"Criador de pixel art","hi":"पिक्सेल आर्ट मेकर","ar":"صانع فن البكسل","id":"Pembuat pixel art","vi":"Tạo pixel art"},"label":{"en":"PixelMaker","ko":"PixelMaker (픽셀만들기)","es":"PixelMaker (Creador de pixel art)","ja":"PixelMaker (ドット絵メーカー)","zh-Hans":"PixelMaker (像素画生成器)","zh-Hant":"PixelMaker (像素畫產生器)","de":"PixelMaker (Pixelart-Generator)","fr":"PixelMaker (Créateur de pixel art)","pt":"PixelMaker (Criador de pixel art)","hi":"PixelMaker (पिक्सेल आर्ट मेकर)","ar":"PixelMaker (صانع فن البكسل)","id":"PixelMaker (Pembuat pixel art)","vi":"PixelMaker (Tạo pixel art)"}},{"id":"tempolab","url":"https://tempo.venikit.com","en":"TempoLab","local":{"ko":"템포랩","es":"Práctica musical","ja":"音楽練習ツール","zh-Hans":"音乐练习工具","zh-Hant":"音樂練習工具","de":"Musik-Übungstool","fr":"Pratique musicale","pt":"Prática musical","hi":"संगीत अभ्यास","ar":"تمرين موسيقي","id":"Latihan musik","vi":"Luyện tập âm nhạc"},"label":{"en":"TempoLab","ko":"TempoLab (템포랩)","es":"TempoLab (Práctica musical)","ja":"TempoLab (音楽練習ツール)","zh-Hans":"TempoLab (音乐练习工具)","zh-Hant":"TempoLab (音樂練習工具)","de":"TempoLab (Musik-Übungstool)","fr":"TempoLab (Pratique musicale)","pt":"TempoLab (Prática musical)","hi":"TempoLab (संगीत अभ्यास)","ar":"TempoLab (تمرين موسيقي)","id":"TempoLab (Latihan musik)","vi":"TempoLab (Luyện tập âm nhạc)"}},{"id":"ladder","url":"https://ladder.venikit.com","en":"VeniLadder","local":{"ko":"동물 사다리타기","es":"Sorteo de escalera","ja":"あみだくじ","zh-Hans":"爬梯抽签","zh-Hant":"鬼腳圖","de":"Leiter-Lotterie","fr":"Tirage à l’échelle","pt":"Sorteio da escada","hi":"सीढ़ी पर्ची","ar":"قرعة السلّم","id":"Undian tangga","vi":"Bốc thăm leo thang"},"label":{"en":"VeniLadder","ko":"VeniLadder (동물 사다리타기)","es":"VeniLadder (Sorteo de escalera)","ja":"VeniLadder (あみだくじ)","zh-Hans":"VeniLadder (爬梯抽签)","zh-Hant":"VeniLadder (鬼腳圖)","de":"VeniLadder (Leiter-Lotterie)","fr":"VeniLadder (Tirage à l’échelle)","pt":"VeniLadder (Sorteio da escada)","hi":"VeniLadder (सीढ़ी पर्ची)","ar":"VeniLadder (قرعة السلّم)","id":"VeniLadder (Undian tangga)","vi":"VeniLadder (Bốc thăm leo thang)"}},{"id":"venipdf","url":"https://pdf.venikit.com","en":"VeniPDF","local":{"ko":"베니PDF","es":"Editor de PDF","ja":"PDF編集","zh-Hans":"PDF 编辑","zh-Hant":"PDF 編輯","de":"PDF-Editor","fr":"Éditeur PDF","pt":"Editor de PDF","hi":"PDF एडिटर","ar":"محرّر PDF","id":"Editor PDF","vi":"Sửa PDF"},"label":{"en":"VeniPDF","ko":"VeniPDF (베니PDF)","es":"VeniPDF (Editor de PDF)","ja":"VeniPDF (PDF編集)","zh-Hans":"VeniPDF (PDF 编辑)","zh-Hant":"VeniPDF (PDF 編輯)","de":"VeniPDF (PDF-Editor)","fr":"VeniPDF (Éditeur PDF)","pt":"VeniPDF (Editor de PDF)","hi":"VeniPDF (PDF एडिटर)","ar":"VeniPDF (محرّر PDF)","id":"VeniPDF (Editor PDF)","vi":"VeniPDF (Sửa PDF)"}},{"id":"venipic","url":"https://pic.venikit.com","en":"VeniPic","local":{"ko":"베니픽","es":"Convertir y reducir imágenes","ja":"画像変換・圧縮","zh-Hans":"图片转换与压缩","zh-Hant":"圖片轉換與壓縮","de":"Bilder umwandeln","fr":"Convertir des images","pt":"Converter imagens","hi":"इमेज बदलें और घटाएँ","ar":"تحويل الصور وتصغيرها","id":"Ubah gambar","vi":"Chuyển đổi ảnh"},"label":{"en":"VeniPic","ko":"VeniPic (베니픽)","es":"VeniPic (Convertir y reducir imágenes)","ja":"VeniPic (画像変換・圧縮)","zh-Hans":"VeniPic (图片转换与压缩)","zh-Hant":"VeniPic (圖片轉換與壓縮)","de":"VeniPic (Bilder umwandeln)","fr":"VeniPic (Convertir des images)","pt":"VeniPic (Converter imagens)","hi":"VeniPic (इमेज बदलें और घटाएँ)","ar":"VeniPic (تحويل الصور وتصغيرها)","id":"VeniPic (Ubah gambar)","vi":"VeniPic (Chuyển đổi ảnh)"}}]};
  var script = document.currentScript;
  function a(el, n) { return el ? el.getAttribute(n) : null; }

  function pickLang(forced) {
    var c = [forced, a(script, "data-lang"), document.documentElement.lang].concat(navigator.languages || [navigator.language]);
    for (var i = 0; i < c.length; i++) {
      if (!c[i]) continue;
      var l = String(c[i]).toLowerCase(), p = l.split("-")[0];
      var k = p === "zh" ? (/tw|hk|mo|hant/.test(l) ? "zh-Hant" : "zh-Hans") : p;
      if (DATA.label[k]) return k;
    }
    return "en";
  }
  function host(u) { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return ""; } }
  var here = location.hostname.replace(/^www\./, "");

  // 이름 표기: en-local = "영어 (해당 언어)", local = 해당 언어만, en = 영어만. 영어 페이지는 영어 이름 하나.
  function fmtName(en, local, lang, f) {
    if (!local || lang === "en" || f === "en") return en;
    if (f === "local") return local;
    if (local.toLowerCase() === en.toLowerCase()) return en;
    return en + " (" + (lang === "ar" ? "\u2068" + local + "\u2069" : local) + ")";
  }
  // 이동 가능한 목록: 홈 + 웹앱들 (정해진 주소만, 영어 이름 알파벳순)
  function list(o) {
    o = o || {};
    var lang = pickLang(o.lang), f = o.format || "en-local", out = [];
    var src = [{ id: "home", url: DATA.home.url, en: DATA.home.en, local: DATA.home.local[lang] || "" }];
    for (var i = 0; i < DATA.apps.length; i++) src.push({ id: DATA.apps[i].id, url: DATA.apps[i].url, en: DATA.apps[i].en, local: DATA.apps[i].local[lang] || "" });
    for (var j = 0; j < src.length; j++) {
      src[j].name = fmtName(src[j].en, src[j].local, lang, f);
      src[j].current = host(src[j].url) === here;
      if (src[j].id === "home" && o.includeHome === false) continue;
      if (src[j].current && o.excludeCurrent) continue;
      out.push(src[j]);
    }
    return out;
  }
  function label(lang) { var l = pickLang(lang); return DATA.label[l] || DATA.label.en; }

  function opts(el) {
    return { lang: a(el, "data-lang"), includeHome: a(el, "data-include-home") !== "false", excludeCurrent: a(el, "data-exclude-current") === "true", format: a(el, "data-name-format") || a(script, "data-name-format") || "en-local" };
  }
  var drawn = [];  // 그려진 자리들(언어가 바뀌면 다시 그림)
  function go(url, el) { if (a(el, "data-target") === "_blank") window.open(url, "_blank", "noopener"); else location.href = url; }

  function render(el, o) {
    var auto = !o; o = o || opts(el);
    if (drawn.indexOf(el) < 0) drawn.push(el);
    el.__vkOpts = auto ? null : o;
    var items = list(o), tag = el.tagName;
    while (el.firstChild) el.removeChild(el.firstChild);
    if (tag === "SELECT") {
      el.setAttribute("aria-label", label(o.lang));
      var cur = -1, i;
      for (i = 0; i < items.length; i++) if (items[i].current) cur = i;
      if (cur < 0) { var ph = document.createElement("option"); ph.value = ""; ph.textContent = label(o.lang); ph.disabled = true; ph.selected = true; el.appendChild(ph); }
      for (i = 0; i < items.length; i++) {
        var op = document.createElement("option"); op.value = items[i].url; op.textContent = items[i].name;
        if (items[i].current) op.selected = true; el.appendChild(op);
      }
      if (!el.__vk) { el.__vk = 1; el.addEventListener("change", function () { if (el.value) go(el.value, el); }); }
      return;
    }
    for (var k = 0; k < items.length; k++) {
      var link = document.createElement("a"); link.href = items[k].url; link.textContent = items[k].name;
      if (items[k].current) link.setAttribute("aria-current", "page");
      if (a(el, "data-target") === "_blank") { link.target = "_blank"; link.rel = "noopener"; }
      if (tag === "UL" || tag === "OL") { var li = document.createElement("li"); li.appendChild(link); el.appendChild(li); }
      else { el.appendChild(link); if (k < items.length - 1) el.appendChild(document.createTextNode(" ")); }
    }
  }

  function refresh() { for (var i = 0; i < drawn.length; i++) render(drawn[i], drawn[i].__vkOpts || undefined); }
  var api = { version: DATA.version, updated: DATA.updated, data: DATA, list: list, render: render, label: label, refresh: refresh };
  window.VenikitApps = api;

  // (선택) 떠 있는 드롭다운: script 태그에 data-ui="dropdown" 일 때만 표시
  function floating() {
    var pos = a(script, "data-position") || "top-right", dark = (a(script, "data-theme") || "dark") !== "light";
    var holder = document.createElement("div"); holder.id = "venikit-switcher"; holder.setAttribute("translate", "no");
    holder.style.cssText = "position:fixed;z-index:2147483000;" + (pos.indexOf("bottom") === 0 ? "bottom:10px;" : "top:10px;") + (pos.indexOf("left") > 0 ? "left:10px;" : "right:10px;");
    document.body.appendChild(holder);
    var root = holder.attachShadow ? holder.attachShadow({ mode: "open" }) : holder;
    var st = document.createElement("style");
    st.textContent = ":host{all:initial;font:14px/1.2 system-ui,sans-serif}select{font:inherit;font-weight:600;color:" + (dark ? "#fff" : "#14213D") + ";background:" + (dark ? "#14213D" : "#fff") +
      ";border:1px solid " + (dark ? "#3C4C70" : "#D5DCE7") + ";border-radius:8px;padding:8px 10px;min-height:36px;max-width:230px;cursor:pointer}select:focus-visible{outline:3px solid #FFB020;outline-offset:2px}option{color:#14213D;background:#fff}@media print{:host,select{display:none}}";
    root.appendChild(st);
    var sel = document.createElement("select"); root.appendChild(sel);
    if (a(script, "data-target")) sel.setAttribute("data-target", a(script, "data-target"));
    render(sel, { lang: a(script, "data-lang"), includeHome: true, excludeCurrent: false, format: a(script, "data-name-format") || "en-local" });
  }

  function init() {
    var els = document.querySelectorAll("[data-venikit-apps]");
    for (var i = 0; i < els.length; i++) render(els[i]);
    if (a(script, "data-ui") === "dropdown") floating();
    if (window.MutationObserver) new MutationObserver(refresh).observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    document.dispatchEvent(new CustomEvent("venikit-apps:ready", { detail: api }));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
