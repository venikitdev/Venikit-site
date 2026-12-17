# -*- coding: utf-8 -*-
"""사용법: src 폴더에서 `python3 build.py` → ../site 에 배포용 정적 사이트가 생성됩니다.
ko는 루트, 나머지 언어는 /<코드>/ 아래에 만들어집니다. lang_<코드>.py 가 있는 언어는 전체 페이지, 없으면 정책 페이지만 생성합니다."""
import os, re, json, shutil, html, importlib
from content import *
import content_seo  # noqa: 롱테일 문구를 content에 덧붙임
import content_venipic  # noqa: 여섯 번째 웹앱(VeniPic)
import seo_langs  # noqa: 언어별 검색 노출 문구
import content_ladder  # noqa: 일곱 번째 웹앱(VeniLadder)
import ladder_langs  # noqa: VeniLadder 11개 언어
import ladder_scale  # noqa: VeniLadder "최대 10만 명 한 번에" 반영(13개 언어)
import content_html  # noqa: 여덟 번째 웹앱(HTML Runner)
import html_langs  # noqa: HTML Runner 11개 언어
import content_facts  # noqa: 각 앱 실제 기능·롱테일 보강(ko/en)
import facts_langs  # noqa: 각 앱 실제 기능·롱테일 보강(11개 언어)
import policy_facts  # noqa: 정책 웹앱 안내 문장

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "site")
PACKS = json.load(open(os.path.join(HERE, "packs.json"), encoding="utf-8"))

ADSENSE = ('<!-- Google AdSense -->\n<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6859652328851973"\n'
           '     crossorigin="anonymous"></script>')
FAVICON = ("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='22' fill='%2314213D'/%3E"
           "%3Cpath d='M26 30l24 42 24-42' fill='none' stroke='%23FFB020' stroke-width='11' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")
LOGO = ('<i><svg viewBox="0 0 24 24" fill="none" stroke="#14213D" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
        '<path d="M5 7l7 12 7-12"/></svg></i>Venikit')
HTML_LANG = {"ko": "ko", "en": "en", "es": "es", "ja": "ja", "zh-Hans": "zh-Hans", "zh-Hant": "zh-Hant", "de": "de", "fr": "fr",
             "pt": "pt-BR", "hi": "hi", "ar": "ar", "id": "id", "vi": "vi"}
OG_LOC = {"ko": "ko_KR", "en": "en_US", "es": "es_ES", "ja": "ja_JP", "zh-Hans": "zh_CN", "zh-Hant": "zh_TW", "de": "de_DE", "fr": "fr_FR",
          "pt": "pt_BR", "hi": "hi_IN", "ar": "ar_AR", "id": "id_ID", "vi": "vi_VN"}
NATIVE = {"ko": "한국어", "en": "English", "es": "Español", "ja": "日本語", "zh-Hans": "简体中文", "zh-Hant": "繁體中文", "de": "Deutsch",
          "fr": "Français", "pt": "Português (Brasil)", "hi": "हिन्दी", "ar": "العربية", "id": "Bahasa Indonesia", "vi": "Tiếng Việt"}
FONT = {"ko": "Noto Sans KR", "ja": "Noto Sans JP", "zh-Hans": "Noto Sans SC", "zh-Hant": "Noto Sans TC", "ar": "Noto Sans Arabic", "hi": "Noto Sans Devanagari"}
ABOUT_LABEL = {"es": "Acerca de", "ja": "概要", "zh-Hans": "关于", "zh-Hant": "關於", "de": "Über uns", "fr": "À propos", "pt": "Sobre",
               "hi": "परिचय", "ar": "من نحن", "id": "Tentang", "vi": "Giới thiệu"}
BANNER = {"ko": "이 페이지를 한국어로 보기", "en": "View this page in English", "es": "Ver esta página en español", "ja": "このページを日本語で見る",
          "zh-Hans": "查看简体中文版本", "zh-Hant": "查看繁體中文版本", "de": "Diese Seite auf Deutsch ansehen", "fr": "Voir cette page en français",
          "pt": "Ver esta página em português", "hi": "यह पेज हिंदी में देखें", "ar": "عرض هذه الصفحة بالعربية",
          "id": "Lihat halaman ini dalam bahasa Indonesia", "vi": "Xem trang này bằng tiếng Việt"}
