# DotDay - Tiny Habit Tracker

설치 패키지 없이 동작하는 순수 HTML/CSS/JS PWA. 데이터는 기기의 IndexedDB에만 저장.

## 실행
    npm run dev     # http://localhost:8080
    npm test        # 로직 테스트
    npm run build   # www/ 생성

## venikit.com 배포
1. `www/` 안의 파일을 `venikit.com/dotday/` 에 업로드 (HTTPS 필수, 상대경로 사용).
2. 업데이트할 때마다 `sw.js` 의 VERSION 올리기.
3. 주소는 처음에 확정: 도메인(origin)이 바뀌면 사용자의 기존 기록이 보이지 않음.

## 앱 마켓 (Capacitor, 아직 빌드하지 않음)
    npm i @capacitor/core @capacitor/filesystem @capacitor/share
    npm i -D @capacitor/cli
    npm i @capacitor/android @capacitor/ios
    npm run build
    npx cap add android      # iOS: npx cap add ios (macOS + Xcode 필요)
    npm run sync

- `appId`(com.venikit.dotday)는 첫 출시 후 변경 불가.
- 실기기 확인: 사진 선택/촬영(iOS는 Info.plist 카메라·사진 권한 문구), 백업 내보내기·가져오기, 안전영역, 안드로이드 뒤로가기.
- 네이티브 앱의 WebView 저장소는 OS가 비울 가능성에 대비해 SQLite/파일 저장 전환 검토.
- 웹 버전과 앱 버전의 기록은 별개. 백업 파일로 옮김.

## 출시 전 남은 일
- [ ] 테마 결제: `js/themes.js` 의 `store` 구현 (앱: 스토어 인앱결제 비소모성 + 구매 복원 / 웹: 결제대행사 + 서버 검증)
- [ ] `privacy.html` 의 [ ] 항목 입력
- [ ] 스토어 스크린샷·설명·등급 설문, 아이콘(`icons/store-1024.png`)
- [ ] 스토어 정책 최신본 확인 (개발자 계정 테스트 요건, iOS 최소 기능 심사 등)
- [ ] 알림/위젯 (이번 버전 미포함)

## 구조
- `js/core.js` 스트릭·배지·추천·백업 검증
- `js/db.js` 저장소
- `js/app.js` 화면
- `js/themes.js` 테마·결제 연동 지점
