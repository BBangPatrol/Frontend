<div align="center">

<img src="public/android-chrome-192x192.png" width="96" alt="빵범대 로고" />

<h1>빵범대</h1>

<h3>대전을 굽다</h3>

대전의 빵집을 찾아다니며 꿈씨패밀리 수집품을 모으는 빵집 투어 서비스

[서비스 바로가기](https://bbd-psi.vercel.app)

<br />

<img src="docs/images/map.webp" width="100%" alt="대전 빵집 목록과 지도에서 성심당을 선택한 화면" />

</div>

<br />

## 프로젝트 소개

빵범대는 대전을 찾는 사람들이 빵집뿐 아니라 주변 관광지까지 즐겁게 둘러볼 수 있도록 만든 서비스입니다. 대전의 빵집과 관광지 정보를 모으고 방문할수록 채워지는 도감을 더했습니다.

빵집을 방문하고 영수증을 인증하면 포인트가 쌓입니다. 포인트로 대전의 마스코트인 꿈돌이와 꿈씨패밀리 수집품을 뽑아 도감을 채울 수 있습니다.

2026 관광데이터 활용 공모전에 출품했으며 2026년 5월 25일부터 9월 25일까지 5명이 함께 개발했습니다.

<br />

## 주요 기능

### 1. 빵집 찾기

대전의 빵집을 지도와 목록에서 찾아봅니다.

- **지도**<br />
  빵집을 선택하면 위치와 대표 메뉴를 확인할 수 있습니다.
- **상세 정보**<br />
  영업시간과 리뷰, 주변 관광지를 함께 보여 줍니다.
- **AI 리뷰 요약**<br />
  여러 리뷰의 내용을 짧게 요약해 보여 줍니다.

<br />

### 2. 영수증 인증과 리뷰

빵집에서 받은 영수증으로 방문을 인증합니다.

- **방문 인증**<br />
  영수증을 촬영하거나 사진을 올리면 포인트를 받습니다.
- **믿을 수 있는 리뷰**<br />
  영수증을 인증한 사람만 리뷰를 작성할 수 있습니다.

<br />

### 3. 미션과 수집품

미션을 수행해 포인트를 모으고 수집품을 뽑습니다.

- **미션**<br />
  지역별 빵집 방문 같은 미션을 완료하면 포인트를 받습니다.
- **수집품 뽑기**<br />
  등급이 다른 꿈씨패밀리 수집품이 나오며 도감에 저장됩니다.

<table>
  <tr>
    <td width="33%" valign="top"><img src="docs/images/receipt.webp" width="100%" alt="영수증을 촬영하거나 올리는 화면" /></td>
    <td width="33%" valign="top"><img src="docs/images/mission.webp" width="100%" alt="미션별 진행률과 포인트 받기 버튼" /></td>
    <td width="33%" valign="top"><img src="docs/images/collection.webp" width="100%" alt="꿈씨패밀리 수집품 도감" /></td>
  </tr>
  <tr>
    <td align="center">영수증 인증</td>
    <td align="center">미션</td>
    <td align="center">수집품 도감</td>
  </tr>
</table>

<div align="center">

<img src="docs/images/draw.webp" width="320" alt="전설 등급 수집품을 뽑았을 때의 애니메이션" />

전설 등급 수집품을 뽑은 화면

</div>

미션과 수집품 화면은 개발용 데이터로 촬영했습니다.

<br />

## 팀 구성

| 구분 | 인원 | 담당 |
| --- | :-: | --- |
| 프론트엔드 | 2명 | 디자인과 화면 구현, 지도, 로그인, 모의 API, 성능 개선 |
| 백엔드 | 3명 | API, 데이터베이스, 영수증 인증, 배포 |

이 저장소에는 프론트엔드 코드가 있습니다.

<br />

## 기술 스택

| 구분 | 기술 | 사용한 곳 |
| --- | --- | --- |
| 화면 | React, TypeScript, Vite | 컴포넌트 단위의 화면 구현 |
| 스타일 | Tailwind CSS, Motion | 모바일과 PC 화면, 애니메이션 |
| 서버 데이터 | TanStack Query, Axios | API 요청과 캐시 |
| 로그인 상태 | Redux Toolkit, Redux Persist | 새로고침 후에도 로그인 유지 |
| 지도와 로그인 | 카카오맵, 카카오 로그인 | 빵집 위치 표시, 간편 로그인 |
| 모의 API | MSW | 서버 없이 화면 개발과 오류 확인 |
| 배포 | Vercel | 웹 배포 |

<br />

## 화면 구조

```mermaid
flowchart LR
    A[홈] --> B[지도와 목록]
    B --> C[빵집 상세]
    C --> D[영수증 인증]
    D --> E[포인트]
    F[미션] --> E
    E --> G[수집품 뽑기]
    G --> H[수집품 도감]
```

<br />

## 문제 해결

- **가장 느린 응답을 기다리는 상세 페이지**<br />
  응답이 도착한 영역부터 표시하고 폰트를 나눠 불러와 LCP를 2.8초에서 2.1초로 줄였습니다.
- **백엔드 API가 완성되기 전에 화면 개발하기**<br />
  MSW로 정상 응답과 오류 응답을 만들어 서버와 관계없이 화면을 개발했습니다.

자세한 과정은 [문제 해결 기록](docs/problemSolving.md)에 정리했습니다.

<br />

## 실행 방법

1. 저장소를 받고 패키지를 설치합니다.

   ```bash
   git clone https://github.com/BBangPatrol/Frontend.git
   cd Frontend
   npm install
   ```

2. 최상위 폴더에 `.env` 파일을 만듭니다. 아래처럼 설정하면 서버 없이 모의 데이터로 실행됩니다.

   ```dotenv
   VITE_ENABLE_MSW=true
   VITE_API_BASE_URL=http://localhost:5173
   VITE_KAKAO_MAP_API_KEY=카카오맵_JavaScript_키
   VITE_KAKAO_REST_API_KEY=카카오_REST_API_키
   VITE_KAKAO_REDIRECT_URI=http://localhost:5173/auth/kakao/callback
   ```

3. 개발 서버를 실행합니다.

   ```bash
   npm run dev
   ```

`http://localhost:5173`으로 접속합니다. 지도와 로그인을 사용하려면 카카오 개발자 사이트에서 발급한 키가 필요합니다.

실제 서버와 연결하는 방법과 코드 컨벤션, 브랜치 규칙은 [개발 안내](CONTRIBUTING.md)에서 확인할 수 있습니다.

### 폴더 구조

```text
src/
├── api/          API 요청 함수
├── app/          라우터
├── components/   화면별 컴포넌트와 공통 컴포넌트
├── hooks/        API 요청과 화면에서 사용하는 훅
├── mocks/        MSW 모의 API
├── pages/        페이지
├── store/        로그인 상태
└── styles/       폰트와 공통 스타일
```
