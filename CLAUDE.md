# 작업 범위 (클로드 코드 전담)

이 저장소는 클로드 코드와 코덱스 두 AI가 나눠서 작업한다.
**나(클로드 코드)의 역할은 엔지니어다.** 데이터/로직/서버가 어떻게 동작하는지만 책임지고,
화면이 어떻게 보이는지(디자인 역할)는 코덱스가 담당한다.

## 앱 개요
중학생(1~3학년) 로봇교육 웹앱. 2026-12-04부터 "6단계 발명교육" 구성을 버리고 **자유 메뉴형**으로 전환했다:
보드 선택 / HW 탐색(센서·배선) / SW(코드·시뮬레이터) / 로봇팔 실험(슬라이더로 관절 각도 조절하는 시각적
2D/3D 시뮬레이터, 물리엔진 없음) 4개 영역을 순서 없이 자유롭게 드나든다. 영역 정의는 `lib/areas.ts` 한 곳에서
관리한다. 교사용 학급 관리는 학생 화면과 완전히 분리된 별도 영역이다 (모니터링 전용 — 교사가 과제를 만들어
배포하지는 않음).
논문(설계·개발연구)의 개발 산출물이므로, 기능을 바꿀 때마다 `DEVLOG.md`에 무엇을·왜·어떻게 확인했는지 한 줄 남긴다.

## 인증 구조 (2026-12-04 도입)
- **교사**: 실제 Google OAuth (next-auth, `lib/auth.ts`). 가입 절차 없이 로그인하지만, 로그인 중인 Google
  이메일이 이미 `User.role = "teacher"`로 등록돼 있어야 통과한다 ("초대된 계정만"). 새 교사를 등록하려면
  코드에 이메일을 적지 말고 `POST /api/admin/teachers` (헤더 `x-admin-secret` = `ADMIN_SECRET` 환경변수)를
  호출한다.
- **학생**: 비밀번호 없음. 랜딩 페이지에서 학급코드(6자리, `Class.joinCode`) 입력 → 그 학급 명단에서 이름
  선택 → `lib/session.ts`의 더미 쿠키 발급. 학급 코드와 명단은 교사가 학급 관리 화면에서 만든다.
- `lib/session.ts`의 `getCurrentUser()`가 두 방식을 모두 흡수해서 같은 모양의 User를 돌려주므로, 이미 이
  함수를 쓰는 코드는 교사/학생 구분 없이 그대로 쓰면 된다.
- 필요한 환경변수: `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `NEXTAUTH_SECRET`, `NEXTAUTH_URL`,
  `ADMIN_SECRET` (`.env.local.example` 참고). Google Cloud Console에서 OAuth 클라이언트를 만들 때 승인된
  리디렉션 URI는 `https://<배포 도메인>/api/auth/callback/google`.

## 클로드 코드가 다루는 영역
- `app/api/**` — API 라우트
- `lib/**` — DB 클라이언트, 세션, 보드 프로파일 헬퍼, 데이터 훅(`lib/hooks/**`)
- `prisma/**` — 스키마, 마이그레이션, 시드
- `board-profiles/**` — "보드 선택" 영역 HW 보드 정보

## 클로드 코드가 손대지 않는 영역
- `app/globals.css`, `tailwind.config.ts` — 전역 스타일/디자인 토큰은 코덱스 담당
- `public/**` — 이미지 등 정적 에셋
- 컴포넌트/페이지(`.tsx`)의 **className, 마크업 구조, 색상·간격·아이콘 같은 시각 요소** — 이건 코덱스가 다듬는 영역이므로 스타일링 목적만으로 임의로 바꾸지 않는다.

## 공유 파일(`.tsx`) 작업 방식
1. 클로드 코드는 데이터 훅(`lib/hooks/*`)을 만들고, 그 훅을 사용하는 최소한의 JSX 뼈대(기본 Tailwind 클래스, 껍데기 수준)를 컴포넌트/페이지에 연결한다.
2. 코덱스가 그 위에서 시각적으로 다듬는다 (className, 레이아웃, 아이콘/이미지).
3. 클로드 코드가 같은 파일을 다시 수정해야 할 때는 `onClick`/`useState`/`fetch`/props 같은 동작 관련 코드만 바꾸고, 코덱스가 입힌 className/마크업은 그대로 보존한다. 애매하면 먼저 물어본다.

## 배포/마이그레이션 원칙
- `npm run build`는 `next build`만 실행한다 (`prisma migrate deploy`를 build에서 뺐다 — 2026-12-04).
  Supabase가 일시정지된 상태에서 빌드하면 DB 연결 실패로 배포 자체가 깨지고, 배포가 깨지면
  keep-alive cron(`/api/health`)도 영영 등록이 안 되는 악순환이 있었다.
- 스키마가 바뀌면: `prisma migrate diff --from-schema-datamodel <이전> --to-schema-datamodel prisma/schema.prisma --script`로
  오프라인에서 SQL을 생성해 `prisma/migrations/`에 커밋하고, 그 SQL을 Supabase SQL Editor에서 수동으로 한 번 실행한다
  (migrate CLI가 DB에 직접 붙을 수 없는 네트워크 제약이 있는 세션이 많아서 이 방식이 기본값이다).

## Git 작업 원칙
- 같은 파일을 동시에 건드리지 않는 것이 최우선. 겹치는 파일이 있으면 push 전에 반드시 확인.
- 다른 쪽(코덱스) 커밋이 이미 브랜치에 있으면 강제로 덮어쓰지 말고 merge로 합친다.
- `claude/inventionedu-app-scaffold-i5lhtn`은 브랜치 보호 규칙(PR 필수, 승인 불필요)이 걸려있어 직접 push가 막혀있다.
  작업 흐름: (1) 별도 브랜치(예: `claude/patch-*`)에 커밋 후 push → (2) 이 브랜치를 대상으로 PR 생성 →
  (3) 승인 없이 바로 merge 가능하니 그대로 merge까지 진행한다.
