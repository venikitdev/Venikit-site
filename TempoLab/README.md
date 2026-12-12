# TempoLab — 배포 가이드

## 파일 구성
| 파일 | 역할 |
|---|---|
| index.html | 앱 본체 (HTML·CSS·JS, 서버 불필요) |
| i18n.js | 13개 언어 화면 문구 (index.html과 같은 폴더에 둬야 해요) |
| i18n/*.json | 언어별 원본 문구 — 수정용 |
| manifest.json | PWA 설치 정보 (이름, 아이콘, 테마색) |
| sw.js | 오프라인 캐시용 서비스 워커 |
| icon.svg / icon-192.png / icon-512.png | 앱 아이콘 |

## 1. venikit.com에 올리기
폴더 통째로 업로드하면 끝입니다. 예: `https://venikit.com/tempolab/`
- **반드시 HTTPS**여야 서비스 워커(오프라인·설치)가 동작합니다.
- 오디오 처리는 전부 브라우저 안에서 돌아가므로 서버 비용이 들지 않습니다.
- MP3 저장 시 처음 한 번 cdnjs에서 인코더(lamejs)를 받아오고, 이후 캐시됩니다.

## 2. 마켓플레이스 출시
**Google Play (Android)** — PWA를 그대로 감싸는 TWA 방식이 가장 간단합니다.
1. `npm i -g @bubblewrap/cli`
2. `bubblewrap init --manifest https://venikit.com/tempolab/manifest.json`
3. `bubblewrap build` → 생성된 `.aab`를 Play Console에 업로드
4. 생성된 `assetlinks.json`을 `https://venikit.com/.well-known/assetlinks.json`에 올려야 주소창 없이 실행됩니다.
(또는 PWABuilder.com에 URL을 넣으면 Android/Windows 패키지를 웹에서 바로 만들 수 있습니다.)

**App Store (iOS)** — Capacitor로 index.html을 감싸서 Xcode로 빌드합니다.
1. `npm i @capacitor/core @capacitor/cli @capacitor/ios`
2. `npx cap init TempoLab com.venikit.tempolab --web-dir .`
3. `npx cap add ios && npx cap open ios` → Xcode에서 빌드·제출
- iOS는 무음 스위치가 켜져 있으면 Web Audio 소리가 안 날 수 있으니 스토어 설명/도움말에 안내하는 것을 권장합니다.

## 3. 스트리밍 링크 정책
- **YouTube 링크**: 공식 IFrame 플레이어로만 재생합니다. 오디오 추출·다운로드·피치 변경은 YouTube 약관 위반이라 넣지 않았고, 공식 API가 허용하는 재생 속도(0.25×~2×) 조절과 메트로놈 동시 재생만 지원합니다. 플레이어는 화면에 보이는 상태로 유지해야 합니다(약관상 숨김 재생 금지).
- **직접 오디오 링크**(mp3/wav 등 파일 URL, Dropbox 공유 링크 등): 불러와서 모든 편집·다운로드가 가능합니다. 단, 해당 서버가 CORS를 허용해야 합니다.
- 사용자에게 저작권이 있거나 이용 허락을 받은 음원만 편집·다운로드하도록 이용약관에 한 줄 넣어두는 것을 권장합니다.

## 4. 지원 형식과 메타데이터
- **바로 열림 (브라우저 내장 + 자체 해석기)**: MP3, AAC, M4A/MP4, FLAC, OGG Vorbis, Opus, WebM, WAV(8/16/24/32bit 정수·32/64bit 실수·A-law·μ-law·RF64), AIFF/AIFC, AU/SND
- **변환기로 열림**: WMA, APE, WavPack, ALAC, AMR, AC-3, DTS, MKV/MOV/AVI 속 오디오, CAF, TTA, MPC, RealAudio, DSD 등. 이런 파일을 처음 열 때 ffmpeg.wasm(약 30MB)을 한 번 내려받아요. 인터넷 연결이 필요하고, 이후엔 브라우저에 캐시돼요.
- **메타데이터 읽기**: ID3v1/v2.2/2.3/2.4(커버 포함), FLAC/OGG/Opus Vorbis Comment(커버 포함), MP4/M4A iTunes 태그(커버 포함), WAV LIST/ID3, AIFF NAME/AUTH/ID3. 오래된 MP3의 한국어(EUC-KR) 태그도 깨지지 않게 처리하고, 파일에 BPM이 있으면 메트로놈에 자동 적용해요.
- **메타데이터 쓰기**: 내려받을 때 제목·아티스트·앨범·커버를 MP3(ID3v2.3)와 WAV(LIST INFO + id3 청크)에 넣어줘요.
- MIDI는 소리가 아닌 악보 데이터라 열 수 없다고 안내해요.

## 5. 다국어 (13개 언어)
영어, 스페인어, 일본어, 중국어 간체·번체(대만), 독일어, 프랑스어, 포르투갈어(브라질), 한국어, 힌디어, 아랍어, 인도네시아어, 베트남어.
- 처음 열면 기기 언어를 보고 자동 선택해요(zh-TW/HK → 번체, 그 외 중국어 → 간체, 모든 포르투갈어 → 브라질). 맞는 언어가 없으면 영어로 열려요.
- 상단 🌐 버튼에서 바꿀 수 있고, 고른 언어는 기억돼요.
- 아랍어는 화면이 오른쪽→왼쪽으로 바뀌어요. 단, 타임라인·파형·재생 버튼·슬라이더는 음악 앱 관례대로 왼쪽→오른쪽을 유지해요.
- 번역은 AI 초벌 번역이에요. 스토어 출시 전 원어민 검수를 권장해요(특히 힌디어·아랍어).
- **문구 수정 방법**: `i18n/<언어>.json`을 고친 뒤 아래 명령으로 i18n.js를 다시 만들어요.
  `python3 -c "import json;o=[('en','English'),('es','Español'),('ja','日本語'),('zh-Hans','简体中文'),('zh-Hant','繁體中文'),('de','Deutsch'),('fr','Français'),('pt-BR','Português (Brasil)'),('ko','한국어'),('hi','हिन्दी'),('ar','العربية'),('id','Bahasa Indonesia'),('vi','Tiếng Việt')];d={c:json.load(open('i18n/'+c+'.json',encoding='utf8')) for c,_ in o};open('i18n.js','w',encoding='utf8').write('window.TL_LANGS='+json.dumps([list(x) for x in o],ensure_ascii=False)+';\nwindow.TL_I18N='+json.dumps(d,ensure_ascii=False)+';\n')"`
- 스토어 등록정보(앱 이름·설명·스크린샷)도 같은 13개 언어로 따로 넣어야 검색 노출이 올라가요.

## 6. 기능 요약
- 속도 0.25×~4× (로그 슬라이더, 1×가 가운데) (음정 유지 WSOLA 알고리즘 / 끄면 LP판식), 피치 ±12반음 + ±50센트
- 여러 파일 동시 업로드 → 멀티트랙, 트랙별 볼륨·음소거·솔로
- 분할·삭제·복제·이동·길이 조절, 구간 삭제/남기기/새 트랙으로 추출, 빈틈 제거로 이어붙이기, 실행 취소
- 메트로놈: 30~300 BPM, 탭 템포, 박자(2/4·3/4·4/4·6/8), 첫 박 위치 맞추기, 움직이는 진자 + 박 표시, 타임라인 박자 격자
- 다운로드: WAV/MP3, 전체·선택 구간·선택 클립·선택 트랙 — **메트로놈은 항상 제외**
