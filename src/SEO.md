# 검색 노출(SEO) 설정과 해야 할 일

## 이미 적용된 것 (빌드 시 자동)
- 언어별 주소(/es/, /ja/ …)와 `hreflang`(언어 간 상호 연결, x-default=영어), 페이지별 canonical
- 사이트맵(sitemap.xml)에 언어별 대체 주소 포함, robots.txt에 사이트맵 경로 표기
- 페이지마다 고유한 제목/설명(설명은 검색 결과에서 잘리지 않게 자동 정리), 앱별 검색용 제목
- 구조화 데이터(JSON-LD): Organization, WebSite, WebApplication, BreadcrumbList
- 소셜 공유 이미지(og.png)와 Open Graph/트위터 카드
- 크롤러가 따라갈 수 있는 언어 링크(푸터), 방문자 언어에 맞는 언어 안내 배너(자동 이동 아님)

## 직접 해야 하는 일 (코드로 할 수 없음)
1. Google Search Console: `venikit.com` 도메인 등록 → 소유권 확인 → sitemap.xml 제출
   - 메타태그 방식이면 발급된 코드를 src/content.py 맨 아래 SITE["verify"]["google"] 에 넣고 다시 빌드
2. 네이버 서치어드바이저(한국 검색 노출에 중요): 사이트 등록 → 소유권 확인(SITE["verify"]["naver"]) → 사이트맵 제출
3. Bing 웹마스터 도구(SITE["verify"]["bing"]): 구글 서치콘솔에서 가져오기 가능
4. 각 웹앱 사이트(pixel/pic/dotday/pdf/tempo/kuji.venikit.com)에도 설명 텍스트와 venikit.com 링크, 그리고 같은 방식의 제목/설명 필요
5. 서치콘솔의 "검색어" 보고서로 실제 검색어를 확인해 롱테일 문구를 보정
6. 중국 본토 검색(바이두)은 ICP 등록 등 별도 요건이 있어 이 설정만으로는 노출이 어려움

## 언어별 콘텐츠 현황
- 제목/설명/홈 검색의도 목록: 13개 언어 모두
- 앱 상세 롱테일 문답: ko, en(앱당 4개), es, ja, zh-Hans(앱당 2개). 나머지 언어는 seo_langs.py 의 lts 에 추가하면 표시됨

## 각 앱 사이트(서브도메인)에서 확인한 점 (2026-12, 앱 쪽에서 고쳐야 함)
1. pixel.venikit.com 의 canonical 이 `https://venikit.com/pixel/` 로 되어 있음. venikit.com 에는 그 주소가 없으므로 자기 주소(`https://pixel.venikit.com/`)로 바꿔야 함. 다른 앱도 canonical 이 자기 주소인지 확인
2. pixel 앱의 개인정보 링크가 `https://venikit.com/#privacy` 로 되어 있음. 새 사이트에서는 `https://venikit.com/privacy`(언어별은 /en/privacy 등)가 정식 주소. 한국어 홈에 옛 해시 주소 안내 스크립트를 넣어 두었지만 앱 쪽 링크도 바꾸는 것이 좋음
3. 앱 페이지의 og:locale:alternate 가 한 언어(vi_VN)만 들어가 있음. 다른 언어를 모두 나열해야 함
4. kuji.venikit.com 은 화면에 텍스트가 거의 없어(제목만) 검색에 불리함. 설명 글이 필요
5. dotday.venikit.com 은 설명 텍스트가 짧음(메뉴 위주). 소개 문단 추가 권장
6. HTML Runner 의 공유 링크가 코드를 어디에 저장하는지(링크 안에 담기는지, 서버에 저장되는지) 정책에 반영해야 함
