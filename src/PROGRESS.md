# Venikit 사이트 작업 현황 (애드센스 "가치가 별로 없는 콘텐츠" 대응 개편)

구조: src/ (원본: content.py 문구, build.py 생성기, style.css, packs.json 정책 번역) → `python3 build.py` → site/ (배포 폴더)
배포: GitHub 저장소에 site/ 와 src/ 를 올리고, Cloudflare Pages의 빌드 출력 디렉터리를 `site` 로 지정.

## 진행 상태
- [x] 기존 언어팩을 src/packs.json 으로 변환
- [x] content.py (한/영 문구: 홈, 웹앱 목록, 소개, 연락처, 앱 5개 상세)
- [x] style.css, build.py
- [x] 빌드 및 검증 (내부 링크, 화면 확인)
- [x] zip 생성

## 사용자가 확인/보강할 것
- VeniPDF, TempoLab의 실제 기능 목록과 파일 처리 방식(서버 전송 여부)을 알려주면 소개 문구에 정확히 반영
- 각 웹앱 사이트(pixel/dotday/pdf/tempo/kuji.venikit.com)에도 설명 글, 개인정보처리방침 링크, 홈 링크 필요
- 구글 서치콘솔 등록, sitemap.xml 제출, 광고 승인 전까지 재신청 보류
