# Venikit 사이트 언어팩 작업 현황

구조: index.html(+ lang/<코드>.js 언어팩 13개). 새 언어 = lang/<코드>.js 추가 + index.html의 LANGS 목록에 한 줄.
기준 키 목록은 lang/en.js. 빠진 키는 영어로 대체되어 표시됨.

## 진행 상태
- [x] index.html 구조 변경 (언어팩 로더, 언어 선택 드롭다운, RTL, 폰트 로딩)
- [x] ko, en
- [x] Tier1: es, ja, zh-Hans, zh-Hant
- [x] Tier2: de, fr, pt(브라질), ko
- [x] Tier3: hi, ar(RTL), id, vi
- [x] 검증(키 누락 검사, 13개 언어 전환 스모크 테스트) 및 zip 생성

## 남은 일 (사용자)
- index.html 맨 위 SITE 설정의 TODO 값(이메일, SNS, 시행일/수정일) 채우기
- 번역은 기계 번역 수준의 초안: 정책 문서는 원어민 검수 권장