CJK = ("ko", "ja", "zh-Hans", "zh-Hant")


def trim_desc(d, lang):
    """검색 결과에서 잘리지 않도록 설명문을 문장 단위로 줄입니다(한·중·일 90자, 그 외 155자)."""
    lim = 90 if lang in CJK else 155
    if len(d) <= lim: return d
    cut = d[:lim]
    ends = [cut.rfind(x) for x in (". ", "。", "! ", "? ", "। ", "؟ ")]
    k = max(ends)
    if k >= lim * 0.55: return cut[:k + 1].strip()
    k = cut.rfind(" ")
    return (cut[:k] if k > lim * 0.55 else cut).rstrip(",.:;、 ") + "…"


ORDER = list(NATIVE)  # 언어 목록 순서
MAKE_DATE = SITE["updated"]
esc = lambda s: html.escape(s, quote=True)
written = []


def load_lang(code):
    """ko/en은 content.py, 나머지는 lang_<코드>.py 에서 불러오고 compact 형식을 풀어 줍니다. 파일이 없으면 None."""
    if code in ("ko", "en"):
        ex = POLICY_EXTRA[code][1]
        return dict(ui=UI[code], pages=PAGES[code], apps={s: APPS[s][code] for s in APP_ORDER}, extra=ex[:-4] + " " + policy_facts.SENT[code] + "</p>")
    mod = "lang_" + code.replace("-", "_")
    if not os.path.exists(os.path.join(HERE, mod + ".py")): return None
    L = importlib.import_module(mod).L
    C, apps = L["common"], {}
    LAD = ladder_langs.LADDER.get(code)
    src_apps = dict(L["apps"])
    if LAD: src_apps["ladder"] = LAD["app"]
    HT = html_langs.HTMLAPP.get(code)
    if HT: src_apps["html"] = HT["app"]
    for s in APP_ORDER:
        a = dict(src_apps[s]); sh = APPS[s]["en"]["short"]
        a["short"] = a["name"] = sh
        a["steps"] = [C["open_step"].replace("{n}", sh)] + list(a["steps"])
        a["feats"] = [C["feat_browser"]] + list(a["feats"]) + [C["feat_free"]]
        a["faq"] = list(a["faq"]) + [(C["q_free"], C["a_free"]), (C["q_inst"], C["a_inst"])]
        apps[s] = a
    ui, pages = L["ui"], L["pages"]
    X = seo_langs.DATA.get(code)  # 언어별 검색 노출용 문구(제목, 홈 목록, 롱테일 문답)
    if X:
        ui["h_lt"] = X["h_lt"]
        pages["index"]["lt_h"], pages["index"]["lt"] = X["lt_h"], X["lt"]
        for s, t in X["titles"].items(): apps[s]["seo_title"] = t
        for s, q in X["lts"].items():
            if q: apps[s]["lt"] = q
    if LAD:  # VeniLadder: 검색용 제목, 홈 검색의도 문구, 롱테일 문답
        apps["ladder"]["seo_title"], apps["ladder"]["lt"] = LAD["title"], LAD["lt"]
        pages["index"].setdefault("lt", []).append((LAD["item"], "ladder"))
    if HT:  # HTML Runner: 검색용 제목, 홈 검색의도 문구, 롱테일 문답
        apps["html"]["seo_title"], apps["html"]["lt"] = HT["title"], HT["lt"]
        pages["index"].setdefault("lt", []).append((HT["item"], "html"))
    FX = facts_langs.FACTS.get(code)  # 각 앱 실제 기능 2줄 + 기능 중심 롱테일 문답
    if FX:
        for s, (f1, f2, q, a) in FX.items():
            apps[s]["feats"][1:1] = [f1, f2]
            apps[s].setdefault("lt", []).append((q, a))
    ex = L["policy_extra"]
    return dict(ui=ui, pages=pages, apps=apps, extra=ex[:-4] + " " + policy_facts.SENT[code] + "</p>")


LD = {c: load_lang(c) for c in ORDER}
FULL = [c for c in ORDER if LD[c]]


def rep_name(lang): return SITE["repKo"] if lang == "ko" else SITE["repEn"]


