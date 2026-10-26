# AVAYA Plastic Surgery Consulting 템플릿

`org_image/logo_ci.jpg`(회사 로고/CI)와 `org_image/main_page_image_total.jpg`(메인 배너)를 기반으로 만든
AVAYA 성형 컨설팅 홈페이지 템플릿입니다. 구조와 패턴은 `sample/beauty-concierge-template`와 동일합니다.

## 폴더 구조

```
avaya-plastic-surgery-template/
├─ index.html                # 헤더/언어선택/메인/푸터 뼈대
├─ manifest.webmanifest      # PWA 매니페스트 (테마색)
├─ styles/main.css           # 전체 스타일 + :root 테마 변수
├─ scripts/app.js            # 렌더링 로직 (언어 전환 포함)
├─ language/
│  ├─ language.js            # 콤보박스에 노출할 언어 목록
│  ├─ korea.js               # 한국어 텍스트
│  └─ english.js             # 영어 텍스트
└─ assets/images/
   ├─ logo-ci.jpg            # 회사 로고 (org_image/logo_ci.jpg 복사본)
   └─ main-banner.jpg        # 메인 배너 (org_image/main_page_image_total.jpg 복사본)
```

## 실행 방법

정적 파일이므로 `index.html`을 브라우저로 열면 됩니다.
로컬 서버로 확인하려면 템플릿 폴더에서:

```
python -m http.server 8080
```

브라우저에서 `http://localhost:8080/` 접속.

## 개발1) 언어 전환 기능

- 헤더 우측 콤보박스에서 한국어/English 전환.
- 선택값은 `localStorage`(`langCode`)에 저장되어 새로고침해도 유지됩니다.
- 언어를 추가하려면:
  1. `language/<fileKey>.js`를 만들고 `window.SITE_TRANSLATIONS.<fileKey> = { ... }` 형태로 작성.
  2. `index.html`의 `<script>`에 해당 파일을 추가.
  3. `language/language.js`의 `window.SITE_LANGUAGES` 배열에 `{ code, label, fileKey }` 추가.
- 화면의 모든 문자는 `korea.js` / `english.js`의 키에서 가져오므로, 두 파일의 키 구조를 동일하게 유지하세요.

## 개발2) 배경 / 테마 색상 변경

`styles/main.css` 상단의 `:root` 변수만 수정하면 전체 색상이 바뀝니다.

| 변수 | 용도 |
| --- | --- |
| `--primary`, `--primary-dark` | 포인트(골드) 색상 |
| `--accent`, `--accent-dark` | 보조(핑크) 버튼/강조 |
| `--bg-top`, `--bg-bottom` | 페이지 배경 그라데이션 |
| `--surface`, `--line`, `--soft`, `--soft-accent` | 카드/구분선/연한 배경 |
| `--footer-bg`, `--footer-text`, `--footer-muted` | 푸터 색상 |

## 개발3) 구조/형식

`beauty-concierge-template`와 동일한 파일 구성·렌더링 패턴을 사용하며, 이미지만 AVAYA용으로 교체했습니다.

## 개발4) 메인 배너 레이아웃

`main_page_image_total.jpg`의 구성을 섹션(밴드) 단위로 재배치했습니다.

1. 히어로 밴드 — 로고(타이틀) + "Your Beauty Journey in Thailand" 태그라인
2. 서비스 원형 아이콘 행 (Facial / Breast / Body / ...)
3. 특징 스트립 (무료상담, 전문의료진, 제휴병원 등)
4. 제휴 병원 밴드 (체크리스트 + 병원 카드)
5. 완전한 케어 여정 (공항픽업/호텔/회복케어/여행)
6. 고객 사례 + 진행 방식
7. 상담 CTA + 연락 채널 + 면책 문구
