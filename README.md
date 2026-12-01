# Todo Tutorial

[Claude Code Playbook](https://docs.claude-hunt.com) 강의의 실습용 저장소입니다. Next.js 와 shadcn/ui 로 시작하는 작은 Todo 앱을 단계별로 발전시키며 Claude Code 사용법을 익힙니다.

## 관련 링크

- 강의 본문: https://docs.claude-hunt.com
- 수강생 결과물 공유: https://claude-hunt.com

## 기술 스택

- Next.js 16 (App Router, Turbopack)
- React 19
- Tailwind CSS v4
- shadcn/ui (radix-maia 스타일, taupe 베이스)
- TypeScript / ESLint / Prettier
- 패키지 매니저: bun 1.3.6

## 시작하기

### 사전 준비

- [Git](https://git-scm.com)
- [Node.js](https://nodejs.org) LTS (Next.js 16 이 요구하는 20.9 이상)
- [bun](https://bun.sh) — 이 저장소는 bun 1.3.6 기준으로 작성되었고, 1.4.0 에서 아래 절차를 확인했습니다.

이 프로젝트는 별도의 환경 변수(`.env`)나 데이터베이스 설정이 필요하지 않습니다.

### 설치와 실행

1. 저장소를 받고 프로젝트 폴더로 이동합니다.

   ```bash
   git clone https://github.com/toy-crane/todo-tutorial.git
   cd todo-tutorial
   ```

2. 의존성을 설치합니다. `bun.lock` 에 고정된 버전으로 설치됩니다.

   ```bash
   bun install
   ```

3. 개발 서버를 실행합니다.

   ```bash
   bun dev
   ```

4. 브라우저에서 [http://localhost:3000](http://localhost:3000) 을 열어 Todo 앱이 보이는지 확인합니다. 종료는 터미널에서 `Ctrl + C` 입니다.

3000 번 포트를 다른 프로그램이 쓰고 있으면 `bun dev` 는 비어 있는 포트(3001 등)로 자동 전환하고, 터미널에 실제 주소를 출력합니다. 그 주소로 접속하세요. 같은 프로젝트의 개발 서버가 이미 떠 있다면 `Another next dev server is already running.` 이 출력되니, 기존 서버를 먼저 종료하세요.

### 정상 동작 확인

설치가 잘 되었는지 아래 명령으로 확인할 수 있습니다. 모두 오류 없이 끝나야 합니다.

```bash
bun run lint
bun run typecheck
bun run test
```

### 스크립트

```bash
bun dev            # 개발 서버 실행
bun run build      # 프로덕션 빌드
bun run start      # 빌드 결과 실행 (먼저 build 필요)
bun run lint       # ESLint
bun run typecheck  # tsc --noEmit
bun run test       # Vitest 한 번 실행
bun run test:watch # Vitest 감시 모드
bun run format     # Prettier 포맷팅
```

`bun run start` 는 `bun run build` 를 먼저 실행하지 않으면 `Could not find a production build` 오류로 종료됩니다. 또 `bun dev` 와 달리 포트가 사용 중이어도 자동으로 다른 포트를 찾지 않고 `EADDRINUSE` 오류로 종료되므로, 이 경우 `bun run start -p 3001` 처럼 포트를 직접 지정하세요.

## 챕터별 시작 브랜치

각 레슨은 시작 시점의 코드 상태를 브랜치로 제공합니다. 레슨 본문에서 안내하는 브랜치로 전환한 뒤 따라가시면 됩니다.

```bash
git fetch origin
git checkout ch02-02
bun install   # 브랜치마다 의존성이 다를 수 있으니 전환 후 다시 실행
```

`ch02-02` 는 예시입니다. 실제 브랜치 이름은 레슨 본문의 안내를 따르세요. 전체 목록은 `git branch -r` 로 볼 수 있습니다.

## 컴포넌트 추가

shadcn/ui 컴포넌트는 다음과 같이 추가합니다.

```bash
bunx --bun shadcn@latest add button
```

`components/ui` 디렉토리에 컴포넌트가 추가됩니다.

## 컴포넌트 사용

```tsx
import { Button } from "@/components/ui/button";
```

## Contributors

- 토이크레인 - Frontend Developer
