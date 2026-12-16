# -*- coding: utf-8 -*-
# Animal Ladder: "최대 10만 명까지 한 번에" 반영 (13개 언어). content_ladder.py(ko/en)와 ladder_langs.py(나머지 11개) 위에 덧붙입니다.
# 수치를 바꾸려면 아래 문구의 숫자만 고치면 됩니다.
from content import APPS
from ladder_langs import LADDER

SCALE = {
 "ko": dict(card="동물들이 사다리를 타며 결과를 정해 줍니다. 최대 10만 명까지 한 번에.", title="사다리타기 최대 10만 명 — 복불복·팀 나누기·추첨 | 동물 사다리",
  sentence="최대 10만 명까지 한 번에 사다리타기를 할 수 있어, 소규모 모임부터 대규모 온라인 이벤트 추첨까지 활용할 수 있습니다.", desc_add=" 최대 10만 명까지 한 번에.",
  feat="최대 10만 명까지 한 번에 사다리타기 가능", use="수천~수만 명이 참여하는 온라인 이벤트나 커뮤니티 추첨이 필요할 때",
  faq=("몇 명까지 한 번에 할 수 있나요?", "최대 10만 명까지 한 번에 사다리타기를 할 수 있습니다."),
  lt=("사람이 아주 많은 사다리타기도 할 수 있나요?", "네, 동물 사다리는 최대 10만 명까지 한 번에 사다리타기를 할 수 있어 소규모 모임부터 대규모 온라인 이벤트 추첨까지 쓸 수 있습니다. 법적 효력이 필요한 공식 추첨은 관련 규정과 절차를 별도로 확인하세요.")),
 "en": dict(card="Animals ride the ladder to decide. Up to 100,000 participants at once.", title="Ladder Game for Up to 100,000 People (Amidakuji) | Animal Ladder",
  sentence="It can run a ladder for up to 100,000 participants at once, from a small gathering to a large online event draw.", desc_add=" Up to 100,000 participants at once.",
  feat="Up to 100,000 participants in a single ladder", use="Running a draw for an online event or community with thousands of participants",
  faq=("How many participants can it handle at once?", "Up to 100,000 participants in a single ladder."),
  lt=("Can a ladder game handle a very large number of people?", "Yes. Animal Ladder can run a ladder for up to 100,000 participants at once, from a small gathering to a large online event draw. For official draws that need legal validity, check the relevant rules and procedures separately.")),
 "es": dict(sentence="Admite hasta 100 000 participantes a la vez, desde una reunión pequeña hasta el sorteo de un gran evento en línea.", desc_add=" Hasta 100 000 participantes a la vez.",
  feat="Hasta 100 000 participantes en una sola escalera", use="Hacer un sorteo en un evento en línea o una comunidad con miles de participantes",
  faq=("¿Cuántos participantes admite a la vez?", "Hasta 100 000 participantes en una sola escalera."),
  lt=("¿Puede un sorteo de escalera manejar muchísima gente?", "Sí. Animal Ladder admite hasta 100 000 participantes a la vez, desde una reunión pequeña hasta el sorteo de un gran evento en línea. Para sorteos oficiales con validez legal, consulta aparte las normas y los procedimientos aplicables.")),
 "ja": dict(sentence="最大10万人まで一度にあみだくじができるので、少人数の集まりから大規模なオンラインイベントの抽選まで使えます。", desc_add="最大10万人まで一度に対応。",
  feat="最大10万人まで一度にあみだくじ", use="数千人規模のオンラインイベントやコミュニティで抽選したいとき",
  faq=("何人まで一度にできますか?", "最大10万人まで一度にあみだくじができます。"),
  lt=("参加者がとても多いあみだくじもできますか?", "はい。Animal Ladderは最大10万人まで一度にあみだくじができ、少人数の集まりから大規模なオンラインイベントの抽選まで使えます。公式の抽選で法的効力が必要な場合は、規定と手続きを別途ご確認ください。")),
 "zh-Hans": dict(sentence="最多可同时让 10 万人参与爬梯抽签,从小型聚会到大型线上活动的抽奖都能使用。", desc_add="最多 10 万人同时参与。",
  feat="单次爬梯最多可容纳 10 万人", use="为拥有数千名参与者的线上活动或社群抽奖时",
  faq=("一次最多可以多少人参与?", "单次爬梯最多可容纳 10 万人。"),
  lt=("人数特别多也能用爬梯抽签吗?", "可以。Animal Ladder 最多可同时让 10 万人参与,从小型聚会到大型线上活动的抽奖都能使用。需要法律效力的正式抽奖,请另行确认相关规定和程序。")),
 "zh-Hant": dict(sentence="最多可同時讓 10 萬人參與鬼腳圖抽籤,從小型聚會到大型線上活動的抽獎都能使用。", desc_add="最多 10 萬人同時參與。",
  feat="單次鬼腳圖最多可容納 10 萬人", use="為擁有數千名參與者的線上活動或社群抽獎時",
  faq=("一次最多可以多少人參與?", "單次鬼腳圖最多可容納 10 萬人。"),
  lt=("人數特別多也能用鬼腳圖抽籤嗎?", "可以。Animal Ladder 最多可同時讓 10 萬人參與,從小型聚會到大型線上活動的抽獎都能使用。需要法律效力的正式抽獎,請另行確認相關規定與程序。")),
 "de": dict(sentence="Sie kann bis zu 100.000 Teilnehmer gleichzeitig verarbeiten, vom kleinen Treffen bis zur Verlosung bei einem großen Online-Event.", desc_add=" Bis zu 100.000 Teilnehmer gleichzeitig.",
  feat="Bis zu 100.000 Teilnehmer in einer Leiter", use="Eine Verlosung für ein Online-Event oder eine Community mit Tausenden Teilnehmern durchführen",
  faq=("Wie viele Teilnehmer sind gleichzeitig möglich?", "Bis zu 100.000 Teilnehmer in einer einzigen Leiter."),
  lt=("Kann eine Leiter-Lotterie sehr viele Teilnehmer verarbeiten?", "Ja. Animal Ladder verarbeitet bis zu 100.000 Teilnehmer gleichzeitig, vom kleinen Treffen bis zur Verlosung bei einem großen Online-Event. Für offizielle Verlosungen mit rechtlicher Wirkung prüfen Sie bitte die geltenden Regeln und Verfahren gesondert.")),
 "fr": dict(sentence="Elle peut gérer jusqu’à 100 000 participants à la fois, du petit rassemblement au tirage d’un grand événement en ligne.", desc_add=" Jusqu’à 100 000 participants à la fois.",
  feat="Jusqu’à 100 000 participants sur une seule échelle", use="Organiser un tirage pour un événement en ligne ou une communauté de milliers de participants",
  faq=("Combien de participants à la fois ?", "Jusqu’à 100 000 participants sur une seule échelle."),
  lt=("Un tirage à l’échelle peut-il gérer énormément de monde ?", "Oui. Animal Ladder gère jusqu’à 100 000 participants à la fois, du petit rassemblement au tirage d’un grand événement en ligne. Pour des tirages officiels ayant une valeur juridique, vérifiez séparément les règles et procédures applicables.")),
 "pt": dict(sentence="Ela comporta até 100 mil participantes de uma só vez, de um encontro pequeno ao sorteio de um grande evento online.", desc_add=" Até 100 mil participantes de uma vez.",
  feat="Até 100 mil participantes em uma única escada", use="Fazer o sorteio de um evento online ou de uma comunidade com milhares de participantes",
  faq=("Quantos participantes de uma vez?", "Até 100 mil participantes em uma única escada."),
  lt=("Um sorteio da escada aguenta muita gente?", "Sim. O Animal Ladder comporta até 100 mil participantes de uma só vez, de um encontro pequeno ao sorteio de um grande evento online. Para sorteios oficiais com validade legal, confira separadamente as regras e os procedimentos aplicáveis.")),
 "hi": dict(sentence="यह एक साथ 1 लाख (100,000) तक प्रतिभागियों को संभाल सकता है, छोटे जमावड़े से लेकर बड़े ऑनलाइन आयोजन के ड्रॉ तक।", desc_add=" एक साथ 1 लाख तक प्रतिभागी।",
  feat="एक ही सीढ़ी में 1 लाख तक प्रतिभागी", use="हज़ारों प्रतिभागियों वाले ऑनलाइन आयोजन या समुदाय के लिए ड्रॉ करना",
  faq=("एक साथ कितने प्रतिभागी हो सकते हैं?", "एक ही सीढ़ी में 1 लाख (100,000) तक प्रतिभागी।"),
  lt=("क्या सीढ़ी वाली पर्ची बहुत ज़्यादा लोगों को संभाल सकती है?", "हाँ। Animal Ladder एक साथ 1 लाख तक प्रतिभागियों को संभाल सकता है, छोटे जमावड़े से लेकर बड़े ऑनलाइन आयोजन के ड्रॉ तक। कानूनी मान्यता वाले आधिकारिक ड्रॉ के लिए संबंधित नियम और प्रक्रिया अलग से जाँच लें।")),
 "ar": dict(sentence="يتّسع لما يصل إلى 100 ألف مشارك دفعة واحدة، من تجمّع صغير إلى سحب فعالية كبيرة عبر الإنترنت.", desc_add=" حتى 100 ألف مشارك دفعة واحدة.",
  feat="حتى 100 ألف مشارك في سلّم واحد", use="إجراء سحب لفعالية أو مجتمع عبر الإنترنت يضم آلاف المشاركين",
  faq=("كم مشاركًا يمكن دفعة واحدة؟", "حتى 100 ألف مشارك في سلّم واحد."),
  lt=("هل تتحمّل قرعة السلّم عددًا كبيرًا جدًا من الناس؟", "نعم. يتّسع Animal Ladder لما يصل إلى 100 ألف مشارك دفعة واحدة، من تجمّع صغير إلى سحب فعالية كبيرة عبر الإنترنت. للسحوبات الرسمية التي تتطلب صفة قانونية، راجع القواعد والإجراءات المعمول بها بشكل منفصل.")),
 "id": dict(sentence="Bisa menampung hingga 100.000 peserta sekaligus, dari pertemuan kecil sampai undian acara online besar.", desc_add=" Hingga 100.000 peserta sekaligus.",
  feat="Hingga 100.000 peserta dalam satu tangga", use="Mengundi untuk acara online atau komunitas dengan ribuan peserta",
  faq=("Berapa peserta yang bisa sekaligus?", "Hingga 100.000 peserta dalam satu tangga."),
  lt=("Apakah undian tangga bisa menangani orang yang sangat banyak?", "Bisa. Animal Ladder menampung hingga 100.000 peserta sekaligus, dari pertemuan kecil sampai undian acara online besar. Untuk undian resmi yang memerlukan kekuatan hukum, periksa aturan dan prosedur yang berlaku secara terpisah.")),
 "vi": dict(sentence="Có thể xử lý tối đa 100.000 người tham gia cùng lúc, từ buổi họp mặt nhỏ đến bốc thăm cho sự kiện trực tuyến lớn.", desc_add=" Tối đa 100.000 người tham gia cùng lúc.",
  feat="Tối đa 100.000 người tham gia trong một thang", use="Bốc thăm cho sự kiện trực tuyến hoặc cộng đồng có hàng nghìn người tham gia",
  faq=("Tối đa bao nhiêu người tham gia cùng lúc?", "Tối đa 100.000 người tham gia trong một thang."),
  lt=("Bốc thăm leo thang có xử lý được rất đông người không?", "Có. Animal Ladder xử lý tối đa 100.000 người tham gia cùng lúc, từ buổi họp mặt nhỏ đến bốc thăm cho sự kiện trực tuyến lớn. Với bốc thăm chính thức cần giá trị pháp lý, hãy kiểm tra riêng các quy định và thủ tục liên quan.")),
}

for code, x in SCALE.items():
    if code in ("ko", "en"):
        a, lt = APPS["ladder"][code], APPS["ladder"][code]["lt"]
        a["card"], a["seo_title"] = x["card"], x["title"]
    else:
        L = LADDER[code]; a, lt = L["app"], L["lt"]
    a["intro"] = a["intro"] + " " + x["sentence"]
    a["desc"] = a["desc"] + x["desc_add"]
    a["feats"].insert(1, x["feat"])
    a["uses"].append(x["use"])
    a["faq"].insert(1, x["faq"])
    lt.append(x["lt"])
