# 인관심 7조 과제

카페 첫 만남 → 통화 → 영화관 → DM → 한강 공원 고백 순으로 플레이하는 발표용 비주얼 노벨입니다. 이름, 대사, 반응, 선택지는 팀이 수정할 수 있도록 예시 문구로 넣었습니다.

- [GitHub Pages 게임](https://anseojoon-boop.github.io/Game2/)
- 로컬에서는 저장소 루트에서 `python3 -m http.server 8000` 실행 후 `http://localhost:8000/` 열기

## 게임 진행과 대사 수정

**새로 시작**에서 플레이어의 성별을 고르면 상대는 다른 성별로 등장합니다. 각 씬에서 대사를 읽고 A–D 중 하나를 선택한 뒤, 반응과 호감도 변화를 확인하고 **다음 씬**을 눌러 진행합니다. Firebase 설정 전에는 발표자가 선택지를 바로 누릅니다.

[`story.js`](story.js)의 `scenes`에 다섯 씬이 순서대로 있습니다.

- `dialogue`의 `text`는 대사, `question`은 선택지 위에 보이는 질문입니다.
- `choices`의 A–D에서 `text`는 선택지, `reaction`은 선택 후 반응, `affection`은 호감도 변화입니다. 같은 선택지 문구가 발표자와 관객 화면에 표시됩니다.
- 상대 이름은 `partners`에서, 고백의 유일한 정답과 최소 호감도는 `confession.correctChoice`와 `confession.minAffection`에서 바꿉니다. 초기값은 A, +6입니다. 성공하려면 정답 **선택 직전**에 기준에 도달해야 합니다. 모든 호감도에서 고백 씬까지 진행합니다.
- **저장**은 현재 씬, 대사 단계, 성별, 호감도를 브라우저에 저장합니다. 이전 카페 전용 저장을 불러오면 성별과 호감도를 유지한 채 새 카페 씬 처음으로 이동합니다. 투표방은 발표자 탭에서 진행하는 동안 유지됩니다. 새로고침하면 필요에 따라 새 방을 만들고 링크를 공유하세요.

## Firebase 관객 투표 설정

현재 설정은 수동 모드입니다. 관객 실시간 투표를 사용하려면 다음 순서로 Firebase 프로젝트를 연결합니다.

1. [Firebase 콘솔](https://console.firebase.google.com/)에서 프로젝트를 생성하고 웹 앱을 등록합니다. GitHub Pages로 서비스할 경우 Authentication의 **Settings → Authorized domains**에 `anseojoon-boop.github.io`를 추가합니다. 로컬 테스트가 필요하면 `localhost`도 추가합니다.
2. **Authentication → Sign-in method**에서 **Anonymous**를 활성화합니다. 발표자와 관객 모두 별도 로그인 화면 없이 익명으로 접속합니다.
3. **Realtime Database**를 생성하고 **Rules** 탭에 [`firebase-database.rules.json`](firebase-database.rules.json)의 전체 내용을 붙여 넣어 게시합니다. 프로젝트의 기존 규칙이 있다면 게임 전용 프로젝트를 쓰거나 `rooms` 규칙만 병합하세요.
4. [`firebase-config.js`](firebase-config.js)의 `null`을 등록된 웹 앱의 Firebase 설정 객체로 바꿉니다. 정확한 `databaseURL`(리전 포함)을 넣으세요. 웹 앱 설정은 브라우저에 배포되는 값입니다. 관리자 비공개 키나 서비스 계정 자격 증명은 넣지 마세요.
5. 변경분을 `main`에 반영하고 **Actions**의 Pages 배포를 확인합니다. 발표자 PC와 휴대폰은 같은 배포 주소에 접속해야 합니다.

### 발표 리허설

1. 발표 화면에서 새 게임을 시작하고 **관객 투표방 만들기**를 누릅니다. 휴대폰 두 대 이상에서 같은 QR을 **한 번씩** 스캔하고 페이지를 열어 둡니다.
2. 카페 선택지가 열리면 두 휴대폰에서 A에 투표해 발표 화면에 100%가 표시되고, **투표 마감**으로 A가 적용되는지 확인합니다. 마감 전 같은 기기의 재투표는 이전 선택을 바꿉니다.
3. **다음 씬**으로 진행하고 휴대폰 페이지를 다시 열지 않은 채 통화 선택지가 나타나는지 확인합니다. 한 대는 B, 다른 한 대는 C에 투표해 동률로 마감한 뒤 발표자가 직접 선택합니다.
4. 한 씬은 0표로 마감하고, 다른 씬에서는 발표자 인터넷 연결을 끊어 직접 선택이 가능한지 확인합니다. 연결을 복구한 뒤 후속 씬에서 같은 방의 투표가 다시 열리는지 확인합니다.
5. 발표 전에 Firebase 콘솔의 Realtime Database **Usage** 탭에서 동시 연결과 다운로드 사용량을 확인합니다. 무료 등급 적용 여부는 [Firebase 공식 요금표](https://firebase.google.com/pricing) 및 [Realtime Database 공식 한도](https://firebase.google.com/docs/database/usage/limits)를 기준으로 확인하세요. 실제 수치는 작업 환경에서 공식 문서 접속이 차단되어 기재하지 않았습니다.

동률, 0표 및 연결 장애 시 발표자가 직접 선택할 수 있습니다. 투표방은 익명 사용자 ID별로 라운드당 선택 하나를 저장합니다. 리허설 및 발표가 끝나면 Firebase 콘솔에서 사용하지 않는 `rooms` 데이터를 삭제할 수 있습니다.

QR 생성에 `qrcode-generator` 1.4.4를 사용합니다. [MIT 라이선스](vendor/qrcode-LICENSE.txt)
