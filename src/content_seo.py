# -*- coding: utf-8 -*-
# 롱테일(구체적인 검색 의도) 문구. content.py 의 APPS/UI/PAGES 에 덧붙입니다. 다른 언어는 lang_<코드>.py 의 apps[slug]에 'lt', 'seo_title' 키를 추가하면 같은 방식으로 표시됩니다.
# 주의: 확인되지 않은 기능은 쓰지 않습니다(VeniPDF/TempoLab 기능이 확인되면 보강).
from content import APPS, UI, PAGES

UI["ko"]["h_lt"] = "이런 검색을 하셨다면"
UI["en"]["h_lt"] = "If you searched for something like this"

PAGES["ko"]["index"]["lt_h"] = "이런 걸 찾고 계셨나요?"
PAGES["ko"]["index"]["lt"] = [
    ("사진을 도트 이미지로 바꾸고 싶다면", "pixelmaker"),
    ("설치 없이 PDF를 수정하고 싶다면", "venipdf"),
    ("일기 대신 하루를 가볍게 기록하고 싶다면", "dotday"),
    ("메트로놈과 함께 음악을 연습하고 싶다면", "tempolab"),
    ("점심 메뉴나 복불복을 재미있게 정하고 싶다면", "kuji"),
]
PAGES["en"]["index"]["lt_h"] = "Looking for something like this?"
PAGES["en"]["index"]["lt"] = [
    ("Want to turn a photo into pixel art?", "pixelmaker"),
    ("Need to edit a PDF without installing anything?", "venipdf"),
    ("Want to log your day without writing a whole diary?", "dotday"),
    ("Want to practice music with a metronome?", "tempolab"),
    ("Want a fun way to pick lunch or settle a bet?", "kuji"),
]

