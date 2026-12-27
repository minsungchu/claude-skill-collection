import type { Skill } from './skills';

/**
 * 스킬 목록. repo, branch, path는 해당 GitHub 저장소를 내려받아 확인한 값입니다.
 * summary, description, useCases, howTo는 각 SKILL.md 원문을 읽고 한국어로 작성했습니다.
 * installs, weeklyInstalls는 skills.sh의 누적·최근 1주 설치 수입니다(2026-12-27 기준, 상위 600위 안에 있는 스킬만).
 * repoStars는 저장소 전체의 GitHub 별 수입니다(2026-12-27 기준). 스킬 하나의 수치가 아닙니다.
 */
export const CATALOG: Skill[] = [
  {
    "id": "obra-superpowers--skills-brainstorming",
    "name": "brainstorming",
    "repo": "obra/superpowers",
    "branch": "main",
    "path": "skills/brainstorming",
    "category": "개발",
    "topic": "기획",
    "tags": [
      "요구사항",
      "설계"
    ],
    "summary": "기능을 만들기 전에 질문으로 의도, 요구사항, 설계를 구체화합니다.",
    "description": "기능 추가, 컴포넌트 제작, 동작 변경 같은 작업을 시작하기 전에 사용합니다. 사용자의 의도와 요구사항, 설계를 먼저 탐색한 뒤 구현으로 넘어가게 합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "만들 것이 아직 막연해서 요구사항부터 정리해야 할 때",
      "기능 추가나 동작 변경을 시작하기 전에 방향을 맞출 때"
    ],
    "howTo": [
      "Claude가 코드를 먼저 살펴본 뒤 질문하고, 이해한 내용을 되짚어 확인한 다음 설계 문서를 작성합니다."
    ],
    "installs": 478570,
    "examples": [
      "\"알림 기능을 추가하고 싶어. 먼저 같이 설계해 보자\"",
      "\"기존 검색을 필터 검색으로 바꾸려고 해. 구현 전에 요구사항부터 정리하자\""
    ],
    "weeklyInstalls": 8117,
    "repoStars": 344254
  },
  {
    "id": "obra-superpowers--skills-writing-plans",
    "name": "writing-plans",
    "repo": "obra/superpowers",
    "branch": "main",
    "path": "skills/writing-plans",
    "category": "개발",
    "topic": "기획",
    "tags": [
      "구현 계획",
      "작업 분해"
    ],
    "summary": "명세나 요구사항을 여러 단계의 구현 계획으로 작성합니다.",
    "description": "여러 단계로 진행되는 작업의 명세나 요구사항이 정해졌을 때, 코드를 건드리기 전에 구현 계획을 작성합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "명세가 정해졌고 여러 단계에 걸친 구현을 시작하기 직전",
      "다른 사람이나 다른 에이전트가 그대로 따라 할 수 있는 작업 지시서가 필요할 때"
    ],
    "howTo": [
      "수정할 파일, 함수 이름, 각 작업을 검증할 테스트까지 적힌 작은 작업 단위의 계획 문서가 나옵니다.",
      "작성한 계획은 `executing-plans`나 `subagent-driven-development`로 실행합니다."
    ],
    "installs": 348710,
    "examples": [
      "\"이 설계 문서로 구현 계획을 작성해 줘\"",
      "\"로그인에 소셜 로그인을 추가하는 명세가 있어. 단계별 구현 계획으로 만들어 줘\""
    ],
    "weeklyInstalls": 6521,
    "repoStars": 344254
  },
  {
    "id": "mattpocock-skills--skills-engineering-to-spec",
    "name": "to-spec",
    "repo": "mattpocock/skills",
    "branch": "main",
    "path": "skills/engineering/to-spec",
    "category": "개발",
    "topic": "기획",
    "tags": [
      "명세",
      "이슈 트래커"
    ],
    "summary": "현재 대화 내용을 명세로 정리해 이슈 트래커에 올립니다.",
    "description": "추가 인터뷰 없이 지금까지 논의한 내용을 종합해 명세를 만들고, 프로젝트 이슈 트래커에 게시합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "Claude와 충분히 논의한 내용을 명세 문서로 굳힐 때",
      "명세를 이슈 트래커에 올려 팀과 공유할 때"
    ],
    "howTo": [
      "자동으로 실행되지 않는 스킬입니다. `/to-spec` 명령으로 직접 호출합니다.",
      "추가 질문 없이 지금까지의 대화를 문제 정의, 해결안, 사용자 스토리, 구현·테스트 결정, 범위 밖 항목으로 정리합니다.",
      "처음 쓰기 전에 `/setup-matt-pocock-skills`로 이슈 트래커를 설정해야 합니다."
    ],
    "installs": 960356,
    "examples": [
      "알림 기능을 충분히 논의한 뒤 `/to-spec`을 실행해 명세로 정리하고 이슈로 등록",
      "버그 원인과 수정 방향을 정한 뒤 `/to-spec`으로 수정 명세 작성"
    ],
    "weeklyInstalls": 32683,
    "repoStars": 358242
  },
  {
    "id": "mattpocock-skills--skills-engineering-grill-with-docs",
    "name": "grill-with-docs",
    "repo": "mattpocock/skills",
    "branch": "main",
    "path": "skills/engineering/grill-with-docs",
    "category": "개발",
    "topic": "기획",
    "tags": [
      "인터뷰",
      "ADR",
      "용어집"
    ],
    "summary": "계획이나 설계를 집요한 질문으로 다듬으면서 ADR과 용어집을 만듭니다.",
    "description": "계획과 설계의 빈틈을 질문으로 찾아냅니다. 진행하면서 아키텍처 결정 기록(ADR)과 용어집 문서를 함께 작성합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "새 기능이나 구조 변경 계획에 빠진 부분이 없는지 구현 전에 확인할 때",
      "논의하면서 정해진 용어와 결정을 문서(GLOSSARY.md, ADR)로 남기고 싶을 때"
    ],
    "howTo": [
      "자동으로 실행되지 않는 스킬입니다. `/grill-with-docs` 명령으로 직접 호출합니다.",
      "계획을 설명하면 Claude가 질문을 하나씩 던집니다. 답하는 동안 용어집과 결정 기록이 함께 갱신됩니다."
    ],
    "installs": 1498776,
    "examples": [
      "`/grill-with-docs` 결제 모듈을 구독 방식으로 바꾸려는 계획을 검토해 줘",
      "`/grill-with-docs` 관리자 권한 체계 설계안에서 빠진 결정을 찾아 줘"
    ],
    "weeklyInstalls": 37516,
    "repoStars": 358242
  },
  {
    "id": "mattpocock-skills--skills-engineering-prototype",
    "name": "prototype",
    "repo": "mattpocock/skills",
    "branch": "main",
    "path": "skills/engineering/prototype",
    "category": "개발",
    "topic": "기획",
    "tags": [
      "프로토타입",
      "설계 검증"
    ],
    "summary": "설계 질문에 답하기 위한 일회용 프로토타입을 만듭니다.",
    "description": "상태 모델이나 로직이 맞는지 빠르게 확인하거나 UI가 어떤 모습이어야 할지 탐색할 때, 버릴 것을 전제로 프로토타입을 만듭니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "상태 모델이나 로직이 맞는지 본 구현 전에 빠르게 확인할 때",
      "화면이 어떤 모습이어야 할지 여러 안을 눈으로 비교하고 싶을 때"
    ],
    "howTo": [
      "로직 확인용인지 UI 탐색용인지 먼저 정해 주면 결과물이 그에 맞게 나옵니다. 만든 코드는 버리는 것이 전제입니다."
    ],
    "installs": 1228870,
    "examples": [
      "\"장바구니 상태 로직이 맞는지 프로토타입으로 확인해 줘\"",
      "\"대시보드 첫 화면을 세 가지 배치로 프로토타입 만들어서 비교하게 해 줘\""
    ],
    "weeklyInstalls": 32445,
    "repoStars": 358242
  },
  {
    "id": "anthropics-skills--skills-frontend-design",
    "name": "frontend-design",
    "repo": "anthropics/skills",
    "branch": "main",
    "path": "skills/frontend-design",
    "category": "개발",
    "topic": "디자인",
    "tags": [
      "UI",
      "타이포그래피",
      "레이아웃"
    ],
    "summary": "새 UI를 만들거나 기존 UI를 고칠 때 시각 디자인 방향을 잡아 줍니다.",
    "description": "색, 타이포그래피, 레이아웃을 의도적으로 선택하도록 안내합니다. 템플릿 기본값처럼 보이지 않는 UI를 만들고 싶을 때 씁니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "새 웹 페이지나 컴포넌트를 만들 때 템플릿 같은 결과를 피하고 싶을 때",
      "기존 화면의 색, 글꼴, 레이아웃을 다시 잡을 때"
    ],
    "howTo": [
      "제품이 무엇이고 누가 쓰는지 알려 줄수록 좋습니다. Claude가 색·글꼴·레이아웃 계획을 먼저 세우고 검토한 뒤 구현합니다."
    ],
    "installs": 1301989,
    "examples": [
      "\"동네 서점 소개 페이지를 만들어 줘. 흔한 AI 디자인처럼 보이지 않게\"",
      "\"이 관리자 화면이 밋밋해. 색과 글꼴 체계를 다시 잡아 줘\""
    ],
    "weeklyInstalls": 30354,
    "repoStars": 212633
  },
  {
    "id": "vercel-labs-agent-skills--skills-web-design-guidelines",
    "name": "web-design-guidelines",
    "repo": "vercel-labs/agent-skills",
    "branch": "main",
    "path": "skills/web-design-guidelines",
    "category": "개발",
    "topic": "디자인",
    "tags": [
      "UI 점검",
      "접근성"
    ],
    "summary": "UI 코드가 Web Interface Guidelines를 지키는지 검토합니다.",
    "description": "UI 검토, 접근성 확인, 디자인 감사, UX 리뷰를 요청할 때 사용합니다. 사이트를 모범 사례에 비춰 점검합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "만든 화면이 UI 모범 사례와 접근성 기준을 지키는지 점검할 때",
      "배포 전에 UI 코드를 한 번 검수할 때"
    ],
    "howTo": [
      "검토할 파일이나 패턴을 지정하면 위반 사항을 `파일:줄` 형식으로 나열합니다."
    ],
    "installs": 1025047,
    "examples": [
      "\"src/components 아래 UI 코드를 가이드라인 기준으로 검토해 줘\"",
      "\"배포 전에 로그인 화면의 접근성 문제를 찾아 줘\""
    ],
    "weeklyInstalls": 28740,
    "repoStars": 36411
  },
  {
    "id": "obra-superpowers--skills-test-driven-development",
    "name": "test-driven-development",
    "repo": "obra/superpowers",
    "branch": "main",
    "path": "skills/test-driven-development",
    "category": "개발",
    "topic": "구현",
    "tags": [
      "TDD",
      "테스트"
    ],
    "summary": "기능 구현과 버그 수정을 테스트 작성부터 시작하게 합니다.",
    "description": "기능이나 버그 수정을 구현할 때, 구현 코드를 쓰기 전에 사용합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "새 기능, 버그 수정, 리팩터링 등 동작이 바뀌는 모든 작업",
      "테스트가 실제로 올바른 것을 검사하는지 확신하고 싶을 때"
    ],
    "howTo": [
      "실패하는 테스트 작성, 실패 확인, 통과하는 최소 코드, 통과 확인, 정리 순서를 반복합니다. 일회용 프로토타입이나 설정 파일은 예외로 둘 수 있습니다."
    ],
    "installs": 325109,
    "examples": [
      "\"TDD로 진행해 줘\"",
      "\"쿠폰 할인 계산 기능을 테스트 먼저 작성해서 구현해 줘\""
    ],
    "weeklyInstalls": 6482,
    "repoStars": 344254
  },
  {
    "id": "obra-superpowers--skills-executing-plans",
    "name": "executing-plans",
    "repo": "obra/superpowers",
    "branch": "main",
    "path": "skills/executing-plans",
    "category": "개발",
    "topic": "구현",
    "tags": [
      "계획 실행"
    ],
    "summary": "작성된 구현 계획을 현재 세션에서 직접 실행합니다.",
    "description": "구현 계획을 하위 에이전트에 맡기지 않고 현재 세션에서 직접 구현자로서 실행할 때 사용합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "작성된 구현 계획을 현재 세션에서 순서대로 구현할 때",
      "하위 에이전트를 여러 개 띄우는 비용을 줄이고 싶을 때"
    ],
    "howTo": [
      "작업을 하나씩 직접 수행하고, 마지막에 브랜치 전체를 새 맥락에서 한 번 리뷰합니다."
    ],
    "installs": 302979,
    "examples": [
      "\"docs/plan.md 계획대로 구현해 줘\"",
      "\"작성해 둔 구현 계획의 3번 작업부터 이어서 진행해 줘\""
    ],
    "weeklyInstalls": 6016,
    "repoStars": 344254
  },
  {
    "id": "obra-superpowers--skills-subagent-driven-development",
    "name": "subagent-driven-development",
    "repo": "obra/superpowers",
    "branch": "main",
    "path": "skills/subagent-driven-development",
    "category": "개발",
    "topic": "구현",
    "tags": [
      "하위 에이전트",
      "계획 실행"
    ],
    "summary": "독립적인 작업으로 나뉜 구현 계획을 하위 에이전트로 실행합니다.",
    "description": "서로 독립적인 작업들로 구성된 구현 계획을 현재 세션에서 실행할 때 사용합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "서로 독립적인 작업이 많은 구현 계획을 실행할 때",
      "작업마다 별도 검토를 거쳐 품질을 높이고 싶을 때"
    ],
    "howTo": [
      "작업마다 새 구현 에이전트를 보내고, 끝날 때마다 명세 준수와 코드 품질을 리뷰한 뒤 마지막에 브랜치 전체를 리뷰합니다."
    ],
    "installs": 295766,
    "examples": [
      "\"이 계획을 하위 에이전트로 나눠서 실행해 줘\"",
      "\"계획의 작업 6개가 서로 독립적이야. 작업마다 검토를 거치면서 실행해 줘\""
    ],
    "weeklyInstalls": 5982,
    "repoStars": 344254
  },
  {
    "id": "obra-superpowers--skills-systematic-debugging",
    "name": "systematic-debugging",
    "repo": "obra/superpowers",
    "branch": "main",
    "path": "skills/systematic-debugging",
    "category": "개발",
    "topic": "구현",
    "tags": [
      "디버깅",
      "근본 원인"
    ],
    "summary": "버그를 만나면 수정안을 내기 전에 체계적으로 원인을 찾게 합니다.",
    "description": "버그, 테스트 실패, 예상과 다른 동작을 만났을 때 수정을 제안하기 전에 사용합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "테스트 실패, 운영 버그, 빌드 실패처럼 원인이 분명하지 않은 문제가 생겼을 때",
      "급해서 추측으로 고치고 싶어질 때"
    ],
    "howTo": [
      "원인 조사, 패턴 분석, 가설 검증, 수정의 4단계를 따릅니다. 원인 조사를 마치기 전에는 수정안을 내지 않습니다."
    ],
    "installs": 391150,
    "examples": [
      "\"이 테스트가 왜 실패하는지 원인부터 찾아 줘\"",
      "\"빌드가 CI에서만 실패해. 추측하지 말고 원인을 조사해 줘\""
    ],
    "weeklyInstalls": 8558,
    "repoStars": 344254
  },
  {
    "id": "obra-superpowers--skills-using-git-worktrees",
    "name": "using-git-worktrees",
    "repo": "obra/superpowers",
    "branch": "main",
    "path": "skills/using-git-worktrees",
    "category": "개발",
    "topic": "구현",
    "tags": [
      "git",
      "worktree"
    ],
    "summary": "현재 작업 공간과 분리된 작업 공간을 준비합니다.",
    "description": "현재 작업 공간과 격리가 필요한 기능 작업을 시작하거나 구현 계획을 실행하기 전에 사용합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "지금 작업 중인 폴더를 건드리지 않고 새 기능 작업을 시작할 때",
      "여러 작업을 동시에 진행할 때"
    ],
    "howTo": [
      "이미 분리된 환경인지 먼저 확인하고, 도구가 제공하는 워크트리 기능을 우선 사용합니다. 만든 뒤 의존성 설치 같은 프로젝트 준비까지 합니다."
    ],
    "installs": 273245,
    "examples": [
      "\"새 워크트리를 만들어서 이 기능 작업을 시작해 줘\"",
      "\"지금 작업은 그대로 두고, 급한 버그 수정을 별도 작업 공간에서 해 줘\""
    ],
    "weeklyInstalls": 5316,
    "repoStars": 344254
  },
  {
    "id": "obra-superpowers--skills-verification-before-completion",
    "name": "verification-before-completion",
    "repo": "obra/superpowers",
    "branch": "main",
    "path": "skills/verification-before-completion",
    "category": "개발",
    "topic": "구현",
    "tags": [
      "검증",
      "완료 확인"
    ],
    "summary": "완료를 선언하기 전에 검증 명령을 실행하도록 요구합니다.",
    "description": "작업이 끝났다거나 고쳐졌다거나 통과한다고 말하기 전, 커밋이나 PR 생성 전에 사용합니다. 검증 명령을 실행한 결과를 근거로 삼게 합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "Claude가 확인 없이 \"완료했습니다\"라고 보고하는 것을 막을 때",
      "커밋이나 PR을 만들기 직전"
    ],
    "howTo": [
      "설치해 두면 완료를 보고하기 전에 자동으로 적용됩니다.",
      "테스트나 빌드 명령을 그 자리에서 실행한 출력이 있어야 통과했다고 말할 수 있습니다. 이전 실행 결과나 \"될 것 같다\"는 근거로 인정하지 않습니다."
    ],
    "installs": 329300,
    "examples": [
      "\"수정이 끝났으면 테스트를 실제로 돌려서 결과를 보여 줘\"",
      "\"커밋하기 전에 빌드와 린트가 통과하는지 확인해 줘\""
    ],
    "weeklyInstalls": 7960,
    "repoStars": 344254
  },
  {
    "id": "mattpocock-skills--skills-engineering-tdd",
    "name": "tdd",
    "repo": "mattpocock/skills",
    "branch": "main",
    "path": "skills/engineering/tdd",
    "category": "개발",
    "topic": "구현",
    "tags": [
      "TDD",
      "red-green-refactor"
    ],
    "summary": "테스트를 먼저 쓰는 방식으로 기능을 만들고 버그를 고칩니다.",
    "description": "테스트 주도 개발을 진행합니다. 기능 구현이나 버그 수정을 테스트부터 시작하고 싶을 때, 통합 테스트가 필요할 때 씁니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "기능 추가나 버그 수정을 테스트부터 작성하며 진행할 때",
      "남겨 둘 가치가 있는 테스트를 어디에 어떻게 쓸지 기준이 필요할 때"
    ],
    "howTo": [
      "실패하는 테스트를 먼저 쓰고 통과시키는 순서를 반복합니다. 프로젝트에 GLOSSARY.md가 있으면 테스트 이름에 그 용어를 씁니다."
    ],
    "installs": 1398822,
    "examples": [
      "\"이 기능을 TDD로 구현해 줘\"",
      "\"날짜 계산 버그를 재현하는 테스트부터 쓰고 고쳐 줘\""
    ],
    "weeklyInstalls": 35932,
    "repoStars": 358242
  },
  {
    "id": "mattpocock-skills--skills-engineering-diagnosing-bugs",
    "name": "diagnosing-bugs",
    "repo": "mattpocock/skills",
    "branch": "main",
    "path": "skills/engineering/diagnosing-bugs",
    "category": "개발",
    "topic": "구현",
    "tags": [
      "디버깅",
      "성능 저하"
    ],
    "summary": "어려운 버그와 성능 저하를 진단하는 반복 절차입니다.",
    "description": "무언가 깨졌거나 예외가 나거나 실패하거나 느려졌다는 보고를 받았을 때 진단 루프를 돌립니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "원인을 알기 어려운 버그나 갑자기 느려진 성능을 추적할 때",
      "가끔만 재현되는 문제를 다룰 때"
    ],
    "howTo": [
      "빠르게 재현되는 확인 루프를 먼저 만들고, 재현과 최소화, 가설, 계측 순서로 진행합니다. 출력에 포함된 비밀 값은 가려서 보여 줍니다."
    ],
    "installs": 1082152,
    "examples": [
      "\"결제 후 가끔 주문이 중복으로 생겨. 원인을 진단해 줘\"",
      "\"배포 후 목록 페이지가 3배 느려졌어. 어디서 느려졌는지 찾아 줘\""
    ],
    "weeklyInstalls": 34921,
    "repoStars": 358242
  },
  {
    "id": "vercel-labs-agent-skills--skills-react-best-practices",
    "name": "vercel-react-best-practices",
    "repo": "vercel-labs/agent-skills",
    "branch": "main",
    "path": "skills/react-best-practices",
    "category": "개발",
    "topic": "구현",
    "tags": [
      "React",
      "Next.js",
      "성능"
    ],
    "summary": "Vercel 엔지니어링의 React·Next.js 성능 최적화 지침입니다.",
    "description": "React와 Next.js 코드를 작성하거나 검토하거나 리팩터링할 때 성능 관점의 지침을 적용합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "React·Next.js 코드를 새로 쓰거나 리팩터링할 때 성능 기준을 적용하는 용도",
      "느린 페이지의 원인을 찾을 때(요청 연쇄, 번들 크기, 재렌더링)"
    ],
    "howTo": [
      "8개 범주 70개 규칙을 영향이 큰 순서로 적용합니다. 요청 연쇄 제거와 번들 크기 축소가 가장 우선입니다."
    ],
    "installs": 1021371,
    "examples": [
      "\"이 페이지를 Vercel React 모범 사례 기준으로 검토하고 고쳐 줘\"",
      "\"상품 목록 컴포넌트의 불필요한 재렌더링을 줄여 줘\""
    ],
    "weeklyInstalls": 22802,
    "repoStars": 36411
  },
  {
    "id": "anthropics-skills--skills-webapp-testing",
    "name": "webapp-testing",
    "repo": "anthropics/skills",
    "branch": "main",
    "path": "skills/webapp-testing",
    "category": "개발",
    "topic": "구현",
    "tags": [
      "Playwright",
      "브라우저 테스트"
    ],
    "summary": "Playwright로 로컬 웹 앱을 조작하고 테스트합니다.",
    "description": "로컬 웹 애플리케이션의 프런트엔드 기능을 검증하고 UI 동작을 디버깅하는 도구 모음입니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "로컬에서 띄운 웹 앱의 화면 동작을 자동으로 확인할 때",
      "UI 버그를 재현하면서 스크린샷과 브라우저 로그를 볼 때"
    ],
    "howTo": [
      "Python Playwright 스크립트를 작성해 실행합니다. 서버 실행과 종료는 함께 들어 있는 `scripts/with_server.py`가 처리합니다."
    ],
    "installs": 244041,
    "examples": [
      "\"로컬 서버를 띄우고 로그인 흐름이 동작하는지 테스트해 줘\"",
      "\"회원가입 폼의 오류 메시지가 제대로 나오는지 화면에서 확인하고 스크린샷을 찍어 줘\""
    ],
    "weeklyInstalls": 6780,
    "repoStars": 212633
  },
  {
    "id": "anthropics-skills--skills-mcp-builder",
    "name": "mcp-builder",
    "repo": "anthropics/skills",
    "branch": "main",
    "path": "skills/mcp-builder",
    "category": "개발",
    "topic": "구현",
    "tags": [
      "MCP",
      "서버"
    ],
    "summary": "LLM이 외부 서비스를 쓸 수 있게 하는 MCP 서버를 만드는 가이드입니다.",
    "description": "잘 설계된 도구를 통해 LLM이 외부 서비스와 상호작용할 수 있도록 MCP(Model Context Protocol) 서버를 만드는 방법을 안내합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "사내 API나 외부 서비스를 Claude가 쓸 수 있게 MCP 서버로 만들 때",
      "이미 만든 MCP 서버의 도구 설계를 개선할 때"
    ],
    "howTo": [
      "조사와 계획, 구현, 검토와 테스트, 평가 작성의 4단계로 진행합니다."
    ],
    "installs": 163430,
    "examples": [
      "\"우리 주문 조회 API용 MCP 서버를 TypeScript로 만들어 줘\"",
      "\"사내 위키 검색 API를 Claude가 쓸 수 있게 Python MCP 서버로 만들어 줘\""
    ],
    "weeklyInstalls": 3697,
    "repoStars": 212633
  },
  {
    "id": "mattpocock-skills--skills-engineering-codebase-design",
    "name": "codebase-design",
    "repo": "mattpocock/skills",
    "branch": "main",
    "path": "skills/engineering/codebase-design",
    "category": "개발",
    "topic": "아키텍처",
    "tags": [
      "모듈 설계",
      "인터페이스"
    ],
    "summary": "깊은 모듈을 설계하기 위한 공통 어휘를 제공합니다.",
    "description": "모듈의 인터페이스를 설계하거나 개선할 때, 모듈을 더 깊게 만들 기회를 찾을 때 사용합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "새 모듈의 인터페이스를 설계하거나 기존 모듈 구조를 고칠 때",
      "테스트하기 쉬운 구조로 바꾸고 싶을 때"
    ],
    "howTo": [
      "작은 인터페이스 뒤에 많은 동작을 담는 \"깊은 모듈\" 원칙과 그 용어를 기준으로 설계합니다."
    ],
    "installs": 1112441,
    "examples": [
      "\"이 모듈의 인터페이스를 더 작게 설계해 줘\"",
      "\"결제 처리 코드가 여러 파일에 흩어져 있어. 하나의 모듈로 묶는 구조를 설계해 줘\""
    ],
    "weeklyInstalls": 38595,
    "repoStars": 358242
  },
  {
    "id": "mattpocock-skills--skills-engineering-domain-modeling",
    "name": "domain-modeling",
    "repo": "mattpocock/skills",
    "branch": "main",
    "path": "skills/engineering/domain-modeling",
    "category": "개발",
    "topic": "아키텍처",
    "tags": [
      "도메인 모델",
      "용어집"
    ],
    "summary": "프로젝트의 도메인 모델을 만들고 다듬습니다.",
    "description": "코드베이스의 용어를 논의하거나 용어집(GLOSSARY.md)을 작성·수정할 때, 결정 사항을 기록할 때 사용합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "팀과 코드에서 쓰는 용어가 제각각이라 정리가 필요할 때",
      "설계를 논의하면서 용어집과 결정 기록을 바로 남기고 싶을 때"
    ],
    "howTo": [
      "모호한 표현을 지적하고 예외 상황을 들어 따져 본 뒤, 정해진 내용을 GLOSSARY.md에 바로 기록합니다."
    ],
    "installs": 1156341,
    "examples": [
      "\"주문 도메인의 용어를 정리하면서 설계를 같이 다듬자\"",
      "\"회원, 계정, 사용자라는 말이 섞여 있어. 용어를 정하고 GLOSSARY.md에 적어 줘\""
    ],
    "weeklyInstalls": 36477,
    "repoStars": 358242
  },
  {
    "id": "obra-superpowers--skills-requesting-code-review",
    "name": "requesting-code-review",
    "repo": "obra/superpowers",
    "branch": "main",
    "path": "skills/requesting-code-review",
    "category": "개발",
    "topic": "리뷰",
    "tags": [
      "코드 리뷰",
      "병합 전 확인"
    ],
    "summary": "작업을 마친 뒤 요구사항을 충족하는지 코드 리뷰를 요청합니다.",
    "description": "작업을 끝냈을 때, 주요 기능을 구현했을 때, 병합하기 전에 결과물이 요구사항에 맞는지 확인하는 데 사용합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "큰 기능 구현을 마쳤거나 main에 병합하기 직전",
      "막혔을 때 새로운 시각이 필요할 때"
    ],
    "howTo": [
      "리뷰 전용 하위 에이전트에 필요한 맥락만 정리해 보냅니다. 현재 대화 이력은 넘기지 않습니다."
    ],
    "installs": 322793,
    "examples": [
      "\"방금 구현한 기능을 코드 리뷰해 줘\"",
      "\"main에 병합하기 전에 이 브랜치 전체를 리뷰받고 싶어\""
    ],
    "weeklyInstalls": 5994,
    "repoStars": 344254
  },
  {
    "id": "obra-superpowers--skills-receiving-code-review",
    "name": "receiving-code-review",
    "repo": "obra/superpowers",
    "branch": "main",
    "path": "skills/receiving-code-review",
    "category": "개발",
    "topic": "리뷰",
    "tags": [
      "리뷰 피드백",
      "반영"
    ],
    "summary": "코드 리뷰 피드백을 받았을 때 반영 전에 검토하게 합니다.",
    "description": "리뷰 의견을 구현에 옮기기 전에 사용합니다. 피드백이 불명확하거나 기술적으로 의문스러울 때 특히 필요합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "사람이나 다른 도구에게서 리뷰 의견을 받은 뒤 반영하기 전",
      "리뷰 의견이 불명확하거나 기술적으로 의문스러울 때"
    ],
    "howTo": [
      "의견이 맞는지 코드로 먼저 확인하고, 불명확하면 질문하며, 근거가 있으면 반대 의견을 냅니다."
    ],
    "installs": 279376,
    "examples": [
      "\"이 리뷰 의견들을 검토해서 반영할 것만 반영해 줘\"",
      "\"리뷰어가 캐시를 추가하라는데, 정말 필요한지 따져 보고 답해 줘\""
    ],
    "weeklyInstalls": 5544,
    "repoStars": 344254
  },
  {
    "id": "mattpocock-skills--skills-engineering-code-review",
    "name": "code-review",
    "repo": "mattpocock/skills",
    "branch": "main",
    "path": "skills/engineering/code-review",
    "category": "개발",
    "topic": "리뷰",
    "tags": [
      "변경 리뷰",
      "코딩 표준"
    ],
    "summary": "기준 시점 이후의 변경을 표준과 명세 두 축으로 리뷰합니다.",
    "description": "커밋, 브랜치, 태그 같은 고정 시점 이후의 변경을 검토합니다. 코드가 저장소의 코딩 표준을 따르는지, 그리고 원래 이슈나 명세가 요구한 내용과 맞는지를 각각 확인합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "브랜치나 PR의 변경을 병합 전에 검토할 때",
      "변경이 팀 코딩 표준과 원래 명세를 모두 지켰는지 확인할 때"
    ],
    "howTo": [
      "기준이 되는 커밋이나 브랜치를 알려 주면, 표준 준수와 명세 일치를 각각 다른 하위 에이전트가 검토하고 결과를 나란히 보여 줍니다."
    ],
    "installs": 1050210,
    "examples": [
      "\"main 이후 변경을 리뷰해 줘\"",
      "\"이 브랜치가 이슈 #42의 요구사항을 다 구현했는지 리뷰해 줘\""
    ],
    "weeklyInstalls": 38125,
    "repoStars": 358242
  },
  {
    "id": "vercel-labs-agent-skills--skills-deploy-to-vercel",
    "name": "deploy-to-vercel",
    "repo": "vercel-labs/agent-skills",
    "branch": "main",
    "path": "skills/deploy-to-vercel",
    "category": "개발",
    "topic": "배포",
    "tags": [
      "Vercel",
      "프리뷰 배포"
    ],
    "summary": "애플리케이션과 웹사이트를 Vercel에 배포합니다.",
    "description": "앱을 배포하고 링크를 받거나, 운영에 반영하거나, 프리뷰 배포를 만들 때 사용합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "만든 웹 앱을 Vercel에 올려 공유할 주소를 받을 때",
      "프로젝트를 Vercel에 연결해 git push 배포를 구성할 때"
    ],
    "howTo": [
      "기본은 프리뷰 배포입니다. 운영 배포는 명시적으로 요청해야 합니다.",
      "git 원격 저장소, Vercel 연결 상태, Vercel CLI 설치 여부를 확인한 뒤 맞는 방법을 고릅니다."
    ],
    "installs": 240284,
    "examples": [
      "\"이 앱을 배포하고 링크를 줘\"",
      "\"프리뷰로 배포해서 팀에 공유할 주소를 만들어 줘\""
    ],
    "weeklyInstalls": 9054,
    "repoStars": 36411
  },
  {
    "id": "obra-superpowers--skills-finishing-a-development-branch",
    "name": "finishing-a-development-branch",
    "repo": "obra/superpowers",
    "branch": "main",
    "path": "skills/finishing-a-development-branch",
    "category": "개발",
    "topic": "배포",
    "tags": [
      "브랜치 마무리",
      "병합"
    ],
    "summary": "구현을 마친 브랜치를 어떻게 통합할지 결정합니다.",
    "description": "구현이 끝나고 테스트가 모두 통과한 뒤, 작업을 어떤 방식으로 통합할지 정해야 할 때 사용합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "구현과 테스트가 끝난 브랜치를 어떻게 마무리할지 정할 때",
      "작업용 워크트리를 정리할 때"
    ],
    "howTo": [
      "테스트를 다시 확인한 뒤 로컬 병합, PR 생성 같은 선택지를 보여 주고, 고른 방식대로 실행한 다음 정리합니다."
    ],
    "installs": 270454,
    "examples": [
      "\"이 브랜치 작업을 마무리해 줘\"",
      "\"구현이 끝났어. PR을 만들지 로컬에서 병합할지 선택지를 보여 줘\""
    ],
    "weeklyInstalls": 5296,
    "repoStars": 344254
  },
  {
    "id": "mattpocock-skills--skills-engineering-improve-codebase-architecture",
    "name": "improve-codebase-architecture",
    "repo": "mattpocock/skills",
    "branch": "main",
    "path": "skills/engineering/improve-codebase-architecture",
    "category": "코드 분석",
    "topic": "아키텍처 분석",
    "tags": [
      "구조 개선",
      "HTML 보고서"
    ],
    "summary": "코드베이스에서 구조를 개선할 지점을 찾아 HTML 보고서로 보여 줍니다.",
    "description": "코드베이스를 훑어 모듈을 더 깊게 만들 수 있는 지점을 찾고, 시각적인 HTML 보고서로 제시합니다. 그중 하나를 고르면 질문을 통해 구체화합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "기존 코드베이스에서 구조를 개선할 지점을 찾을 때",
      "리팩터링 후보를 눈으로 비교하고 우선순위를 정할 때"
    ],
    "howTo": [
      "자동으로 실행되지 않는 스킬입니다. `/improve-codebase-architecture` 명령으로 직접 호출합니다.",
      "코드를 탐색해 개선 후보를 HTML 보고서로 보여 줍니다. 그중 하나를 고르면 질문을 통해 구체적인 리팩터링 방향을 정합니다."
    ],
    "installs": 1419847,
    "examples": [
      "`/improve-codebase-architecture` 실행 후 보고서에서 후보 하나를 골라 리팩터링 방향 정하기",
      "`/improve-codebase-architecture` src/billing 폴더만 살펴봐 줘"
    ],
    "weeklyInstalls": 38379,
    "repoStars": 358242
  },
  {
    "id": "anthropics-claude-plugins-official--plugins-claude-code-setup-skills-claude-automation-recommender",
    "name": "claude-automation-recommender",
    "repo": "anthropics/claude-plugins-official",
    "branch": "main",
    "path": "plugins/claude-code-setup/skills/claude-automation-recommender",
    "category": "코드 분석",
    "topic": "아키텍처 분석",
    "tags": [
      "자동화 추천",
      "훅",
      "MCP"
    ],
    "summary": "코드베이스를 분석해 Claude Code 자동화 구성을 추천합니다.",
    "description": "프로젝트에 맞는 훅, 하위 에이전트, 스킬, 플러그인, MCP 서버를 추천합니다. Claude Code를 프로젝트에 처음 설정하거나 워크플로를 개선하고 싶을 때 사용합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "프로젝트에 Claude Code를 처음 도입할 때 무엇을 설정할지 정하는 용도",
      "이미 쓰는 프로젝트에서 놓친 자동화가 있는지 점검할 때"
    ],
    "howTo": [
      "코드베이스를 읽기만 하고 파일을 바꾸지 않습니다. 훅, 하위 에이전트, 스킬, 플러그인, MCP 서버 추천을 보고서로 냅니다."
    ],
    "examples": [
      "\"이 저장소에 맞는 Claude Code 자동화를 추천해 줘\"",
      "\"우리 프로젝트에 맞는 훅과 MCP 서버를 추천해 줘\""
    ],
    "repoStars": 50708
  },
  {
    "id": "anthropics-claude-plugins-official--plugins-claude-md-management-skills-claude-md-improver",
    "name": "claude-md-improver",
    "repo": "anthropics/claude-plugins-official",
    "branch": "main",
    "path": "plugins/claude-md-management/skills/claude-md-improver",
    "category": "코드 분석",
    "topic": "코드 스타일 분석",
    "tags": [
      "CLAUDE.md",
      "프로젝트 규칙"
    ],
    "summary": "저장소의 CLAUDE.md 파일을 점검하고 개선합니다.",
    "description": "모든 CLAUDE.md 파일을 찾아 템플릿 기준으로 품질을 평가하고, 품질 보고서를 낸 뒤 필요한 부분을 수정합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "CLAUDE.md가 오래되어 실제 프로젝트와 맞지 않을 때",
      "저장소 여러 곳에 흩어진 CLAUDE.md의 품질을 점검할 때"
    ],
    "howTo": [
      "모든 CLAUDE.md를 찾아 품질 보고서를 먼저 보여 주고, 승인을 받은 뒤에 필요한 부분만 수정합니다."
    ],
    "examples": [
      "\"CLAUDE.md를 점검하고 개선해 줘\"",
      "\"프로젝트 구조가 바뀌었어. CLAUDE.md에서 틀린 부분을 찾아 고쳐 줘\""
    ],
    "repoStars": 50708
  },
  {
    "id": "vercel-labs-agent-skills--skills-composition-patterns",
    "name": "vercel-composition-patterns",
    "repo": "vercel-labs/agent-skills",
    "branch": "main",
    "path": "skills/composition-patterns",
    "category": "코드 분석",
    "topic": "코드 스타일 분석",
    "tags": [
      "React",
      "컴포넌트 구조",
      "리팩터링"
    ],
    "summary": "확장하기 쉬운 React 컴포넌트 합성 패턴을 적용합니다.",
    "description": "boolean 속성이 늘어난 컴포넌트를 리팩터링하거나 유연한 컴포넌트를 만들 때 사용합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "boolean 속성이 계속 늘어난 React 컴포넌트를 정리할 때",
      "재사용할 컴포넌트 라이브러리의 구조를 잡을 때"
    ],
    "howTo": [
      "복합 컴포넌트, 상태 끌어올리기, 내부 구성 요소 합성 규칙을 우선순위에 따라 적용합니다."
    ],
    "installs": 526500,
    "examples": [
      "\"이 Modal 컴포넌트를 합성 패턴으로 리팩터링해 줘\"",
      "\"isLoading, isCompact 같은 속성이 8개나 되는 Card 컴포넌트를 정리해 줘\""
    ],
    "weeklyInstalls": 14209,
    "repoStars": 36411
  },
  {
    "id": "anthropics-knowledge-work-plugins--engineering-skills-tech-debt",
    "name": "tech-debt",
    "repo": "anthropics/knowledge-work-plugins",
    "branch": "main",
    "path": "engineering/skills/tech-debt",
    "category": "코드 분석",
    "topic": "리뷰",
    "tags": [
      "기술 부채",
      "리팩터링 우선순위"
    ],
    "summary": "기술 부채를 찾아 분류하고 우선순위를 정합니다.",
    "description": "무엇을 리팩터링해야 할지, 코드 상태가 어떤지, 유지보수 백로그를 어떻게 정리할지 판단할 때 사용합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "어디부터 리팩터링할지 우선순위를 정할 때",
      "기술 부채 현황을 팀에 설명할 자료가 필요할 때"
    ],
    "howTo": [
      "코드, 아키텍처, 테스트 등 유형별로 분류하고 우선순위 기준에 따라 정리합니다."
    ],
    "examples": [
      "\"이 저장소의 기술 부채를 찾아 우선순위를 매겨 줘\"",
      "\"다음 분기에 정리할 기술 부채 목록을 영향도 순으로 만들어 줘\""
    ],
    "repoStars": 38671
  },
  {
    "id": "anthropics-claude-plugins-official--plugins-claude-security-skills-claude-security",
    "name": "claude-security",
    "repo": "anthropics/claude-plugins-official",
    "branch": "main",
    "path": "plugins/claude-security/skills/claude-security",
    "category": "코드 분석",
    "topic": "리뷰",
    "tags": [
      "보안 스캔",
      "취약점",
      "패치 제안"
    ],
    "summary": "코드베이스나 변경분을 보안 스캔하고 발견 사항을 분류합니다.",
    "description": "저장소 전체 또는 일부를 스캔하거나, 브랜치·PR·커밋의 변경분을 스캔합니다. 다른 스캐너의 SARIF 결과나 이전 보고서를 코드와 대조해 분류하고, 패치도 제안합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "저장소 전체나 브랜치·PR 변경분의 보안 취약점을 찾을 때",
      "다른 스캐너가 낸 SARIF 결과가 실제 문제인지 코드와 대조할 때"
    ],
    "howTo": [
      "요청에 맞는 작업(전체 스캔, 변경분 스캔, 결과 분류, 패치 제안)을 골라 진행합니다. 저장소의 위협 모델이 있으면 함께 참고합니다."
    ],
    "examples": [
      "\"이 저장소를 보안 스캔해 줘\"",
      "\"내 브랜치 변경분만 스캔해 줘\"",
      "\"다른 스캐너가 낸 SARIF 결과가 실제 취약점인지 코드와 대조해 줘\""
    ],
    "repoStars": 50708
  },
  {
    "id": "anthropics-knowledge-work-plugins--product-management-skills-sprint-planning",
    "name": "sprint-planning",
    "repo": "anthropics/knowledge-work-plugins",
    "branch": "main",
    "path": "product-management/skills/sprint-planning",
    "category": "작업 정리·공유",
    "topic": "일정관리",
    "tags": [
      "스프린트",
      "용량 산정"
    ],
    "summary": "작업 범위, 팀 용량, 목표를 정해 스프린트 계획을 작성합니다.",
    "description": "새 스프린트를 시작할 때 사용합니다. 휴가와 회의를 반영해 백로그를 팀 가용 시간에 맞추고, 필수 작업과 여유 작업을 나누고, 지난 스프린트에서 넘어온 작업을 처리합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "새 스프린트를 시작하며 범위와 목표를 정할 때",
      "휴가와 회의를 반영해 팀이 실제로 할 수 있는 양을 계산할 때"
    ],
    "howTo": [
      "`/sprint-planning [스프린트 이름 또는 기간]` 형식으로 호출합니다.",
      "팀원과 가용 시간, 스프린트 기간, 백로그를 알려 주면 용량, 스프린트 백로그, 리스크, 완료 기준, 주요 일정이 담긴 계획이 나옵니다."
    ],
    "examples": [
      "`/sprint-planning 1월 2주차`",
      "`/sprint-planning` 5명 중 1명이 휴가야. 백로그에서 이번 스프린트에 넣을 것을 골라 줘"
    ],
    "repoStars": 38671
  },
  {
    "id": "anthropics-knowledge-work-plugins--product-management-skills-roadmap-update",
    "name": "roadmap-update",
    "repo": "anthropics/knowledge-work-plugins",
    "branch": "main",
    "path": "product-management/skills/roadmap-update",
    "category": "작업 정리·공유",
    "topic": "일정관리",
    "tags": [
      "로드맵",
      "우선순위"
    ],
    "summary": "제품 로드맵을 만들고 갱신하고 우선순위를 다시 정합니다.",
    "description": "새 과제를 추가하면서 무엇을 미룰지 정하거나, 의존성 지연으로 일정을 옮기거나, Now/Next/Later 보기를 처음부터 만들 때 사용합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "로드맵에 새 과제를 넣으면서 무엇을 미룰지 정할 때",
      "일정이 밀린 항목을 반영해 로드맵을 다시 정리할 때"
    ],
    "howTo": [
      "`/roadmap-update <변경 내용>` 형식으로 호출합니다.",
      "프로젝트 트래커가 연결되어 있으면 현재 항목을 가져와 반영합니다. Now/Next/Later, 분기 테마, OKR 연계 형식 중에서 고를 수 있습니다."
    ],
    "examples": [
      "`/roadmap-update 결제 개편을 2분기로 미루고 검색 개선을 앞당겨 줘`",
      "`/roadmap-update Now/Next/Later 형식으로 로드맵을 새로 만들어 줘`"
    ],
    "repoStars": 38671
  },
  {
    "id": "mattpocock-skills--skills-engineering-to-tickets",
    "name": "to-tickets",
    "repo": "mattpocock/skills",
    "branch": "main",
    "path": "skills/engineering/to-tickets",
    "category": "작업 정리·공유",
    "topic": "작업관리",
    "tags": [
      "티켓 분해",
      "의존 관계"
    ],
    "summary": "계획이나 명세를 선후 관계가 표시된 티켓으로 나눕니다.",
    "description": "계획, 명세, 현재 대화를 작은 티켓 묶음으로 나누고 각 티켓의 차단 관계를 표시해 설정된 트래커에 올립니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "계획이나 명세를 실제 작업 티켓으로 나눌 때",
      "어떤 작업이 어떤 작업을 막고 있는지 순서를 드러낼 때"
    ],
    "howTo": [
      "자동으로 실행되지 않는 스킬입니다. `/to-tickets` 명령으로 직접 호출합니다.",
      "기능을 얇게 끝까지 관통하는 단위로 나누고, 각 티켓에 만들 내용, 인수 조건, 선행 티켓을 적어 트래커에 올립니다."
    ],
    "installs": 954098,
    "examples": [
      "명세를 작성한 뒤 `/to-tickets`로 구현 티켓 나누기",
      "`/to-tickets` 이 계획을 선후 관계가 보이게 티켓으로 만들어 줘"
    ],
    "weeklyInstalls": 33358,
    "repoStars": 358242
  },
  {
    "id": "mattpocock-skills--skills-engineering-triage",
    "name": "triage",
    "repo": "mattpocock/skills",
    "branch": "main",
    "path": "skills/engineering/triage",
    "category": "작업 정리·공유",
    "topic": "작업관리",
    "tags": [
      "이슈 분류",
      "외부 PR"
    ],
    "summary": "이슈와 외부 PR을 분류 단계에 따라 처리합니다.",
    "description": "이슈와 외부 PR을 분류하고 검증하며, 필요하면 질문으로 구체화한 뒤 에이전트가 바로 작업할 수 있는 요약을 작성합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "쌓인 이슈와 외부 PR을 분류하고 정리할 때",
      "이슈를 에이전트가 바로 작업할 수 있는 요약으로 바꿀 때"
    ],
    "howTo": [
      "자동으로 실행되지 않는 스킬입니다. `/triage` 명령으로 직접 호출합니다.",
      "인자 없이 부르면 확인이 필요한 항목을 보여 주고, `#42`처럼 번호를 주면 그 이슈나 PR을 분류합니다."
    ],
    "installs": 1209311,
    "examples": [
      "`/triage`로 확인이 필요한 이슈 목록 보기",
      "`/triage #42`로 특정 이슈를 분류하고 작업 요약 작성"
    ],
    "weeklyInstalls": 30497,
    "repoStars": 358242
  },
  {
    "id": "mattpocock-skills--skills-engineering-wayfinder",
    "name": "wayfinder",
    "repo": "mattpocock/skills",
    "branch": "main",
    "path": "skills/engineering/wayfinder",
    "category": "작업 정리·공유",
    "topic": "작업관리",
    "tags": [
      "대규모 작업",
      "결정 티켓"
    ],
    "summary": "한 세션으로 끝낼 수 없는 큰 작업을 결정 티켓 지도로 계획합니다.",
    "description": "큰 작업을 이슈 트래커 위의 결정 티켓들로 나누어 공유하고, 목표까지의 경로가 분명해질 때까지 하나씩 해결합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "한 세션에 담기지 않는 큰 작업의 방향을 잡을 때",
      "아직 정해지지 않은 결정이 많아 어디서부터 시작할지 모를 때"
    ],
    "howTo": [
      "자동으로 실행되지 않는 스킬입니다. `/wayfinder` 명령으로 직접 호출합니다.",
      "바로 구현하지 않습니다. 목적지와 결정 티켓을 담은 지도를 이슈 트래커에 만들고, 티켓을 하나씩 해결해 가며 경로를 정합니다."
    ],
    "installs": 949389,
    "examples": [
      "`/wayfinder` 모놀리스를 서비스 세 개로 나누려고 해",
      "`/wayfinder` 인증 방식을 세션에서 토큰으로 옮기는 작업을 계획하자"
    ],
    "weeklyInstalls": 34461,
    "repoStars": 358242
  },
  {
    "id": "mattpocock-skills--skills-engineering-retro",
    "name": "retro",
    "repo": "mattpocock/skills",
    "branch": "main",
    "path": "skills/engineering/retro",
    "category": "작업 정리·공유",
    "topic": "리포팅",
    "tags": [
      "회고"
    ],
    "summary": "코딩 세션에 대한 회고를 진행합니다.",
    "description": "코딩 세션을 돌아보는 회고를 수행합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "코딩 세션이 끝난 뒤 다음 작업이 더 잘 되도록 환경을 개선할 때",
      "Claude가 같은 실수를 반복할 때"
    ],
    "howTo": [
      "자동으로 실행되지 않는 스킬입니다. `/retro` 명령으로 직접 호출합니다.",
      "지정한 세션의 기록을 읽고 CLAUDE.md 같은 지침 파일에 반영할 개선안을 제안합니다."
    ],
    "installs": 494497,
    "examples": [
      "`/retro` 방금 세션에서 반복된 실수를 찾아 CLAUDE.md 개선안을 제안해 줘",
      "`/retro` 어제 리뷰 세션 기록을 기준으로 회고해 줘"
    ],
    "weeklyInstalls": 29914,
    "repoStars": 358242
  },
  {
    "id": "mattpocock-skills--skills-productivity-handoff",
    "name": "handoff",
    "repo": "mattpocock/skills",
    "branch": "main",
    "path": "skills/productivity/handoff",
    "category": "작업 정리·공유",
    "topic": "리포팅",
    "tags": [
      "인수인계",
      "대화 요약"
    ],
    "summary": "현재 대화를 다른 에이전트가 이어받을 인수인계 문서로 압축합니다.",
    "description": "진행 중인 대화 내용을 인수인계 문서로 정리해 다른 에이전트가 작업을 이어갈 수 있게 합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "대화가 길어져 새 세션에서 이어가야 할 때",
      "다른 에이전트나 동료에게 진행 상황을 넘길 때"
    ],
    "howTo": [
      "`/handoff <다음 세션에서 할 일>` 형식으로 직접 호출합니다. 자동으로 실행되지 않습니다.",
      "현재 대화를 요약한 인수인계 문서를 OS 임시 폴더에 저장합니다. 문서에는 작성 시각이 들어가며, 다음 세션은 상태를 다시 확인하도록 안내받습니다."
    ],
    "installs": 1289237,
    "examples": [
      "`/handoff 남은 테스트 작성과 PR 생성`",
      "`/handoff 내일 이어서 할 결제 연동 작업`"
    ],
    "weeklyInstalls": 35344,
    "repoStars": 358242
  },
  {
    "id": "mattpocock-skills--skills-engineering-pr",
    "name": "pr",
    "repo": "mattpocock/skills",
    "branch": "main",
    "path": "skills/engineering/pr",
    "category": "작업 정리·공유",
    "topic": "리포팅",
    "tags": [
      "PR 본문"
    ],
    "summary": "PR 본문을 작성할 때 사용합니다.",
    "description": "PR 설명문을 작성하는 방법을 안내합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "PR 설명문을 일정한 형식으로 쓸 때",
      "리뷰어가 변경 내용과 위험을 빠르게 파악하게 하고 싶을 때"
    ],
    "howTo": [
      "요약, 근거, 병합 위험 세 부분으로 씁니다. 요약은 의사코드나 호출 트리처럼 핵심이 가장 잘 보이는 형태를 고릅니다."
    ],
    "installs": 378286,
    "examples": [
      "\"이 변경으로 PR 본문을 작성해 줘\"",
      "\"리뷰어가 병합 위험을 바로 알 수 있게 PR 설명을 써 줘\""
    ],
    "weeklyInstalls": 28973,
    "repoStars": 358242
  },
  {
    "id": "anthropics-skills--skills-internal-comms",
    "name": "internal-comms",
    "repo": "anthropics/skills",
    "branch": "main",
    "path": "skills/internal-comms",
    "category": "작업 정리·공유",
    "topic": "리포팅",
    "tags": [
      "사내 공지",
      "현황 보고"
    ],
    "summary": "회사에서 쓰는 형식에 맞춰 사내 커뮤니케이션 문서를 작성합니다.",
    "description": "현황 보고, 리더십 업데이트, 사내 뉴스레터, FAQ, 장애 보고 같은 사내 문서를 쓸 때 사용합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "주간 보고, 리더십 업데이트, 사내 뉴스레터를 쓸 때",
      "장애 보고나 FAQ 답변을 회사 형식에 맞출 때"
    ],
    "howTo": [
      "글의 종류를 먼저 판단하고, 그 종류에 맞는 작성 지침 파일을 불러와 따릅니다."
    ],
    "installs": 98660,
    "examples": [
      "\"이번 주 진행 상황을 3P(진척·계획·문제) 형식으로 정리해 줘\"",
      "\"어제 결제 장애 내용을 사내 장애 보고 형식으로 써 줘\""
    ],
    "weeklyInstalls": 2225,
    "repoStars": 212633
  },
  {
    "id": "anthropics-knowledge-work-plugins--partner-built-slack-skills-slack-messaging",
    "name": "slack-messaging",
    "repo": "anthropics/knowledge-work-plugins",
    "branch": "main",
    "path": "partner-built/slack/skills/slack-messaging",
    "category": "작업 정리·공유",
    "topic": "메신저",
    "tags": [
      "Slack",
      "메시지 작성"
    ],
    "summary": "mrkdwn 문법으로 형식을 갖춘 Slack 메시지를 작성합니다.",
    "description": "읽기 좋고 효과적인 Slack 메시지를 쓰는 방법을 안내합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "Claude에게 Slack 메시지 초안을 맡길 때",
      "Slack 고유 문법(mrkdwn) 때문에 서식이 깨지는 것을 막을 때"
    ],
    "howTo": [
      "Slack 커넥터로 메시지를 보내거나 초안을 만들 때 자동으로 적용됩니다. 스레드와 채널 사용 구분, 말투도 안내합니다."
    ],
    "examples": [
      "\"이 내용을 팀 채널에 올릴 Slack 메시지로 써 줘\"",
      "\"배포 완료 공지를 Slack 서식에 맞게 다듬어 줘\""
    ],
    "repoStars": 38671
  },
  {
    "id": "anthropics-skills--skills-slack-gif-creator",
    "name": "slack-gif-creator",
    "repo": "anthropics/skills",
    "branch": "main",
    "path": "skills/slack-gif-creator",
    "category": "작업 정리·공유",
    "topic": "메신저",
    "tags": [
      "Slack",
      "GIF"
    ],
    "summary": "Slack에 맞는 움직이는 GIF를 만듭니다.",
    "description": "Slack에 최적화된 애니메이션 GIF를 만들기 위한 제약 조건, 검증 도구, 애니메이션 개념을 제공합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "Slack 이모지나 메시지에 쓸 움직이는 GIF를 만들 때"
    ],
    "howTo": [
      "Slack 규격에 맞춥니다. 이모지는 128x128에 3초 이내, 메시지용은 480x480이 기준입니다. 직접 올린 이미지를 재료로 쓸 수도 있습니다."
    ],
    "installs": 92916,
    "examples": [
      "\"박수 치는 고양이 Slack 이모지 GIF를 만들어 줘\"",
      "\"이 로고 이미지를 빙글빙글 도는 Slack 이모지로 만들어 줘\""
    ],
    "weeklyInstalls": 1804,
    "repoStars": 212633
  },
  {
    "id": "facebook-astryx--plugins-astryx-skills-astryx",
    "name": "astryx",
    "repo": "meta/astryx",
    "branch": "main",
    "path": "plugins/astryx/skills/astryx",
    "category": "개발",
    "topic": "디자인",
    "tags": [
      "Meta",
      "React",
      "디자인 시스템"
    ],
    "summary": "Meta의 디자인 시스템이자 UI 라이브러리인 Astryx로 UI를 만듭니다.",
    "description": "astryx 명령으로 Astryx 디자인 시스템을 사용합니다. UI를 만들거나 고칠 때, 컴포넌트·레이아웃·스타일·테마를 정할 때, @astryxdesign 패키지를 쓰는 프로젝트에서 사용합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "Meta의 디자인 시스템 Astryx 컴포넌트로 React UI를 만들 때",
      "@astryxdesign 패키지를 쓰는 프로젝트에서 컴포넌트, 레이아웃, 테마를 고를 때"
    ],
    "howTo": [
      "컴퓨터에 `astryx` 명령이 설치되어 있어야 합니다. Claude가 이 명령으로 디자인 시스템 정보를 읽어 옵니다."
    ],
    "examples": [
      "\"Astryx 컴포넌트로 설정 화면을 만들어 줘\"",
      "\"이 폼에 맞는 Astryx 입력 컴포넌트를 골라서 적용해 줘\""
    ],
    "repoStars": 37968
  },
  {
    "id": "nutlope-hallmark--skills-hallmark",
    "name": "hallmark",
    "repo": "Nutlope/hallmark",
    "branch": "main",
    "path": "skills/hallmark",
    "category": "개발",
    "topic": "디자인",
    "tags": [
      "웹 디자인",
      "테마",
      "AI 티 줄이기"
    ],
    "summary": "생성된 티가 나지 않는 웹사이트와 새 페이지를 디자인합니다.",
    "description": "새로운 것을 만들거나 디자인해 달라고 할 때 사용합니다. 기존 디자인에는 Hallmark를 직접 지정했을 때만 적용하며, `/hallmark redesign <경로>` 형식으로 다시 디자인할 수 있습니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "새 웹사이트나 페이지를 생성된 티가 나지 않게 디자인할 때",
      "기존 화면을 다시 디자인하거나 디자인 문제를 점검할 때"
    ],
    "howTo": [
      "새로 만들기: `/hallmark <만들 내용>`",
      "기존 화면: `/hallmark redesign <경로>`로 다시 디자인하고, `/hallmark audit <경로>`로 점검합니다.",
      "기존 디자인에는 Hallmark를 직접 지정했을 때만 적용됩니다."
    ],
    "installs": 175298,
    "examples": [
      "`/hallmark` 수제 맥주 양조장 소개 페이지",
      "`/hallmark redesign src/app/page.tsx`",
      "`/hallmark audit src/components/Pricing.tsx`"
    ],
    "weeklyInstalls": 14378,
    "repoStars": 73006
  },
  {
    "id": "21st-dev-magic-mcp--skills-21st-cli-use",
    "name": "21st-cli-use",
    "repo": "21st-dev/magic-mcp",
    "branch": "main",
    "path": "skills/21st-cli-use",
    "category": "개발",
    "topic": "디자인",
    "tags": [
      "21st.dev MCP",
      "UI 컴포넌트",
      "템플릿"
    ],
    "summary": "21st.dev에서 컴포넌트, 테마, 템플릿을 찾아 코드를 가져오거나 설치합니다.",
    "description": "21st MCP 도구나 21st CLI로 21st.dev 카탈로그를 검색합니다. 특정 컴포넌트의 코드를 받거나 팀 컴포넌트를 설치할 때 사용합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "21st.dev에 올라온 컴포넌트, 테마, 템플릿을 찾아 프로젝트에 넣을 때",
      "특정 컴포넌트의 코드만 받아 보고 싶을 때"
    ],
    "howTo": [
      "21st MCP가 연결되어 있으면 그 도구를 쓰고, 없으면 `npx -y @21st-dev/cli` 명령으로 실행합니다. CLI는 처음 한 번 로그인이 필요합니다."
    ],
    "examples": [
      "\"21st에서 가격표 섹션을 찾아서 설치해 줘\"",
      "\"21st에서 다크 테마를 찾아 CSS를 가져와 줘\""
    ],
    "repoStars": 7267
  },
  {
    "id": "21st-dev-magic-mcp--skills-21st-ui-build",
    "name": "21st-ui-build",
    "repo": "21st-dev/magic-mcp",
    "branch": "main",
    "path": "skills/21st-ui-build",
    "category": "개발",
    "topic": "디자인",
    "tags": [
      "21st.dev MCP",
      "UI 구현"
    ],
    "summary": "프로젝트의 디자인 맥락과 21st 참고 자료를 바탕으로 실제 UI를 만듭니다.",
    "description": "기존 웹 프로젝트에서 페이지, 섹션, 컴포넌트를 구현하거나 반응형으로 다시 디자인하거나 시각적으로 다듬을 때 사용합니다. 프로젝트의 기존 컴포넌트와 디자인 맥락을 활용합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "기존 웹 프로젝트에 페이지, 섹션, 컴포넌트를 새로 구현할 때",
      "프로젝트의 기존 디자인에 맞춰 화면을 다듬거나 반응형으로 고칠 때"
    ],
    "howTo": [
      "프로젝트의 기존 컴포넌트와 디자인 토큰을 먼저 읽고, 21st의 참고 사례를 바탕으로 만듭니다. 방향을 여러 개 보고 싶으면 `21st-ui-explore`를 먼저 씁니다."
    ],
    "examples": [
      "\"21st를 참고해서 이 랜딩 페이지의 히어로 섹션을 구현해 줘\"",
      "\"요금제 페이지를 우리 프로젝트 컴포넌트에 맞춰 반응형으로 다시 만들어 줘\""
    ],
    "repoStars": 7267
  },
  {
    "id": "lucasmarkes-hairline--skills-hairline-create",
    "name": "hairline-create",
    "repo": "lucasmarkes/hairline",
    "branch": "main",
    "path": "skills/hairline-create",
    "category": "개발",
    "topic": "디자인",
    "tags": [
      "라인 애니메이션",
      "아이소메트릭",
      "포인터 반응"
    ],
    "summary": "포인터에 반응하는 아이소메트릭 라인 그림을 새로 그립니다.",
    "description": "아이디어를 주면 Hairline 방식의 아이소메트릭 라인 그림 하나를 그려, 단독으로 동작하는 HTML 파일 하나로 건네줍니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "랜딩 페이지나 소개 화면에 넣을 포인터 반응형 라인 그림이 필요할 때",
      "아이디어 하나를 아이소메트릭 선 그림으로 표현하고 싶을 때"
    ],
    "howTo": [
      "`/hairline-create <아이디어>` 형식으로 호출합니다. 예: `/hairline-create 책이 쌓인 책상`",
      "설치할 것 없이 단독으로 동작하는 HTML 파일 하나를 받습니다. 결과를 보고 수정 요청을 이어갈 수 있습니다."
    ],
    "examples": [
      "`/hairline-create 책이 쌓인 책상`",
      "`/hairline-create 화물이 실린 컨테이너선`"
    ],
    "repoStars": 5429
  },
  {
    "id": "lucasmarkes-hairline--skills-hairline-adopt",
    "name": "hairline-adopt",
    "repo": "lucasmarkes/hairline",
    "branch": "main",
    "path": "skills/hairline-adopt",
    "category": "개발",
    "topic": "디자인",
    "tags": [
      "라인 애니메이션",
      "SVG 변환"
    ],
    "summary": "가지고 있는 SVG를 포인터에 반응하는 라인 그림으로 바꿉니다.",
    "description": "아이콘, 로고, 일러스트 같은 SVG를 읽어 Hairline 방식의 아이소메트릭 라인 그림으로 다시 만들고, 포인터에 반응하는 동작을 넣습니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "가지고 있는 로고나 아이콘 SVG를 움직이는 라인 그림으로 바꿀 때"
    ],
    "howTo": [
      "`/hairline-adopt <파일.svg> [포인터에 반응하는 방식]` 형식으로 호출합니다.",
      "SVG를 그대로 움직이거나 따라 그리지 않습니다. 그림의 대상을 읽어 입체 도형으로 새로 만듭니다."
    ],
    "examples": [
      "`/hairline-adopt logo.svg 포인터를 따라 기울어지게`",
      "`/hairline-adopt icon-rocket.svg`"
    ],
    "repoStars": 5429
  },
  {
    "id": "heydamir-unslop--skills-unslop",
    "name": "unslop",
    "repo": "heydamir/unslop",
    "branch": "main",
    "path": "skills/unslop",
    "category": "개발",
    "topic": "디자인",
    "tags": [
      "AI 티 줄이기",
      "UI 다듬기",
      "9단계"
    ],
    "summary": "AI가 만든 티가 나는 UI를 고유한 성격을 가진 디자인으로 고칩니다.",
    "description": "제품 자체에서 방향을 찾은 뒤 간격, 색, 아이콘, 문구, 글꼴, 레이아웃, 세부 요소, 시각물, 모션 순서로 9단계에 걸쳐 수정합니다. 화면이 AI로 생성한 것처럼 보이지 않게 다듬거나 다시 디자인할 때 사용합니다.",
    "addedAt": "2026-12-23",
    "useCases": [
      "AI로 만든 화면이 어디서 본 듯해 보일 때 완성 화면을 다듬는 용도",
      "간격, 색, 아이콘, 문구가 제각각인 화면을 일관되게 정리할 때"
    ],
    "howTo": [
      "제품에서 방향을 먼저 정한 뒤 간격, 색, 아이콘, 문구, 글꼴, 레이아웃, 세부 요소, 시각물, 모션 순서로 9단계를 차례로 적용합니다."
    ],
    "examples": [
      "\"이 대시보드 화면을 unslop 해 줘\"",
      "\"랜딩 페이지가 AI로 만든 티가 나. 간격과 색부터 정리해 줘\""
    ],
    "repoStars": 34185
  },
  {
    "id": "magicuidesign-magicui--skills-magic-ui",
    "name": "magic-ui",
    "repo": "magicuidesign/magicui",
    "branch": "main",
    "path": "skills/magic-ui",
    "category": "개발",
    "topic": "디자인",
    "tags": [
      "Magic UI",
      "UI 컴포넌트",
      "애니메이션"
    ],
    "summary": "React·Next.js 프로젝트에 Magic UI 컴포넌트를 추가하고 수정합니다.",
    "description": "Magic UI 컴포넌트를 추가하거나 고치거나 문제를 해결할 때 사용합니다. 컴포넌트 선택, shadcn 레지스트리(@magicui/*) 설치, 통합 방식, 접근성과 유지보수 점검을 다룹니다.",
    "addedAt": "2026-12-27",
    "useCases": [
      "React·Next.js 프로젝트에 움직이는 UI 컴포넌트를 추가할 때",
      "히어로, 후기, CTA 같은 섹션에 Magic UI 효과를 넣을 때"
    ],
    "howTo": [
      "shadcn 레지스트리의 `@magicui/*` 항목으로 설치합니다. 원하는 컴포넌트의 문서 주소를 함께 주면 더 정확합니다."
    ],
    "examples": [
      "\"히어로 섹션에 Magic UI의 marquee 컴포넌트를 넣어 줘\"",
      "\"후기 섹션을 Magic UI로 움직이는 형태로 바꿔 줘\""
    ],
    "repoStars": 24591
  },
  {
    "id": "educlopez-smoothui--apps-docs-registry-assets",
    "name": "smoothui",
    "repo": "educlopez/smoothui",
    "branch": "main",
    "path": "apps/docs/registry-assets",
    "category": "개발",
    "topic": "디자인",
    "tags": [
      "SmoothUI",
      "UI 컴포넌트",
      "애니메이션"
    ],
    "summary": "애니메이션이 들어간 React 컴포넌트 모음 SmoothUI를 설치하고 사용합니다.",
    "description": "SmoothUI는 Tailwind CSS v4와 Motion으로 만든 React 컴포넌트와 페이지 블록을 shadcn 호환 레지스트리로 제공합니다. 애니메이션 컴포넌트, 페이지 블록, SmoothUI 테마를 프로젝트에 추가할 때 사용합니다.",
    "addedAt": "2026-12-27",
    "useCases": [
      "애니메이션이 들어간 버튼, 입력창, 카드 같은 React 컴포넌트를 추가할 때",
      "히어로, 가격표, FAQ 같은 페이지 블록이나 테마를 통째로 가져올 때"
    ],
    "howTo": [
      "shadcn 호환 레지스트리로 설치합니다. React 19, Tailwind CSS v4, Motion을 쓰는 프로젝트에 맞춰져 있습니다."
    ],
    "examples": [
      "\"SmoothUI의 가격표 블록을 이 프로젝트에 설치해 줘\"",
      "\"SmoothUI의 애니메이션 버튼을 추가하고 우리 테마 색에 맞춰 줘\""
    ],
    "repoStars": 1192
  },
  {
    "id": "moh4696-cinematic-skill--skills-cinematic-film",
    "name": "cinematic-film",
    "repo": "Moh4696/cinematic-skill",
    "branch": "main",
    "path": "skills/cinematic-film",
    "category": "콘텐츠 제작",
    "topic": "영상",
    "tags": [
      "다큐멘터리",
      "설명 영상",
      "내레이션"
    ],
    "summary": "주제 하나로 내레이션이 들어간 시네마틱 영상을 코드만으로 만듭니다.",
    "description": "사진, 문서, 카드, 지도가 놓인 하나의 판 위를 카메라가 이동하고, 강조 효과가 내레이션 단어에 맞춰 나오는 영상을 만듭니다. 대본, 음성, 이미지, 효과음, 자막까지 다루며 다큐멘터리, 역사, 제품 출시, 브랜드 이야기, 과학·기술 설명 영상에 씁니다.",
    "addedAt": "2026-12-27",
    "useCases": [
      "주제 하나로 내레이션이 들어간 다큐멘터리·설명 영상을 만들 때",
      "제품 출시 영상, 브랜드 이야기, 인물·역사 영상을 얼굴 촬영 없이 만들 때"
    ],
    "howTo": [
      "대본, 장면 표, 이미지, 음성 순서로 진행하며 4번의 확인 단계에서 승인을 받습니다. 장면 표를 승인할 때 사실 관계도 함께 확인합니다.",
      "Python, skia-python, ffmpeg가 필요합니다. `scripts/check_setup.py`가 빠진 항목을 알려 줍니다."
    ],
    "examples": [
      "\"라이트 형제에 대한 90초 다큐멘터리를 만들어 줘\"",
      "\"우리 제품 출시를 소개하는 60초 영상을 만들어 줘\""
    ],
    "repoStars": 2331
  }
];
