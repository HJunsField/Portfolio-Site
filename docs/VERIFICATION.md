# Verification · 공개용 v21

## 환경

- Linux WebKitGTK 렌더링 환경.
- 데스크톱 1440×900 CSS px / 모바일 390×844 CSS px.
- 실제 화면을 PNG로 캡처한 뒤 원본 raster 크기를 유지한 고품질 WebP로 저장.
- 실제 물리 스마트폰, Windows Chrome/Safari 및 운영 호스팅 전체에 대한 검증은 아직 수행하지 않음.

## 렌더링 검사

| 경로/화면 | CSS 너비 | 검사 |
| --- | ---: | --- |
| index | 1440 | 7 PASS — route, no-overflow, fonts-available, images-loaded, svg-linked-assets, cover, crew-active |
| portfolio | 1440 | 6 PASS — route, no-overflow, fonts-available, images-loaded, svg-linked-assets, four-cards |
| portfolio-about | 1440 | 6 PASS — route, no-overflow, fonts-available, images-loaded, svg-linked-assets, about-visible |
| project-packet-tracer | 1440 | 6 PASS — route, no-overflow, fonts-available, images-loaded, svg-linked-assets, case-content |
| project-windows-ad | 1440 | 6 PASS — route, no-overflow, fonts-available, images-loaded, svg-linked-assets, case-content |
| project-linux-web | 1440 | 6 PASS — route, no-overflow, fonts-available, images-loaded, svg-linked-assets, case-content |
| project-aws-infrastructure | 1440 | 6 PASS — route, no-overflow, fonts-available, images-loaded, svg-linked-assets, case-content |
| index | 390 | 7 PASS — route, no-overflow, fonts-available, images-loaded, svg-linked-assets, cover, crew-active |
| portfolio | 390 | 6 PASS — route, no-overflow, fonts-available, images-loaded, svg-linked-assets, four-cards |

총 56개 화면 검사 통과. 검사 범위는 경로, 가로 넘침, 글꼴, HTML 이미지 로딩, SVG 에셋 링크, 화면별 메뉴/콘텐츠 확인.

## 실제 UI 조작 4개 검사

- Windows Architecture 탭 선택 및 아키텍처 패널 표시: PASS
- 공개용 가명 도메인 `example.test` 표시: PASS
- Validation 탭 선택 및 검증 범위 문구 확인: PASS
- MOTION 버튼 상태 전환 및 원래 상태 복귀: PASS

## 소스 결과

- v21 공개용 단일 HTML을 기준으로 CSS와 JS, 64개 바이너리 파일로 분리.
- 단일 HTML 빌드 역변환 시 공개용 기준 SHA256과 일치.
- JavaScript 문법 검사 및 로컬 문서·에셋 참조 검사 통과.
- 이 검증은 웹사이트 UI에 대한 것이며 장비·네트워크·시스템 실습의 실제 검증을 의미하지 않는다.

[캡처 전체](SCREENSHOTS.md) · [실습 증빙 적용 기준](EVIDENCE.md)

## 최종 탐색 회귀 검사

현재 공개 저장소의 소스를 기준으로 별도 WebKitGTK 다중 로드 테스트를 수행했습니다. 인트로 ENTER로 실제 문서 이동 후 프로젝트 네 개 순서, 각 카드 진입·수행/계획 표시·6개 섹션·Architecture/Validation/Documentation 탭, 목록 복귀, About 이동, MOTION 토글 및 원래 상태 복귀, 프로젝트 메뉴 탐색, 가로 넘침을 검증했습니다.

| 실행 형태 | CSS 너비 | 결과 |
| --- | ---: | --- |
| 모듈 소스 데스크톱 | 1440 px | 38 PASS |
| 모듈 소스 모바일 | 390 px | 38 PASS |
| 빌드한 단일 HTML | 1440 px | 38 PASS |

추가 114개 검사 통과. 기존 렌더링·조작 검사 60개를 포함해 총 174개 검사 실행 결과가 통과했습니다. 이는 WebKitGTK에서의 시안 검증이며 물리적인 모바일 기기 및 Windows Chrome/Safari 검증이나 실제 인프라 실습 검증을 대체하지 않습니다.


## v21-public.2 경량화 회귀 확인

기준 저장소 커밋은 `265939e756354832383b80db215e452295190629`이다. 원본 64개 에셋의 체크섬과 CSS를 보존하고 파생 이미지 4개를 추가했다. 노드 문법 검사, 68개 에셋 및 단일 HTML 재생성 검사와 13개 경량화 로직 검사를 통과했다.

| 대상 | 검증 범위 | 결과 |
| --- | --- | --- |
| 모듈 데스크톱 | 1440 CSS px, 하위 경로 루트 ENTER/프로젝트·About 탐색, 6개 섹션·모션 전환 | 38 PASS |
| 모듈 모바일 | 390 CSS px, 위와 동일 | 38 PASS |
| 단일 HTML | 데스크톱, 이미지·글꼴 내장 및 탐색 | 38 PASS |
| 모션 토글 | 정지/재개, 합성 hidden/visible 전환 | 10 PASS |
| 동작 감소 | JS 미디어 설정 모의 주입, 초기 포즈 및 정지 | 6 PASS |

같은 WebKitGTK 렌더러에서 MOTION OFF 전후 실제 화면 비교, 냉간 요청 바이트 비교를 수행했다. 기존 캡처는 v21의 디자인 기준 화면을 보존하고, 이번 경량화의 비교 화면과 측정 수치·제약·재현 기준은 [성능 문서](PERFORMANCE.md)에 정리했다. 첫 3초 제한 데스크톱 검사에는 환경 과부하에 따른 미확인 전환이 있었고, 독점 렌더러에서 대기 시간을 늘린 재실행은 통과했다. 시간/FPS 수치, 실제 기기의 환경 설정 및 호스팅 캐시/압축은 별도 검증 범위다.
