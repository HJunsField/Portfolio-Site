# Architecture · Source Map

## 실행 구조

한 번의 문서 로딩 후 해시 기반 탐색으로 화면을 새로 생성하는 정적 웹사이트다. `index.html`은 HTML 문서, `styles.css`는 전체 스타일, `app.js`는 페이지 템플릿·데이터·탐색·모션 로직을 포함한다.

| 모듈 | 주요 식별자 | 책임 |
| --- | --- | --- |
| 정적 화면 | `pages` | cover, portfolio, project의 마크업 |
| 자기소개/학습 | `profile` | 소개문, 실습 분야, 자격과 상태 |
| 프로젝트 데이터 | `projects` | 네 사례 ID, 설명, 기술, 개별 이미지 및 상태 |
| AD 사례 | `caseStudy` | 환경·구성·정책·장애 대응·검증 분리 |
| 초기화 | `initPage()` | 목차, 카드, 섹션 탭, 모션 제어, 현재 화면 상태 |
| 커버 모션 | `startCrew()`, `ATLAS_ASSETS` | SVG 장면, 이동 작업자, 스프라이트와 상태 전환 |
| 반응형 에셋 | `chooseImage()`, `initialHero()`, `upgradeResolution()` | 해상도·DPR·SVG 크기에 맞춰 원본 또는 파생 이미지 선택 |
| 프레임 준비 | `loadSprite()`, `scheduleWarmup()`, `sprite()` | 첫 포즈 우선, 이동 프레임의 지연 준비, 직전 포즈 유지 |
| 사용자 탐색 | `getRoute()`, `mount()`, `navigate()` | 해시 파싱, 화면 생성, history와 전환 |
| 작업자 상태 | `advance()`, `render()`, `renderTrain()` | 경로 진행, 방향·좌표·포즈 반영 |
| 스타일 | `styles.css` | 타이포·레이아웃·반응형·모션 감소, 전환 |
| 단일 HTML | `tools/build.py` | 스타일·스크립트·바이너리 이미지/글꼴 내장 |

## 경로

| 진입점 | 화면 |
| --- | --- |
| `index.html#index` 또는 기본 `index.html` | 브랜드 커버 |
| `index.html#portfolio` | 프로젝트 목록 |
| `index.html#portfolio/about` | 자기소개 및 학습 이력 |
| `index.html#project/packet-tracer` | Network |
| `index.html#project/windows-ad` | Windows |
| `index.html#project/linux-web` | Linux |
| `index.html#project/aws-infrastructure` | AWS |

`portfolio.html`과 `project.html?id=...`은 이전 링크 형식의 호환용 진입점이다. 직접 URL, 뒤로가기 및 내부 링크는 같은 렌더링 경로를 사용한다.

## 에셋

- `assets/atlas-hero.webp`: 메인 산 원본 이미지.
- `assets/responsive/`: 산 이미지 768/1152px 및 열차 440/720px 파생본, 모듈 실행 전용.
- `assets/atlas-atlas-sidebar.webp`: 사이드바 장식.
- `assets/project/`: v21에서 실제로 사용된 네 개의 프로젝트 고해상도 삽화.
- `assets/crew/`: 상태별 작업자, 열차 등 SVG 장면에 사용되는 프레임 이미지.
- `assets/*.woff2`: 로컬 글꼴.
- `tools/asset-manifest.json`: 원래 단일 파일의 65개 바이너리 URI를 64개 고유 에셋으로 분리한 목록. 수정 후에는 필요 시 SHA256 및 참조 수를 갱신한다. v21-public.2의 파생 4개를 포함해 총 68개; 파생 에셋은 `portable: false`로 단일 파일 빌드에서 제외한다.

공개본은 v21 단일 HTML을 기준으로 외부 파일을 분리했다. 이전 실험의 JS·CSS를 임의로 결합하여 재현하지 않았다. `tools/build.py`의 역변환으로 공개용 단일 파일을 재생성하며, 최초 공개 기준에서 검증한 SHA256은 `tools/source-version.json`에 기록했다.

## 모션 정책

커버 모션은 페이지의 표시 여부와 `prefers-reduced-motion`, 사용자가 설정한 MOTION 상태를 고려한다. 세션별 설정은 `sessionStorage`에 저장한다. View Transition API 사용 여부를 감지하며, 지원되지 않으면 장면을 즉시 렌더링한다. 모든 탐색 버튼에 과한 전환을 강제하지 않는다.

자세한 경량화 계약과 검증 범위는 [PERFORMANCE](PERFORMANCE.md) 참고. 확대 시 해상도를 업그레이드하고, 원본 또는 이전 이미지를 유지하며 새 프레임 준비를 기다린다. 축소나 비가시 상태에서 불필요한 리로드를 만들지 않는다.
