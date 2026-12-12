# -*- coding: utf-8 -*-
"""사용법: src 폴더에서 `python3 build.py` → ../site 에 배포용 정적 사이트가 생성됩니다."""
import os, re, json, shutil, html
from content import *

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
NATIVE = {"ko": "한국어", "en": "English", "es": "Español", "ja": "日本語", "zh-Hans": "简体中文", "zh-Hant": "繁體中文", "de": "Deutsch",
          "fr": "Français", "pt": "Português (Brasil)", "hi": "हिन्दी", "ar": "العربية", "id": "Bahasa Indonesia", "vi": "Tiếng Việt"}
FONT = {"ko": "Noto Sans KR", "ja": "Noto Sans JP", "zh-Hans": "Noto Sans SC", "zh-Hant": "Noto Sans TC", "ar": "Noto Sans Arabic", "hi": "Noto Sans Devanagari"}
OG_LOCALE = {"ko": "ko_KR", "en": "en_US"}
ABOUT = {"es": "Acerca de", "ja": "概要", "zh-Hans": "关于", "zh-Hant": "關於", "de": "Über uns", "fr": "À propos", "pt": "Sobre",
         "hi": "परिचय", "ar": "من نحن", "id": "Tentang", "vi": "Giới thiệu"}
OTHER = [c for c in PACKS if c not in ("ko", "en")]
MAKE_DATE = SITE["updated"]

esc = lambda s: html.escape(s, quote=True)
written = []  # (file, canonical url)


def rep_name(lang): return SITE["repKo"] if lang == "ko" else SITE["repEn"]


def fill(text, lang):
    v = {"EMAIL": SITE["email"], "EFFECTIVE": SITE["effective"], "UPDATED": SITE["updated"], "REGNO": SITE["regNo"],
         "REP": rep_name(lang), "YEAR": MAKE_DATE[:4]}
    return re.sub(r"\{\{(\w+)\}\}", lambda m: v.get(m.group(1), m.group(0)), text)


def fname(key): return "index.html" if key == "index" else key + ".html"


def curl(lang, key):
    """정식 주소(.html 없는 깔끔한 주소)"""
    pre = "/en" if lang == "en" else ""
    if key == "index": return SITE["base"] + pre + "/"
    return SITE["base"] + pre + "/" + key


def write(path, text):
    full = os.path.join(OUT, path)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    open(full, "w", encoding="utf-8").write(text)


def priv_file(code):
    return {"ko": "privacy.html", "en": "en/privacy.html"}.get(code, "privacy-%s.html" % code)


def priv_canon(code):
    return SITE["base"] + {"ko": "/privacy", "en": "/en/privacy"}.get(code, "/privacy-%s" % code)


