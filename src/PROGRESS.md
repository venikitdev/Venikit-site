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
