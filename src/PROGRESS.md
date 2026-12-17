# Venikit 사이트 작업 현황 — 13개 언어 전체 번역

구조: src/content.py (ko/en 원본 문구) + src/lang_<코드>.py (나머지 11개 언어) → `python3 build.py` → site/ (배포 폴더)
- lang_<코드>.py 가 있는 언어는 전체 페이지(홈/웹앱/소개/연락처/앱 5개 상세/정책)가 /<코드>/ 아래에 생성됨
- 없는 언어는 정책 페이지만 생성되고, 메뉴는 영어 페이지로 연결됨
- 작성 형식은 lang_es.py 를 참고 (공통 문구 common + 앱별 compact 형식)

## 언어별 번역 진행 (체크=lang 파일 작성 및 빌드 확인 완료)
- [x] ko, en (content.py)
- [x] es
- [x] ja
- [x] zh-Hans
- [x] zh-Hant
- [x] de
- [x] fr
- [x] pt
- [x] hi
- [x] ar
- [x] id
- [x] vi

## 마무리
- [x] 전체 빌드(13개 언어 130페이지), 링크 점검, zip 생성

## 사용자가 확인할 것
- VeniPDF, TempoLab 실제 기능 목록/파일 처리 방식 → content.py 및 각 lang 파일 보강 필요
- 번역은 초안이므로 주력 언어는 원어민 검수 권장

## 롱테일 문구 (검색 의도형 문구)
- [x] ko, en: 앱 상세 "이런 검색을 하셨다면" 4문답 x 5앱, 앱별 검색용 제목(seo_title), 홈 "이런 걸 찾고 계셨나요?" (src/content_seo.py)
- [ ] 나머지 11개 언어: lang_<코드>.py 의 apps[slug]에 'lt', 'seo_title' 추가, pages.index에 'lt_h','lt', ui에 'h_lt' 추가 (없으면 해당 섹션은 표시되지 않음)
- 검색량은 확인하지 못했음: 서치콘솔/구글 트렌드/네이버 키워드도구로 실제 검색어를 확인해 문구 보정 필요

## 웹앱 추가 이력
- [x] VeniPic (pic.venikit.com, 이미지 변환·용량 줄이기, 가입 없음·빠름·모바일 편함): src/content_venipic.py (ko/en 상세+롱테일), 나머지 11개 언어는 각 lang_<코드>.py 의 apps.venipic
- 새 웹앱 추가 방법: content.py 의 APP_ORDER/APP_URL/APP_CAT 에 등록하는 대신 content_venipic.py 를 복사해 같은 형식으로 작성하고 build.py 에서 import
- 이름 'VeniPic'은 임시로 지은 이름이므로 바꾸려면 content_venipic.py 와 lang 파일의 'VeniPic'을 일괄 치환
- 롱테일 문구(lt/seo_title)는 ko/en 만 작성됨. 나머지 11개 언어 VeniPic도 lt 없음

## 검색 노출(SEO) 작업
- [x] 사이트맵 네임스페이스 오류 수정(sitemaps.org), hreflang 포함, og.png, 소유권 확인 메타(SITE["verify"]), JSON-LD, 크롤러용 언어 링크, 언어 안내 배너, 설명문 길이 정리, 중복 제목 해소
- [x] 언어별 검색용 제목 + 홈 검색의도 목록: 13개 언어
- [x] 롱테일 문답: ko, en, es, ja, zh-Hans
- [ ] 롱테일 문답: zh-Hant, de, fr, pt, hi, ar, id, vi (src/seo_langs.py 의 해당 언어 D(...) 마지막 인자 lts 에 추가)
- 해야 할 일 목록: src/SEO.md

## 웹앱 추가 이력 (2)
- [x] VeniLadder / VeniLadder (ladder.venikit.com, 사다리타기: 복불복·팀 나누기·추첨·제비뽑기): ko/en 상세+롱테일 4문답은 src/content_ladder.py, 11개 언어(상세, 검색용 제목, 홈 문구, 롱테일 2문답)는 src/ladder_langs.py
- 이름 'VeniLadder'는 임시 이름. 바꾸려면 content_ladder.py, ladder_langs.py, og.png 의 이름을 치환
- 현재 앱 7종: pixelmaker, venipic, dotday, venipdf, tempolab, kuji, ladder (APP_ORDER 는 content.py → content_venipic.py → content_ladder.py 순으로 구성)
- 현재 빌드: 13개 언어 x 12페이지 = 156페이지, sitemap.xml 156개 URL
- 롱테일 문답 미작성 언어(앱 6종 기준): zh-Hant, de, fr, pt, hi, ar, id, vi (VeniLadder 는 13개 언어 모두 작성됨)