def page(lang, key, title, desc, body, canon, alternates=None, jsonld=None, depth=0, nav=True, switch=None, font_lang=None):
    """depth: 0 = 루트에 있는 파일, 1 = en/ 안의 파일"""
    up = "../" * depth
    fl = font_lang or lang
    font = FONT.get(fl)
    fam = "Sora:wght@600;700" + ("&family=" + font.replace(" ", "+") + ":wght@400;500;700" if font else "")
    fontcss = ("--body:'%s',system-ui,sans-serif;" % font) if font else "--body:system-ui,-apple-system,'Segoe UI',sans-serif;"
    direction = "rtl" if lang == "ar" else "ltr"
    U = UI.get(lang)
    h = ['<!DOCTYPE html>', '<html lang="%s" dir="%s" style="%s">' % (HTML_LANG.get(lang, lang), direction, fontcss), '<head>',
         '<meta charset="utf-8">', '<meta name="viewport" content="width=device-width, initial-scale=1">',
         '<title>%s</title>' % esc(title), '<meta name="description" content="%s">' % esc(desc),
         '<link rel="canonical" href="%s">' % canon]
    for hl, url in (alternates or []): h.append('<link rel="alternate" hreflang="%s" href="%s">' % (hl, url))
    h += ['<meta property="og:type" content="website">', '<meta property="og:site_name" content="Venikit">',
          '<meta property="og:title" content="%s">' % esc(title), '<meta property="og:description" content="%s">' % esc(desc),
          '<meta property="og:url" content="%s">' % canon, '<meta property="og:locale" content="%s">' % OG_LOCALE.get(lang, lang),
          '<link rel="icon" href="%s">' % FAVICON,
          '<link rel="preconnect" href="https://fonts.googleapis.com">', '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>',
          '<link href="https://fonts.googleapis.com/css2?family=%s&display=swap" rel="stylesheet">' % fam,
          '<link rel="stylesheet" href="%sstyle.css">' % up, ADSENSE]
    if jsonld: h.append('<script type="application/ld+json">%s</script>' % json.dumps(jsonld, ensure_ascii=False))
    h.append('</head><body>')
    # header
    logo_href = "index.html" if nav else "en/index.html"
    h.append('<header><div class="wrap"><a class="logo" href="%s" aria-label="Venikit">%s</a><div class="right">' % (logo_href, LOGO))
    if nav:
        items = "".join('<a href="%s"%s>%s</a>' % (fname(k), ' aria-current="page"' if k == key or (key.startswith("app:") and k == "webapps") else "", U["nav"][k])
                        for k in ("index", "webapps", "about", "privacy", "contact"))
        h.append('<nav aria-label="Main">%s</nav>' % items)
    if not nav and lang not in ("ko", "en") and lang in PACKS:
        pk0 = PACKS[lang]
        fitems = [("en/index.html", pk0["nav_home"], False), ("en/webapps.html", pk0["nav_web"], False), ("en/about.html", ABOUT[lang], False),
                  (priv_file(lang), pk0["nav_privacy"], True), ("en/contact.html", pk0["nav_contact"], False)]
        h.append('<nav aria-label="Main">%s</nav>' % "".join('<a href="%s"%s>%s</a>' % (hr, ' aria-current="page"' if cur else "", esc(lab)) for hr, lab, cur in fitems))
        opts = "".join('<option value="%s"%s>%s</option>' % (priv_file(c), " selected" if c == lang else "", NATIVE[c]) for c in PACKS)
        h.append('<div class="lang"><select aria-label="Language" onchange="location.href=this.value">%s</select></div>' % opts)
    if switch:
        h.append('<div class="lang" role="group" aria-label="Language">%s</div>' % "".join(
            '<a href="%s" lang="%s"%s>%s</a>' % (href, c, ' aria-current="true"' if c == lang else "", lab) for c, lab, href in switch))
    h.append('</div></div></header>')
    h.append('<main><div class="wrap">%s</div></main>' % body)
    pk = PACKS[lang]
    pfile = fname("privacy") if lang in ("ko", "en") else priv_file(lang)
    plink = '<a href="%s">%s</a>' % (pfile, pk["nav_privacy"])
    h.append('<footer><div class="wrap"><span>%s</span>%s<div class="biz">%s</div></div></footer>' % (fill(pk["foot"], lang), plink, fill(pk["biz"], lang)))
    h.append('</body></html>')
    return "\n".join(h)


def pair(key, lang):
    """ko/en 쌍 페이지의 언어 전환 링크와 hreflang"""
    f = fname(key)
    ko_href = ("../" + f) if lang == "en" else f
    en_href = f if lang == "en" else ("en/" + f)
    switch = [("ko", "한국어", ko_href), ("en", "EN", en_href)]
    alts = [("ko", curl("ko", key)), ("en", curl("en", key)), ("x-default", curl("en", key))]
    return switch, alts


def app_card(lang, slug):
    a, U = APPS[slug][lang], UI[lang]
    return ('<article class="card"><div class="tag">%s</div><h3>%s</h3><p>%s</p><div class="btns">'
            '<a class="btn alt" href="%s.html">%s</a><a class="btn" href="%s" target="_blank" rel="noopener">%s</a></div></article>'
            % (esc(a["tag"]), esc(a["name"]), esc(a["card"]), slug, U["more"], APP_URL[slug], U["open"]))


