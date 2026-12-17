# -*- coding: utf-8 -*-
# 여덟 번째 웹앱 HTML 실행기 (HTML Runner, html.venikit.com). 실제 페이지(2026-12 확인)의 설명을 바탕으로 작성: 3분할 에디터(HTML/CSS/JS, 단일 보기 가능),
# 자동 실행 실시간 미리보기, 콘솔·에러 확인, 375/768/1280 반응형 미리보기, 공유 링크, index.html 저장, 초기화.
# ko/en 상세·롱테일. 나머지 11개 언어는 html_langs.py.
from content import APP_ORDER, APP_URL, APP_CAT, APPS, PAGES

APP_ORDER.insert(APP_ORDER.index("tempolab"), "html")   # VeniLadder 다음, DotDay 앞쪽 그룹 순서에 맞춤은 아래에서 조정
APP_ORDER.remove("html"); APP_ORDER.insert(APP_ORDER.index("ladder") + 1, "html")
APP_URL["html"] = "https://html.venikit.com"
APP_CAT["html"] = "make"

APPS["html"] = {
 "ko": {
  "name": "HTML 실행기 (HTML Runner)", "short": "HTML Runner", "tag": "코드를 붙여넣으면 바로 실행되는 온라인 HTML 에디터",
  "card": "HTML·CSS·JS를 붙여넣으면 바로 실행되고 실시간으로 미리 보입니다.",
  "desc": "HTML, CSS, JavaScript 코드를 붙여넣으면 설치 없이 브라우저에서 바로 실행되는 무료 온라인 HTML 실행기. 3분할 에디터, 실시간 미리보기, 콘솔, 공유 링크를 지원합니다.",
  "intro": "HTML 실행기(HTML Runner)는 HTML, CSS, JavaScript 코드를 입력하면 별도의 준비 없이 브라우저에서 바로 실행해 볼 수 있는 무료 온라인 HTML 실행기입니다. HTML·CSS·JS 3분할 에디터와 실시간 미리보기, 콘솔 출력과 에러 확인, 모바일·태블릿·PC 화면 크기별 미리보기를 제공하고, 링크 하나로 코드를 공유하거나 index.html 파일로 저장할 수 있습니다.",
  "uses": ["HTML·CSS·JS를 빠르게 테스트하거나 연습할 때", "코드 조각을 만들어 링크 하나로 공유할 때", "모바일·태블릿·PC 화면에서 반응형 레이아웃이 어떻게 보이는지 확인할 때", "콘솔 출력과 에러를 확인하며 JavaScript를 디버깅할 때", "수업이나 스터디에서 코드를 바로 실행해 보여 줄 때"],
  "steps": ["아래 \"바로 사용하기\" 버튼으로 HTML 실행기를 엽니다.", "HTML, CSS, JS 칸에 코드를 입력하거나 붙여넣습니다.", "미리보기와 콘솔을 확인하고, 필요하면 공유 링크를 만들거나 index.html로 저장합니다."],
  "feats": ["HTML·CSS·JS 3분할 에디터(단일 보기도 가능)", "코드를 입력하면 자동으로 갱신되는 실시간 미리보기", "콘솔 출력과 에러 확인", "375·768·1280 너비의 반응형 미리보기", "링크로 코드 공유, index.html로 저장", "설치 없이 브라우저에서 사용, 무료로 제공"],
  "faq": [("무료인가요?", "네, 무료로 사용할 수 있습니다. 사이트 운영을 위해 광고가 표시될 수 있습니다."),
          ("설치해야 하나요?", "아니요. 코드를 붙여넣으면 브라우저에서 바로 실행됩니다."),
          ("코드를 어떻게 공유하나요?", "공유 버튼으로 링크를 만들어 링크 하나로 코드를 공유할 수 있습니다."),
          ("작성한 코드를 저장할 수 있나요?", "index.html 파일로 저장할 수 있습니다."),
          ("모바일 화면은 어떻게 확인하나요?", "미리보기를 375(모바일), 768(태블릿), 1280(PC) 너비로 바꿔 가며 확인할 수 있습니다.")],
  "seo_title": "HTML 실행기 — HTML·CSS·JS 코드 바로 실행·미리보기 | HTML Runner",
  "lt": [("HTML 코드를 설치 없이 바로 실행해 볼 수 있는 사이트가 있나요?", "HTML 실행기는 HTML, CSS, JavaScript를 붙여넣으면 브라우저에서 바로 실행되는 무료 온라인 도구입니다. 별도 프로그램 없이 사용할 수 있습니다."),
         ("작성한 HTML 코드를 링크로 공유하고 싶어요.", "HTML 실행기의 공유 기능으로 링크를 만들어 코드를 한 번에 공유할 수 있습니다."),
         ("반응형 웹을 모바일·태블릿 크기로 미리 보고 싶어요.", "미리보기 너비를 375, 768, 1280으로 바꿔 모바일·태블릿·PC 화면을 확인할 수 있습니다."),
         ("자바스크립트 콘솔 에러를 온라인에서 확인하려면 어떻게 하나요?", "콘솔 패널에서 console 출력과 에러를 확인할 수 있어 간단한 JavaScript 디버깅에 편리합니다.")],
 },
 "en": {
  "name": "HTML Runner", "short": "HTML Runner", "tag": "Run HTML, CSS and JavaScript right in your browser",
  "card": "Paste HTML, CSS and JS and it runs instantly with a live preview.",
  "desc": "A free online HTML runner. Paste HTML, CSS and JavaScript and run it in your browser with a three-pane editor, live preview, console and share link.",
  "intro": "HTML Runner is a free online tool that runs HTML, CSS, and JavaScript in your browser with nothing to set up. It has a three-pane HTML/CSS/JS editor, a live preview that updates as you type, a console that shows output and errors, previews at mobile, tablet, and desktop widths, and a link to share your code or a button to save it as index.html.",
  "uses": ["Quickly testing or practicing HTML, CSS, and JavaScript", "Sharing a code snippet with a single link", "Checking how a responsive layout looks on mobile, tablet, and desktop", "Debugging JavaScript with console output and error messages", "Showing code running live in a class or study group"],
  "steps": ["Open HTML Runner with the \"Open now\" button below.", "Type or paste your code into the HTML, CSS, and JS panes.", "Check the live preview and console, then share a link or save it as index.html."],
  "feats": ["Three-pane HTML, CSS, and JS editor (single view available too)", "Live preview that updates as you type", "Console output and error messages", "Responsive previews at 375, 768, and 1280 widths", "Share code by link or save as index.html", "Works in your browser with nothing to install, free to use"],
  "faq": [("Is it free?", "Yes, it is free to use. Ads may be shown to help cover running the site."),
          ("Do I need to install anything?", "No. Paste your code and it runs right in the browser."),
          ("How do I share my code?", "Use the share button to create a link, and share your code with that one link."),
          ("Can I save my code?", "Yes. You can save it as an index.html file."),
          ("How do I check the mobile view?", "Switch the preview width between 375 (mobile), 768 (tablet), and 1280 (desktop).")],
  "seo_title": "Online HTML Runner — Run HTML, CSS & JS with Live Preview | HTML Runner",
  "lt": [("Is there a free site where I can run HTML code online?", "HTML Runner is a free online tool that runs HTML, CSS, and JavaScript right in your browser. There is nothing to install."),
         ("How can I share my HTML code with a link?", "Use HTML Runner's share feature to create a link that lets you share your code at once."),
         ("I want to preview a responsive page at mobile and tablet widths.", "Switch the preview width to 375, 768, or 1280 to see the mobile, tablet, and desktop views."),
         ("How can I see JavaScript console errors online?", "The console panel shows console output and errors, which is handy for simple JavaScript debugging.")],
 },
}

PAGES["ko"]["index"]["lt"].append(("HTML 코드를 바로 실행해 보고 싶다면", "html"))
PAGES["en"]["index"]["lt"].append(("Want to run HTML, CSS, and JavaScript right in your browser?", "html"))
