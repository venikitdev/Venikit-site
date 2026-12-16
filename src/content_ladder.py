# -*- coding: utf-8 -*-
# 일곱 번째 웹앱 Animal Ladder (동물 사다리, ladder.venikit.com): 동물들이 사다리타기를 하는 복불복·팀 나누기·추첨·제비뽑기 도구.
# 한국어/영어 상세와 롱테일. 나머지 11개 언어는 ladder_langs.py 에 있습니다. 구체적 기능(인원 수 등)은 확인되지 않아 쓰지 않았습니다.
from content import APP_ORDER, APP_URL, APP_CAT, APPS, PAGES

APP_ORDER.append("ladder")
APP_URL["ladder"] = "https://ladder.venikit.com"
APP_CAT["ladder"] = "life"

APPS["ladder"] = {
 "ko": {
  "name": "동물 사다리 (Animal Ladder)", "short": "Animal Ladder", "tag": "동물들이 타는 귀여운 사다리타기",
  "card": "동물들이 사다리를 타며 결과를 정해 줍니다. 복불복, 팀 나누기, 추첨에 쓰세요.",
  "desc": "귀여운 동물들이 사다리를 타며 결과를 정하는 사다리타기 웹앱. 복불복, 팀 나누기, 추첨, 제비뽑기에 무료로 사용하세요.",
  "intro": "동물 사다리(Animal Ladder)는 귀여운 동물들이 사다리를 타며 결과를 정해 주는 사다리타기 웹앱입니다. 복불복이 필요할 때, 팀을 나눌 때, 추첨이나 제비뽑기를 할 때 모두가 화면을 보며 결과가 정해지는 과정을 함께 즐길 수 있습니다. 설치 없이 브라우저에서 바로 사용할 수 있습니다.",
  "uses": ["커피 내기나 점심 메뉴 같은 가벼운 복불복을 할 때", "모임이나 수업에서 팀을 나눌 때", "발표 순서, 당번, 역할을 정할 때", "경품 추첨이나 제비뽑기가 필요할 때"],
  "steps": ["아래 \"바로 사용하기\" 버튼으로 동물 사다리를 엽니다.", "참가자와 정할 결과를 준비합니다.", "동물들이 사다리를 타는 모습을 보며 결과를 확인합니다."],
  "feats": ["귀여운 동물들이 사다리를 타며 결과가 정해지는 연출", "복불복, 팀 나누기, 추첨, 제비뽑기에 활용", "여럿이 함께 화면을 보며 즐기기 좋음", "설치 없이 브라우저에서 바로 사용", "무료로 제공"],
  "faq": [("어떤 때 쓰면 좋나요?", "복불복, 팀 나누기, 추첨, 제비뽑기, 순서 정하기처럼 가볍게 정해야 할 때 어울립니다."),
          ("왜 동물이 나오나요?", "결과가 정해지는 과정을 귀엽고 재미있게 보여 주기 위해서입니다. 모두가 함께 화면을 보며 즐길 수 있습니다."),
          ("무료인가요?", "네, 무료로 사용할 수 있습니다. 사이트 운영을 위해 광고가 표시될 수 있습니다."),
          ("공식 추첨에 써도 되나요?", "가벼운 모임용으로 권장합니다. 법적 효력이 필요한 공식 추첨은 관련 규정과 절차를 별도로 확인하세요.")],
  "seo_title": "사다리타기 — 복불복·팀 나누기·추첨 | 동물 사다리",
  "lt": [("온라인 사다리타기 무료 사이트가 있나요?", "동물 사다리는 귀여운 동물들이 사다리를 타며 결과를 정해 주는 무료 사다리타기 웹앱입니다. 설치 없이 브라우저에서 바로 사용할 수 있습니다."),
         ("복불복을 사다리타기로 정하고 싶어요.", "커피 내기나 점심 메뉴 같은 복불복은 사다리타기로 가볍게 정할 수 있습니다. 동물 사다리에서 모두가 함께 결과를 확인해 보세요."),
         ("모임에서 팀을 사다리타기로 나누고 싶어요.", "사다리를 타서 팀을 정하면 결과가 정해지는 과정을 모두가 직접 볼 수 있어 납득하기 쉽습니다. 동물 사다리로 팀 나누기를 해 보세요."),
         ("추첨이나 제비뽑기를 사다리타기로 할 수 있나요?", "네, 당첨과 꽝을 정해 두고 사다리를 타면 제비뽑기처럼 쓸 수 있습니다. 법적 효력이 필요한 공식 추첨은 관련 규정과 절차를 별도로 확인하세요.")],
 },
 "en": {
  "name": "Animal Ladder", "short": "Animal Ladder", "tag": "Cute animals climb the ladder lottery",
  "card": "Animals ride the ladder to decide. Use it for bets, picking teams, and draws.",
  "desc": "A ladder lottery web app (Amidakuji) where cute animals ride the ladder to decide results. Free for friendly bets, splitting teams, draws, and lucky picks.",
  "intro": "Animal Ladder is a ladder lottery web app (also known as Amidakuji or ghost leg) where cute animals ride the ladder to decide the result. For a friendly bet, splitting into teams, a prize draw, or a lucky pick, everyone can watch the result take shape together. It runs in your browser with nothing to install.",
  "uses": ["Settling a friendly bet such as who buys coffee or what to eat", "Splitting a group or class into teams", "Choosing a presentation order, a duty, or a role", "Drawing prizes or picking a winner"],
  "steps": ["Open Animal Ladder with the \"Open now\" button below.", "Prepare the players and the results you want to assign.", "Watch the animals ride the ladder and see the result."],
  "feats": ["Cute animals ride the ladder to decide the result", "Handy for bets, team splitting, draws, and lucky picks", "Easy for a group to watch together", "Works in your browser with nothing to install", "Free to use"],
  "faq": [("What is it good for?", "Light decisions such as bets, splitting teams, draws, lucky picks, or deciding an order."),
          ("Why animals?", "To make watching the result take shape more fun. Everyone can look at the screen together."),
          ("Is it free?", "Yes, it is free to use. Ads may be shown to help cover running the site."),
          ("Can I use it for official draws?", "We recommend it for casual gatherings. For official draws that need legal validity, check the relevant rules and procedures separately.")],
  "seo_title": "Online Ladder Game (Amidakuji) — Teams, Bets, Draws | Animal Ladder",
  "lt": [("Is there a free online ladder game (Amidakuji) site?", "Animal Ladder is a free ladder lottery web app, also known as Amidakuji or ghost leg, where cute animals ride the ladder to decide. It works in your browser with nothing to install."),
         ("How can I settle a friendly bet with a ladder game?", "A ladder lottery is a classic way to decide who buys coffee or lunch. Try Animal Ladder and let everyone watch the animals decide."),
         ("I want to split a group into teams with a ladder game.", "Splitting teams with a ladder lets everyone see how the result came about, which makes it easy to accept. Try it with Animal Ladder."),
         ("Can I use a ladder game for a prize draw or lucky pick?", "Yes. Set the winners and the blanks, then ride the ladder like a lucky draw. For official draws that need legal validity, check the relevant rules and procedures separately.")],
 },
}

PAGES["ko"]["index"]["lt"].append(("복불복·팀 나누기를 사다리타기로 정하고 싶다면", "ladder"))
PAGES["en"]["index"]["lt"].append(("Want to settle bets or split teams with a ladder game?", "ladder"))