def build_pair(lang):
    U, P = UI[lang], PAGES[lang]
    depth = 1 if lang == "en" else 0
    out = lambda f: ("en/" + f) if lang == "en" else f

    def emit(key, title, desc, body, jsonld=None, fkey=None):
        sw, alts = pair(fkey or key, lang)
        write(out(fname(fkey or key) if not key.startswith("app:") else key[4:] + ".html"),
              page(lang, key, title, desc, body, curl(lang, fkey or key), alts, jsonld, depth, True, sw))
        written.append(curl(lang, fkey or key))

    # 홈
    h = P["index"]
    tray = '<div class="slot brand">Venikit</div>' + "".join('<a class="slot" href="%s.html">%s</a>' % (s, esc(APPS[s][lang]["short"])) for s in APP_ORDER)
    body = ('<section class="hero"><h1>%s</h1><p class="lead">%s</p><div class="tray">%s</div></section>' % (esc(h["h1"]), esc(h["lead"]), tray))
    body += '<h2>%s</h2><p>%s</p><div class="cards">%s</div>' % (esc(h["h_apps"]), esc(h["p_apps"]), "".join(app_card(lang, s) for s in APP_ORDER))
    body += '<h2>%s</h2><div class="how">%s</div>' % (esc(h["h_how"]), "".join("<div><h3>%s</h3><p>%s</p></div>" % (esc(t), esc(d)) for t, d in h["how"]))
    body += '<h2>%s</h2><p>%s</p><div class="btns"><a class="btn alt" href="about.html">%s</a></div>' % (esc(h["h_next"]), esc(h["next"]), esc(h["about_link"]))
    ld = {"@context": "https://schema.org", "@type": "Organization", "name": "Venikit", "url": SITE["base"], "email": SITE["email"], "sameAs": [SITE["x_url"]]}
    emit("index", h["title"], h["desc"], body, ld)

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
        body += ("<ul class=\"plain\">%s</ul>" % "".join("<li>%s</li>" % i for i in items)) if len(items) > 1 else "<p>%s</p>" % items[0]
    info = a["info"].format(REP=rep_name(lang), REGNO=SITE["regNo"], EMAIL='<a href="mailto:%s">%s</a>' % (SITE["email"], SITE["email"]))
    body += '<h2>%s</h2><div class="info">%s</div>' % (esc(a["h_info"]), info)
    emit("about", a["title"], a["desc"], body)

    # 연락처
    c = P["contact"]
    body = '<h1>%s</h1><p class="lead">%s</p><div class="contact-list"><a href="mailto:%s">%s <span>%s</span></a><a href="%s" target="_blank" rel="noopener">X (Twitter) <span>%s</span></a></div>' % (
        esc(c["h1"]), esc(c["lead"]), SITE["email"], esc(c["email"]), SITE["email"], SITE["x_url"], SITE["x_handle"])
    body += '<h2>%s</h2><ul class="plain">%s</ul><div class="info">%s</div>' % (esc(c["h_when"]), "".join("<li>%s</li>" % esc(i) for i in c["when"]), esc(c["tip"]))
    emit("contact", c["title"], c["desc"], body)

    # 개인정보처리방침 (정책 번역 파일 사용)
    pk = PACKS[lang]
    pol = fill(pk["policy"], lang)
    old, extra = POLICY_EXTRA[lang]
    assert old in pol, "policy anchor not found for " + lang
    pol = pol.replace(old, old + extra)
    langs = "".join('<a href="%s" lang="%s">%s</a>' % (("../" if depth else "") + priv_file(code), HTML_LANG[code], NATIVE[code]) for code in PACKS)
    body = '<div class="policy"><p class="langs"><b>%s:</b> %s</p>%s</div>' % (esc(U["other_langs"]), langs, pol)
    emit("privacy", pk["title_privacy"], pk["title_privacy"] + " — Venikit", body)

    # 웹앱 상세
    for slug in APP_ORDER:
        d = APPS[slug][lang]
        title = "%s — %s | Venikit" % (d["name"], d["tag"])
        body = ('<p class="crumb"><a href="index.html">%s</a> › <a href="webapps.html">%s</a> › %s</p>' % (esc(U["home"]), esc(U["crumb_apps"]), esc(d["short"])))
        body += '<section class="hero"><h1>%s</h1><p class="lead"><b>%s</b></p><p>%s</p>' % (esc(d["name"]), esc(d["tag"]), esc(d["intro"]))
        body += '<div class="btns"><a class="btn main" href="%s" target="_blank" rel="noopener">%s</a></div></section>' % (APP_URL[slug], esc(U["open"]))
        body += '<h2>%s</h2><ul class="plain">%s</ul>' % (esc(U["h_uses"]), "".join("<li>%s</li>" % esc(i) for i in d["uses"]))
        body += '<h2>%s</h2><ol class="plain">%s</ol>' % (esc(U["h_steps"]), "".join("<li>%s</li>" % esc(i) for i in d["steps"]))
        body += '<h2>%s</h2><ul class="plain">%s</ul>' % (esc(U["h_feats"]), "".join("<li>%s</li>" % esc(i) for i in d["feats"]))
        body += '<h2>%s</h2>%s' % (esc(U["h_faq"]), "".join("<details><summary>%s</summary><p>%s</p></details>" % (esc(q), esc(an)) for q, an in d["faq"]))
        body += '<div class="btns"><a class="btn main" href="%s" target="_blank" rel="noopener">%s</a></div>' % (APP_URL[slug], esc(U["open"]))
        body += '<h2>%s</h2><div class="cards">%s</div>' % (esc(U["h_other"]), "".join(app_card(lang, s) for s in APP_ORDER if s != slug))
        ld = {"@context": "https://schema.org", "@type": "WebApplication", "name": d["short"], "description": d["desc"], "url": APP_URL[slug],
              "applicationCategory": "UtilitiesApplication", "operatingSystem": "Any", "inLanguage": lang,
              "offers": {"@type": "Offer", "price": "0", "priceCurrency": "USD"}, "publisher": {"@type": "Organization", "name": "Venikit", "url": SITE["base"]}}
        emit("app:" + slug, title, d["desc"], body, ld, fkey=slug)


