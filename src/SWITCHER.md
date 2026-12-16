# 서브도메인 웹앱 전환기 (venikit-apps)

각 서브도메인(pixel/pic/dotday/pdf/tempo/kuji/ladder.venikit.com)에서 웹앱 이름을 드롭다운으로 골라 서로 오갈 수 있게 하는 공용 목록입니다.
목록(딕셔너리)은 한 곳에서만 관리합니다: `src/content.py`(APP_URL)와 각 앱 이름 → `python3 build.py` → 아래 두 파일이 자동 갱신됩니다.

## 제공 파일 (venikit.com 에서 배포됨)
| 파일 | 용도 |
|---|---|
| `https://venikit.com/venikit-apps.js` | 서브도메인 <head>에 한 줄로 넣는 전환기(드롭다운). 목록이 안에 들어 있어 추가 요청이 없음 |
| `https://venikit.com/apps.json` | 이름·주소 딕셔너리(JSON). 서버/빌드 단계나 다른 도구에서 읽을 때 사용 (CORS 허용) |

## 서브도메인에 넣는 법
```html
<script src="https://venikit.com/venikit-apps.js" defer></script>
```
기본은 화면 오른쪽 위에 떠 있는 드롭다운입니다. 현재 서브도메인의 앱이 자동으로 선택돼 있고, 다른 앱을 고르면 그 서브도메인으로 이동합니다.

옵션 (script 태그의 data 속성):
- `data-position="top-right|top-left|bottom-right|bottom-left|inline"` (기본 top-right)
- `data-theme="dark|light"` (기본 dark)
- `data-lang="ko"` 지정하지 않으면 `<html lang>` → 브라우저 언어 순으로 13개 언어 중 선택 (이름은 한국어만 다르고 나머지는 영문 브랜드명)
- `data-target="_blank"` 새 탭에서 열기
- 원하는 위치에 넣으려면 `<div id="venikit-switcher"></div>` 를 두면 그 자리에 표시

예) `<script src="https://venikit.com/venikit-apps.js" defer data-position="bottom-left" data-theme="light"></script>`

## 알아둘 점
- 이동할 수 있는 주소는 목록에 있는 것뿐입니다(홈 + 앱 7종).
- 브라우저는 파일을 1시간 캐시합니다(_headers). 새 앱을 추가해 다시 배포하면 최대 1시간 안에 모든 서브도메인에 반영됩니다.
- 서브도메인에 CSP(script-src)를 쓰고 있다면 `https://venikit.com` 을 허용해야 합니다.
- 화면 스타일은 Shadow DOM 안에 있어 서브도메인의 CSS와 서로 영향을 주지 않습니다. 인쇄할 때는 숨겨집니다.
- 코드에서 목록이 필요하면 `window.VenikitApps` (같은 JSON)를 쓸 수 있습니다.
- 앱을 추가하려면: content_<앱>.py 를 만들어 APP_ORDER/APP_URL 에 등록하고 build.py 에서 import → 빌드하면 전환기에도 자동 포함됩니다.
