# -*- coding: utf-8 -*-
# 서브도메인 드롭다운에 표시되는 "영어 이름 (해당 언어 이름)" 의 괄호 안 글자입니다. 여기만 고치면 모든 서브도메인의 글자가 바뀝니다.
# - 영어(en)는 영어 이름 하나만 표시되므로 여기에 없습니다. 영어 이름은 content 의 각 앱 short 값(PixelMaker 등)입니다.
# - 비워 두거나 영어 이름과 같으면 영어 이름만 표시됩니다.
# - 새 앱을 추가하면 아래 모든 언어에 같은 앱 id 로 한 줄씩 추가하세요(빠지면 빌드 때 경고가 나오고 영어 이름만 표시됩니다).
# - 한국어는 이름을 그대로 쓰고, 나머지 언어는 기능이 보이는 짧은 이름으로 정했습니다. 원하는 표현으로 바꿔도 됩니다.
# - "home" 은 venikit.com 첫 항목(영어: "Venikit Home")의 괄호 안 글자입니다.
NAMES = {
 "ko": dict(home="홈", pixelmaker="픽셀만들기", venipic="베니픽", dotday="닷데이", venipdf="베니PDF", tempolab="템포랩", kuji="핀볼 쿠지", ladder="동물 사다리타기", html="HTML 실행기"),
 "ja": dict(home="ホーム", pixelmaker="ドット絵メーカー", venipic="画像変換・圧縮", dotday="習慣記録", venipdf="PDF編集", tempolab="音楽練習ツール", kuji="ピンボールくじ", ladder="あみだくじ", html="HTML実行"),
 "zh-Hans": dict(home="首页", pixelmaker="像素画生成器", venipic="图片转换与压缩", dotday="习惯记录", venipdf="PDF 编辑", tempolab="音乐练习工具", kuji="弹珠抽签", ladder="爬梯抽签", html="运行 HTML"),
 "zh-Hant": dict(home="首頁", pixelmaker="像素畫產生器", venipic="圖片轉換與壓縮", dotday="習慣紀錄", venipdf="PDF 編輯", tempolab="音樂練習工具", kuji="彈珠抽籤", ladder="鬼腳圖", html="執行 HTML"),
 "es": dict(home="Inicio", pixelmaker="Creador de pixel art", venipic="Convertir y reducir imágenes", dotday="Registro de hábitos", venipdf="Editor de PDF", tempolab="Práctica musical", kuji="Sorteo con pinball", ladder="Sorteo de escalera", html="Ejecutar HTML"),
 "de": dict(home="Start", pixelmaker="Pixelart-Generator", venipic="Bilder umwandeln", dotday="Gewohnheits-Tracker", venipdf="PDF-Editor", tempolab="Musik-Übungstool", kuji="Pinball-Verlosung", ladder="Leiter-Lotterie", html="HTML ausführen"),
 "fr": dict(home="Accueil", pixelmaker="Créateur de pixel art", venipic="Convertir des images", dotday="Suivi d’habitudes", venipdf="Éditeur PDF", tempolab="Pratique musicale", kuji="Tirage au sort pinball", ladder="Tirage à l’échelle", html="Exécuter du HTML"),
 "pt": dict(home="Início", pixelmaker="Criador de pixel art", venipic="Converter imagens", dotday="Registro de hábitos", venipdf="Editor de PDF", tempolab="Prática musical", kuji="Sorteio de pinball", ladder="Sorteio da escada", html="Executar HTML"),
 "hi": dict(home="होम", pixelmaker="पिक्सेल आर्ट मेकर", venipic="इमेज बदलें और घटाएँ", dotday="आदत ट्रैकर", venipdf="PDF एडिटर", tempolab="संगीत अभ्यास", kuji="पिनबॉल पर्ची", ladder="सीढ़ी पर्ची", html="HTML चलाएँ"),
 "ar": dict(home="الرئيسية", pixelmaker="صانع فن البكسل", venipic="تحويل الصور وتصغيرها", dotday="متتبّع العادات", venipdf="محرّر PDF", tempolab="تمرين موسيقي", kuji="قرعة البنبال", ladder="قرعة السلّم", html="تشغيل HTML"),
 "id": dict(home="Beranda", pixelmaker="Pembuat pixel art", venipic="Ubah gambar", dotday="Pelacak kebiasaan", venipdf="Editor PDF", tempolab="Latihan musik", kuji="Undian pinball", ladder="Undian tangga", html="Jalankan HTML"),
 "vi": dict(home="Trang chủ", pixelmaker="Tạo pixel art", venipic="Chuyển đổi ảnh", dotday="Theo dõi thói quen", venipdf="Sửa PDF", tempolab="Luyện tập âm nhạc", kuji="Bốc thăm pinball", ladder="Bốc thăm leo thang", html="Chạy HTML"),
}
HOME_EN = "Venikit Home"