def build_other_privacy():
    for code in OTHER:
        pk = PACKS[code]
        langs = "".join('<a href="%s" lang="%s">%s</a>' % (priv_file(c), HTML_LANG[c], NATIVE[c]) for c in PACKS)
        body = '<div class="policy"><p class="langs">%s</p>%s</div>' % (langs, fill(pk["policy"], code))
        write(priv_file(code), page(code, "privacy", pk["title_privacy"], pk["title_privacy"], body, priv_canon(code), None, None, 0, False, None))
        written.append(priv_canon(code))


def build_misc():
    shutil.copy(os.path.join(HERE, "style.css"), os.path.join(OUT, "style.css"))
    write("ads.txt", "google.com, pub-6859652328851973, DIRECT, f08c47fec0942fa0\n")
    write("robots.txt", "User-agent: *\nAllow: /\n\nSitemap: %s/sitemap.xml\n" % SITE["base"])
    urls = "".join("<url><loc>%s</loc><lastmod>%s</lastmod></url>" % (u, MAKE_DATE) for u in written)
    write("sitemap.xml", '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.w3.org/2000/sitemap/0.9">%s</urlset>\n' % urls)
    body = ('<h1>%s / %s</h1><p class="lead">%s</p><p>%s</p><div class="btns"><a class="btn" href="/">%s</a><a class="btn alt" href="/en/">%s</a></div>'
            % (UI["ko"]["nf_t"], UI["en"]["nf_t"], UI["ko"]["nf_p"], UI["en"]["nf_p"], UI["ko"]["home"], UI["en"]["home"]))
    t = page("ko", "404", "404 — Venikit", "404", body, SITE["base"] + "/", None, None, 0, False, None)
    t = t.replace('href="style.css"', 'href="/style.css"').replace('href="en/index.html"', 'href="/"').replace('href="privacy.html"', 'href="/privacy"')
    write("404.html", t)


if __name__ == "__main__":
    if os.path.isdir(OUT): shutil.rmtree(OUT)
    os.makedirs(OUT)
    build_pair("ko"); build_pair("en"); build_other_privacy(); build_misc()
    # 내부 링크 점검
    bad = 0
    for root, _, files in os.walk(OUT):
        for f in files:
            if not f.endswith(".html"): continue
            p = os.path.join(root, f)
            for m in re.finditer(r'(?:href|src)="([^"#:]+?)"', open(p, encoding="utf-8").read()):
                t = m.group(1)
                if t.startswith(("http", "mailto", "data", "//", "/")): continue
                if not os.path.exists(os.path.normpath(os.path.join(root, t))): print("깨진 링크:", p, "→", t); bad += 1
    print("pages:", len(written), "| 깨진 링크:", bad)
