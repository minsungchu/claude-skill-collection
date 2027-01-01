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
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-core",
    "name": "blender-core",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-core",
    "category": "블렌더",
    "topic": "기본·스크립트",
    "tags": [
      "Blender",
      "기본·스크립트"
    ],
    "summary": "Blender 5.2·5.3에서 bpy 코드를 MCP나 명령줄로 실행하는 기본 스킬입니다.",
    "description": ".blend 파일을 살펴보고, 쓸 도구를 찾고, API 오류를 해결합니다. 블록아웃부터 게임용 캐릭터나 완성 샷까지 전체 작업을 계획할 때도 씁니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "Blender 작업을 Claude에게 처음 맡길 때 가장 먼저 설치하는 스킬",
      "bpy 스크립트가 버전 차이로 오류를 낼 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"이 .blend 파일에 무엇이 들어 있는지 살펴봐 줘\"",
      "\"이 bpy 스크립트가 5.3에서 오류가 나. 고쳐 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-addon-development",
    "name": "blender-addon-development",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-addon-development",
    "category": "블렌더",
    "topic": "기본·스크립트",
    "tags": [
      "Blender",
      "기본·스크립트"
    ],
    "summary": "Blender 애드온과 확장을 작성하고 디버깅합니다.",
    "description": "오퍼레이터, 패널, bpy.props, 환경 설정, 모달 도구가 들어간 애드온을 만듭니다. 등록 오류, 매니페스트 검증, 패키지 빌드, 리로드 테스트에 씁니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "자주 하는 작업을 버튼 하나로 만드는 애드온을 만들 때",
      "애드온이 등록되지 않거나 설치가 실패할 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"선택한 오브젝트 이름을 일괄 변경하는 애드온을 만들어 줘\"",
      "\"이 애드온이 register 단계에서 오류가 나. 원인을 찾아 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-scene-setup",
    "name": "blender-scene-setup",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-scene-setup",
    "category": "블렌더",
    "topic": "기본·스크립트",
    "tags": [
      "Blender",
      "기본·스크립트"
    ],
    "summary": "단위, 이름 규칙, 원점, 컬렉션 기준으로 씬을 정리합니다.",
    "description": "트랜스폼과 누락 파일을 점검하고, 라이브러리를 추가·연결하며, 오버라이드와 에셋 라이브러리 카탈로그를 관리합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "여러 사람이 만든 씬을 규칙에 맞게 정리할 때",
      "연결된 파일이 깨졌는지 확인할 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"이 씬의 단위와 이름 규칙을 점검해 줘\"",
      "\"누락된 텍스처와 링크 파일을 찾아 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-pipeline-automation",
    "name": "blender-pipeline-automation",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-pipeline-automation",
    "category": "블렌더",
    "topic": "기본·스크립트",
    "tags": [
      "Blender",
      "기본·스크립트"
    ],
    "summary": "폴더의 FBX, GLB, OBJ, USD, .blend 파일을 일괄 변환합니다.",
    "description": "화면 없는 Blender로 파일 묶음을 처리합니다. 라이브러리 목록을 만들고, 여러 파일에 같은 작업을 돌리고, CLI·CI 자동화 문제를 진단합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "에셋 수백 개를 한 번에 변환할 때",
      "빌드 서버에서 Blender 작업을 자동화할 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"이 폴더의 FBX를 전부 GLB로 변환해 줘\"",
      "\"에셋 폴더의 파일 목록과 폴리곤 수를 표로 만들어 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-hardsurface-modeling",
    "name": "blender-hardsurface-modeling",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-hardsurface-modeling",
    "category": "블렌더",
    "topic": "모델링",
    "tags": [
      "Blender",
      "모델링"
    ],
    "summary": "소품, 가구, 차량, 기계 부품 같은 하드서피스 모델을 만듭니다.",
    "description": "베벨, 불리언, 서브디비전, 가중 노멀 조합을 고르고 실루엣을 다듬으며, 찌그러짐이나 셰이딩 이음새를 해결합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "딱딱한 표면의 물체를 모델링할 때",
      "베벨 후 셰이딩이 얼룩질 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"모서리가 둥근 금속 공구함을 모델링해 줘\"",
      "\"불리언 후 생긴 셰이딩 얼룩을 고쳐 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-sculpting",
    "name": "blender-sculpting",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-sculpting",
    "category": "블렌더",
    "topic": "모델링",
    "tags": [
      "Blender",
      "모델링"
    ],
    "summary": "유기적인 형태와 크리처를 스컬프팅합니다.",
    "description": "멀티레스 디테일, 복셀 리메시, 다인토포, 마스크, 페이스 세트를 다룹니다. 리토폴로지나 하이→로우 베이킹 전 단계에 씁니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "캐릭터나 생물의 형태를 조각하듯 만들 때",
      "세밀한 표면 디테일을 넣을 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"이 구체에서 시작해 용의 머리 형태를 잡아 줘\"",
      "\"복셀 리메시로 표면을 고르게 정리해 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-retopology-uv",
    "name": "blender-retopology-uv",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-retopology-uv",
    "category": "블렌더",
    "topic": "모델링",
    "tags": [
      "Blender",
      "모델링"
    ],
    "summary": "스컬프트나 스캔을 리토폴로지하고 UV를 펼칩니다.",
    "description": "UV 아일랜드를 배치하고 텍셀 밀도를 맞추며 라이트맵을 준비합니다. 수동 엣지 흐름, Quadriflow, Decimate 중 맞는 방법을 고릅니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "폴리곤이 너무 많은 모델을 쓸 수 있게 줄일 때",
      "텍스처 작업 전에 UV를 펼칠 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"이 스캔 모델을 2만 폴리곤으로 리토폴로지해 줘\"",
      "\"UV를 펼치고 텍셀 밀도를 512px/m로 맞춰 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-geometry-nodes",
    "name": "blender-geometry-nodes",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-geometry-nodes",
    "category": "블렌더",
    "topic": "모델링",
    "tags": [
      "Blender",
      "모델링"
    ],
    "summary": "지오메트리 노드 도구와 절차적 모디파이어를 만들고 디버깅합니다.",
    "description": "필드와 속성을 다루고, 소켓을 살펴보며, JSON으로 노드 트리를 연결합니다. 지오메트리 인스턴싱, 반복·시뮬레이션 존도 다룹니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "값 몇 개로 형태가 바뀌는 절차적 모델을 만들 때",
      "노드 트리가 예상대로 동작하지 않을 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"표면에 돌을 무작위로 뿌리는 지오메트리 노드를 만들어 줘\"",
      "\"이 노드 트리에서 인스턴스가 안 보이는 이유를 찾아 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-environment-kits",
    "name": "blender-environment-kits",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-environment-kits",
    "category": "블렌더",
    "topic": "모델링",
    "tags": [
      "Blender",
      "모델링"
    ],
    "summary": "지형을 만들고 나무와 바위를 배치하며 모듈식 키트를 점검합니다.",
    "description": "노이즈나 하이트맵으로 지형을 만들고, 경사와 높이에 따라 나무·바위를 뿌리고, 바이옴 마스크를 내보냅니다. 벽·바닥 키트가 스냅 격자에 맞는지도 확인합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "게임이나 영상용 야외 환경을 만들 때",
      "모듈식 건물 조각의 규격을 맞출 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"하이트맵으로 산악 지형을 만들고 나무를 배치해 줘\"",
      "\"이 벽 모듈들이 2m 격자에 맞는지 확인해 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-gaussian-splats",
    "name": "blender-gaussian-splats",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-gaussian-splats",
    "category": "블렌더",
    "topic": "모델링",
    "tags": [
      "Blender",
      "모델링"
    ],
    "summary": "PLY·SPZ 형식의 3D 가우시안 스플랫 스캔을 살펴보고 가져옵니다.",
    "description": "점 개수, 불투명도, 회전, 구면 조화 값을 확인하고 일부를 잘라 미리 보거나 걸러 낸 복사본을 만듭니다. 편집은 Blender 5.3이 필요합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "스플랫으로 스캔한 공간을 Blender에서 다룰 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"이 PLY 스플랫 파일의 점 개수와 상태를 확인해 줘\"",
      "\"스캔에서 책상 부분만 잘라서 가져와 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-pbr-materials",
    "name": "blender-pbr-materials",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-pbr-materials",
    "category": "블렌더",
    "topic": "재질·텍스처",
    "tags": [
      "Blender",
      "재질·텍스처"
    ],
    "summary": "PBR 재질을 만들고 텍스처를 연결합니다.",
    "description": "Principled BSDF에 텍스처 맵, ORM, 노멀, 러프니스, 투명, 디스플레이스먼트를 올바른 색 공간으로 연결합니다. 모서리 마모, 때, 녹, 데칼, 트림 시트도 다룹니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "사실적인 금속, 나무, 천 재질이 필요할 때",
      "텍스처 맵을 연결했는데 색이 이상할 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"이 텍스처 폴더로 PBR 재질을 만들어 연결해 줘\"",
      "\"금속 표면에 모서리 마모와 녹을 추가해 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-texture-baking",
    "name": "blender-texture-baking",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-texture-baking",
    "category": "블렌더",
    "topic": "재질·텍스처",
    "tags": [
      "Blender",
      "재질·텍스처"
    ],
    "summary": "노멀 맵, AO, 곡률, 두께, ID, PBR 텍스처 세트를 베이크합니다.",
    "description": "Cycles로 베이크합니다. 하이폴리 스컬프트의 디테일을 로우폴리 메시로 옮기거나 절차적 재질을 내보내기용 텍스처로 굽습니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "하이폴리 디테일을 게임용 모델에 옮길 때",
      "노드 재질을 다른 프로그램에서 쓸 텍스처로 만들 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"하이폴리의 디테일을 로우폴리에 노멀 맵으로 구워 줘\"",
      "\"이 절차적 재질을 2K 텍스처 세트로 베이크해 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-stylized-npr",
    "name": "blender-stylized-npr",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-stylized-npr",
    "category": "블렌더",
    "topic": "재질·텍스처",
    "tags": [
      "Blender",
      "재질·텍스처"
    ],
    "summary": "애니메이션풍, 카툰, 셀 셰이딩을 만듭니다.",
    "description": "툰 밴드, 림 라이트, 잉크 외곽선, 뒤집힌 헐, Line Art, Grease Pencil, 게임용 스타일 렌더링을 다룹니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "만화나 애니메이션 느낌의 렌더가 필요할 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"이 캐릭터에 2단 셀 셰이딩과 외곽선을 적용해 줘\"",
      "\"림 라이트가 들어간 툰 셰이더를 만들어 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-hair-grooming",
    "name": "blender-hair-grooming",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-hair-grooming",
    "category": "블렌더",
    "topic": "재질·텍스처",
    "tags": [
      "Blender",
      "재질·텍스처"
    ],
    "summary": "머리카락, 털, 수염을 표면에 심고 다듬습니다.",
    "description": "두피 마스크, 가이드 커브, 보간된 가닥, 컬, 뭉침, 가닥 재질을 다룹니다. 게임용 헤어 카드와 텍스처 아틀라스도 만듭니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "캐릭터나 동물의 털을 만들 때",
      "게임용으로 가벼운 헤어 카드가 필요할 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"이 캐릭터 머리에 단발 머리카락을 심어 줘\"",
      "\"이 헤어를 게임용 헤어 카드로 바꿔 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-character-rigging",
    "name": "blender-character-rigging",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-character-rigging",
    "category": "블렌더",
    "topic": "리깅·애니메이션",
    "tags": [
      "Blender",
      "리깅·애니메이션"
    ],
    "summary": "아마추어, Rigify 메타리그, 게임용 스켈레톤을 만들고 맞춥니다.",
    "description": "IK/FK, 스키닝, 웨이트 페인팅, 변형 본을 다룹니다. 관절에서 메시가 무너질 때 스트레스 포즈로 확인합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "캐릭터를 움직일 수 있게 뼈대를 넣을 때",
      "팔꿈치나 어깨가 찌그러질 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"이 캐릭터에 Rigify 리그를 맞춰 줘\"",
      "\"어깨를 들 때 메시가 찌그러져. 웨이트를 고쳐 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-animation",
    "name": "blender-animation",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-animation",
    "category": "블렌더",
    "topic": "리깅·애니메이션",
    "tags": [
      "Blender",
      "리깅·애니메이션"
    ],
    "summary": "키프레임, F-커브, 액션 슬롯, NLA 클립으로 애니메이션을 만듭니다.",
    "description": "Mixamo나 BVH 모션 캡처를 리타깃하고, 컨트롤 리그를 게임 스켈레톤으로 베이크하고, 루트 모션을 추출합니다. 걷기 사이클의 튐과 끊김도 점검합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "오브젝트나 캐릭터에 움직임을 줄 때",
      "모션 캡처 데이터를 내 캐릭터에 입힐 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"Mixamo 걷기 동작을 이 캐릭터에 리타깃해 줘\"",
      "\"걷기 사이클에서 발이 튀는 프레임을 찾아 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-facial-shapekeys",
    "name": "blender-facial-shapekeys",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-facial-shapekeys",
    "category": "블렌더",
    "topic": "리깅·애니메이션",
    "tags": [
      "Blender",
      "리깅·애니메이션"
    ],
    "summary": "셰이프 키와 얼굴 리그를 설정합니다.",
    "description": "ARKit 블렌드셰이프, 립싱크 비짐, 좌우 대칭 표정, 보정 모프, 드라이버를 다룹니다. 키가 실제로 메시를 변형하는지도 확인합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "캐릭터 표정과 립싱크를 만들 때",
      "얼굴 추적 앱과 연동할 블렌드셰이프가 필요할 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"ARKit 블렌드셰이프 52개 이름으로 셰이프 키를 만들어 줘\"",
      "\"왼쪽 윙크 표정을 오른쪽에 대칭으로 복사해 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-clothing",
    "name": "blender-clothing",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-clothing",
    "category": "블렌더",
    "topic": "리깅·애니메이션",
    "tags": [
      "Blender",
      "리깅·애니메이션"
    ],
    "summary": "옷이 포즈와 체형 변화에 따라 캐릭터를 따라가게 합니다.",
    "description": "셔츠, 바지, 겹쳐 입은 옷에 스킨 웨이트를 옮기고, 가려진 면을 숨기고, 몸이 옷을 뚫고 나오는지 확인합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "리깅된 캐릭터에 옷을 입힐 때",
      "움직일 때 몸이 옷 밖으로 비칠 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"이 셔츠를 캐릭터 리그에 맞춰 웨이트를 옮겨 줘\"",
      "\"포즈를 바꿀 때 몸이 옷을 뚫는 곳을 찾아 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-lighting-lookdev",
    "name": "blender-lighting-lookdev",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-lighting-lookdev",
    "category": "블렌더",
    "topic": "조명·렌더·카메라",
    "tags": [
      "Blender",
      "조명·렌더·카메라"
    ],
    "summary": "스튜디오 조명, HDRI 환경, 3점 조명, 제품 배경, 턴테이블을 설정합니다.",
    "description": "통제된 조명 아래에서 재질을 판단하거나 완성한 에셋을 보여 줄 때 씁니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "모델을 보기 좋게 보여 줄 조명이 필요할 때",
      "재질이 제대로 나왔는지 확인할 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"이 제품에 3점 조명과 흰 배경을 설정해 줘\"",
      "\"HDRI 조명으로 반복되는 턴테이블을 만들어 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-camera-framing",
    "name": "blender-camera-framing",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-camera-framing",
    "category": "블렌더",
    "topic": "조명·렌더·카메라",
    "tags": [
      "Blender",
      "조명·렌더·카메라"
    ],
    "summary": "카메라를 피사체에 맞추고 샷 구도를 점검합니다.",
    "description": "피사체 잘림, 세이프 영역, 제품 노출 범위, 문구 여백, 세로·직교 레이아웃, 렌즈 시프트, 클리핑을 다룹니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "피사체가 화면 밖으로 잘릴 때",
      "세로 영상이나 광고용 여백이 필요할 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"이 제품이 화면에 꽉 차게 카메라를 맞춰 줘\"",
      "\"애니메이션 전체에서 캐릭터가 화면 밖으로 나가는지 확인해 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-rendering",
    "name": "blender-rendering",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-rendering",
    "category": "블렌더",
    "topic": "조명·렌더·카메라",
    "tags": [
      "Blender",
      "조명·렌더·카메라"
    ],
    "summary": "Cycles, EEVEE, Workbench로 정지 이미지와 애니메이션을 렌더링합니다.",
    "description": "GPU 선택, 디노이즈, 샘플 수, 색 관리, 다중 카메라 작업, EXR 패스, MP4 출력을 다룹니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "최종 이미지를 뽑을 때",
      "렌더가 너무 느리거나 노이즈가 많을 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"이 씬을 Cycles로 4K 렌더링해 줘\"",
      "\"렌더 시간이 너무 길어. 설정을 점검해 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-compositing",
    "name": "blender-compositing",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-compositing",
    "category": "블렌더",
    "topic": "조명·렌더·카메라",
    "tags": [
      "Blender",
      "조명·렌더·카메라"
    ],
    "summary": "컴포지터에서 렌더를 마무리합니다.",
    "description": "배경 이미지를 알파로 합성하고, 노출과 채도를 조정하고, 블룸을 추가합니다. 뷰어와 최종 렌더가 다르게 나올 때 원인을 찾습니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "렌더 후 색과 효과를 다듬을 때",
      "배경 사진 위에 3D를 합성할 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"렌더에 블룸을 넣고 채도를 조금 낮춰 줘\"",
      "\"이 배경 사진 위에 렌더를 합성해 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-video-editing",
    "name": "blender-video-editing",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-video-editing",
    "category": "블렌더",
    "topic": "조명·렌더·카메라",
    "tags": [
      "Blender",
      "조명·렌더·카메라"
    ],
    "summary": "Blender의 비디오 편집기에서 샷, 영상, 음악, 자막을 편집합니다.",
    "description": "렌더한 샷과 영상을 이어 MP4나 이미지 시퀀스로 내보냅니다. VFX 매치무브를 위한 특징점 추적과 카메라 솔브도 다룹니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "렌더한 샷 여러 개를 한 영상으로 묶을 때",
      "실사 영상에 3D를 맞춰 넣을 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"렌더한 샷 3개를 크로스페이드로 이어서 MP4로 만들어 줘\"",
      "\"이 영상의 카메라 움직임을 추적해 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-simulation",
    "name": "blender-simulation",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-simulation",
    "category": "블렌더",
    "topic": "시뮬레이션·효과",
    "tags": [
      "Blender",
      "시뮬레이션·효과"
    ],
    "summary": "천, 리지드 바디, 부드러운 천, 머리카락, 유체, 연기를 시뮬레이션합니다.",
    "description": "핀 고정, 충돌체, 캐시 베이크, 지오메트리 노드 물리를 다루고, 시뮬레이션 결과를 키프레임으로 바꿉니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "천이 자연스럽게 늘어지게 할 때",
      "물체가 떨어지고 부딪히는 장면을 만들 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"테이블 위에 천이 덮이는 시뮬레이션을 만들어 줘\"",
      "\"상자들이 쏟아져 쌓이는 리지드 바디를 설정해 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-weather-fx",
    "name": "blender-weather-fx",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-weather-fx",
    "category": "블렌더",
    "topic": "시뮬레이션·효과",
    "tags": [
      "Blender",
      "시뮬레이션·효과"
    ],
    "summary": "시간대별 하늘 조명과 비, 눈 같은 날씨 효과를 만듭니다.",
    "description": "새벽, 골든아워, 일몰, 별이 뜬 달밤의 하늘을 설정하고 노출과 안개를 맞춥니다. 반복되는 비, 눈, 재, 불씨와 젖은 표면, 웅덩이, 번개도 만듭니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "장면의 시간대와 분위기를 바꿀 때",
      "비나 눈이 내리는 효과가 필요할 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"이 장면을 해 질 녘 조명으로 바꿔 줘\"",
      "\"반복 재생되는 비와 젖은 바닥을 추가해 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-asset-qa",
    "name": "blender-asset-qa",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-asset-qa",
    "category": "블렌더",
    "topic": "게임 에셋·내보내기",
    "tags": [
      "Blender",
      "게임 에셋·내보내기"
    ],
    "summary": "메시의 결함을 점검하고 여러 각도의 확인 이미지를 만듭니다.",
    "description": "z-파이팅, 떠 있는 조각, 뒤집힌 노멀, 구멍, UV 결함, 스킨 웨이트, 누락 텍스처를 찾습니다. 납품 전 검수에 씁니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "에셋을 넘기기 전에 문제를 찾을 때",
      "받은 모델의 품질을 확인할 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"이 모델을 납품 전에 점검해 줘\"",
      "\"뒤집힌 노멀과 구멍이 있는지 확인해 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-game-optimization",
    "name": "blender-game-optimization",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-game-optimization",
    "category": "블렌더",
    "topic": "게임 에셋·내보내기",
    "tags": [
      "Blender",
      "게임 에셋·내보내기"
    ],
    "summary": "게임 에셋의 삼각형 수, 드로 콜, 텍스처 메모리를 줄입니다.",
    "description": "모바일, 웹, VR, 데스크톱 기준 예산을 측정하고 메시를 정리하며 LOD를 만듭니다. 충돌 프록시와 인스턴싱도 계획합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "에셋이 너무 무거워 게임에서 느릴 때",
      "모바일이나 VR 기준에 맞춰야 할 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"이 에셋을 모바일 기준에 맞게 최적화해 줘\"",
      "\"LOD 3단계를 만들어 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "el4cteo-blender-skills--skills-blender-export-pipelines",
    "name": "blender-export-pipelines",
    "repo": "EL4CTEO/blender-skills",
    "branch": "main",
    "path": "skills/blender-export-pipelines",
    "category": "블렌더",
    "topic": "게임 에셋·내보내기",
    "tags": [
      "Blender",
      "게임 에셋·내보내기"
    ],
    "summary": "Unity, Unreal, Roblox, Godot, 웹으로 에셋을 내보냅니다.",
    "description": "FBX, glTF/GLB, USD 형식에서 축, 클립, 스케일을 고릅니다. 내보낸 파일을 다시 가져와 크기, UV, 재질, 스킨, 애니메이션이 유지됐는지 비교합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "게임 엔진으로 모델을 넘길 때",
      "내보낸 뒤 크기나 애니메이션이 깨질 때"
    ],
    "howTo": [
      "Blender 5.2 LTS 또는 5.3과 Python 3.9 이상이 필요합니다.",
      "실행 중인 Blender에 MCP로 연결하거나, 화면 없이(headless) 명령줄로 실행합니다.",
      "`blender-core`를 함께 설치합니다. 코드 실행 방법과 다른 `blender-*` 스킬로 가는 안내가 그 안에 있습니다."
    ],
    "examples": [
      "\"이 캐릭터를 Unity용 FBX로 내보내 줘\"",
      "\"Unreal에서 스케일이 100배로 나와. 원인을 찾아 줘\""
    ],
    "repoStars": 8799
  },
  {
    "id": "ra100-blender-claude-plugin--skills-blender-python-scripting",
    "name": "blender-python-scripting",
    "repo": "ra100/blender-claude-plugin",
    "branch": "master",
    "path": "skills/blender-python-scripting",
    "category": "블렌더",
    "topic": "기본·스크립트",
    "tags": [
      "Blender",
      "기본·스크립트"
    ],
    "summary": "Blender 5.x Python 스크립팅(bpy) 참고 스킬입니다.",
    "description": "커스텀 오퍼레이터, UI 패널, 애드온 개발, 컨텍스트 관리, 핸들러, 타이머, 속성 시스템, 일괄 처리를 다룹니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "bpy로 자동화 스크립트나 애드온을 짤 때",
      "API 이름과 사용법을 정확히 확인해야 할 때"
    ],
    "howTo": [
      "Blender 5.x 기준의 노드 목록과 Python API 참고 자료가 함께 들어 있습니다.",
      "Blender MCP 서버가 연결되어 있으면 그것을 먼저 쓰고, 없으면 bpy 스크립트로 진행합니다."
    ],
    "examples": [
      "\"실행 취소가 되는 커스텀 오퍼레이터를 만들어 줘\"",
      "\"N 패널에 버튼을 추가하는 코드를 작성해 줘\""
    ],
    "repoStars": 36
  },
  {
    "id": "ra100-blender-claude-plugin--skills-blender-geometry-nodes",
    "name": "blender-geometry-nodes",
    "repo": "ra100/blender-claude-plugin",
    "branch": "master",
    "path": "skills/blender-geometry-nodes",
    "category": "블렌더",
    "topic": "모델링",
    "tags": [
      "Blender",
      "모델링"
    ],
    "summary": "Blender 5.x 지오메트리 노드 참고 스킬입니다.",
    "description": "절차적 모델링, 스캐터링, 메시·커브·볼륨 연산, 시뮬레이션·반복 존을 다루고 Python으로 노드 트리를 만드는 방법을 포함합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "노드 이름과 소켓을 정확히 알아야 할 때",
      "Python으로 노드 트리를 자동 생성할 때"
    ],
    "howTo": [
      "Blender 5.x 기준의 노드 목록과 Python API 참고 자료가 함께 들어 있습니다.",
      "Blender MCP 서버가 연결되어 있으면 그것을 먼저 쓰고, 없으면 bpy 스크립트로 진행합니다."
    ],
    "examples": [
      "\"지오메트리 노드로 스캐터 시스템을 만들어 줘\"",
      "\"이 노드 트리를 Python 코드로 만들어 줘\""
    ],
    "repoStars": 36
  },
  {
    "id": "ra100-blender-claude-plugin--skills-blender-modeling-modifiers",
    "name": "blender-modeling-modifiers",
    "repo": "ra100/blender-claude-plugin",
    "branch": "master",
    "path": "skills/blender-modeling-modifiers",
    "category": "블렌더",
    "topic": "모델링",
    "tags": [
      "Blender",
      "모델링"
    ],
    "summary": "Blender 5.x 모디파이어와 bmesh API 참고 스킬입니다.",
    "description": "SubSurf, Boolean, Array, Mirror, Bevel 모디파이어와 bmesh로 메시를 절차적으로 만드는 방법, 메시 편집 오퍼레이터를 다룹니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "스크립트로 모델을 만들거나 수정할 때"
    ],
    "howTo": [
      "Blender 5.x 기준의 노드 목록과 Python API 참고 자료가 함께 들어 있습니다.",
      "Blender MCP 서버가 연결되어 있으면 그것을 먼저 쓰고, 없으면 bpy 스크립트로 진행합니다."
    ],
    "examples": [
      "\"bmesh로 나선 계단을 만드는 스크립트를 짜 줘\"",
      "\"Array와 Mirror 모디파이어로 울타리를 만들어 줘\""
    ],
    "repoStars": 36
  },
  {
    "id": "ra100-blender-claude-plugin--skills-blender-shader-nodes",
    "name": "blender-shader-nodes",
    "repo": "ra100/blender-claude-plugin",
    "branch": "master",
    "path": "skills/blender-shader-nodes",
    "category": "블렌더",
    "topic": "재질·텍스처",
    "tags": [
      "Blender",
      "재질·텍스처"
    ],
    "summary": "Blender 5.x 셰이더 노드 참고 스킬입니다.",
    "description": "PBR 재질, 절차적 텍스처, Principled BSDF, 유리·금속·피부 셰이더, HDRI 조명을 다루고 Python으로 재질 노드 트리를 만드는 방법을 포함합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "재질 노드를 코드로 만들 때",
      "유리나 금속 같은 재질 레시피가 필요할 때"
    ],
    "howTo": [
      "Blender 5.x 기준의 노드 목록과 Python API 참고 자료가 함께 들어 있습니다.",
      "Blender MCP 서버가 연결되어 있으면 그것을 먼저 쓰고, 없으면 bpy 스크립트로 진행합니다."
    ],
    "examples": [
      "\"절차적 대리석 재질을 만들어 줘\"",
      "\"유리 셰이더를 Python으로 구성해 줘\""
    ],
    "repoStars": 36
  },
  {
    "id": "ra100-blender-claude-plugin--skills-blender-animation-rigging",
    "name": "blender-animation-rigging",
    "repo": "ra100/blender-claude-plugin",
    "branch": "master",
    "path": "skills/blender-animation-rigging",
    "category": "블렌더",
    "topic": "리깅·애니메이션",
    "tags": [
      "Blender",
      "리깅·애니메이션"
    ],
    "summary": "Blender 5.x 애니메이션·리깅 참고 스킬입니다.",
    "description": "키프레임, F-커브, 레이어드 액션, 드라이버, 컨스트레인트, 아마추어, IK/FK, 셰이프 키, NLA, 본 컬렉션을 Python으로 다룹니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "애니메이션이나 리그를 스크립트로 만들 때"
    ],
    "howTo": [
      "Blender 5.x 기준의 노드 목록과 Python API 참고 자료가 함께 들어 있습니다.",
      "Blender MCP 서버가 연결되어 있으면 그것을 먼저 쓰고, 없으면 bpy 스크립트로 진행합니다."
    ],
    "examples": [
      "\"이 오브젝트가 위아래로 튀는 키프레임을 스크립트로 넣어 줘\"",
      "\"팔에 IK 컨스트레인트를 설정해 줘\""
    ],
    "repoStars": 36
  },
  {
    "id": "ra100-blender-claude-plugin--skills-blender-scene-rendering",
    "name": "blender-scene-rendering",
    "repo": "ra100/blender-claude-plugin",
    "branch": "master",
    "path": "skills/blender-scene-rendering",
    "category": "블렌더",
    "topic": "조명·렌더·카메라",
    "tags": [
      "Blender",
      "조명·렌더·카메라"
    ],
    "summary": "Blender 5.x 씬 설정과 렌더링 참고 스킬입니다.",
    "description": "렌더 엔진(Cycles/EEVEE), 출력 형식, 가져오기·내보내기(FBX/glTF/OBJ/USD/Alembic), 링크·어펜드, 색 관리, 뷰 레이어를 Python으로 다룹니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "렌더 설정과 파일 입출력을 자동화할 때"
    ],
    "howTo": [
      "Blender 5.x 기준의 노드 목록과 Python API 참고 자료가 함께 들어 있습니다.",
      "Blender MCP 서버가 연결되어 있으면 그것을 먼저 쓰고, 없으면 bpy 스크립트로 진행합니다."
    ],
    "examples": [
      "\"렌더 설정을 Cycles, 128샘플, EXR 출력으로 바꿔 줘\"",
      "\"이 GLB를 가져와서 씬 중앙에 놓아 줘\""
    ],
    "repoStars": 36
  },
  {
    "id": "ra100-blender-claude-plugin--skills-blender-compositing-nodes",
    "name": "blender-compositing-nodes",
    "repo": "ra100/blender-claude-plugin",
    "branch": "master",
    "path": "skills/blender-compositing-nodes",
    "category": "블렌더",
    "topic": "조명·렌더·카메라",
    "tags": [
      "Blender",
      "조명·렌더·카메라"
    ],
    "summary": "Blender 5.x 컴포지터 노드 참고 스킬입니다.",
    "description": "후처리, 색 보정, 디노이즈, 키잉, 글레어, 피사계 심도, 렌더 패스 분리, 다중 레이어 EXR 출력을 다룹니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "렌더 후처리를 노드로 구성할 때"
    ],
    "howTo": [
      "Blender 5.x 기준의 노드 목록과 Python API 참고 자료가 함께 들어 있습니다.",
      "Blender MCP 서버가 연결되어 있으면 그것을 먼저 쓰고, 없으면 bpy 스크립트로 진행합니다."
    ],
    "examples": [
      "\"렌더 패스를 분리해서 다중 레이어 EXR로 저장해 줘\"",
      "\"글레어와 색 보정 노드를 추가해 줘\""
    ],
    "repoStars": 36
  },
  {
    "id": "ra100-blender-claude-plugin--skills-blender-physics-simulation",
    "name": "blender-physics-simulation",
    "repo": "ra100/blender-claude-plugin",
    "branch": "master",
    "path": "skills/blender-physics-simulation",
    "category": "블렌더",
    "topic": "시뮬레이션·효과",
    "tags": [
      "Blender",
      "시뮬레이션·효과"
    ],
    "summary": "Blender 5.x 물리 시뮬레이션 참고 스킬입니다.",
    "description": "리지드 바디, 천, 유체·연기·불(Mantaflow), 소프트 바디, 파티클, 포스 필드, 충돌, 시뮬레이션 베이크와 캐시를 Python으로 다룹니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "시뮬레이션 설정을 스크립트로 만들 때"
    ],
    "howTo": [
      "Blender 5.x 기준의 노드 목록과 Python API 참고 자료가 함께 들어 있습니다.",
      "Blender MCP 서버가 연결되어 있으면 그것을 먼저 쓰고, 없으면 bpy 스크립트로 진행합니다."
    ],
    "examples": [
      "\"Mantaflow로 연기 시뮬레이션을 설정해 줘\"",
      "\"천 시뮬레이션을 베이크하는 스크립트를 짜 줘\""
    ],
    "repoStars": 36
  },
  {
    "id": "kevinbadi-blender-skills--blender-toolkit",
    "name": "blender-toolkit",
    "repo": "kevinbadi/blender-skills",
    "branch": "main",
    "path": "blender-toolkit",
    "category": "블렌더",
    "topic": "기본·스크립트",
    "tags": [
      "Blender",
      "기본·스크립트"
    ],
    "summary": "도형 만들기, 재질 관리, Mixamo 애니메이션 리타깃 같은 Blender 작업을 자동화합니다.",
    "description": "실행 중인 Blender를 실시간으로 조작해 3D 도형을 만들고 재질을 관리하며 Mixamo 애니메이션을 리타깃합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "Blender 기본 조작을 Claude에게 맡길 때"
    ],
    "howTo": [
      "Blender MCP로 실행 중인 Blender에 연결해 사용합니다."
    ],
    "examples": [
      "\"빨간 구와 파란 큐브를 나란히 만들어 줘\"",
      "\"Mixamo 애니메이션을 내 캐릭터에 리타깃해 줘\""
    ],
    "repoStars": 559
  },
  {
    "id": "kevinbadi-blender-skills--image-to-3d",
    "name": "image-to-3d",
    "repo": "kevinbadi/blender-skills",
    "branch": "main",
    "path": "image-to-3d",
    "category": "블렌더",
    "topic": "이미지→3D",
    "tags": [
      "Blender",
      "이미지→3D"
    ],
    "summary": "사진 한 장을 Meshy API로 3D 모델로 바꿔 Blender에 가져옵니다.",
    "description": "이미지를 Meshy API에 보내 3D 모델을 만들고, 결과 GLB를 Blender에 가져와 화면 중앙에 맞춥니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "제품 사진으로 3D 모델이 빨리 필요할 때"
    ],
    "howTo": [
      "Blender MCP로 실행 중인 Blender에 연결해 사용합니다.",
      "Meshy API 키가 필요합니다."
    ],
    "examples": [
      "\"이 신발 사진을 3D 모델로 만들어 Blender에 가져와 줘\"",
      "\"이 이미지를 3D로 바꿔 줘\""
    ],
    "repoStars": 559
  },
  {
    "id": "kevinbadi-blender-skills--multi-image-to-3d",
    "name": "multi-image-to-3d",
    "repo": "kevinbadi/blender-skills",
    "branch": "main",
    "path": "multi-image-to-3d",
    "category": "블렌더",
    "topic": "이미지→3D",
    "tags": [
      "Blender",
      "이미지→3D"
    ],
    "summary": "같은 물체의 사진 1~4장으로 더 정확한 3D 모델을 만듭니다.",
    "description": "여러 각도의 사진을 Meshy API에 보내 정확도가 높은 3D 모델을 만들고 Blender에 가져옵니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "앞, 옆, 뒤 사진이 있어 더 정확한 모델을 원할 때"
    ],
    "howTo": [
      "Blender MCP로 실행 중인 Blender에 연결해 사용합니다.",
      "Meshy API 키가 필요합니다."
    ],
    "examples": [
      "\"이 의자의 앞·옆·뒤 사진으로 3D 모델을 만들어 줘\"",
      "\"사진 3장으로 제품 모델을 만들어 Blender에 넣어 줘\""
    ],
    "repoStars": 559
  },
  {
    "id": "kevinbadi-blender-skills--product-polish",
    "name": "blender-product-polish",
    "repo": "kevinbadi/blender-skills",
    "branch": "main",
    "path": "product-polish",
    "category": "블렌더",
    "topic": "제품 영상",
    "tags": [
      "Blender",
      "제품 영상"
    ],
    "summary": "가져온 3D 모델에 광택 있는 제품 촬영 마감과 스튜디오 조명을 적용합니다.",
    "description": "GLB/GLTF 모델을 가져와 매끈한 제품 샷 느낌의 재질과 조명을 적용합니다. AI로 만든 모델을 보기 좋게 다듬을 때 씁니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "AI로 만든 모델이 밋밋해 보일 때",
      "제품 샷용으로 모델을 다듬을 때"
    ],
    "howTo": [
      "Blender MCP로 실행 중인 Blender에 연결해 사용합니다."
    ],
    "examples": [
      "\"이 GLB 모델을 제품 샷처럼 윤이 나게 만들어 줘\"",
      "\"Meshy로 만든 모델에 스튜디오 조명을 적용해 줘\""
    ],
    "repoStars": 559
  },
  {
    "id": "kevinbadi-blender-skills--turntable",
    "name": "turntable",
    "repo": "kevinbadi/blender-skills",
    "branch": "main",
    "path": "turntable",
    "category": "블렌더",
    "topic": "제품 영상",
    "tags": [
      "Blender",
      "제품 영상"
    ],
    "summary": "제품 주위를 360도 도는 턴테이블 카메라를 만듭니다.",
    "description": "제품을 중심으로 카메라가 한 바퀴 도는 기본 제품 소개 애니메이션을 만듭니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "제품을 모든 각도에서 보여 주는 영상이 필요할 때"
    ],
    "howTo": [
      "Blender MCP로 실행 중인 Blender에 연결해 사용합니다."
    ],
    "examples": [
      "\"이 제품의 턴테이블 영상을 만들어 줘\"",
      "\"5초 동안 한 바퀴 도는 카메라를 설정해 줘\""
    ],
    "repoStars": 559
  },
  {
    "id": "kevinbadi-blender-skills--perfect-loop",
    "name": "perfect-loop",
    "repo": "kevinbadi/blender-skills",
    "branch": "main",
    "path": "perfect-loop",
    "category": "블렌더",
    "topic": "제품 영상",
    "tags": [
      "Blender",
      "제품 영상"
    ],
    "summary": "처음과 끝이 이어지는 360도 반복 턴테이블을 만듭니다.",
    "description": "첫 프레임과 마지막 프레임이 정확히 맞아 끊김 없이 반복 재생되는 턴테이블을 만듭니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "웹사이트나 SNS에서 반복 재생할 영상이 필요할 때"
    ],
    "howTo": [
      "Blender MCP로 실행 중인 Blender에 연결해 사용합니다."
    ],
    "examples": [
      "\"끊김 없이 반복되는 턴테이블 영상을 만들어 줘\"",
      "\"GIF로 쓸 수 있게 완벽한 루프를 만들어 줘\""
    ],
    "repoStars": 559
  },
  {
    "id": "kevinbadi-blender-skills--dynamic-full-loop",
    "name": "dynamic-full-loop",
    "repo": "kevinbadi/blender-skills",
    "branch": "main",
    "path": "dynamic-full-loop",
    "category": "블렌더",
    "topic": "제품 영상",
    "tags": [
      "Blender",
      "제품 영상"
    ],
    "summary": "속도 변화를 준 카메라 루프로 제품의 모든 면을 보여 줍니다.",
    "description": "각 면에서는 천천히, 면 사이는 빠르게 움직이는 카메라 루프입니다. 윗면과 아랫면까지 보여 줍니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "단조로운 회전보다 역동적인 제품 영상이 필요할 때"
    ],
    "howTo": [
      "Blender MCP로 실행 중인 Blender에 연결해 사용합니다."
    ],
    "examples": [
      "\"제품의 모든 면을 속도감 있게 보여 주는 카메라를 만들어 줘\"",
      "\"윗면과 바닥까지 보이는 루프 영상을 만들어 줘\""
    ],
    "repoStars": 559
  },
  {
    "id": "kevinbadi-blender-skills--crane-shot",
    "name": "crane-shot",
    "repo": "kevinbadi/blender-skills",
    "branch": "main",
    "path": "crane-shot",
    "category": "블렌더",
    "topic": "제품 영상",
    "tags": [
      "Blender",
      "제품 영상"
    ],
    "summary": "카메라가 낮은 곳에서 위로 올라가며 제품 전체를 드러냅니다.",
    "description": "받침대 위 제품을 극적으로 공개하는 크레인 샷을 만듭니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "제품을 처음 공개하는 장면이 필요할 때"
    ],
    "howTo": [
      "Blender MCP로 실행 중인 Blender에 연결해 사용합니다."
    ],
    "examples": [
      "\"받침대 위 제품을 크레인 샷으로 보여 줘\"",
      "\"아래에서 위로 올라가는 카메라 움직임을 만들어 줘\""
    ],
    "repoStars": 559
  },
  {
    "id": "kevinbadi-blender-skills--dolly-rotate",
    "name": "dolly-rotate",
    "repo": "kevinbadi/blender-skills",
    "branch": "main",
    "path": "dolly-rotate",
    "category": "블렌더",
    "topic": "제품 영상",
    "tags": [
      "Blender",
      "제품 영상"
    ],
    "summary": "카메라가 앞으로 다가가면서 제품 주위를 돕니다.",
    "description": "직선 줌보다 역동적인 달리와 회전을 합친 카메라 움직임을 만듭니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "단순한 줌보다 움직임이 있는 소개 영상이 필요할 때"
    ],
    "howTo": [
      "Blender MCP로 실행 중인 Blender에 연결해 사용합니다."
    ],
    "examples": [
      "\"제품에 다가가면서 도는 카메라를 만들어 줘\"",
      "\"달리 회전 샷으로 4초 영상을 만들어 줘\""
    ],
    "repoStars": 559
  },
  {
    "id": "kevinbadi-blender-skills--slow-zoom",
    "name": "slow-zoom",
    "repo": "kevinbadi/blender-skills",
    "branch": "main",
    "path": "slow-zoom",
    "category": "블렌더",
    "topic": "제품 영상",
    "tags": [
      "Blender",
      "제품 영상"
    ],
    "summary": "제품의 핵심 부분으로 천천히 다가가는 줌을 만듭니다.",
    "description": "강조할 디테일을 향해 천천히 밀고 들어가는 영화 같은 줌으로 공개 효과를 냅니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "로고나 특정 부위를 강조하고 싶을 때"
    ],
    "howTo": [
      "Blender MCP로 실행 중인 Blender에 연결해 사용합니다."
    ],
    "examples": [
      "\"제품 로고 쪽으로 천천히 줌인해 줘\"",
      "\"버튼 부분을 강조하는 슬로 줌 영상을 만들어 줘\""
    ],
    "repoStars": 559
  },
  {
    "id": "kevinbadi-blender-skills--polyhaven-studio-setup",
    "name": "polyhaven-studio-setup",
    "repo": "kevinbadi/blender-skills",
    "branch": "main",
    "path": "polyhaven-studio-setup",
    "category": "블렌더",
    "topic": "제품 영상",
    "tags": [
      "Blender",
      "제품 영상"
    ],
    "summary": "PolyHaven의 HDRI와 바닥 재질로 제품 촬영 스튜디오를 만듭니다.",
    "description": "PolyHaven의 HDRI 조명과 PBR 바닥 재질로 전문적인 제품 촬영 환경을 구성합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "제품 촬영용 배경과 조명을 빨리 갖출 때"
    ],
    "howTo": [
      "Blender MCP로 실행 중인 Blender에 연결해 사용합니다.",
      "PolyHaven에서 HDRI와 재질을 내려받아 사용합니다."
    ],
    "examples": [
      "\"PolyHaven HDRI로 제품 촬영 스튜디오를 만들어 줘\"",
      "\"쇼룸 같은 장면을 구성해 줘\""
    ],
    "repoStars": 559
  },
  {
    "id": "kevinbadi-blender-skills--polyhaven-scene-builder",
    "name": "polyhaven-scene-builder",
    "repo": "kevinbadi/blender-skills",
    "branch": "main",
    "path": "polyhaven-scene-builder",
    "category": "블렌더",
    "topic": "제품 영상",
    "tags": [
      "Blender",
      "제품 영상"
    ],
    "summary": "PolyHaven 에셋으로 제품 장면 전체를 구성합니다.",
    "description": "HDRI 환경, 텍스처가 입혀진 바닥이나 받침대, 필요하면 3D 모델 소품까지 배치해 제품 장면을 만듭니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "제품만 있고 배경 장면이 없을 때"
    ],
    "howTo": [
      "Blender MCP로 실행 중인 Blender에 연결해 사용합니다.",
      "PolyHaven에서 HDRI와 재질을 내려받아 사용합니다."
    ],
    "examples": [
      "\"이 제품을 나무 받침대 위에 놓은 장면을 만들어 줘\"",
      "\"제품 쇼케이스 장면을 구성해 줘\""
    ],
    "repoStars": 559
  },
  {
    "id": "kevinbadi-blender-skills--polyhaven-hdri-showcase",
    "name": "polyhaven-hdri-showcase",
    "repo": "kevinbadi/blender-skills",
    "branch": "main",
    "path": "polyhaven-hdri-showcase",
    "category": "블렌더",
    "topic": "제품 영상",
    "tags": [
      "Blender",
      "제품 영상"
    ],
    "summary": "같은 제품을 여러 HDRI 환경에서 렌더해 비교 그리드를 만듭니다.",
    "description": "여러 조명 환경에서 제품을 렌더링하고 결과를 한 장의 비교 이미지로 정리합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "어떤 조명이 제품에 어울리는지 비교할 때"
    ],
    "howTo": [
      "Blender MCP로 실행 중인 Blender에 연결해 사용합니다.",
      "PolyHaven에서 HDRI와 재질을 내려받아 사용합니다."
    ],
    "examples": [
      "\"이 제품을 HDRI 4종으로 렌더해서 비교해 줘\"",
      "\"실내와 야외 조명에서 어떻게 보이는지 보여 줘\""
    ],
    "repoStars": 559
  },
  {
    "id": "kevinbadi-blender-skills--polyhaven-material-swap",
    "name": "polyhaven-material-swap",
    "repo": "kevinbadi/blender-skills",
    "branch": "main",
    "path": "polyhaven-material-swap",
    "category": "블렌더",
    "topic": "제품 영상",
    "tags": [
      "Blender",
      "제품 영상"
    ],
    "summary": "제품에 여러 PolyHaven 재질을 바꿔 가며 렌더합니다.",
    "description": "재질을 차례로 적용해 색상과 마감 옵션별 이미지를 만듭니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "제품의 색상이나 마감 옵션을 보여 줄 때"
    ],
    "howTo": [
      "Blender MCP로 실행 중인 Blender에 연결해 사용합니다.",
      "PolyHaven에서 HDRI와 재질을 내려받아 사용합니다."
    ],
    "examples": [
      "\"이 제품을 금속, 나무, 대리석 재질로 각각 렌더해 줘\"",
      "\"마감 옵션 비교 이미지를 만들어 줘\""
    ],
    "repoStars": 559
  },
  {
    "id": "kevinbadi-blender-skills--polyhaven-texture-apply",
    "name": "polyhaven-texture-apply",
    "repo": "kevinbadi/blender-skills",
    "branch": "main",
    "path": "polyhaven-texture-apply",
    "category": "블렌더",
    "topic": "재질·텍스처",
    "tags": [
      "Blender",
      "재질·텍스처"
    ],
    "summary": "PolyHaven의 PBR 텍스처를 오브젝트에 적용합니다.",
    "description": "금속, 나무, 콘크리트, 천 같은 사실적인 PBR 텍스처를 PolyHaven에서 가져와 오브젝트에 입힙니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "오브젝트를 특정 재질처럼 보이게 할 때"
    ],
    "howTo": [
      "Blender MCP로 실행 중인 Blender에 연결해 사용합니다.",
      "PolyHaven에서 HDRI와 재질을 내려받아 사용합니다."
    ],
    "examples": [
      "\"이 테이블에 나무 텍스처를 입혀 줘\"",
      "\"이 바닥을 대리석처럼 보이게 해 줘\""
    ],
    "repoStars": 559
  },
  {
    "id": "kevinbadi-blender-skills--threejs-export",
    "name": "blender-threejs-export",
    "repo": "kevinbadi/blender-skills",
    "branch": "main",
    "path": "threejs-export",
    "category": "블렌더",
    "topic": "게임 에셋·내보내기",
    "tags": [
      "Blender",
      "게임 에셋·내보내기"
    ],
    "summary": "현재 씬을 GLB로 내보내고 Three.js 뷰어 HTML을 만듭니다.",
    "description": "씬을 GLB로 내보낸 뒤 궤도 컨트롤, 조명, 자동 회전이 들어간 Three.js 뷰어 HTML 파일을 생성합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "3D 모델을 웹사이트에서 돌려 볼 수 있게 할 때"
    ],
    "howTo": [
      "Blender MCP로 실행 중인 Blender에 연결해 사용합니다."
    ],
    "examples": [
      "\"이 모델을 웹에서 볼 수 있게 Three.js 뷰어로 내보내 줘\"",
      "\"GLB와 뷰어 HTML을 만들어 줘\""
    ],
    "repoStars": 559
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-blender-director",
    "name": "blender-director",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/blender-director",
    "category": "블렌더",
    "topic": "기본·스크립트",
    "tags": [
      "Blender",
      "기본·스크립트"
    ],
    "summary": "Blender 에셋 작업의 시작점으로, 제작 순서를 계획하고 전문 스킬로 연결합니다.",
    "description": "에셋 작업을 시작할 때, 제작 파이프라인을 계획할 때, 여러 분야를 조율할 때, 참고 사진이나 콘셉트 아트에 맞출 때 씁니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "어떤 순서로 만들어야 할지 모를 때",
      "참고 이미지와 비슷하게 만들고 싶을 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"이 콘셉트 아트와 같은 게임용 소품을 만들자. 계획부터 세워 줘\"",
      "\"캐릭터를 모델링부터 내보내기까지 진행해 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-scene-assembly",
    "name": "scene-assembly",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/scene-assembly",
    "category": "블렌더",
    "topic": "기본·스크립트",
    "tags": [
      "Blender",
      "기본·스크립트"
    ],
    "summary": "컬렉션, 링크, 오버라이드로 큰 씬을 구성합니다.",
    "description": "스트리밍하기 좋은 구조로 씬을 정리하고 세트를 조립합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "에셋이 많은 대형 장면을 구성할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"여러 .blend 파일의 에셋을 링크해서 마을 장면을 조립해 줘\"",
      "\"이 씬을 컬렉션으로 정리해 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-blender-modeler",
    "name": "blender-modeler",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/blender-modeler",
    "category": "블렌더",
    "topic": "모델링",
    "tags": [
      "Blender",
      "모델링"
    ],
    "summary": "Edit Mode, 모디파이어, 컬렉션을 다루는 기본 모델링 스킬입니다.",
    "description": "일반적인 3D 모델링, 블록아웃, 정리, 비파괴 작업, 정밀 모델링, 씬 정리에 씁니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "특정 분야가 아닌 일반 모델링 작업",
      "형태를 빠르게 잡는 블록아웃"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"방 하나를 블록아웃으로 잡아 줘\"",
      "\"이 메시의 지저분한 부분을 정리해 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-hard-surface",
    "name": "hard-surface",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/hard-surface",
    "category": "블렌더",
    "topic": "모델링",
    "tags": [
      "Blender",
      "모델링"
    ],
    "summary": "SF, 산업, 군용, 차량, 무기, 로봇 같은 하드서피스 모델을 만듭니다.",
    "description": "불리언·베벨 작업, 패널 라인, 그리블, 모따기를 다룹니다. 기계적인 소품에 씁니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "기계나 SF 느낌의 소품을 만들 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"패널 라인이 있는 SF 상자를 모델링해 줘\"",
      "\"이 로봇 팔에 그리블 디테일을 추가해 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-prop-artist",
    "name": "prop-artist",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/prop-artist",
    "category": "블렌더",
    "topic": "모델링",
    "tags": [
      "Blender",
      "모델링"
    ],
    "summary": "가구, 도구, 생활용품 같은 일상 소품을 모델링합니다.",
    "description": "하드서피스 스킬이 지나치게 기계적일 때 쓰는, 현실적인 소품용 스킬입니다. 킷배시 부품과 게임용 소품도 다룹니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "장면을 채울 생활 소품이 필요할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"낡은 나무 의자를 모델링해 줘\"",
      "\"주방 소품 세트를 만들어 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-character-artist",
    "name": "character-artist",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/character-artist",
    "category": "블렌더",
    "topic": "모델링",
    "tags": [
      "Blender",
      "모델링"
    ],
    "summary": "인체 해부, 얼굴 토폴로지, 옷, 머리카락을 갖춘 캐릭터를 모델링합니다.",
    "description": "게임 캐릭터, 얼굴 표정, 애니메이션이 가능한 메시를 만들 때 씁니다. 사실적·스타일화 캐릭터를 모두 다룹니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "게임이나 영상용 캐릭터를 만들 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"스타일화된 여성 전사 캐릭터의 기본 메시를 만들어 줘\"",
      "\"표정 애니메이션이 가능한 얼굴 토폴로지로 만들어 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-creature-artist",
    "name": "creature-artist",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/creature-artist",
    "category": "블렌더",
    "topic": "모델링",
    "tags": [
      "Blender",
      "모델링"
    ],
    "summary": "판타지 생물, 외계인, 괴물을 모델링합니다.",
    "description": "해부학적으로 그럴듯하고 움직임이 자연스러운 크리처를 설계합니다. 블록아웃, 근육 흐름, 골격 구조를 다룹니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "사람이 아닌 생물 캐릭터를 만들 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"네 발 달린 용의 블록아웃을 만들어 줘\"",
      "\"이 괴물의 근육 흐름을 다듬어 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-vehicle-artist",
    "name": "vehicle-artist",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/vehicle-artist",
    "category": "블렌더",
    "topic": "모델링",
    "tags": [
      "Blender",
      "모델링"
    ],
    "summary": "자동차, 트럭, 항공기, 배, 메카 같은 탈것을 모델링합니다.",
    "description": "비례와 패널 흐름을 맞추고 게임용 LOD를 고려해 차량 에셋을 만듭니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "탈것 에셋이 필요할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"로우폴리 픽업트럭을 모델링해 줘\"",
      "\"이 자동차의 패널 라인을 정리해 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-environment-artist",
    "name": "environment-artist",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/environment-artist",
    "category": "블렌더",
    "topic": "모델링",
    "tags": [
      "Blender",
      "모델링"
    ],
    "summary": "모듈식 키트, 건물, 지형, 식생으로 환경을 만듭니다.",
    "description": "게임에 최적화된 환경과 공간으로 이야기를 전하는 장면 구성을 다룹니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "게임 레벨이나 배경 환경을 만들 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"중세 마을용 모듈식 건물 키트를 만들어 줘\"",
      "\"이 폐허 장면의 구성을 잡아 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-vegetation-artist",
    "name": "vegetation-artist",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/vegetation-artist",
    "category": "블렌더",
    "topic": "모델링",
    "tags": [
      "Blender",
      "모델링"
    ],
    "summary": "나무, 식물, 풀 카드 같은 식생 에셋을 만듭니다.",
    "description": "캐노피 LOD와 게임용 잎 아틀라스까지 포함해 식생을 제작합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "야외 장면에 나무와 풀이 필요할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"게임용 활엽수 한 그루를 LOD와 함께 만들어 줘\"",
      "\"풀 카드와 잎 아틀라스를 만들어 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-archviz",
    "name": "archviz",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/archviz",
    "category": "블렌더",
    "topic": "모델링",
    "tags": [
      "Blender",
      "모델링"
    ],
    "summary": "실내외 건축 시각화를 만듭니다.",
    "description": "실제 치수, 카메라 구도, PBR 재질을 맞추고 정지 이미지나 애니메이션으로 납품합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "인테리어나 건물 외관 이미지를 만들 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"4x5m 거실을 실제 치수로 만들고 렌더해 줘\"",
      "\"이 평면도대로 건물 외관을 시각화해 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-sculpting",
    "name": "sculpting",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/sculpting",
    "category": "블렌더",
    "topic": "모델링",
    "tags": [
      "Blender",
      "모델링"
    ],
    "summary": "유기적·하드서피스 디테일을 스컬프팅합니다.",
    "description": "Dyntopo, 멀티레졸루션, 브러시, 알파를 써서 주름과 손상 같은 세밀한 표면 디테일을 넣습니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "리토폴로지 전에 고해상도 디테일이 필요할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"이 갑옷에 긁힌 자국과 찌그러짐을 스컬프팅해 줘\"",
      "\"얼굴에 주름 디테일을 추가해 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-retopology",
    "name": "retopology",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/retopology",
    "category": "블렌더",
    "topic": "모델링",
    "tags": [
      "Blender",
      "모델링"
    ],
    "summary": "애니메이션이 가능한 쿼드 위주의 로우폴리 메시로 리토폴로지합니다.",
    "description": "엣지 루프와 폴리곤 흐름을 맞춥니다. 스컬프팅이나 하이폴리 모델링 뒤, 리깅 전에 씁니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "스컬프트한 모델을 움직일 수 있는 메시로 바꿀 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"이 스컬프트를 애니메이션용으로 리토폴로지해 줘\"",
      "\"관절 부위에 엣지 루프를 추가해 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-procedural-modeling",
    "name": "procedural-modeling",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/procedural-modeling",
    "category": "블렌더",
    "topic": "모델링",
    "tags": [
      "Blender",
      "모델링"
    ],
    "summary": "바위, 건물, 식생, 도로, 지형, 배관을 절차적으로 만듭니다.",
    "description": "지오메트리 노드와 모디파이어 기반 작업으로 절차적 에셋을 만듭니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "비슷한 에셋을 여러 변형으로 찍어 내야 할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"무작위 모양의 바위 생성기를 만들어 줘\"",
      "\"곡선을 따라 배관이 생기게 해 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-geometry-nodes",
    "name": "geometry-nodes",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/geometry-nodes",
    "category": "블렌더",
    "topic": "모델링",
    "tags": [
      "Blender",
      "모델링"
    ],
    "summary": "지오메트리 노드로 절차적 모델과 스캐터 시스템을 만듭니다.",
    "description": "식생, 건물, 배관, 케이블, 재사용 가능한 노드 그룹을 만듭니다. 절차적 에셋 생성과 인스턴싱에 씁니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "오브젝트를 대량으로 배치할 때",
      "재사용할 노드 그룹이 필요할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"지형 위에 풀과 꽃을 뿌리는 스캐터를 만들어 줘\"",
      "\"두 점 사이에 늘어지는 케이블 노드를 만들어 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-set-dressing",
    "name": "set-dressing",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/set-dressing",
    "category": "블렌더",
    "topic": "모델링",
    "tags": [
      "Blender",
      "모델링"
    ],
    "summary": "소품을 배치해 공간에 이야기를 입힙니다.",
    "description": "소품 밀도, 이야기가 보이는 묶음, 가독성 규칙에 따라 실내외 장면을 꾸밉니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "빈 장면을 사람이 산 흔적이 있게 채울 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"이 방을 누군가 급히 떠난 것처럼 꾸며 줘\"",
      "\"책상 위에 소품을 자연스럽게 배치해 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-uv-workflow",
    "name": "uv-workflow",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/uv-workflow",
    "category": "블렌더",
    "topic": "재질·텍스처",
    "tags": [
      "Blender",
      "재질·텍스처"
    ],
    "summary": "UV 이음새, 패킹, 텍셀 밀도, UDIM, 라이트맵 UV를 다룹니다.",
    "description": "텍스처 작업과 엔진 내보내기를 위해 메시의 UV를 준비합니다. 모듈식 UV 레이아웃도 다룹니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "텍스처를 입히기 전에 UV를 펼칠 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"이 모델의 UV를 이음새가 덜 보이게 펼쳐 줘\"",
      "\"라이트맵용 두 번째 UV를 만들어 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-materials",
    "name": "materials",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/materials",
    "category": "블렌더",
    "topic": "재질·텍스처",
    "tags": [
      "Blender",
      "재질·텍스처"
    ],
    "summary": "PBR과 스타일화 재질을 만듭니다.",
    "description": "금속, 나무, 콘크리트, 천, 유리, 먼지, 녹, 절차적 셰이더를 만듭니다. 룩 개발과 재질 재사용에 씁니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "오브젝트에 어울리는 재질이 필요할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"녹슨 철판 재질을 만들어 줘\"",
      "\"이 컵에 반투명 유리 재질을 적용해 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-texture-workflow",
    "name": "texture-workflow",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/texture-workflow",
    "category": "블렌더",
    "topic": "재질·텍스처",
    "tags": [
      "Blender",
      "재질·텍스처"
    ],
    "summary": "아틀라스, 맵 베이킹, 데칼, 텍스처 메모리 최적화를 다룹니다.",
    "description": "AO·곡률·노멀·러프니스 맵을 굽고 게임용 텍스처 파이프라인을 구성합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "게임용 텍스처 세트를 만들 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"이 소품들의 텍스처를 아틀라스 하나로 합쳐 줘\"",
      "\"AO와 노멀 맵을 베이크해 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-hair-groom",
    "name": "hair-groom",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/hair-groom",
    "category": "블렌더",
    "topic": "재질·텍스처",
    "tags": [
      "Blender",
      "재질·텍스처"
    ],
    "summary": "커브, 파티클 헤어, 지오메트리 노드, 헤어 카드로 머리카락과 털을 만듭니다.",
    "description": "캐릭터와 크리처의 털, 실시간용 헤어 카드를 제작합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "캐릭터 머리카락이나 동물 털을 만들 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"이 늑대에 털을 입혀 줘\"",
      "\"게임용 헤어 카드로 포니테일을 만들어 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-lookdev",
    "name": "lookdev",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/lookdev",
    "category": "블렌더",
    "topic": "재질·텍스처",
    "tags": [
      "Blender",
      "재질·텍스처"
    ],
    "summary": "재질, 조명, 카메라를 함께 조정하며 셰이딩이 맞을 때까지 반복합니다.",
    "description": "스크린샷을 비교해 가며 에셋의 셰이딩이 올바르게 읽히는지 확인하는 룩 개발 절차입니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "재질이 조명 아래에서 의도대로 보이는지 확인할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"이 에셋을 참고 이미지와 비슷해질 때까지 룩 개발해 줘\"",
      "\"재질이 너무 플라스틱 같아 보여. 조정해 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-rigging",
    "name": "rigging",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/rigging",
    "category": "블렌더",
    "topic": "리깅·애니메이션",
    "tags": [
      "Blender",
      "리깅·애니메이션"
    ],
    "summary": "아마추어, IK/FK, 컨스트레인트, 웨이트 페인팅으로 리그를 만듭니다.",
    "description": "기계 리그, 얼굴 리그, 드라이버까지 다룹니다. 변형되는 에셋을 애니메이션하기 전에 씁니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "모델을 움직일 수 있게 만들 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"이 로봇 팔에 기계식 리그를 만들어 줘\"",
      "\"캐릭터 다리에 IK를 설정해 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-animation",
    "name": "animation",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/animation",
    "category": "블렌더",
    "topic": "리깅·애니메이션",
    "tags": [
      "Blender",
      "리깅·애니메이션"
    ],
    "summary": "걷기·달리기·대기 사이클, 전투, 기계, 카메라 애니메이션을 만듭니다.",
    "description": "컨스트레인트, 그래프 에디터, NLA 작업으로 게임용 애니메이션을 제작합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "게임 캐릭터의 동작이 필요할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"이 캐릭터의 걷기 사이클을 만들어 줘\"",
      "\"문이 열리는 기계 애니메이션을 만들어 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-lighting",
    "name": "lighting",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/lighting",
    "category": "블렌더",
    "topic": "조명·렌더·카메라",
    "tags": [
      "Blender",
      "조명·렌더·카메라"
    ],
    "summary": "3점 조명, HDRI, 볼류메트릭, 림 라이트로 분위기를 만듭니다.",
    "description": "영화와 게임용 조명, 공포 조명까지 다룹니다. 룩 개발과 장면 분위기 설정에 씁니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "장면의 분위기를 조명으로 잡을 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"이 복도를 으스스한 분위기로 조명해 줘\"",
      "\"캐릭터에 림 라이트를 추가해 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-camera-cinematography",
    "name": "camera-cinematography",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/camera-cinematography",
    "category": "블렌더",
    "topic": "조명·렌더·카메라",
    "tags": [
      "Blender",
      "조명·렌더·카메라"
    ],
    "summary": "구도, 렌즈, 카메라 애니메이션 같은 영화적 카메라 작업을 합니다.",
    "description": "기본 렌더 설정을 넘어 프레이밍, 구성, 샷 언어를 다룹니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "장면을 영화처럼 보이게 찍고 싶을 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"이 장면을 로우 앵글 광각으로 잡아 줘\"",
      "\"캐릭터를 따라가는 트래킹 샷을 만들어 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-rendering",
    "name": "rendering",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/rendering",
    "category": "블렌더",
    "topic": "조명·렌더·카메라",
    "tags": [
      "Blender",
      "조명·렌더·카메라"
    ],
    "summary": "Cycles와 Eevee로 렌더링합니다.",
    "description": "샘플링, 디노이즈, 카메라 설정, 렌더 패스, 색 관리, 렌더 최적화를 다룹니다. 최종 출력과 룩 확인에 씁니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "최종 이미지를 뽑을 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"이 장면을 Cycles로 렌더링해 줘\"",
      "\"렌더 노이즈를 줄여 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-compositing",
    "name": "compositing",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/compositing",
    "category": "블렌더",
    "topic": "조명·렌더·카메라",
    "tags": [
      "Blender",
      "조명·렌더·카메라"
    ],
    "summary": "컴포지터에서 렌더 패스를 합치고 색을 보정합니다.",
    "description": "뷰티 스택, 렌더 패스, 색 보정, 글레어, 납품용 출력을 다룹니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "렌더 결과를 후처리할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"렌더에 글레어와 색 보정을 넣어 줘\"",
      "\"렌더 패스를 합쳐 최종 이미지를 만들어 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-cloth-sim",
    "name": "cloth-sim",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/cloth-sim",
    "category": "블렌더",
    "topic": "시뮬레이션·효과",
    "tags": [
      "Blender",
      "시뮬레이션·효과"
    ],
    "summary": "옷 블록아웃과 천 시뮬레이션을 만들고 결과를 굽습니다.",
    "description": "핀 그룹을 설정하고 시뮬레이션 결과를 셰이프 키나 캐시로 베이크합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "캐릭터 옷이나 천 소품을 자연스럽게 만들 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"캐릭터에 망토를 입히고 시뮬레이션해 줘\"",
      "\"천 시뮬레이션 결과를 셰이프 키로 구워 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-physics-sim",
    "name": "physics-sim",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/physics-sim",
    "category": "블렌더",
    "topic": "시뮬레이션·효과",
    "tags": [
      "Blender",
      "시뮬레이션·효과"
    ],
    "summary": "리지드 바디, 소프트 바디, 파괴 효과를 설정합니다.",
    "description": "컨스트레인트, 셀 프랙처 파편, 베이크된 캐시를 다룹니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "물체가 부서지거나 무너지는 장면이 필요할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"벽이 무너지는 파괴 시뮬레이션을 만들어 줘\"",
      "\"공이 떨어져 튀는 리지드 바디를 설정해 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-vfx-fx",
    "name": "vfx-fx",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/vfx-fx",
    "category": "블렌더",
    "topic": "시뮬레이션·효과",
    "tags": [
      "Blender",
      "시뮬레이션·효과"
    ],
    "summary": "연기, 불, 파티클, 궤적 같은 VFX를 만듭니다.",
    "description": "영화와 게임용 효과를 지오메트리 노드 FX 설정까지 포함해 만듭니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "장면에 불이나 연기 효과가 필요할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"모닥불 효과를 만들어 줘\"",
      "\"검을 휘두를 때 남는 궤적 효과를 만들어 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-asset-optimization",
    "name": "asset-optimization",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/asset-optimization",
    "category": "블렌더",
    "topic": "게임 에셋·내보내기",
    "tags": [
      "Blender",
      "게임 에셋·내보내기"
    ],
    "summary": "에셋의 폴리곤 수, 토폴로지, UV, 재질 수, 이름을 검증하고 최적화합니다.",
    "description": "게임에서 쓸 수 있는 성능이 나오는지 확인합니다. 제작 에셋을 내보내기 전에 씁니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "에셋을 내보내기 전에 점검할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"이 에셋이 게임용 기준에 맞는지 검증해 줘\"",
      "\"재질 수를 줄여 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-lod-pipeline",
    "name": "lod-pipeline",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/lod-pipeline",
    "category": "블렌더",
    "topic": "게임 에셋·내보내기",
    "tags": [
      "Blender",
      "게임 에셋·내보내기"
    ],
    "summary": "게임 메시의 LOD를 만들고 이름과 화면 크기 기준을 맞춥니다.",
    "description": "LOD 생성, 이름 규칙, 화면 크기 목표, 검증을 전담합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "멀리서 볼 때 가벼운 모델이 필요할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"이 건물의 LOD0~LOD3을 만들어 줘\"",
      "\"LOD 이름을 Unreal 규칙에 맞춰 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-collision-proxy",
    "name": "collision-proxy",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/collision-proxy",
    "category": "블렌더",
    "topic": "게임 에셋·내보내기",
    "tags": [
      "Blender",
      "게임 에셋·내보내기"
    ],
    "summary": "게임용 충돌 프록시 메시를 만듭니다.",
    "description": "UCX/UHX 이름 규칙, 컨벡스 헐, 캡슐, 단순한 충돌 메시를 만듭니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "게임 엔진에서 쓸 충돌 메시가 필요할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"이 바위에 UCX 충돌 메시를 만들어 줘\"",
      "\"캐릭터용 캡슐 콜라이더를 만들어 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-export-pipeline",
    "name": "export-pipeline",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/export-pipeline",
    "category": "블렌더",
    "topic": "게임 에셋·내보내기",
    "tags": [
      "Blender",
      "게임 에셋·내보내기"
    ],
    "summary": "FBX, GLTF, OBJ, USD, Alembic으로 내보내고 결과를 검증합니다.",
    "description": "스케일, 피벗, 회전, 노멀, 재질, 애니메이션, 충돌이 제대로 나갔는지 확인합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "다른 프로그램으로 에셋을 넘길 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"이 에셋을 FBX로 내보내고 스케일을 확인해 줘\"",
      "\"애니메이션을 포함해 GLTF로 내보내 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-unity-export",
    "name": "unity-export",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/unity-export",
    "category": "블렌더",
    "topic": "게임 에셋·내보내기",
    "tags": [
      "Blender",
      "게임 에셋·내보내기"
    ],
    "summary": "Unity에 맞춰 Blender 에셋을 내보냅니다.",
    "description": "스케일, 축, 재질, 휴머노이드·제네릭 리그, LOD, 충돌 가져오기를 Unity 기준으로 맞춥니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "Unity 프로젝트에 넣을 에셋을 준비할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"이 캐릭터를 Unity 휴머노이드 리그에 맞게 내보내 줘\"",
      "\"Unity에서 축이 돌아가. 내보내기 설정을 고쳐 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-unreal-export",
    "name": "unreal-export",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/unreal-export",
    "category": "블렌더",
    "topic": "게임 에셋·내보내기",
    "tags": [
      "Blender",
      "게임 에셋·내보내기"
    ],
    "summary": "Unreal Engine에 맞춰 Blender 에셋을 내보냅니다.",
    "description": "FBX 스케일, LOD, UCX 충돌, 소켓, 재질, 스켈레탈 메시 작업을 Unreal 기준으로 맞춥니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "Unreal 프로젝트에 넣을 에셋을 준비할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"이 무기를 소켓과 함께 Unreal용으로 내보내 줘\"",
      "\"UCX 충돌을 포함해 FBX로 내보내 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-godot-export",
    "name": "godot-export",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/godot-export",
    "category": "블렌더",
    "topic": "게임 에셋·내보내기",
    "tags": [
      "Blender",
      "게임 에셋·내보내기"
    ],
    "summary": "Godot에 맞춰 GLTF/GLB로 내보냅니다.",
    "description": "스케일, 재질, 애니메이션 클립, 충돌 모양을 Godot 기준으로 맞춥니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "Godot 프로젝트에 넣을 에셋을 준비할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"이 모델을 Godot용 GLB로 내보내 줘\"",
      "\"애니메이션 클립을 나눠서 내보내 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-qa-review",
    "name": "qa-review",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/qa-review",
    "category": "블렌더",
    "topic": "게임 에셋·내보내기",
    "tags": [
      "Blender",
      "게임 에셋·내보내기"
    ],
    "summary": "뷰포트 스크린샷과 체크리스트로 에셋을 검수합니다.",
    "description": "검증 체크리스트와 이름 점검을 거쳐 출시 가능 여부를 판정합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "에셋이 완성됐는지 마지막으로 확인할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"이 에셋을 검수하고 출시해도 되는지 판정해 줘\"",
      "\"이름 규칙 위반을 찾아 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-meshy-3d",
    "name": "meshy-3d",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/meshy-3d",
    "category": "블렌더",
    "topic": "이미지→3D",
    "tags": [
      "Blender",
      "이미지→3D"
    ],
    "summary": "Meshy로 텍스트나 이미지에서 3D 에셋을 만들고 Blender에 가져옵니다.",
    "description": "텍스트→3D, 이미지→3D, 다중 이미지→3D, 기존 모델의 텍스처 다시 입히기를 Meshy로 진행합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "모델링 없이 빠르게 에셋 초안이 필요할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"Meshy로 나무 보물 상자를 만들어 줘\"",
      "\"이 모델의 텍스처를 Meshy로 다시 입혀 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-realistic-style",
    "name": "realistic-style",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/realistic-style",
    "category": "블렌더",
    "topic": "아트 스타일",
    "tags": [
      "Blender",
      "아트 스타일"
    ],
    "summary": "사실적인 AAA 게임·영상용 아트 방향을 잡습니다.",
    "description": "포토그래메트리 정리, 실제 치수, 하이폴리 작업, 정확한 PBR, 스캔 최적화를 다룹니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "실사에 가까운 결과가 필요할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"이 소품을 실사 느낌으로 만들어 줘\"",
      "\"스캔 모델을 정리해서 사실적으로 렌더해 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-stylized-style",
    "name": "stylized-style",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/stylized-style",
    "category": "블렌더",
    "topic": "아트 스타일",
    "tags": [
      "Blender",
      "아트 스타일"
    ],
    "summary": "스타일화된 아트 방향을 잡습니다.",
    "description": "형태 언어, 과장, 색 조화, NPR 렌더링, 핸드페인티드 에셋 작업을 다룹니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "사실적이지 않은 게임·애니메이션 스타일이 필요할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"이 집을 과장된 스타일화 형태로 만들어 줘\"",
      "\"핸드페인티드 느낌으로 텍스처를 입혀 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-anime-style",
    "name": "anime-style",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/anime-style",
    "category": "블렌더",
    "topic": "아트 스타일",
    "tags": [
      "Blender",
      "아트 스타일"
    ],
    "summary": "애니메이션·셀 셰이딩 아트 방향을 잡습니다.",
    "description": "뚜렷한 색 경계, 툰 셰이더, 깔끔한 실루엣, 애니메이션 비례를 적용합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "애니메이션풍 캐릭터나 장면이 필요할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"이 캐릭터를 애니메이션 스타일로 셰이딩해 줘\"",
      "\"애니메이션 비례로 얼굴을 조정해 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-lowpoly-style",
    "name": "lowpoly-style",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/lowpoly-style",
    "category": "블렌더",
    "topic": "아트 스타일",
    "tags": [
      "Blender",
      "아트 스타일"
    ],
    "summary": "PS1/PS2 시대풍 로우폴리 아트 방향을 잡습니다.",
    "description": "읽기 쉬운 실루엣, 최소한의 폴리곤, 단순한 재질로 분위기를 냅니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "레트로 로우폴리 게임 에셋이 필요할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"이 캐릭터를 PS1 스타일 로우폴리로 만들어 줘\"",
      "\"300 폴리곤 이하로 나무를 만들어 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-voxel-style",
    "name": "voxel-style",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/voxel-style",
    "category": "블렌더",
    "topic": "아트 스타일",
    "tags": [
      "Blender",
      "아트 스타일"
    ],
    "summary": "복셀·블록 스타일 아트 방향을 잡습니다.",
    "description": "블록 격자 모델링, 제한된 팔레트, 청크에 맞는 에셋 규칙을 적용합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "블록으로 이루어진 세계의 에셋이 필요할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"복셀 스타일 집을 만들어 줘\"",
      "\"16색 팔레트로 복셀 캐릭터를 만들어 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-isometric-style",
    "name": "isometric-style",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/isometric-style",
    "category": "블렌더",
    "topic": "아트 스타일",
    "tags": [
      "Blender",
      "아트 스타일"
    ],
    "summary": "아이소메트릭·전략 게임용 아트 방향을 잡습니다.",
    "description": "디오라마 구도, 정확한 아이소메트릭 카메라, 읽기 쉬운 실루엣, 타일 에셋 규칙을 적용합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "아이소메트릭 시점의 게임 에셋이 필요할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"아이소메트릭 카메라로 마을 디오라마를 렌더해 줘\"",
      "\"타일 규격에 맞는 건물 에셋을 만들어 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-horror-style",
    "name": "horror-style",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/horror-style",
    "category": "블렌더",
    "topic": "아트 스타일",
    "tags": [
      "Blender",
      "아트 스타일"
    ],
    "summary": "심리 공포 분위기의 아트 방향을 잡습니다.",
    "description": "사일런트 힐, 바이오하자드 같은 작품에서 영감을 받은 황량한 산업 환경과 분위기를 만듭니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "공포 게임의 환경과 분위기를 만들 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"이 병원 복도를 심리 공포 분위기로 만들어 줘\"",
      "\"버려진 공장 장면의 분위기를 잡아 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "arjun988-blender-skills--.claude-skills-psx-horror-style",
    "name": "psx-horror-style",
    "repo": "arjun988/blender-skills",
    "branch": "main",
    "path": ".claude/skills/psx-horror-style",
    "category": "블렌더",
    "topic": "아트 스타일",
    "tags": [
      "Blender",
      "아트 스타일"
    ],
    "summary": "PS1 시대풍 공포 아트 방향을 잡습니다.",
    "description": "로우폴리, 아핀 텍스처, 제한된 색 깊이, 안개, 심리 공포 연출을 조합합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "레트로 공포 게임 에셋이 필요할 때"
    ],
    "howTo": [
      "BlenderMCP 애드온으로 실행 중인 Blender에 연결해 사용합니다.",
      "작업을 시작할 때 `blender-director`를 먼저 쓰면 필요한 전문 스킬로 이어 줍니다."
    ],
    "examples": [
      "\"PS1 공포 게임 느낌의 집 내부를 만들어 줘\"",
      "\"안개와 저해상도 텍스처로 분위기를 내 줘\""
    ],
    "repoStars": 10620
  },
  {
    "id": "composio-community-opencode-skills--skills-blender-python-integration",
    "name": "blender-python-integration",
    "repo": "composio-community/opencode-skills",
    "branch": "master",
    "path": "skills/blender-python-integration",
    "category": "블렌더",
    "topic": "기본·스크립트",
    "tags": [
      "Blender",
      "기본·스크립트"
    ],
    "summary": "Claude로 Blender Python 스크립트를 만들어 3D 작업을 자동화하는 워크플로입니다.",
    "description": "절차적 장면, 애니메이션, 에셋을 Blender 안에서 스크립트로 만드는 순서를 안내합니다. Blender 경험이 적어도 따라갈 수 있게 구성되어 있습니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "Blender를 잘 몰라도 스크립트로 장면을 만들고 싶을 때"
    ],
    "howTo": [
      "작업 순서를 안내하는 워크플로 문서입니다. Claude가 Blender Python 스크립트를 작성해 주면 Blender에서 실행합니다."
    ],
    "examples": [
      "\"Blender에서 실행할 도시 생성 스크립트를 만들어 줘\"",
      "\"구 100개가 물결치는 애니메이션 스크립트를 짜 줘\""
    ],
    "repoStars": 23
  },
  {
    "id": "composio-community-opencode-skills--skills-blender-geometry-nodes",
    "name": "blender-geometry-nodes",
    "repo": "composio-community/opencode-skills",
    "branch": "master",
    "path": "skills/blender-geometry-nodes",
    "category": "블렌더",
    "topic": "모델링",
    "tags": [
      "Blender",
      "모델링"
    ],
    "summary": "지오메트리 노드로 절차적 시스템을 만드는 워크플로입니다.",
    "description": "절차적 재질, 노드 기반 모델링, 비파괴 생성 기법을 단계별로 안내합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "지오메트리 노드를 처음 써 볼 때"
    ],
    "howTo": [
      "작업 순서를 안내하는 워크플로 문서입니다. Claude가 Blender Python 스크립트를 작성해 주면 Blender에서 실행합니다."
    ],
    "examples": [
      "\"지오메트리 노드로 절차적 건물을 만드는 과정을 안내해 줘\"",
      "\"노드 기반으로 타일 바닥을 만들어 줘\""
    ],
    "repoStars": 23
  },
  {
    "id": "composio-community-opencode-skills--skills-blender-hard-surface-modeling",
    "name": "blender-hard-surface-modeling",
    "repo": "composio-community/opencode-skills",
    "branch": "master",
    "path": "skills/blender-hard-surface-modeling",
    "category": "블렌더",
    "topic": "모델링",
    "tags": [
      "Blender",
      "모델링"
    ],
    "summary": "정밀한 하드서피스 모델을 만드는 워크플로입니다.",
    "description": "깨끗한 토폴로지, 서브디비전 작업, 베벨 시스템 같은 제작용 모델링 기법을 안내합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "하드서피스 모델링 순서를 익히고 싶을 때"
    ],
    "howTo": [
      "작업 순서를 안내하는 워크플로 문서입니다. Claude가 Blender Python 스크립트를 작성해 주면 Blender에서 실행합니다."
    ],
    "examples": [
      "\"하드서피스로 헤드폰을 만드는 순서를 안내해 줘\"",
      "\"서브디비전에 맞는 토폴로지로 다시 잡아 줘\""
    ],
    "repoStars": 23
  },
  {
    "id": "composio-community-opencode-skills--skills-blender-rigging-animation",
    "name": "blender-rigging-animation",
    "repo": "composio-community/opencode-skills",
    "branch": "master",
    "path": "skills/blender-rigging-animation",
    "category": "블렌더",
    "topic": "리깅·애니메이션",
    "tags": [
      "Blender",
      "리깅·애니메이션"
    ],
    "summary": "캐릭터 리깅부터 간단한 애니메이션 렌더까지 이어지는 워크플로입니다.",
    "description": "Blender 설정, 캐릭터 리깅, 간단한 애니메이션 제작, 렌더된 결과물까지 한 번에 안내합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "리깅과 애니메이션을 처음부터 끝까지 한 번 해 볼 때"
    ],
    "howTo": [
      "작업 순서를 안내하는 워크플로 문서입니다. Claude가 Blender Python 스크립트를 작성해 주면 Blender에서 실행합니다."
    ],
    "examples": [
      "\"이 캐릭터를 리깅하고 손 흔드는 애니메이션을 만들어 줘\"",
      "\"리깅부터 렌더까지 단계별로 진행해 줘\""
    ],
    "repoStars": 23
  },
  {
    "id": "cbevss-claude-blender-python--root",
    "name": "blender-python",
    "repo": "cbevss/claude-blender-python",
    "branch": "main",
    "path": "",
    "category": "블렌더",
    "topic": "기본·스크립트",
    "tags": [
      "Blender",
      "기본·스크립트"
    ],
    "summary": "화면 없이 실행하는 Blender bpy 자동화 스크립트를 작성하고 고칩니다.",
    "description": "data API와 오퍼레이터의 선택, temp_override, depsgraph, 드라이버, 핸들러, 로그와 종료 코드가 있는 일괄 작업, 4.x→5.x 포팅을 다룹니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "UI에서는 되는데 명령줄에서는 실패하는 스크립트를 고칠 때",
      "Blender를 올린 뒤 스크립트가 AttributeError를 낼 때"
    ],
    "howTo": [
      "오류가 나도 종료 코드 0으로 끝나는 문제를 막아, 실패하면 실패로 보고하는 스크립트를 만듭니다.",
      "Cycles 셰이더나 렌더 설정 자체는 다루지 않습니다."
    ],
    "examples": [
      "\"이 스크립트가 headless에서 poll() 오류가 나. 고쳐 줘\"",
      "\"4.2용 스크립트를 5.x에서 돌아가게 포팅해 줘\""
    ],
    "repoStars": 0
  },
  {
    "id": "levybytes-ai-skill-blender--root",
    "name": "blender",
    "repo": "LevyBytes/AI-SKILL-blender",
    "branch": "main",
    "path": "",
    "category": "블렌더",
    "topic": "기본·스크립트",
    "tags": [
      "Blender",
      "기본·스크립트"
    ],
    "summary": "Blender 5.1 매뉴얼과 bpy Python API 참고 자료를 담은 스킬입니다.",
    "description": ".blend 파일, bpy 스크립팅, 오퍼레이터, 애드온, 애니메이션, 리깅, 모델링, 노드, 재질, UV, 렌더링, 컴포지팅, 비디오 편집 전반의 참고 문서로 연결합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "Blender 기능이나 API를 정확한 문서에 근거해 답해야 할 때"
    ],
    "howTo": [
      "작업 종류에 맞는 참고 문서를 골라 여는 안내 역할을 합니다.",
      "Blender가 아닌 다른 3D 프로그램이나 일반 Python에는 쓰지 않습니다."
    ],
    "examples": [
      "\"Blender 5.1에서 액션 슬롯을 스크립트로 다루는 방법을 알려 줘\"",
      "\"이 오퍼레이터의 인자를 문서에서 확인해 줘\""
    ],
    "repoStars": 9
  },
  {
    "id": "thanhdongnguyen-blender-skill--blender-cli",
    "name": "blender-cli",
    "repo": "thanhdongnguyen/Blender-Skill",
    "branch": "main",
    "path": "blender-cli",
    "category": "블렌더",
    "topic": "기본·스크립트",
    "tags": [
      "Blender",
      "기본·스크립트"
    ],
    "summary": "기능 목록과 오프라인 API 자료에 근거해 Blender CLI 작업을 구현합니다.",
    "description": "함께 들어 있는 기능 카탈로그에서 먼저 가능한 작업을 찾고, 오프라인 Python API 자료로 확인한 뒤 구현합니다. 모델의 기억에만 의존한 Blender 정보는 쓰지 않습니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "명령줄로 Blender 작업을 자동화할 때",
      "API를 추측하지 않고 근거를 확인해 구현하고 싶을 때"
    ],
    "howTo": [
      "저장소 안의 `blender-cli` 폴더가 스킬입니다."
    ],
    "examples": [
      "\"명령줄로 이 .blend를 렌더하는 작업을 구현해 줘\"",
      "\"이 작업이 Blender CLI로 가능한지 카탈로그에서 확인해 줘\""
    ],
    "repoStars": 12
  },
  {
    "id": "jithinolickal-blender--skills-blender",
    "name": "blender",
    "repo": "jithinolickal/blender",
    "branch": "main",
    "path": "skills/blender",
    "category": "블렌더",
    "topic": "모델링",
    "tags": [
      "Blender",
      "모델링"
    ],
    "summary": "MCP로 Blender에서 3D 모델과 파라메트릭 디자인을 만듭니다.",
    "description": "3D 모델, 파라메트릭 디자인, 가구, 건축 요소 등을 Blender MCP 도구로 만듭니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "치수를 바꿔 가며 가구나 건축 요소를 설계할 때"
    ],
    "howTo": [
      "Blender MCP 도구가 연결되어 있어야 합니다."
    ],
    "examples": [
      "\"폭 120cm 책상을 파라메트릭으로 설계해 줘\"",
      "\"선반 개수를 바꿀 수 있는 책장을 만들어 줘\""
    ],
    "repoStars": 15
  },
  {
    "id": "cuppacodes-blender-skill--root",
    "name": "blender",
    "repo": "cuppacodes/blender-skill",
    "branch": "main",
    "path": "",
    "category": "블렌더",
    "topic": "게임 에셋·내보내기",
    "tags": [
      "Blender",
      "게임 에셋·내보내기"
    ],
    "summary": "Blender 5.x 작업 전반과 GTA V용 Sollumz 에셋 정보를 담은 스킬입니다.",
    "description": "모델링, 재질, 렌더, UV, 베이킹, 내보내기를 다루고, GTA V 모델에 필요한 Sollumz 규칙(텍스처 이름, 셰이더 재질, 버텍스 그룹, gen8/gen9 내보내기)을 포함합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "GTA V용 모드 에셋을 Blender로 만들 때",
      "4.x 이후 바뀐 bpy API 때문에 스크립트가 깨질 때"
    ],
    "howTo": [
      "실행 중인 Blender에 MCP 애드온으로 먼저 연결하고, 안 되면 headless bpy 스크립트로 진행합니다.",
      "라이선스는 GPL-3.0입니다."
    ],
    "examples": [
      "\"이 모델을 Sollumz 규칙에 맞게 GTA V용으로 준비해 줘\"",
      "\"게임에서 모델이 분홍색으로 나와. 원인을 찾아 줘\""
    ],
    "repoStars": 2
  },
  {
    "id": "kajisho5-blender-skill--root",
    "name": "blender-skill",
    "repo": "kajisho5/blender-skill",
    "branch": "main",
    "path": "",
    "category": "블렌더",
    "topic": "게임 에셋·내보내기",
    "tags": [
      "Blender",
      "게임 에셋·내보내기"
    ],
    "summary": "로컬 Blender로 3D 에셋을 검사, 변환, 최적화, 렌더, 베이크, 검증합니다.",
    "description": "glb/gltf, fbx, obj, stl, usd, ply, abc, .blend를 다룹니다. 삼각형 수와 텍스처 해상도를 줄이고, 맵을 굽고, 썸네일·턴테이블·4면 시트를 렌더하며, 엔진 기준에 맞는지 확인합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "받은 3D 파일을 다른 형식으로 바꾸거나 가볍게 만들 때",
      "에셋 미리보기 이미지가 필요할 때"
    ],
    "howTo": [
      "컴퓨터에 설치된 Blender를 화면 없이 실행합니다."
    ],
    "examples": [
      "\"이 FBX를 GLB로 바꾸고 삼각형을 절반으로 줄여 줘\"",
      "\"이 모델의 4면 시트 이미지를 렌더해 줘\""
    ],
    "repoStars": 7
  },
  {
    "id": "freshtechbro-claudedesignskills--.claude-skills-blender-web-pipeline",
    "name": "blender-web-pipeline",
    "repo": "freshtechbro/claudedesignskills",
    "branch": "main",
    "path": ".claude/skills/blender-web-pipeline",
    "category": "블렌더",
    "topic": "게임 에셋·내보내기",
    "tags": [
      "Blender",
      "게임 에셋·내보내기"
    ],
    "summary": "Blender 모델과 애니메이션을 웹용 glTF로 내보내는 워크플로입니다.",
    "description": "Three.js나 Babylon.js에 쓸 에셋 최적화, 모델 압축, 텍스처 베이킹, Python 일괄 처리를 다룹니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "웹사이트에 올릴 3D 모델을 준비할 때"
    ],
    "howTo": [
      "저장소의 `.claude/skills/blender-web-pipeline` 폴더가 스킬입니다."
    ],
    "examples": [
      "\"이 모델을 Three.js용 glTF로 최적화해서 내보내 줘\"",
      "\"폴더의 모델을 전부 웹용으로 일괄 변환하는 스크립트를 만들어 줘\""
    ],
    "repoStars": 1618
  },
  {
    "id": "majidmanzarpour-blender-game-skills--skills-blender-image-to-3d",
    "name": "blender-image-to-3d",
    "repo": "majidmanzarpour/blender-game-skills",
    "branch": "main",
    "path": "skills/blender-image-to-3d",
    "category": "블렌더",
    "topic": "이미지→3D",
    "tags": [
      "Blender",
      "이미지→3D"
    ],
    "summary": "참고 이미지로 게임용 3D 에셋을 단계별로 만듭니다.",
    "description": "콘셉트 아트, 사진, 턴어라운드, 스케치를 보고 캐릭터, 크리처, 건축물, 차량, 소품을 만듭니다. 단계마다 렌더한 결과를 참고 이미지와 비교해 통과해야 다음으로 넘어갑니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "콘셉트 아트와 같은 모양의 게임 에셋을 만들 때",
      "결과가 참고 이미지와 얼마나 맞는지 확인하며 진행하고 싶을 때"
    ],
    "howTo": [
      "씬 보정, 참고 카메라에 맞춘 확인 렌더, 실루엣 측정, 베이킹, GLB/FBX 내보내기용 bpy 스크립트가 들어 있습니다."
    ],
    "examples": [
      "\"이 콘셉트 아트대로 게임용 검을 만들어 줘\"",
      "\"이 턴어라운드 시트로 캐릭터를 모델링하고 리깅까지 해 줘\""
    ],
    "repoStars": 414
  },
  {
    "id": "promptbyprompt-claude-blender-skill--skill",
    "name": "blender-scene-builder",
    "repo": "promptbyprompt/claude-blender-skill",
    "branch": "main",
    "path": "skill",
    "category": "블렌더",
    "topic": "조명·렌더·카메라",
    "tags": [
      "Blender",
      "조명·렌더·카메라"
    ],
    "summary": "Python으로 Blender 장면을 처음부터 만들고 렌더합니다.",
    "description": "디오라마, 제품 샷, 건축, 인테리어 장면을 만들고 정지 이미지, 턴테이블, 플라이스루로 렌더합니다. 버전마다 장면 보고서와 렌더로 확인한 뒤 완료로 처리합니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "설명만으로 3D 장면과 카메라 애니메이션을 만들 때",
      "다른 컴퓨터의 Blender로 렌더를 돌릴 때"
    ],
    "howTo": [
      "`skill/scripts/blender_run.py`가 headless Blender를 이 컴퓨터나 ssh로 연결한 다른 컴퓨터에서 실행하고 렌더와 로그를 돌려줍니다.",
      "스킬 폴더 이름은 `blender-scene-builder`여야 합니다."
    ],
    "examples": [
      "\"상하이 타워가 있는 도시 디오라마를 만들고 플라이스루를 렌더해 줘\"",
      "\"이 제품의 턴테이블 장면을 만들어 줘\""
    ],
    "repoStars": 1
  },
  {
    "id": "ethanplusai-blender-skill--skills-blender",
    "name": "blender",
    "repo": "ethanplusai/blender-skill",
    "branch": "main",
    "path": "skills/blender",
    "category": "블렌더",
    "topic": "조명·렌더·카메라",
    "tags": [
      "Blender",
      "조명·렌더·카메라"
    ],
    "summary": "시각 브리프를 참고 이미지, 편집 가능한 3D 장면, 완성 샷으로 만드는 아트 디렉션 스킬입니다.",
    "description": "사실적인 정지 이미지, 제품, 환경, 캐릭터, 시네마틱 샷, 단편 영상을 연출하고 제작합니다. 스토리보드, 참고 이미지 생성, 사진과 맞추기, 어색한 조명 고치기도 다룹니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "머릿속 이미지를 완성된 샷으로 만들 때",
      "사진과 같은 분위기의 3D 장면이 필요할 때"
    ],
    "howTo": [
      "컴퓨터에 Blender가 설치되어 있고 `blender` 명령을 쓸 수 있어야 합니다. 영상에는 ffmpeg와 ffprobe가 필요합니다.",
      "설치: `npx skills add ethanplusai/blender-skill`"
    ],
    "examples": [
      "\"비 오는 밤 골목의 시네마틱 샷을 만들어 줘\"",
      "\"이 사진과 같은 구도와 조명으로 장면을 만들어 줘\""
    ],
    "repoStars": 25
  },
  {
    "id": "disturbedmediagroup-claude-animation-skill--root",
    "name": "animation-direction",
    "repo": "DisturbedMediaGroup/claude-animation-skill",
    "branch": "master",
    "path": "",
    "category": "블렌더",
    "topic": "제품 영상",
    "tags": [
      "Blender",
      "제품 영상"
    ],
    "summary": "영화 촬영 원칙에 따라 Blender 3D 애니메이션을 연출하고 만듭니다.",
    "description": "제품·히어로 샷, 피사체를 화면에 유지하는 카메라 움직임, 렌즈와 강제 원근 계산, F-커브 타이밍, 하드서피스 물체에 적용한 애니메이션 12원칙을 다룹니다.",
    "addedAt": "2027-01-01",
    "useCases": [
      "제품 소개 영상의 카메라와 타이밍을 잡을 때",
      "턴테이블, 공개, 달리 줌 같은 움직임을 만들 때"
    ],
    "howTo": [
      "검증된 bpy 라이브러리가 함께 들어 있어 Claude 없이 스크립트만 쓸 수도 있습니다."
    ],
    "examples": [
      "\"이 제품의 히어로 샷을 달리 줌으로 연출해 줘\"",
      "\"제품이 떨어져 착지하는 애니메이션의 타이밍을 잡아 줘\""
    ],
    "repoStars": 15
  }
];
