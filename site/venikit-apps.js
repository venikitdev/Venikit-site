/*! Venikit app switcher | https://venikit.com/venikit-apps.js
 *  모든 Venikit 서브도메인에서 한 줄로 웹앱 드롭다운을 표시합니다.
 *  <script src="https://venikit.com/venikit-apps.js" defer></script>
 *  옵션(script 태그의 data 속성): data-position="top-right|top-left|bottom-right|bottom-left|inline"
 *    data-theme="dark|light"   data-lang="ko"(생략하면 html lang 사용)   data-target="_blank"(새 탭)
 *  <div id="venikit-switcher"></div> 가 있으면 그 자리에 표시합니다.
 *  이 파일은 src/build.py 가 자동 생성합니다. 직접 고치지 마세요. */
(function () {
  "use strict";
  var DATA = {"version":1,"updated":"2026-12-12","home":{"url":"https://venikit.com/","name":{"ko":"Venikit · 홈","en":"Venikit · Home","es":"Venikit · Inicio","ja":"Venikit · ホーム","zh-Hans":"Venikit · 首页","zh-Hant":"Venikit · 首頁","de":"Venikit · Start","fr":"Venikit · Accueil","pt":"Venikit · Início","hi":"Venikit · होम","ar":"Venikit · الرئيسية","id":"Venikit · Beranda","vi":"Venikit · Trang chủ"}},"label":{"ko":"웹앱","en":"Web apps","es":"Apps web","ja":"ウェブアプリ","zh-Hans":"网页应用","zh-Hant":"網頁應用","de":"Web-Apps","fr":"Applis web","pt":"Apps web","hi":"वेब ऐप्स","ar":"تطبيقات الويب","id":"Aplikasi web","vi":"Ứng dụng web"},"apps":[{"id":"pixelmaker","url":"https://pixel.venikit.com","name":{"ko":"픽셀만들기 (PixelMaker)","en":"PixelMaker"}},{"id":"venipic","url":"https://pic.venikit.com","name":{"ko":"VeniPic (베니픽)","en":"VeniPic"}},{"id":"dotday","url":"https://dotday.venikit.com","name":{"ko":"DotDay (닷데이)","en":"DotDay"}},{"id":"venipdf","url":"https://pdf.venikit.com","name":{"ko":"VeniPDF (베니PDF)","en":"VeniPDF"}},{"id":"tempolab","url":"https://tempo.venikit.com","name":{"ko":"TempoLab (템포랩)","en":"TempoLab"}},{"id":"kuji","url":"https://kuji.venikit.com","name":{"ko":"핀볼 쿠지 (Pinball Kuji)","en":"Pinball Kuji"}},{"id":"ladder","url":"https://ladder.venikit.com","name":{"ko":"동물 사다리 (Animal Ladder)","en":"Animal Ladder"}}]};
  var script = document.currentScript;
  function attr(n) { return script ? script.getAttribute(n) : null; }

  function pickLang() {
    var c = [attr("data-lang"), document.documentElement.lang].concat(navigator.languages || [navigator.language]);
    for (var i = 0; i < c.length; i++) {
      if (!c[i]) continue;
      var l = String(c[i]).toLowerCase(), p = l.split("-")[0];
      var k = p === "zh" ? (/tw|hk|mo|hant/.test(l) ? "zh-Hant" : "zh-Hans") : p;
      if (DATA.label[k]) return k;
    }
    return "en";
  }
  var lang = pickLang();
  function nm(o) { return o[lang] || o.en; }

  // 이동 가능한 목록: 홈 + 웹앱들 (정해진 주소로만 이동)
  var items = [{ id: "home", url: DATA.home.url, name: nm(DATA.home.name) }];
  for (var i = 0; i < DATA.apps.length; i++) items.push({ id: DATA.apps[i].id, url: DATA.apps[i].url, name: nm(DATA.apps[i].name) });

  function host(u) { try { return new URL(u).hostname.replace(/^www\./, ""); } catch (e) { return ""; } }
  var here = location.hostname.replace(/^www\./, ""), current = -1;
  for (var j = 0; j < items.length; j++) if (host(items[j].url) === here) { current = j; break; }

  function build() {
    var pos = attr("data-position") || "top-right", theme = attr("data-theme") || "dark";
    var holder = document.getElementById("venikit-switcher"), floating = false;
    if (!holder) {
      holder = document.createElement("div"); holder.id = "venikit-switcher";
      if (pos === "inline") { document.body.insertBefore(holder, document.body.firstChild); }
      else {
        floating = true; holder.style.cssText = "position:fixed;z-index:2147483000;" +
          (pos.indexOf("bottom") === 0 ? "bottom:10px;" : "top:10px;") + (pos.indexOf("left") > 0 ? "left:10px;" : "right:10px;");
        document.body.appendChild(holder);
      }
    }
    holder.setAttribute("translate", "no");
    var root = holder.attachShadow ? holder.attachShadow({ mode: "open" }) : holder;
    var dark = theme !== "light";
    var css = ":host{all:initial;font:14px/1.2 system-ui,-apple-system,'Segoe UI',sans-serif}" +
      "select{font:inherit;font-weight:600;color:" + (dark ? "#fff" : "#14213D") + ";background:" + (dark ? "#14213D" : "#fff") + ";border:1px solid " + (dark ? "#3C4C70" : "#D5DCE7") + ";" +
      "border-radius:8px;padding:8px 10px;min-height:36px;max-width:230px;cursor:pointer;box-shadow:0 2px 8px rgba(20,33,61,.18)}" +
      "select:focus-visible{outline:3px solid #FFB020;outline-offset:2px}option{color:#14213D;background:#fff}@media print{:host,select{display:none}}";
    var st = document.createElement("style"); st.textContent = css; root.appendChild(st);
    var sel = document.createElement("select"); sel.setAttribute("aria-label", nm(DATA.label));
    if (current < 0) { var ph = document.createElement("option"); ph.value = ""; ph.textContent = nm(DATA.label); ph.disabled = true; ph.selected = true; sel.appendChild(ph); }
    for (var k = 0; k < items.length; k++) {
      var o = document.createElement("option"); o.value = String(k); o.textContent = items[k].name;
      if (k === current) o.selected = true; sel.appendChild(o);
    }
    sel.addEventListener("change", function () {
      var it = items[parseInt(sel.value, 10)]; if (!it) return;
      if (attr("data-target") === "_blank") { window.open(it.url, "_blank", "noopener"); sel.value = current < 0 ? "" : String(current); }
      else location.href = it.url;
    });
    root.appendChild(sel);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", build); else build();
  window.VenikitApps = DATA;  // 필요하면 코드에서 목록을 직접 쓸 수 있습니다
})();
