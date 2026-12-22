# UNSEEN

**Engineering the invisible.**  
이호준 · Network / Infrastructure / Security

**[Live Demo · 포트폴리오 바로가기](https://hjunsfield.github.io/Portfolio-Site/)**

네트워크와 시스템 인프라 경험을 소개하는 개인 포트폴리오 웹사이트입니다. 눈에 보이지 않는 인프라의 역할을 산 내부의 설비와 작업 동선으로 표현하고, 실습 프로젝트는 기술 구성과 수행 상태 중심의 사례 연구로 정리했습니다.

![UNSEEN 데스크톱 첫 화면](docs/screenshots/01-cover-desktop.webp)

## 프로젝트 개요

| 항목 | 내용 |
| --- | --- |
| 목적 | 인프라·네트워크·정보보안 엔지니어 직무 포트폴리오 |
| 형태 | PC·모바일 반응형 정적 웹사이트 |
| 구현 | HTML5 · CSS · Vanilla JavaScript · SVG |
| 데이터 | 브라우저 내 정적 프로젝트 데이터, 별도 API·DB 없음 |
| 배포 | 정적 웹서버에서 제공 가능, 단일 HTML 빌드 지원 |
| 기준 버전 | UNSEEN v21-public.2 경량화 소스 |

## 주요 기능

### 1. 인트로 · 인터랙티브 커버

건축 도면을 연상시키는 산 단면 이미지를 중심으로 인프라 시설, 작업자 및 이동 동선을 표현했습니다. 장식은 브랜드 정체성을 보조하고, ENTER 버튼으로 실제 프로젝트 목록에 진입하도록 구성했습니다.

- SVG 기반 작업자 및 이동 객체의 상태별 애니메이션
- 모션 ON/OFF와 운영체제의 동작 감소 환경 설정 반영
- 화면 너비에 맞춘 커버 재배치

### 2. 프로젝트 목록 · 직무 포트폴리오

네 개의 기술 분야를 동일한 카드 구조로 구성하고, 수행한 실습과 구축 예정 프로젝트를 상태로 구분합니다. 상단 탐색과 좌측 메뉴를 통해 전체 목록, 개별 사례, 자기소개로 이동합니다.

![실제 프로젝트 목록](docs/screenshots/02-project-index.webp)

| 분야 | 프로젝트 | 상태 |
| --- | --- | --- |
| Network | Cisco Packet Tracer | 수행 실습 |
| Windows | Windows Server 2022 / Active Directory | 수행 실습 |
| Linux | Linux 웹서버 운영 | 계획 |
| AWS | 클라우드 인프라 구성 | 계획 |

### 3. 기술 사례 연구

사례 페이지는 Overview, Architecture, Implementation, Troubleshooting, Validation, Documentation의 공통 구조를 사용합니다. 기술 설명과 검증 상태를 분리하고, 수행하지 않은 항목은 추가 예정으로 명시합니다.

Windows 사례에는 도메인 컨트롤러, DNS, DHCP, IIS/NLB의 역할 관계를 보여주는 구성 개요를 포함합니다. 공개본의 실습 식별자는 가명으로 표기했습니다.

![Windows 사례 연구의 Architecture 탭](docs/screenshots/10-windows-architecture.webp)

### 4. 자기소개 · 학습 이력

관심 직무, 실습 경험 및 학습·자격 상태를 별도 화면에 구성해 프로젝트 소개와 개인 이력의 중복을 줄였습니다.

![자기소개와 학습 이력](docs/screenshots/03-about.webp)

### 5. 모바일 환경

PC의 정보 구조와 디자인 정체성은 유지하면서 이미지·타이포그래피·메뉴 배치를 모바일에 맞춰 조정했습니다.

| 커버 | 프로젝트 목록 |
| --- | --- |
| <img src="docs/screenshots/08-cover-mobile.webp" width="260" alt="모바일 커버"> | <img src="docs/screenshots/09-projects-mobile.webp" width="260" alt="모바일 프로젝트 목록"> |

[전체 화면 캡처 보기](docs/SCREENSHOTS.md)

## 기술 구조

```text
Browser
 ├─ index.html          진입점 및 문서 구조
 ├─ styles.css          커버 / 레이아웃 / 반응형 / 모션
 ├─ app.js              프로젝트 데이터, 화면 생성, 탐색, 애니메이션
 └─ assets/             이미지, SVG 장면에 사용하는 스프라이트, 글꼴
       ↓ optional build
    dist/UNSEEN.html    이미지·글꼴 포함 단일 HTML
```

페이지 전환은 해시 기반 내부 라우팅으로 처리합니다. 프로젝트 카드에서 사례 페이지로 이동할 때 지원 브라우저의 View Transition API를 사용하고, 미지원 환경과 동작 감소 설정에서는 일반 전환으로 처리합니다. 별도의 서버 렌더링, 외부 CDN, 데이터베이스 없이 실행할 수 있습니다.

## 실행 방법

### 로컬 개발

```bash
git clone https://github.com/HJunsField/Portfolio-Site.git
cd Portfolio-Site
python -m http.server 8080
```

브라우저에서 `http://localhost:8080`에 접속합니다. Python 3 표준 라이브러리만 필요하며, 별도의 npm 설치는 필요하지 않습니다.

### 독립 실행용 HTML 생성

```bash
python tools/build.py
```

생성된 `dist/UNSEEN.html`은 이미지, 글꼴, 스타일, 스크립트를 내장한 파일입니다. 브라우저에서 직접 열 수 있습니다.

### 정적 웹 배포

GitHub Pages 또는 Nginx 등 정적 호스팅에서 저장소의 공개 웹 파일을 제공할 수 있습니다. 기존 별도 사이트의 공개 설정은 변경하지 않았습니다. 상세 배포·변경 지침은 [실행 및 배포](docs/RUNBOOK.md)에 정리했습니다.

## 검증

공개용 모듈 소스에서 Windows·Linux·AWS·Network 사례, 프로젝트 목록, 자기소개, 인트로를 실제 브라우저 엔진으로 렌더링했습니다. 모바일 390 CSS px와 데스크톱 1440 CSS px 환경에서 페이지 표시와 가로 넘침 여부를 확인했습니다. 캡처는 실제 렌더링 결과이며 개념 삽화와 실습 증빙을 혼동하지 않습니다.

```bash
python tools/check.py
```

[검증 범위 및 결과](docs/VERIFICATION.md) · [실습 증빙 기준](docs/EVIDENCE.md) · [경량화·성능 기준](docs/PERFORMANCE.md)

## 개발 기록 및 인수 문서

| 문서 | 내용 |
| --- | --- |
| [문서 색인](docs/INDEX.md) | 작업 목적별 빠른 탐색 |
| [설계 원칙과 결정 기록](docs/DESIGN-DECISIONS.md) | 디자인·UI 판단 근거 및 폐기한 방향 |
| [구현 구조 및 소스 탐색](docs/ARCHITECTURE.md) | 화면·데이터·라우팅·SVG 애니메이션 구성 |
| [실행 및 배포](docs/RUNBOOK.md) | 개발·빌드·서버 제공·배포 점검 |
| [후속 작업 및 인수](HANDOFF.md) | 현재 상태, 수정·검증 순서 |
| [성능 기준](docs/PERFORMANCE.md) | 이미지 전송량, 반응형 파생 이미지, 모션과 검증 범위 |
| [변경 기록](CHANGELOG.md) | v21 기준 공개용 정리 및 경량화 |

## 저작권 및 참고

- 웹사이트 내 산, 장비, 인물 등의 이미지는 표현을 위한 콘셉트 삽화이며 실제 장비 사진 또는 실습 결과가 아닙니다.
- Archivo 및 Space Mono 글꼴 라이선스 원문은 [licenses](licenses/)에 보관합니다.
- 제품명과 공식 문서 링크는 기술 분야를 설명하기 위한 것이며, 해당 기업의 제휴 또는 인증을 의미하지 않습니다.
- 프로젝트 코드와 이미지에 별도 재사용 라이선스는 지정하지 않았습니다.

**Author** · [HJunsField (이호준)](https://github.com/HJunsField)
