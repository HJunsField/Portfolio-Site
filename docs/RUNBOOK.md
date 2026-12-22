# Runbook · 실행 및 배포

## 실행

Python 3가 설치된 환경에서 다음 명령을 실행한다.

```bash
python -m http.server 8080
```

브라우저로 `http://localhost:8080`을 연다. 종료는 Ctrl+C. 정적 파일만 사용하므로 로컬 브라우저에서 `index.html`을 직접 열어도 된다. 실제 웹서버 배포 전에는 HTTP 환경으로도 검증한다.

## 소스 수정

- 자기소개/기술 상태: `app.js`의 `profile`, `projects`.
- AD 사례: `projects.find(...).caseStudy`.
- 레이아웃/모바일: `styles.css`와 현재 페이지 템플릿.
- 커버 동작: `startCrew()`, `ATLAS_ASSETS`, 작업자 경로 및 포즈.
- 에셋 교체 시 파일 경로, 크기, 표시 상태, 대체 텍스트와 manifest의 버전 정보를 확인한다.

## 단일 HTML 생성

```bash
python tools/build.py
python tools/check.py
```

`dist/UNSEEN.html` 파일을 생성한다. 단일 파일은 이미지와 폰트를 포함하고 있으며, 기존 실험 페이지 HTML과 혼동하지 않는다. 생성물은 gitignore 처리하며, 필요하면 별도 배포 아티팩트로 전달한다.

## Nginx 배포

정적 호스팅에 `index.html`, `styles.css`, `app.js`, `portfolio.html`, `project.html`, `assets/`를 배치한다. 서비스 경로가 하위 디렉터리여도 상대 경로를 사용한다. 기본 index 문서가 `index.html`인지 확인하고, URL에서 각 해시 경로 및 레거시 리다이렉트를 직접 검증한다. 서버 구성 파일을 임의로 덮어쓰지 않는다.

### 배포 전 체크

1. 공개 파일에 개인 정보, 비공개 자료, 운영 접근 정보가 없는지 확인.
2. `python tools/check.py` 및 빌드 수행.
3. 데스크톱·모바일에서 인트로, 프로젝트 목록, About, 네 사례의 메뉴·이동·모션 off를 확인.
4. 주요 화면을 다시 캡처하여 README와 일치하는지 확인.
5. 저장소와 배포 호스팅의 공개 대상·권한을 확인한 후 배포.
6. 실제 배포 URL을 로그아웃 상태에서 확인.