## VeniLadder 용량 / 서브도메인 전환기
- [x] VeniLadder "최대 10만 명 한 번에" 13개 언어 반영 (src/ladder_scale.py: 소개문, 특징, FAQ, 이용 상황, 롱테일 문답, 카드 문구)
- [x] 서브도메인 전환기: src/venikit-apps.template.js → site/venikit-apps.js, site/apps.json, site/_headers (사용법: src/SWITCHER.md, 데모: src/switcher-demo.html)
- 웹앱 목록 원본(딕셔너리): content.py 의 APP_ORDER, APP_URL 과 각 앱 이름. 앱을 추가하면 전환기와 apps.json 에 자동 반영
- 남은 일(사용자): 각 서브도메인 <head>에 전환기 한 줄 추가, 배포

## HTML Runner 추가 + 기존 웹앱 실제 내용 반영 (2026-12)
- [x] HTML Runner (html.venikit.com, 8번째 앱): ko/en 상세·롱테일 4문답 = src/content_html.py, 11개 언어(상세·검색용 제목·홈 문구·롱테일 2문답) = src/html_langs.py
- [x] 각 앱 주소를 직접 읽고 실제 기능 반영: src/content_facts.py(ko/en: 소개문, 특징, FAQ, 롱테일 2~3문답, 검색용 제목), src/facts_langs.py(11개 언어: 특징 2줄 + 기능 중심 롱테일 1문답)
  - 확인한 앱: pixel(팔레트·디더링·스프라이트 시트·업로드 없음), pic(HEIC 등 다수 형식·KB 지정·업로드 없음·메타데이터 제거), pdf(합치기·나누기·OCR·압축·주석·업로드 없음), tempo(속도 0.25~4배·음정·멀티트랙·메트로놈), dotday(사진·메모·숫자, 빠른 기록, 배지), ladder(동물 100종·모드 4종·10만 명·암호학적 난수·이름 브라우저 저장), html(3분할 에디터·실시간 미리보기·콘솔·반응형 미리보기·공유 링크·index.html 저장)
  - 확인 못 한 앱: kuji(화면에 설명 텍스트 없음) → 기능이 있으면 알려주면 보강
- [x] 앱 이름 정리: 'Animal Ladder' → 'VeniLadder' (앱 사이트가 쓰는 이름에 맞춤). slug 는 ladder 그대로
- [x] 개인정보처리방침(13개 언어) "웹앱 안내"에 PixelMaker/VeniPic/VeniPDF/VeniLadder의 기기 내 처리 문장 추가(src/policy_facts.py). HTML Runner 공유 링크의 데이터 처리 방식은 확인되지 않아 제외
- [x] 예전 단일 페이지 주소(venikit.com/#privacy 등)를 새 주소로 보내는 스크립트를 한국어 홈에 추가
- 현재 빌드: 13개 언어 x 13페이지 = 169페이지, 앱 8종
- [ ] 롱테일 문답: 기존 앱 6종은 ko/en 이 가장 풍부(앱당 6~8개), es/ja/zh-Hans 는 기본 2개 + 기능 1개, 그 외 8개 언어는 기능 1개(+HTML Runner 2개, VeniLadder 2~3개)

## 전환기 변경: 링크 정보만 제공 (2026-12)
- [x] venikit-apps.js 기본 동작을 '화면에 띄우지 않고 데이터만 제공'으로 변경. `data-venikit-apps` 표시 자리(ul/nav/select 등)에 링크를 채우고, `VenikitApps.list()` API와 'venikit-apps:ready' 이벤트 제공
- [x] 떠 있는 드롭다운은 data-ui="dropdown" 일 때만 표시(옵트인)
- 주의: 이미 서브도메인에 한 줄을 넣어 둔 경우 배포 후(캐시 1시간) 떠 있던 드롭다운이 사라짐. 필요하면 data-ui="dropdown" 추가 또는 data-venikit-apps 자리 마련
- 사용법: src/SWITCHER.md, 데모: src/switcher-demo.html

## 전환기 표기 변경: 영어 (해당 언어) (2026-12)
- [x] 표기 '영어 이름 (해당 언어 이름)', 영어는 영어 이름 하나. 홈은 'Venikit Home (홈)'. 영어 이름 알파벳순 정렬(홈 맨 앞)
- [x] 언어별 괄호 안 이름 사전: src/switcher_names.py (12개 언어 x 앱 8종 + 홈). 새 앱 추가 시 같은 파일에 한 줄씩 추가
- [x] apps.json 구조 v2: apps[].id/url/en/local/label. <html lang> 변경 시 자동 재렌더, data-name-format 옵션(en-local|local|en)
- 괄호 안 이름(한국어 외)은 기능이 보이는 짧은 이름으로 임시 작성 — 원하는 표현으로 바꿔도 됨
