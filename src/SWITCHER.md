# 서브도메인 웹앱 링크 목록 (venikit-apps)

각 서브도메인에서 다른 웹앱으로 가는 링크를 보여 주기 위한 공용 목록입니다.
**기본 동작은 화면에 아무것도 띄우지 않고, 이름과 주소만 제공**합니다. 어떤 모양으로 보여 줄지는 각 사이트가 자기 HTML/CSS로 정합니다.
목록(딕셔너리)은 한 곳에서만 관리합니다: `src/content.py`(APP_URL)와 각 앱 이름 → `python3 build.py` → 아래 파일이 자동 갱신됩니다.

## 제공 파일 (venikit.com 에서 배포됨)
| 파일 | 용도 |
|---|---|
| `https://venikit.com/venikit-apps.js` | 한 줄로 넣으면 `data-venikit-apps` 표시가 있는 자리에 링크를 채워 줌 + 코드에서 쓰는 `VenikitApps` |
| `https://venikit.com/apps.json` | 이름·주소 딕셔너리(JSON). 서버/빌드 단계에서 읽을 때 사용 (CORS 허용) |

## 사용법
```html
<script src="https://venikit.com/venikit-apps.js" defer></script>

<!-- 1) 링크 목록 -->
<ul data-venikit-apps></ul>

<!-- 2) 링크들만 (nav, div, span 등) -->
<nav data-venikit-apps></nav>

<!-- 3) 드롭다운 (선택하면 해당 서브도메인으로 이동) -->
<select data-venikit-apps></select>
```
- 현재 보고 있는 서브도메인의 링크에는 `aria-current="page"`(드롭다운은 선택 상태)가 붙습니다. CSS 예: `a[aria-current]{font-weight:700}`
- 표시 자리의 옵션(속성): `data-lang="ko"`(생략하면 html lang → 브라우저 언어), `data-include-home="false"`(홈 제외), `data-exclude-current="true"`(현재 앱 제외), `data-target="_blank"`(새 탭)
- **표기 형식**: `영어 이름 (해당 언어 이름)` — 예) 한국어 `PixelMaker (픽셀만들기)`, 일본어 `PixelMaker (ドット絵メーカー)`, 영어는 `PixelMaker` 하나. 홈은 `Venikit Home (홈)`.
- **정렬**: 홈이 맨 앞, 이어서 영어 이름 알파벳순(DotDay, HTML Runner, Pinball Kuji, PixelMaker, TempoLab, VeniLadder, VeniPDF, VeniPic). 모든 언어에서 같은 순서입니다.
- **언어 선택**: `data-lang` → `<html lang>` → 브라우저 언어 순. 서브도메인의 `<html lang>` 가 바뀌면(언어 전환) 자동으로 다시 그립니다. 코드로 바꿨다면 `VenikitApps.refresh()`.
- **형식 바꾸기**: 자리나 script 태그에 `data-name-format="en"`(영어만) / `"local"`(해당 언어만) / `"en-local"`(기본).
- **괄호 안 글자 고치기**: `src/switcher_names.py` 에서 언어별로 고치고 다시 빌드하면 모든 서브도메인에 반영됩니다. 새 앱을 추가하면 같은 파일의 모든 언어에 앱 id 를 한 줄씩 추가하세요(빠지면 빌드 때 경고, 영어 이름만 표시).

## 코드에서 직접 쓰기
```js
// 목록 가져오기: [{ id, name, en, local, url, current }]
const items = VenikitApps.list({ lang: "ko", includeHome: true, excludeCurrent: false, format: "en-local" });

// 준비 이벤트(원하는 UI를 직접 그릴 때)
document.addEventListener("venikit-apps:ready", (e) => { /* e.detail.list() */ });
```
빌드 단계에서 쓰려면 `https://venikit.com/apps.json` 을 읽으면 됩니다(구조: `home`, `label`, `apps[].id/url/en/local{언어}/label{언어}` — `label` 은 이미 "영어 (해당 언어)"로 만들어진 문자열).

## 떠 있는 드롭다운이 필요할 때 (선택)
예전 방식입니다. script 태그에 `data-ui="dropdown"` 를 붙인 경우에만 화면에 표시됩니다.
```html
<script src="https://venikit.com/venikit-apps.js" defer data-ui="dropdown" data-position="top-right" data-theme="dark"></script>
```
(`data-position`: top-right | top-left | bottom-right | bottom-left, `data-theme`: dark | light)

## 알아둘 점
- 이동할 수 있는 주소는 목록에 있는 것뿐입니다(홈 + 웹앱).
- 브라우저는 파일을 1시간 캐시합니다(_headers). 새 앱을 추가해 다시 배포하면 최대 1시간 안에 모든 서브도메인에 반영됩니다.
- 서브도메인에 CSP(script-src)를 쓰고 있다면 `https://venikit.com` 을 허용해야 합니다.
- JavaScript를 쓰지 않는 환경(검색 로봇 포함)에서는 링크가 채워지지 않으므로, 꼭 필요한 링크(홈, 개인정보처리방침 등)는 HTML에 직접 적어 두세요. 목록 전체를 HTML에 고정하려면 `apps.json`으로 빌드 때 생성하면 됩니다.
- 앱을 추가하려면: content_<앱>.py 를 만들어 APP_ORDER/APP_URL 에 등록하고 build.py 에서 import → 빌드하면 목록에 자동 포함됩니다.