def fill(text, lang):
    v = {"EMAIL": SITE["email"], "EFFECTIVE": SITE["effective"], "UPDATED": SITE["updated"], "REGNO": SITE["regNo"],
         "REP": rep_name(lang), "YEAR": MAKE_DATE[:4]}
    return re.sub(r"\{\{(\w+)\}\}", lambda m: v.get(m.group(1), m.group(0)), text)


def fname(key): return "index.html" if key == "index" else key + ".html"
def folder(lang): return "" if lang == "ko" else lang + "/"


def curl(lang, key):
    pre = "" if lang == "ko" else "/" + lang
    return SITE["base"] + pre + ("/" if key == "index" else "/" + key)


def rel(from_lang, to_lang, f):
    """from_lang 페이지에서 to_lang 의 파일 f 로 가는 상대 경로"""
    if from_lang == to_lang: return f
    return ("" if from_lang == "ko" else "../") + folder(to_lang) + f


def write(path, text):
    full = os.path.join(OUT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    open(full, "w", encoding="utf-8").write(text)


def page(lang, key, title, desc, body, canon, alternates=None, jsonld=None, nav_mode="full", switch=None, logo_href="index.html", css="style.css"):
    desc = trim_desc(desc, lang)
    font = FONT.get(lang)
    fam = "Sora:wght@600;700" + ("&family=" + font.replace(" ", "+") + ":wght@400;500;700" if font else "")
    fontcss = ("--body:'%s',system-ui,sans-serif;" % font) if font else "--body:system-ui,-apple-system,'Segoe UI',sans-serif;"
    h = ['<!DOCTYPE html>', '<html lang="%s" dir="%s" style="%s">' % (HTML_LANG[lang], "rtl" if lang == "ar" else "ltr", fontcss), '<head>',
         '<meta charset="utf-8">', '<meta name="viewport" content="width=device-width, initial-scale=1">',
         '<title>%s</title>' % esc(title), '<meta name="description" content="%s">' % esc(desc), '<link rel="canonical" href="%s">' % canon]
    for hl, url in (alternates or []): h.append('<link rel="alternate" hreflang="%s" href="%s">' % (hl, url))
    for k, nm in (("google", "google-site-verification"), ("naver", "naver-site-verification"), ("bing", "msvalidate.01")):
        if SITE.get("verify", {}).get(k): h.append('<meta name="%s" content="%s">' % (nm, esc(SITE["verify"][k])))
    h += ['<meta property="og:type" content="website">', '<meta property="og:site_name" content="Venikit">',
          '<meta property="og:title" content="%s">' % esc(title), '<meta property="og:description" content="%s">' % esc(desc),
          '<meta property="og:url" content="%s">' % canon, '<meta property="og:locale" content="%s">' % OG_LOC[lang],
          '<meta property="og:image" content="%s/og.png">' % SITE["base"], '<meta property="og:image:width" content="1200">', '<meta property="og:image:height" content="630">',
          '<meta property="og:image:alt" content="Venikit">', '<meta name="twitter:card" content="summary_large_image">',
          '<meta name="twitter:title" content="%s">' % esc(title), '<meta name="twitter:description" content="%s">' % esc(desc),
          '<link rel="icon" href="%s">' % FAVICON,
          '<link rel="preconnect" href="https://fonts.googleapis.com">', '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
          '<link href="https://fonts.googleapis.com/css2?family=%s&display=swap" rel="stylesheet">' % fam,
          '<link rel="stylesheet" href="%s">' % css, ADSENSE]
    if jsonld: h.append('<script type="application/ld+json">%s</script>' % json.dumps(jsonld, ensure_ascii=False))
    h.append('</head><body>')
    h.append('<header><div class="wrap"><a class="logo" href="%s" aria-label="Venikit">%s</a><div class="right">' % (logo_href, LOGO))
    if nav_mode == "full":
        U = LD[lang]["ui"]
        items = "".join('<a href="%s"%s>%s</a>' % (fname(k), ' aria-current="page"' if k == key or (key.startswith("app:") and k == "webapps") else "", esc(U["nav"][k]))
                        for k in ("index", "webapps", "about", "privacy", "contact"))
        h.append('<nav aria-label="Main">%s</nav>' % items)
    elif nav_mode == "foreign":  # 전체 번역이 없는 언어의 정책 페이지: 메뉴는 영어 페이지로 연결
        pk0 = PACKS[lang]
        fi = [("../en/index.html", pk0["nav_home"], 0), ("../en/webapps.html", pk0["nav_web"], 0), ("../en/about.html", ABOUT_LABEL[lang], 0),
              ("privacy.html", pk0["nav_privacy"], 1), ("../en/contact.html", pk0["nav_contact"], 0)]
        h.append('<nav aria-label="Main">%s</nav>' % "".join('<a href="%s"%s>%s</a>' % (a, ' aria-current="page"' if c else "", esc(l)) for a, l, c in fi))
    if switch:
        opts = "".join('<option value="%s"%s>%s</option>' % (href, " selected" if c == lang else "", NATIVE[c]) for c, href in switch)
        h.append('<div class="lang"><select aria-label="Language" onchange="location.href=this.value">%s</select></div>' % opts)
    h.append('</div></div></header>')
    h.append('<main><div class="wrap">%s</div></main>' % body)
    pk = PACKS[lang]
    langnav = ""
    if switch:
        langnav = '<nav class="langnav" aria-label="Languages">%s</nav>' % "".join(
            '<a href="%s" lang="%s" hreflang="%s">%s</a>' % (href, HTML_LANG[c], HTML_LANG[c], NATIVE[c]) for c, href in switch)
    h.append('<footer><div class="wrap"><span>%s</span><a href="privacy.html">%s</a>%s<div class="biz">%s</div></div></footer>'
             % (fill(pk["foot"], lang), esc(pk["nav_privacy"]), langnav, fill(pk["biz"], lang)))
    if switch:
        m = {c: [href, BANNER[c]] for c, href in switch if c != lang}
        h.append('<script>(function(){try{var M=%s,C=%s;if(localStorage.getItem("vk-lb"))return;var L=navigator.languages||[navigator.language||"en"],c=null;'
                 'for(var i=0;i<L.length&&!c;i++){var l=String(L[i]).toLowerCase(),p=l.split("-")[0];'
                 'var k=p==="zh"?(/tw|hk|mo|hant/.test(l)?"zh-Hant":"zh-Hans"):p;if(k===C)return;if(M[k])c=k}'
                 'if(!c)return;var d=document.createElement("div");d.className="langbar";'
                 'var a=document.createElement("a");a.href=M[c][0];a.textContent=M[c][1];var b=document.createElement("button");b.type="button";b.setAttribute("aria-label","Close");b.textContent="\u00d7";'
                 'b.onclick=function(){try{localStorage.setItem("vk-lb","1")}catch(e){}d.remove()};d.appendChild(a);d.appendChild(b);document.body.appendChild(d)}catch(e){}})();</script>'
                 % (json.dumps(m, ensure_ascii=False), json.dumps(lang)))
    if key == "index" and lang == "ko":  # 예전 단일 페이지 주소(#privacy 등)로 들어온 방문자를 새 주소로 안내
        h.append('<script>(function(){var m={"#privacy":"privacy","#contact":"contact","#webapps":"webapps","#apps":"webapps"},t=m[location.hash];if(t)location.replace(t)})();</script>')
    h.append('</body></html>')
    return "\n".join(h)


def app_card(lang, slug):
    a, U = LD[lang]["apps"][slug], LD[lang]["ui"]
    return ('<article class="card"><div class="tag">%s</div><h3>%s</h3><p>%s</p><div class="btns">'
            '<a class="btn alt" href="%s.html">%s</a><a class="btn" href="%s" target="_blank" rel="noopener">%s</a></div></article>'
            % (esc(a["tag"]), esc(a["name"]), esc(a["card"]), slug, esc(U["more"]), APP_URL[slug], esc(U["open"])))


def policy_html(lang):
    pol = fill(PACKS[lang]["policy"], lang)
    pol = pol.replace("<h2>", "<h1>", 1).replace("</h2>", "</h1>", 1)  # 페이지 제목은 h1 하나
    extra = LD[lang]["extra"] if LD[lang] else None
    if extra:
        i = pol.index("<h3>10.")
        j = pol.index("</p>", i) + 4
        pol = pol[:j] + extra + pol[j:]
    return pol


def lang_links(from_lang):
    return "".join('<a href="%s" lang="%s">%s</a>' % (rel(from_lang, c, "privacy.html"), HTML_LANG[c], NATIVE[c]) for c in ORDER)


def build_full(lang):
    D = LD[lang]; U, P = D["ui"], D["pages"]

    def emit(key, title, desc, body, jsonld=None, slug=None):
        name = slug or key
        sw_langs = ORDER if key == "privacy" else FULL
        sw = [(c, rel(lang, c, fname(name))) for c in sw_langs]
        alts = [(HTML_LANG[c], curl(c, name)) for c in sw_langs] + [("x-default", curl("en", name))]
        write(folder(lang) + fname(name), page(lang, "app:" + slug if slug else key, title, desc, body, curl(lang, name), alts, jsonld,
                                              "full", sw, "index.html", ("" if lang == "ko" else "../") + "style.css"))
        written.append((curl(lang, name), alts))

    # 홈
    h = P["index"]
    tray = '<div class="slot brand">Venikit</div>' + "".join('<a class="slot" href="%s.html">%s</a>' % (s, esc(D["apps"][s]["short"])) for s in APP_ORDER)
    body = '<section class="hero"><h1>%s</h1><p class="lead">%s</p><div class="tray">%s</div></section>' % (esc(h["h1"]), esc(h["lead"]), tray)
    body += '<h2>%s</h2><p>%s</p><div class="cards">%s</div>' % (esc(h["h_apps"]), esc(h["p_apps"]), "".join(app_card(lang, s) for s in APP_ORDER))
    if h.get("lt"):
        body += '<h2>%s</h2><ul class="plain">%s</ul>' % (esc(h["lt_h"]), "".join(
            '<li>%s → <a href="%s.html">%s</a></li>' % (esc(t), s, esc(D["apps"][s]["short"])) for t, s in h["lt"]))
    body += '<h2>%s</h2><div class="how">%s</div>' % (esc(h["h_how"]), "".join("<div><h3>%s</h3><p>%s</p></div>" % (esc(t), esc(d)) for t, d in h["how"]))
    body += '<h2>%s</h2><p>%s</p><div class="btns"><a class="btn alt" href="about.html">%s</a></div>' % (esc(h["h_next"]), esc(h["next"]), esc(h["about_link"]))
    ld = {"@context": "https://schema.org", "@type": "Organization", "name": "Venikit", "url": SITE["base"], "email": SITE["email"], "sameAs": [SITE["x_url"]]}
    ws = {"@context": "https://schema.org", "@type": "WebSite", "name": "Venikit", "url": SITE["base"], "inLanguage": HTML_LANG[lang]}
    emit("index", h["title"], h["desc"], body, [ld, ws])

    # 웹앱 모음
    w = P["webapps"]
    body = '<h1>%s</h1><p class="lead">%s</p>' % (esc(w["h1"]), esc(w["lead"]))
    for cat in ("make", "life"):
        body += '<h2>%s</h2><div class="cards">%s</div>' % (esc(U["cat"][cat]), "".join(app_card(lang, s) for s in APP_ORDER if APP_CAT[s] == cat))
    emit("webapps", w["title"], w["desc"], body)

    # 소개
    a = P["about"]
    body = '<h1>%s</h1>' % esc(a["h1"])
    for head, items in a["blocks"]:
        body += "<h2>%s</h2>" % esc(head)
        body += ('<ul class="plain">%s</ul>' % "".join("<li>%s</li>" % i for i in items)) if len(items) > 1 else "<p>%s</p>" % items[0]
    info = a["info"].format(REP=rep_name(lang), REGNO=SITE["regNo"], EMAIL='<a href="mailto:%s">%s</a>' % (SITE["email"], SITE["email"]))
    body += '<h2>%s</h2><div class="info">%s</div>' % (esc(a["h_info"]), info)
    emit("about", a["title"], a["desc"], body)

    # 연락처
    c = P["contact"]
    body = '<h1>%s</h1><p class="lead">%s</p><div class="contact-list"><a href="mailto:%s">%s <span>%s</span></a><a href="%s" target="_blank" rel="noopener">X (Twitter) <span>%s</span></a></div>' % (
        esc(c["h1"]), esc(c["lead"]), SITE["email"], esc(c["email"]), SITE["email"], SITE["x_url"], SITE["x_handle"])
    body += '<h2>%s</h2><ul class="plain">%s</ul><div class="info">%s</div>' % (esc(c["h_when"]), "".join("<li>%s</li>" % esc(i) for i in c["when"]), esc(c["tip"]))
    emit("contact", c["title"], c["desc"], body)

    # 개인정보처리방침
    pk = PACKS[lang]
    body = '<div class="policy"><p class="langs"><b>%s:</b> %s</p>%s</div>' % (esc(U["other_langs"]), lang_links(lang), policy_html(lang))
    emit("privacy", pk["title_privacy"], pk["title_privacy"], body)

    # 웹앱 상세
    for slug in APP_ORDER:
        d = D["apps"][slug]
        title = d.get("seo_title") or ("%s — %s | Venikit" % (d["name"], d["tag"]))
        body = '<p class="crumb"><a href="index.html">%s</a> › <a href="webapps.html">%s</a> › %s</p>' % (esc(U["home"]), esc(U["crumb_apps"]), esc(d["short"]))
        body += '<section class="hero"><h1>%s</h1><p class="lead"><b>%s</b></p><p>%s</p>' % (esc(d["name"]), esc(d["tag"]), esc(d["intro"]))
        body += '<div class="btns"><a class="btn main" href="%s" target="_blank" rel="noopener">%s</a></div></section>' % (APP_URL[slug], esc(U["open"]))
        body += '<h2>%s</h2><ul class="plain">%s</ul>' % (esc(U["h_uses"]), "".join("<li>%s</li>" % esc(i) for i in d["uses"]))
        if d.get("lt"):
            body += '<h2>%s</h2><div class="lt">%s</div>' % (esc(U["h_lt"]), "".join("<h3>%s</h3><p>%s</p>" % (esc(q), esc(a)) for q, a in d["lt"]))
        body += '<h2>%s</h2><ol class="plain">%s</ol>' % (esc(U["h_steps"]), "".join("<li>%s</li>" % esc(i) for i in d["steps"]))
        body += '<h2>%s</h2><ul class="plain">%s</ul>' % (esc(U["h_feats"]), "".join("<li>%s</li>" % esc(i) for i in d["feats"]))
        body += '<h2>%s</h2>%s' % (esc(U["h_faq"]), "".join("<details><summary>%s</summary><p>%s</p></details>" % (esc(q), esc(an)) for q, an in d["faq"]))
        body += '<div class="btns"><a class="btn main" href="%s" target="_blank" rel="noopener">%s</a></div>' % (APP_URL[slug], esc(U["open"]))
        body += '<h2>%s</h2><div class="cards">%s</div>' % (esc(U["h_other"]), "".join(app_card(lang, s) for s in APP_ORDER if s != slug))
        ld = {"@context": "https://schema.org", "@type": "WebApplication", "name": d["short"], "description": d["desc"], "url": APP_URL[slug],
              "applicationCategory": "UtilitiesApplication", "operatingSystem": "Any", "inLanguage": HTML_LANG[lang],
              "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}, "publisher": {"@type": "Organization", "name": "Venikit", "url": SITE["base"]}}
        bc = {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
            {"@type": "ListItem", "position": 1, "name": U["home"], "item": curl(lang, "index")},
            {"@type": "ListItem", "position": 2, "name": U["crumb_apps"], "item": curl(lang, "webapps")},
            {"@type": "ListItem", "position": 3, "name": d["short"], "item": curl(lang, slug)}]}
        emit("app", title, d["desc"], body, [ld, bc], slug=slug)


def build_privacy_only(lang):
    pk = PACKS[lang]
    sw = [(c, rel(lang, c, "privacy.html")) for c in ORDER]
    body = '<div class="policy"><p class="langs">%s</p>%s</div>' % (lang_links(lang), policy_html(lang))
    write(folder(lang) + "privacy.html", page(lang, "privacy", pk["title_privacy"], pk["title_privacy"], body, curl(lang, "privacy"), None, None,
                                              "foreign", sw, "../en/index.html", "../style.css"))
    written.append((curl(lang, "privacy"), [(HTML_LANG[c], curl(c, "privacy")) for c in ORDER] + [("x-default", curl("en", "privacy"))]))


def build_registry():
    """서브도메인 공용 웹앱 목록: apps.json(딕셔너리) + venikit-apps.js + CORS 헤더(_headers).
    표기는 '영어 이름 (해당 언어 이름)', 영어는 영어 이름 하나. 영어 이름은 앱 short, 해당 언어 이름은 switcher_names.py. 영어 이름 알파벳순 정렬."""
    import switcher_names
    names = switcher_names.NAMES
    def fmt(en, local): return en if not local or local.strip().lower() == en.strip().lower() else "%s (%s)" % (en, local)
    langs = [l for l in ORDER if l != "en"]
    apps = []
    for s in sorted(APP_ORDER, key=lambda s: APPS[s]["en"]["short"].lower()):
        en = APPS[s]["en"]["short"]
        local = {}
        for l in langs:
            v = names.get(l, {}).get(s)
            if not v: print("경고: switcher_names.py 에 %s/%s 가 없어 영어 이름만 표시됩니다" % (l, s)); continue
            local[l] = v
        apps.append({"id": s, "url": APP_URL[s], "en": en, "local": local, "label": dict({"en": en}, **{l: fmt(en, local.get(l)) for l in langs})})
    hl = {l: names.get(l, {}).get("home") for l in langs}
    data = {"version": 2, "updated": MAKE_DATE, "format": "en-local",
            "home": {"url": SITE["base"] + "/", "en": switcher_names.HOME_EN, "local": {l: v for l, v in hl.items() if v},
                     "label": dict({"en": switcher_names.HOME_EN}, **{l: fmt(switcher_names.HOME_EN, hl[l]) for l in langs})},
            "label": {l: LD[l]["ui"]["nav"]["webapps"] for l in ORDER},
            "apps": apps}
    write("apps.json", json.dumps(data, ensure_ascii=False, indent=1) + "\n")
    tpl = open(os.path.join(HERE, "venikit-apps.template.js"), encoding="utf-8").read()
    write("venikit-apps.js", tpl.replace("__DATA__", json.dumps(data, ensure_ascii=False, separators=(",", ":"))))
    write("_headers", "/apps.json\n  Access-Control-Allow-Origin: *\n  Cache-Control: public, max-age=3600\n\n/venikit-apps.js\n  Access-Control-Allow-Origin: *\n  Cache-Control: public, max-age=3600\n")


def build_misc():
    shutil.copy(os.path.join(HERE, "style.css"), os.path.join(OUT, "style.css"))
    write("ads.txt", "google.com, pub-6859652328851973, DIRECT, f08c47fec0942fa0\n")
    write("robots.txt", "User-agent: *\nAllow: /\n\nSitemap: %s/sitemap.xml\n" % SITE["base"])
    urls = "".join("<url><loc>%s</loc><lastmod>%s</lastmod>%s</url>" % (u, MAKE_DATE, "".join(
        '<xhtml:link rel="alternate" hreflang="%s" href="%s"/>' % (hl, h2) for hl, h2 in al)) for u, al in written)
    write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">%s</urlset>\n' % urls)
    if os.path.exists(os.path.join(HERE, "og.png")): shutil.copy(os.path.join(HERE, "og.png"), os.path.join(OUT, "og.png"))
    k, e = UI["ko"], UI["en"]
    body = ('<h1>%s / %s</h1><p class="lead">%s</p><p>%s</p><div class="btns"><a class="btn" href="/">%s</a><a class="btn alt" href="/en/">%s</a></div>'
            % (k["nf_t"], e["nf_t"], k["nf_p"], e["nf_p"], k["home"], e["home"]))
    write("404.html", page("ko", "404", "404 — Venikit", "404", body, SITE["base"] + "/", None, None, "none", None, "/", "/style.css")
          .replace('href="privacy.html"', 'href="/privacy"'))


if __name__ == "__main__":
    if os.path.isdir(OUT): shutil.rmtree(OUT)
    os.makedirs(OUT)
    for c in ORDER:
        build_full(c) if c in FULL else build_privacy_only(c)
    build_misc()
    build_registry()
    bad = 0
    for root, _, files in os.walk(OUT):
        for f in files:
            if not f.endswith(".html"): continue
            p = os.path.join(root, f)
            for m in re.finditer(r'(?:href|src|value)="([^"#:]+?)"', open(p, encoding="utf-8").read()):
                t = m.group(1)
                if t.startswith(("http", "mailto", "data", "//", "/")) or not re.search(r"\.(html|css)$|/$", t): continue
                if not os.path.exists(os.path.normpath(os.path.join(root, t))): print("깨진 링크:", p, "→", t); bad += 1
    print("full langs:", ",".join(FULL), "| pages:", len(written), "| 깨진 링크:", bad)
