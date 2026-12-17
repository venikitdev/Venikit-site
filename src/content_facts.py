# -*- coding: utf-8 -*-
# 각 웹앱 주소의 실제 내용(2026-12 확인)을 반영한 보강: 기능, 처리 방식(업로드 없음 등), 롱테일 문답. 한국어/영어.
# 확인하지 못한 앱: Pinball Kuji(화면에 설명 텍스트가 없음). DotDay는 화면 메뉴 위주. 기능이 바뀌면 이 파일을 고치고 다시 빌드하세요.
from content import APPS

F = {
 "pixelmaker": {
  "ko": dict(
   intro=" 이미지는 서버에 올라가지 않고 내 기기에서 처리되며, 레트로·16/32/64색·직접 만든 팔레트와 디더링, 여러 이미지와 GIF 프레임 일괄 변환, PNG·ZIP·스프라이트 시트 내보내기를 지원합니다.",
   feats=["이미지는 업로드되지 않고 내 기기에서 처리", "레트로·16/32/64색·직접 만든 팔레트와 디더링(베이어, 플로이드-스타인버그, 앳킨슨)", "여러 이미지·GIF 프레임 일괄 변환, PNG·ZIP·스프라이트 시트(JSON) 내보내기"],
   uses=["게임에 쓸 도트 이미지나 스프라이트 시트가 필요할 때"],
   faq=[("올린 이미지가 서버에 저장되나요?", "아니요. 이미지는 서버로 보내지 않고 내 기기(브라우저)에서만 처리됩니다."), ("게임 엔진에서 쓸 수 있나요?", "원본 1배 크기로 내보낼 수 있어 Unity, Godot, Phaser 같은 게임 엔진에서 쓰기 좋습니다.")],
   lt=[("게임용 도트 스프라이트 시트를 사진으로 만들 수 있나요?", "네. PixelMaker는 사진과 GIF 프레임을 도트 이미지로 바꾸고 PNG, ZIP, 스프라이트 시트와 JSON으로 내보낼 수 있습니다. 이미지는 서버에 올라가지 않고 내 기기에서 처리됩니다."),
       ("도트 이미지 색을 레트로 팔레트로 제한하고 싶어요.", "레트로, 16/32/64색, 직접 만든 팔레트를 고르거나 이미지에서 색을 뽑아 쓸 수 있고, 베이어·플로이드-스타인버그·앳킨슨 디더링도 쓸 수 있습니다."),
       ("32×32 아이콘 크기로 픽셀화할 수 있나요?", "32×32, 64×64 같은 고정 격자나 긴 변·총 픽셀 수로 크기를 정할 수 있고, 프리셋도 준비되어 있습니다.")],
   seo="사진 도트 변환기 — 픽셀아트·스프라이트 시트 무료 | PixelMaker"),
  "en": dict(
   intro=" Images are processed on your device and never uploaded, and it supports retro, 16/32/64-color, and custom palettes, dithering, batch conversion of images and GIF frames, and export to PNG, ZIP, or a sprite sheet.",
   feats=["Images are processed on your device and never uploaded", "Retro, 16/32/64-color, and custom palettes with dithering (Bayer, Floyd-Steinberg, Atkinson)", "Batch-convert images and GIF frames; export PNG, ZIP, or a sprite sheet with JSON"],
   uses=["Making pixel art or a sprite sheet for a game"],
   faq=[("Are my images stored on a server?", "No. Images are not sent to a server; they are processed only on your device, in your browser."), ("Can I use the results in a game engine?", "You can export at the original 1× size, which suits engines such as Unity, Godot, and Phaser.")],
   lt=[("Can I make a game sprite sheet from a photo?", "Yes. PixelMaker converts photos or GIF frames to pixel art and exports PNG, ZIP, or a sprite sheet with JSON. Images are processed on your device and never uploaded."),
       ("How do I limit pixel art to a retro color palette?", "Choose a retro, 16/32/64-color, or custom palette, or extract colors from your image, and use Bayer, Floyd-Steinberg, or Atkinson dithering."),
       ("Can I pixelate an image to a 32×32 icon?", "Set the size as a fixed grid such as 32×32 or 64×64, or by long side or total pixels. Presets are available too.")],
   seo="Photo to Pixel Art Converter — Palettes, Dithering, Sprite Sheets | PixelMaker")},
 "venipic": {
  "ko": dict(
   intro=" HEIC·RAW·PSD·WebP·AVIF 같은 다양한 형식을 열어 JPG, PNG, WebP, AVIF 등으로 저장할 수 있고, 사진은 서버로 올라가지 않고 내 기기에서 처리됩니다.",
   feats=["HEIC, RAW, PSD, WebP, AVIF 등 다양한 형식을 열고 JPG·PNG·WebP·AVIF 등으로 저장", "용량을 KB 단위나 긴 변 크기(4096~400px)로 지정", "사진은 서버에 올라가지 않고 내 기기에서 처리, 위치 등 메타데이터 제거"],
   uses=["아이폰 HEIC 사진을 JPG로 바꿔야 할 때"],
   faq=[("사진이 서버로 업로드되나요?", "아니요. 사진은 서버로 보내지 않고 내 기기에서만 처리됩니다."), ("촬영 위치 같은 정보는 어떻게 되나요?", "변환된 사진에는 촬영 위치 같은 메타데이터가 남지 않습니다.")],
   lt=[("아이폰 HEIC 사진을 JPG로 바꾸는 방법은?", "VeniPic에서 HEIC 사진을 불러와 JPG 등 원하는 형식으로 저장하면 됩니다. 사진은 서버로 올라가지 않고 내 기기에서만 처리됩니다."),
       ("사진 용량을 KB로 지정해서 줄일 수 있나요?", "저장 형식과 함께 용량을 KB 단위로 정하거나 긴 변 크기(4096~400px)를 골라 줄일 수 있습니다."),
       ("WebP, AVIF, PSD, RAW 파일도 열 수 있나요?", "JPG, PNG, WebP, GIF, AVIF, HEIC, TIFF, BMP, ICO, SVG, PSD, JPEG XL, 카메라 RAW 등 다양한 형식을 열 수 있습니다.")],
   seo="HEIC JPG 변환·이미지 용량 줄이기 — 가입 없이, 업로드 없이 | VeniPic"),
  "en": dict(
   intro=" It opens many formats such as HEIC, RAW, PSD, WebP, and AVIF, saves as JPG, PNG, WebP, AVIF, and more, and processes photos on your device without uploading them.",
   feats=["Opens HEIC, RAW, PSD, WebP, AVIF and more; saves JPG, PNG, WebP, AVIF and more", "Set the size by KB or by long side (4096 to 400 px)", "Photos are processed on your device, never uploaded, and location metadata is removed"],
   uses=["Converting iPhone HEIC photos to JPG"],
   faq=[("Are my photos uploaded to a server?", "No. Photos are not sent to a server; they are processed only on your device."), ("What happens to location data in my photos?", "Converted photos do not keep metadata such as the location where they were taken.")],
   lt=[("How do I convert HEIC photos to JPG without uploading them?", "Open the HEIC photo in VeniPic and save it as JPG or another format. Photos are processed on your device and never uploaded."),
       ("Can I shrink a photo to a specific size in KB?", "Yes. Along with the output format, you can set a target size in KB or choose the long side (4096 to 400 px)."),
       ("Can it open WebP, AVIF, PSD, or camera RAW files?", "It can open JPG, PNG, WebP, GIF, AVIF, HEIC, TIFF, BMP, ICO, SVG, PSD, JPEG XL, camera RAW, and more.")],
   seo="Convert HEIC to JPG & Shrink Images — No Upload, No Sign-up | VeniPic")},
 "dotday": {
  "ko": dict(
   intro=" 사진, 짧은 메모, 숫자를 함께 남길 수 있고, 오늘 화면과 기록 보기, 빠른 기록, 배지 메뉴가 있습니다.",
   feats=["하루 한 점, 사진·짧은 메모·숫자로 기록", "오늘·기록·빠른 기록·배지 메뉴"], uses=[], faq=[],
   lt=[("사진도 붙일 수 있는 습관 기록 앱이 있나요?", "DotDay는 하루 한 점으로 습관을 남기고, 사진·짧은 메모·숫자를 함께 기록할 수 있습니다."),
       ("빠른 기록이나 배지 기능이 있나요?", "빠른 기록(Quick log)으로 바로 남길 수 있고, 배지 메뉴도 있습니다.")],
   seo="하루 한 점 습관 트래커 — 사진·메모·숫자로 기록 | DotDay"),
  "en": dict(
   intro=" You can log photos, short notes, and numbers together, and the app has Today, Log, Quick log, and Badges.",
   feats=["Log a dot a day with photos, short notes, and numbers", "Today, Log, Quick log, and Badges"], uses=[], faq=[],
   lt=[("Is there a habit tracker that lets me add photos and numbers?", "DotDay lets you log a dot a day, together with photos, short notes, and numbers."),
       ("Does it have a quick log or badges?", "Yes. You can use Quick log to jot things down fast, and there is a Badges section.")],
   seo="Tiny Habit Tracker — A Dot a Day with Photos & Notes | DotDay")},
 "venipdf": {
  "ko": dict(
   intro=" 합치기, 나누기, 페이지 회전·정리, 기울기 보정, OCR, 압축, 변환, 워터마크·페이지 번호, 주석을 지원하고, 문서는 서버로 올라가지 않고 내 기기에서 처리됩니다.",
   feats=["PDF 합치기·나누기, 페이지 정리(복제·삭제·추출·회전)", "OCR, 압축, 이미지 변환(PNG·JPG·WebP 등)", "워터마크, 페이지 번호, 주석(형광펜·펜·도형·메모)", "문서는 서버로 업로드되지 않고 내 기기에서 처리"],
   uses=["여러 PDF를 하나로 합치거나 필요한 쪽만 나눠야 할 때", "스캔한 PDF를 OCR로 검색 가능하게 만들 때"],
   faq=[("PDF를 압축하면 문서가 달라지나요?", "압축은 페이지를 이미지로 바꾸므로 링크와 입력 양식은 사라집니다. 결과가 더 작지 않으면 저장하지 않습니다."), ("문서가 서버로 업로드되나요?", "아니요. 문서는 서버로 보내지 않고 내 기기에서 처리됩니다.")],
   lt=[("PDF 합치기·나누기를 설치 없이 하고 싶어요.", "VeniPDF에서 여러 PDF와 이미지를 불러와 순서를 바꿔 합치고, 페이지 범위나 N쪽씩으로 나눌 수 있습니다. 문서는 서버로 보내지 않고 브라우저에서 처리됩니다."),
       ("스캔한 PDF를 검색 가능하게 만들려면 어떻게 하나요?", "OCR을 실행하면 원본 이미지 위에 보이지 않는 텍스트 층이 더해져 검색과 복사가 가능해집니다. 정확도는 스캔 품질에 따라 다릅니다."),
       ("기울어진 스캔 PDF를 바로잡고 싶어요.", "기울기 보정과 밝기·대비 조정, 흑백 변환을 할 수 있습니다.")],
   seo="PDF 합치기·나누기·OCR·압축 — 설치 없이 무료 | VeniPDF"),
  "en": dict(
   intro=" It supports merging, splitting, rotating and organizing pages, straightening, OCR, compression, conversion, watermarks and page numbers, and annotations, and documents are processed on your device rather than uploaded.",
   feats=["Merge and split PDFs; organize pages (duplicate, delete, extract, rotate)", "OCR, compression, and conversion to images (PNG, JPG, WebP, and more)", "Watermarks, page numbers, and annotations (highlighter, pen, shapes, notes)", "Documents are not uploaded; they are processed on your device"],
   uses=["Merging several PDFs into one or splitting out only the pages you need", "Making a scanned PDF searchable with OCR"],
   faq=[("Does compressing a PDF change the document?", "Compression turns pages into images, so links and form fields are lost. If the result would not be smaller, it is not saved."), ("Are my documents uploaded to a server?", "No. Documents are not sent to a server; they are processed on your device.")],
   lt=[("How can I merge or split PDFs without installing software?", "In VeniPDF you can load several PDFs and images, reorder them and merge them, or split by page range or every N pages. Documents are processed in your browser, not uploaded."),
       ("How do I make a scanned PDF searchable?", "Run OCR and an invisible text layer is added over the original images, so you can search and copy text. Accuracy depends on the quality of the scan."),
       ("I want to straighten a crooked scanned PDF.", "You can correct the skew, adjust brightness and contrast, and convert to black and white.")],
   seo="Merge, Split, OCR & Compress PDF Online — No Upload | VeniPDF")},
 "tempolab": {
  "ko": dict(
   intro=" 재생 속도는 0.25배~4배로, 음정은 반음과 센트 단위로 바꿀 수 있고, 클립 편집, 멀티트랙, 메트로놈(2/4, 3/4, 4/4, 6/8)을 함께 쓸 수 있습니다.",
   feats=["재생 속도 0.25배~4배, 음정은 반음·센트 단위로 조절", "클립 편집, 멀티트랙, 메트로놈(2/4·3/4·4/4·6/8)", "어떤 형식이든 끌어다 놓아 불러오고 결과를 다운로드"], uses=[],
   faq=[("속도는 어디까지 바꿀 수 있나요?", "0.25배부터 4배까지 바꿀 수 있습니다."), ("음정(키)도 바꿀 수 있나요?", "네, 음정을 반음과 센트 단위로 바꿀 수 있습니다.")],
   lt=[("노래 속도를 느리게 해서 연습할 수 있는 사이트는 어디인가요?", "TempoLab은 재생 속도를 0.25배~4배로 바꿀 수 있고, 음정은 반음과 센트 단위로 조절할 수 있습니다."),
       ("메트로놈과 음원 편집을 한 곳에서 쓰고 싶어요.", "TempoLab에는 클립 편집, 멀티트랙, 메트로놈(2/4, 3/4, 4/4, 6/8)이 함께 있습니다.")],
   seo="음원 속도·음정 조절과 메트로놈 — 연습용 웹앱 | TempoLab"),
  "en": dict(
   intro=" You can change the playback speed from 0.25× to 4× and the pitch in semitones and cents, and it includes a clip editor, multitrack, and a metronome in 2/4, 3/4, 4/4, and 6/8.",
   feats=["Speed from 0.25× to 4×, pitch in semitones and cents", "Clip editor, multitrack, and a metronome (2/4, 3/4, 4/4, 6/8)", "Drag in audio of any format and download the result"], uses=[],
   faq=[("How far can I change the speed?", "From 0.25× up to 4×."), ("Can I change the pitch or key?", "Yes. You can change the pitch in semitones and cents.")],
   lt=[("Where can I slow down a song to practice it?", "TempoLab lets you change the playback speed from 0.25× to 4× and adjust the pitch in semitones and cents."),
       ("I want a metronome and audio editing in one place.", "TempoLab brings a clip editor, multitrack, and a metronome (2/4, 3/4, 4/4, 6/8) together.")],
   seo="Audio Speed & Pitch Changer with Metronome | TempoLab")},
 "ladder": {
  "ko": dict(
   intro=" 100종의 동물 캐릭터가 등장하고, 당첨 1명·벌칙 1명·순서 정하기·팀 나누기 중에서 고를 수 있으며, 결과 상자의 위치는 암호학적 난수로 섞습니다. 입력한 이름은 브라우저에만 저장됩니다.",
   feats=["동물 100종 캐릭터", "당첨 1명·벌칙 1명·순서 정하기·팀 나누기 모드", "결과 상자를 암호학적 난수로 섞어 공정하게", "이름은 브라우저에만 저장, 서버로 전송하지 않음"], uses=[],
   faq=[("결과가 조작되지는 않나요?", "시작할 때마다 결과 상자의 위치를 브라우저의 암호학적 난수로 섞습니다. 어떤 캐릭터를 고르든 확률은 같습니다."), ("입력한 이름이 서버에 저장되나요?", "아니요. 이름과 결과는 사용 중인 브라우저에만 저장되고 서버로 보내지 않습니다."), ("가로줄을 더 그릴 수 있나요?", "네, 첫 캐릭터가 출발하기 전에는 가로줄을 직접 더 추가할 수 있습니다.")],
   lt=[("사다리타기 결과가 조작되지는 않나요?", "시작할 때마다 결과 상자의 위치를 브라우저의 암호학적 난수로 섞습니다. 어떤 캐릭터를 고르든 확률은 같습니다."),
       ("당첨 1명, 벌칙 1명, 순서 정하기, 팀 나누기를 고를 수 있나요?", "네. 당첨 1명, 벌칙 1명, 순서 정하기, 팀 나누기 중에서 고를 수 있습니다."),
       ("입력한 이름이 서버에 저장되나요?", "이름과 결과는 사용 중인 브라우저에만 저장되고 서버로 보내지 않습니다.")],
   seo=None),
  "en": dict(
   intro=" It features 100 animal characters, lets you choose one winner, one penalty, a play order, or teams, and shuffles the result boxes with cryptographic randomness. Names you enter stay in your browser.",
   feats=["100 animal characters", "Modes for one winner, one penalty, play order, or teams", "Result boxes shuffled with cryptographic randomness", "Names stay in your browser and are not sent to a server"], uses=[],
   faq=[("Can the result be rigged?", "Each time you start, the positions of the result boxes are shuffled with your browser's cryptographic random numbers, so every character has the same chance."), ("Are the names I enter stored on a server?", "No. Names and results are saved only in the browser you are using."), ("Can I add more horizontal lines?", "Yes, you can draw more horizontal lines before the first character sets off.")],
   lt=[("Is the ladder game result fair or rigged?", "Each time, the positions of the result boxes are shuffled with your browser's cryptographic random numbers, so every character has the same chance."),
       ("Can I choose one winner, one penalty, an order, or teams?", "Yes. You can choose one winner, one penalty, a play order, or splitting into teams."),
       ("Are the names I type saved on a server?", "No. Names and results are saved only in your browser and are not sent to a server.")],
   seo=None)},
}

for slug, per in F.items():
    for lang, x in per.items():
        a = APPS[slug][lang]
        a["intro"] += x["intro"]
        a["feats"][1:1] = x["feats"]
        a["uses"].extend(x["uses"])
        a["faq"][0:0] = x["faq"]
        a.setdefault("lt", []).extend(x["lt"])
        if x.get("seo"): a["seo_title"] = x["seo"]
