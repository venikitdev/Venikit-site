# -*- coding: utf-8 -*-
# 여섯 번째 웹앱 VeniPic (pic.venikit.com): 이미지 변환·용량 줄이기. 한국어/영어(상세·롱테일). 나머지 11개 언어는 lang_<코드>.py 에 있습니다.
# 지원 형식 등 구체적 기능은 확인되지 않아 쓰지 않았습니다. 확인되면 uses/feats/faq 에 보강하세요.
from content import APP_ORDER, APP_URL, APP_CAT, APPS, PAGES

APP_ORDER.insert(1, "venipic")
APP_URL["venipic"] = "https://pic.venikit.com"
APP_CAT["venipic"] = "make"

APPS["venipic"] = {
 "ko": {
  "name": "VeniPic (베니픽)", "short": "VeniPic", "tag": "가입 없이 빠르게, 이미지 변환·용량 줄이기",
  "card": "이미지를 변환하고 용량을 줄이는 도구. 가입 없이 빠르게, 모바일에서도 편하게.",
  "desc": "가입 없이 빠르게 이미지를 변환하고 용량을 줄이는 무료 웹앱 VeniPic. 스마트폰에서도 편하게 사용하세요.",
  "intro": "VeniPic은 이미지를 원하는 형식으로 변환하고 파일 용량을 줄여 주는 웹앱입니다. 회원가입 없이 링크만 열면 바로 쓸 수 있고, 가볍고 빠르게 작업할 수 있습니다. 스마트폰 화면에서도 불편하지 않도록 만들어, 이동 중에 사진 용량을 줄여야 할 때도 편하게 사용할 수 있습니다.",
  "uses": ["메일이나 메신저로 보내기에는 사진 용량이 너무 클 때", "서류나 사이트에 올릴 이미지의 용량 제한에 맞춰야 할 때", "이미지 형식이 맞지 않아 다른 형식으로 바꿔야 할 때", "스마트폰에서 바로 사진 용량을 줄이고 싶을 때"],
  "steps": ["아래 \"바로 사용하기\" 버튼으로 VeniPic을 엽니다.", "변환하거나 용량을 줄일 이미지를 불러옵니다.", "필요한 설정을 고르고 변환한 뒤 결과를 저장합니다."],
  "feats": ["회원가입 없이 바로 사용", "빠른 변환", "스마트폰에서도 편한 화면", "설치 없이 브라우저에서 사용", "무료로 제공"],
  "faq": [("가입해야 하나요?", "아니요. 회원가입 없이 링크만 열면 바로 사용할 수 있습니다."),
          ("스마트폰에서도 쓸 수 있나요?", "네. 모바일 브라우저에서도 편하게 쓸 수 있도록 만들었습니다."),
          ("작업 전에 주의할 점이 있나요?", "중요한 사진은 작업 전에 원본을 따로 보관해 두시길 권장합니다."),
          ("무료인가요?", "네, 무료로 사용할 수 있습니다. 사이트 운영을 위해 광고가 표시될 수 있습니다.")],
  "seo_title": "이미지 변환·용량 줄이기 — 가입 없이 빠르게, 모바일도 OK | VeniPic",
  "lt": [("이미지 용량을 줄이는 무료 사이트가 있나요?", "VeniPic은 이미지 변환과 용량 줄이기를 무료로 제공하는 웹앱입니다. 회원가입 없이 링크만 열면 바로 사용할 수 있습니다."),
         ("사진 용량이 커서 메일이 안 보내질 때 어떻게 하나요?", "첨부 용량 제한에 걸렸다면 사진의 용량을 줄여서 보내면 됩니다. VeniPic에서 가입 없이 빠르게 줄여 보세요."),
         ("스마트폰에서 사진 용량을 바로 줄이고 싶어요.", "VeniPic은 모바일에서도 쓰기 편하게 만든 웹앱이라, 별도 앱 설치 없이 스마트폰 브라우저에서 바로 사진 용량을 줄일 수 있습니다."),
         ("이미지 형식을 다른 형식으로 바꾸고 싶어요.", "업로드나 제출 시 지원하는 형식이 맞지 않을 때, VeniPic으로 이미지를 필요한 형식으로 변환해 보세요. 지원하는 형식은 도구 화면에서 확인하세요.")],
 },
 "en": {
  "name": "VeniPic", "short": "VeniPic", "tag": "Convert and shrink images fast, no sign-up",
  "card": "Convert images and reduce their file size. No sign-up, fast, and comfortable on mobile.",
  "desc": "VeniPic is a free web app to convert images and reduce their file size: no sign-up, fast, and comfortable on your phone.",
  "intro": "VeniPic is a web app that converts images to the format you need and reduces their file size. No account is needed: open the link and get to work right away, lightly and quickly. It is designed to feel comfortable on a phone screen too, so you can shrink a photo even when you are out and about.",
  "uses": ["When a photo is too big to send by email or messenger", "When an image has to fit the size limit of a form or website", "When an image is in the wrong format and you need to convert it", "When you want to reduce a photo's size right from your phone"],
  "steps": ["Open VeniPic with the \"Open now\" button below.", "Load the image you want to convert or shrink.", "Choose the settings you need, convert, and save the result."],
  "feats": ["No sign-up required", "Fast conversion", "A screen that is comfortable on a phone", "Works in your browser with nothing to install", "Free to use"],
  "faq": [("Do I need to sign up?", "No. Just open the link and start, with no account."),
          ("Does it work on my phone?", "Yes. It is designed to be comfortable to use in a mobile browser."),
          ("Anything I should do before I start?", "For photos that matter, we recommend keeping a copy of the original before you start."),
          ("Is it free?", "Yes, it is free to use. Ads may be shown to help cover running the site.")],
  "seo_title": "Image Converter & Compressor — No Sign-up, Fast, Mobile-Friendly | VeniPic",
  "lt": [("Is there a free site to reduce image file size?", "VeniPic is a free web app for converting images and reducing their file size. Just open the link, with no sign-up."),
         ("What can I do when a photo is too large to email?", "If you hit an attachment size limit, reduce the photo's size before sending it. Try VeniPic: it is quick and needs no sign-up."),
         ("I want to shrink a photo right on my phone.", "VeniPic is designed to be comfortable on mobile, so you can reduce a photo's size in your phone's browser without installing an app."),
         ("I want to change an image to a different format.", "When an upload or submission does not accept your image's format, try converting it with VeniPic. Check the tool screen for the formats it supports.")],
 },
}

PAGES["ko"]["index"]["lt"].insert(1, ("이미지 용량을 줄이거나 형식을 바꾸고 싶다면", "venipic"))
PAGES["en"]["index"]["lt"].insert(1, ("Need to shrink an image or change its format?", "venipic"))