SEO = {
 "pixelmaker": {
  "ko": ("사진 도트 변환기 — 픽셀아트 이미지 무료로 만들기 | PixelMaker", [
    ("사진을 도트 이미지로 바꿔 주는 무료 사이트가 있나요?", "PixelMaker는 사진이나 그림을 원하는 픽셀 크기의 도트 이미지로 바꿔 주는 무료 웹앱입니다. 설치하거나 가입하지 않고 브라우저에서 바로 변환해 볼 수 있습니다."),
    ("프로필 사진을 픽셀아트 느낌으로 만들려면 어떻게 하나요?", "PixelMaker에서 프로필로 쓸 사진을 불러온 뒤 픽셀 크기를 바꿔 가며 마음에 드는 도트 느낌을 찾아보세요. 같은 사진도 픽셀 크기에 따라 분위기가 달라집니다."),
    ("이미지를 레트로 게임 그래픽처럼 만들고 싶어요.", "레트로 게임 같은 도트 그래픽이 필요하다면 큰 이미지를 작은 픽셀 단위로 바꿔 주는 도구가 필요합니다. PixelMaker로 먼저 변환해 보고 밑그림으로 활용해 보세요."),
    ("반려동물 사진을 픽셀 캐릭터처럼 바꿀 수 있을까요?", "네, 반려동물 사진도 불러와 원하는 픽셀 크기로 변환해 볼 수 있습니다. 배경이 단순한 사진일수록 도트 느낌이 또렷하게 나오는 경우가 많습니다."),
  ]),
  "en": ("Photo to Pixel Art Converter — Free, No Install | PixelMaker", [
    ("Is there a free site that turns photos into pixel art?", "PixelMaker is a free web app that turns photos or drawings into pixel images at the size you choose. You can convert right in your browser, with no installation or sign-up."),
    ("How do I give my profile picture a pixel art look?", "Load the photo in PixelMaker, then try different pixel sizes until you find the pixel look you like. The same photo can feel quite different at different sizes."),
    ("I want my image to look like retro game graphics.", "Retro game style graphics start from big images reduced to small pixel blocks. Try converting with PixelMaker first, then use the result as a base for your artwork."),
    ("Can I turn a photo of my pet into a pixel character?", "Yes, you can load a pet photo and convert it at the pixel size you want. Photos with a simple background often give a clearer pixel look."),
  ]),
 },
 "dotday": {
  "ko": ("습관·일상 기록 트래커 — 가볍게 남기는 하루 기록 | DotDay", [
    ("일기가 부담스러울 때 하루를 가볍게 기록하는 방법이 있을까요?", "DotDay는 긴 글 대신 짧은 점 하나를 찍듯 오늘의 습관과 관찰을 남기는 기록 웹앱입니다. 한 줄이면 충분해서 꾸준히 이어가기 쉽습니다."),
    ("습관 체크를 앱 설치 없이 웹에서 하고 싶어요.", "DotDay는 브라우저에서 바로 열어 쓰는 웹앱이라 설치가 필요 없습니다. 물 마시기, 스트레칭 같은 작은 습관을 그날그날 가볍게 체크해 보세요."),
    ("기록이 내 기기에만 저장되는 기록 앱이 있나요?", "DotDay의 기록은 이용자의 기기(브라우저)에 로컬로 저장됩니다. 나만 보는 기록을 가볍게 남기고 싶을 때 어울립니다."),
    ("기기를 바꿔도 기록을 이어서 쓸 수 있나요?", "기록 파일을 옮기면 다른 기기에서도 이어서 작성할 수 있습니다. 기기를 바꾸기 전에 미리 기록 파일을 보관해 두세요."),
  ]),
  "en": ("Daily Habit & Observation Log Tracker | DotDay", [
    ("Is there a light way to log my day when a diary feels like too much?", "DotDay lets you leave a short mark for each habit or observation, like placing a dot. One line is enough, which makes it easier to keep going."),
    ("I want a habit tracker on the web, without installing an app.", "DotDay runs in your browser, so there is nothing to install. Check off small habits like drinking water or stretching, day by day."),
    ("Is there a log app that keeps my records only on my device?", "DotDay stores your records locally on your own device (in your browser). It suits a private log you want to keep simple."),
    ("Can I keep writing on a new device?", "Yes. Move the record file and continue writing on another device. Keep a copy of the file before you switch."),
  ]),
 },
 "venipdf": {
  "ko": ("설치 없는 PDF 편집 — 브라우저에서 무료로 PDF 수정 | VeniPDF", [
    ("PDF 파일을 프로그램 설치 없이 수정할 수 있나요?", "VeniPDF는 브라우저에서 바로 PDF를 편집하는 웹앱입니다. 링크만 열면 되어서 별도 프로그램을 설치하지 않아도 됩니다."),
    ("급하게 PDF 서류를 고쳐야 할 때 쓸 만한 무료 사이트는 어디일까요?", "급할 때는 설치와 가입 단계가 적은 도구가 편합니다. VeniPDF는 무료로 제공되고 브라우저에서 바로 열 수 있어 서류를 빠르게 손볼 때 사용하기 좋습니다."),
    ("회사 컴퓨터라 프로그램을 못 깔 때 PDF를 편집하는 방법이 있나요?", "설치가 필요 없는 웹앱을 쓰면 됩니다. 다만 회사 보안 정책에 따라 외부 사이트 사용이 제한될 수 있으니, 중요한 문서는 사용 전에 정책을 확인하세요."),
    ("스마트폰에서 PDF를 간단히 고치고 싶어요.", "VeniPDF는 PC뿐 아니라 태블릿과 스마트폰의 브라우저에서도 접속해 사용할 수 있습니다. 중요한 파일은 작업 전에 원본을 따로 보관해 두세요."),
  ]),
  "en": ("Edit PDF Online Without Installing Software | VeniPDF", [
    ("Can I edit a PDF without installing any software?", "VeniPDF is a web app that edits PDFs right in your browser. Just open the link, with no separate program to install."),
    ("What is a free site I can use to fix a PDF in a hurry?", "When you are in a hurry, fewer steps for installing and signing up helps. VeniPDF is free and opens in your browser, so it suits quick fixes to a document."),
    ("How can I edit a PDF on a work computer where I cannot install programs?", "Use a web app that needs no installation. Some workplaces restrict outside sites, so check your company's security policy before using it with important documents."),
    ("I want to make a small fix to a PDF on my phone.", "VeniPDF can be opened in the browser of a PC, tablet, or phone. Keep a copy of the original file before you start editing anything important."),
  ]),
 },
 "tempolab": {
  "ko": ("메트로놈과 음원 연습 도구 — 음악 연습용 웹앱 | TempoLab", [
    ("악기 연습할 때 메트로놈과 음원을 같이 쓸 수 있는 사이트가 있나요?", "TempoLab은 음원을 연습용으로 수정하고, 메트로놈을 함께 켜서 박자를 맞춰 볼 수 있는 음악 연습 웹앱입니다."),
    ("연습용으로 음원을 내게 맞게 수정해서 쓰고 싶어요.", "TempoLab은 연습하려는 음원을 내게 맞게 손볼 수 있도록 만든 도구입니다. 연습하는 곡을 불러와 필요한 부분을 수정해 보세요."),
    ("설치 없이 메트로놈을 켜고 연습하는 방법이 있을까요?", "TempoLab은 브라우저에서 바로 열 수 있고 메트로놈이 내장되어 있어, 별도 앱 설치 없이 박자를 확인하며 연습할 수 있습니다."),
    ("합주나 공연 전에 박자를 맞춰 연습하고 싶어요.", "메트로놈으로 박자를 확인하면서 곡을 맞춰 보면 박자 감각을 점검하는 데 도움이 됩니다. 이어폰으로 메트로놈과 음원을 함께 들으며 천천히 맞춰 보세요."),
  ]),
  "en": ("Metronome and Audio Practice Tool for Musicians | TempoLab", [
    ("Is there a site where I can use a metronome together with a track for practice?", "TempoLab is a music practice web app where you adjust a track for practice and turn on a metronome to play along with the beat."),
    ("I want to adjust a track to fit my own practice.", "TempoLab is built so you can adjust the track you want to practice to suit you. Load your piece and adjust what you need."),
    ("How can I practice with a metronome without installing an app?", "TempoLab opens in your browser and has a built-in metronome, so you can check your timing without installing anything."),
    ("I want to practice keeping time before an ensemble rehearsal or a performance.", "Playing through a piece with a metronome is a good way to check your sense of timing. Try headphones, and bring the metronome and track together slowly."),
  ]),
 },
 "kuji": {
  "ko": ("핀볼 제비뽑기 — 복불복·추첨·메뉴 정하기 | Pinball Kuji", [
    ("점심 메뉴를 재미있게 정하는 방법이 있을까요?", "Pinball Kuji는 핀볼이 튕기며 결과를 정하는 제비뽑기 웹앱입니다. 메뉴 후보를 정해 놓고 핀볼이 굴러가는 모습을 함께 보며 정해 보세요."),
    ("복불복 뽑기를 룰렛 말고 다른 방식으로 하고 싶어요.", "룰렛이 단조롭게 느껴진다면 핀볼 방식은 어떨까요? Pinball Kuji는 핀볼이 움직이는 과정을 눈으로 보며 긴장감 있게 결과를 확인할 수 있습니다."),
    ("모임에서 경품 추첨을 온라인으로 하고 싶어요.", "Pinball Kuji는 모임이나 이벤트에서 가볍게 쓰기 좋은 무료 추첨 웹앱입니다. 다만 법적 효력이 필요한 공식 추첨은 관련 규정과 절차를 별도로 확인하세요."),
    ("발표 순서나 당번을 정할 때 쓸 만한 뽑기 사이트가 있나요?", "발표 순서, 당번, 역할처럼 가볍게 정해야 할 때 모두가 화면을 함께 보며 결과를 확인할 수 있어 사용하기 좋습니다."),
  ]),
  "en": ("Pinball Lottery — Random Picker for Lunch, Bets & Draws | Pinball Kuji", [
    ("Is there a fun way to choose what to eat for lunch?", "Pinball Kuji is a lottery web app where a bouncing pinball decides. List your lunch options and watch the pinball roll to see which one it picks."),
    ("I want a random picker that is not just another roulette wheel.", "If roulette feels plain, try a pinball. Pinball Kuji lets everyone watch the ball move and see the result take shape."),
    ("I want to draw prizes online at a gathering.", "Pinball Kuji is a free draw web app that suits casual gatherings and events. For official draws that need legal validity, check the relevant rules and procedures separately."),
    ("Is there a picker for deciding presentation order or duty rotations?", "For light decisions like presentation order, duties, or roles, everyone can watch the screen together and see the result."),
  ]),
 },
}
for slug, per_lang in SEO.items():
    for lang, (title, lt) in per_lang.items():
        APPS[slug][lang]["seo_title"] = title
        APPS[slug][lang]["lt"] = lt
