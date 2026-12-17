/*! Venikit apps links | https://venikit.com/venikit-apps.js
 *  기본 동작: 화면에 아무것도 띄우지 않고, Venikit 웹앱의 이름·주소 목록만 제공합니다.
 *  사이트가 표시한 자리에 링크를 채워 줍니다. 디자인은 각 사이트의 CSS로 정합니다.
 *    <script src="https://venikit.com/venikit-apps.js" defer></script>
 *    <ul data-venikit-apps></ul>            → <li><a href>이름</a></li> 목록
 *    <nav data-venikit-apps></nav>          → <a href>이름</a> 링크들 (div, span 등도 동일)
 *    <select data-venikit-apps></select>    → 드롭다운(선택하면 이동)
 *  자리 옵션(속성): data-lang="ko"  data-include-home="false"  data-exclude-current="true"  data-target="_blank"
 *  코드에서: VenikitApps.list({lang, includeHome, excludeCurrent}) → [{id, name, url, current}]
 *  준비되면 document 에 'venikit-apps:ready' 이벤트가 발생합니다.
 *  예전처럼 떠 있는 드롭다운이 필요하면 script 태그에 data-ui="dropdown" (data-position, data-theme 선택).
 *  이 파일은 src/build.py 가 자동 생성합니다. 직접 고치지 마세요. */
(function () {
  "use strict";
  var DATA = {"version":1,"updated":"2026-12-12","home":{"url":"https://venikit.com/","name":{"ko":"Venikit · 홈","en":"Venikit · Home","es":"Venikit · Inicio","ja":"Venikit · ホーム","zh-Hans":"Venikit · 首页","zh-Hant":"Venikit · 首頁","de":"Venikit · Start","fr":"Venikit · Accueil","pt":"Venikit · Início","hi":"Venikit · होम","ar":"Venikit · الرئيسية","id":"Venikit · Beranda","vi":"Venikit · Trang chủ"}},"label":{"ko":"웹앱","en":"Web apps","es":"Apps web","ja":"ウェブアプリ","zh-Hans":"网页应用","zh-Hant":"網頁應用","de":"Web-Apps","fr":"Applis web","pt":"Apps web","hi":"वेब ऐप्स","ar":"تطبيقات الويب","id":"Aplikasi web","vi":"Ứng dụng web"},"apps":[{"id":"pixelmaker","url":"https://pixel.venikit.com","name":{"ko":"픽셀만들기 (PixelMaker)","en":"PixelMaker"}},{"id":"venipic","url":"https://pic.venikit.com","name":{"ko":"VeniPic (베니픽)","en":"VeniPic"}},{"id":"dotday","url":"https://dotday.venikit.com","name":{"ko":"DotDay (닷데이)","en":"DotDay"}},{"id":"venipdf","url":"https://pdf.venikit.com","name":{"ko":"VeniPDF (베니PDF)","en":"VeniPDF"}},{"id":"tempolab","url":"https://tempo.venikit.com","name":{"ko":"TempoLab (템포랩)","en":"TempoLab"}},{"id":"kuji","url":"https://kuji.venikit.com","name":{"ko":"핀볼 쿠지 (Pinball Kuji)","en":"Pinball Kuji"}},{"id":"ladder","url":"https://ladder.venikit.com","name":{"ko":"VeniLadder (동물 사다리타기)","en":"VeniLadder"}},{"id":"html","url":"https://html.venikit.com","name":{"ko":"HTML 실행기 (HTML Runner)","en":"HTML Runner"}}]};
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

  // 이동 가능한 목록: 홈 + 웹앱들 (정해진 주소만)
  function list(o) {
    o = o || {};
    var lang = pickLang(o.lang), out = [];
    function nm(m) { return m[lang] || m.en; }
    var src = [{ id: "home", url: DATA.home.url, name: nm(DATA.home.name) }];
    for (var i = 0; i < DATA.apps.length; i++) src.push({ id: DATA.apps[i].id, url: DATA.apps[i].url, name: nm(DATA.apps[i].name) });
    for (var j = 0; j < src.length; j++) {
      src[j].current = host(src[j].url) === here;
      if (src[j].id === "home" && o.includeHome === false) continue;
      if (src[j].current && o.excludeCurrent) continue;
      out.push(src[j]);
    }
    return out;
  }
  function label(lang) { var l = pickLang(lang); return DATA.label[l] || DATA.label.en; }

  function opts(el) {
    return { lang: a(el, "data-lang"), includeHome: a(el, "data-include-home") !== "false", excludeCurrent: a(el, "data-exclude-current") === "true" };
  }
  function go(url, el) { if (a(el, "data-target") === "_blank") window.open(url, "_blank", "noopener"); else location.href = url; }

  function render(el, o) {
    o = o || opts(el);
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

  var api = { version: DATA.version, updated: DATA.updated, data: DATA, list: list, render: render, label: label };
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
    render(sel, { lang: a(script, "data-lang"), includeHome: true, excludeCurrent: false });
  }

  function init() {
    var els = document.querySelectorAll("[data-venikit-apps]");
    for (var i = 0; i < els.length; i++) render(els[i]);
    if (a(script, "data-ui") === "dropdown") floating();
    document.dispatchEvent(new CustomEvent("venikit-apps:ready", { detail: api }));
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
