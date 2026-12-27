import type { Skill } from './skills';

/**
 * 스킬 목록. 각 항목의 repo, branch, path는 2026-12-23에 해당 GitHub 저장소에서 확인한 값입니다.
 * summary와 description은 각 SKILL.md의 description을 한국어로 요약한 것입니다.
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-knowledge-work-plugins--product-management-skills-write-spec",
    "name": "write-spec",
    "repo": "anthropics/knowledge-work-plugins",
    "branch": "main",
    "path": "product-management/skills/write-spec",
    "category": "개발",
    "topic": "기획",
    "tags": [
      "PRD",
      "기능 명세"
    ],
    "summary": "문제 정의나 기능 아이디어를 기능 명세서(PRD)로 작성합니다.",
    "description": "막연한 아이디어나 사용자 요청을 구조화된 문서로 바꿉니다. 목표와 비목표로 범위를 정하고, 성공 지표와 인수 조건을 정의하며, 큰 요청을 단계별 명세로 나눌 때 씁니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-knowledge-work-plugins--product-management-skills-product-brainstorming",
    "name": "product-brainstorming",
    "repo": "anthropics/knowledge-work-plugins",
    "branch": "main",
    "path": "product-management/skills/product-brainstorming",
    "category": "개발",
    "topic": "기획",
    "tags": [
      "아이디어",
      "문제 탐색"
    ],
    "summary": "제품 아이디어를 함께 브레인스토밍하고 가정을 검증합니다.",
    "description": "새로운 기회를 탐색하거나 문제 영역을 살펴볼 때 사고 파트너 역할을 합니다. 제품 아이디어를 내고 전제가 맞는지 따져 봅니다.",
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
  },
  {
    "id": "wshobson-agents--plugins-before-you-build-skills-before-you-build",
    "name": "before-you-build",
    "repo": "wshobson/agents",
    "branch": "main",
    "path": "plugins/before-you-build/skills/before-you-build",
    "category": "개발",
    "topic": "기획",
    "tags": [
      "사전 검토",
      "MVP",
      "리스크"
    ],
    "summary": "제품이나 기능을 만들기 전에 수요와 리스크를 점검합니다.",
    "description": "랜딩 페이지, MVP, SaaS, 내부 도구, 주요 기능을 만들기 직전에 사용합니다. 수요, 포지셔닝, 수익화, 재방문, 신뢰, 배포 경로 관점에서 위험을 검토합니다.",
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-knowledge-work-plugins--design-skills-design-critique",
    "name": "design-critique",
    "repo": "anthropics/knowledge-work-plugins",
    "branch": "main",
    "path": "design/skills/design-critique",
    "category": "개발",
    "topic": "디자인",
    "tags": [
      "디자인 피드백",
      "사용성"
    ],
    "summary": "디자인의 사용성, 위계, 일관성에 대해 구조화된 피드백을 줍니다.",
    "description": "목업이나 화면 시안을 검토할 때 씁니다. Figma 링크나 스크린샷을 공유하면 탐색 단계부터 최종 다듬기 단계까지 피드백을 받을 수 있습니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-knowledge-work-plugins--design-skills-design-handoff",
    "name": "design-handoff",
    "repo": "anthropics/knowledge-work-plugins",
    "branch": "main",
    "path": "design/skills/design-handoff",
    "category": "개발",
    "topic": "디자인",
    "tags": [
      "개발 전달",
      "스펙"
    ],
    "summary": "디자인을 개발자에게 넘길 스펙 문서로 만듭니다.",
    "description": "디자인이 개발 준비가 되었을 때 레이아웃, 디자인 토큰, 컴포넌트 속성, 인터랙션 상태, 반응형 기준점, 예외 상황, 애니메이션을 정리한 스펙을 작성합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-knowledge-work-plugins--design-skills-design-system",
    "name": "design-system",
    "repo": "anthropics/knowledge-work-plugins",
    "branch": "main",
    "path": "design/skills/design-system",
    "category": "개발",
    "topic": "디자인",
    "tags": [
      "디자인 시스템",
      "컴포넌트"
    ],
    "summary": "디자인 시스템을 점검하고 문서화하고 확장합니다.",
    "description": "컴포넌트 전반의 이름 불일치나 하드코딩된 값을 찾고, 컴포넌트의 변형·상태·접근성 문서를 쓰며, 기존 시스템에 맞는 새 패턴을 설계할 때 씁니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-knowledge-work-plugins--design-skills-accessibility-review",
    "name": "accessibility-review",
    "repo": "anthropics/knowledge-work-plugins",
    "branch": "main",
    "path": "design/skills/accessibility-review",
    "category": "개발",
    "topic": "디자인",
    "tags": [
      "접근성",
      "WCAG"
    ],
    "summary": "디자인이나 페이지를 WCAG 2.1 AA 기준으로 접근성 점검합니다.",
    "description": "색 대비, 키보드 탐색, 터치 영역 크기, 스크린 리더 동작을 개발 전달 전에 검토합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-knowledge-work-plugins--design-skills-ux-copy",
    "name": "ux-copy",
    "repo": "anthropics/knowledge-work-plugins",
    "branch": "main",
    "path": "design/skills/ux-copy",
    "category": "개발",
    "topic": "디자인",
    "tags": [
      "UX 문구",
      "오류 메시지"
    ],
    "summary": "버튼, 오류 메시지, 빈 화면 같은 UX 문구를 쓰고 검토합니다.",
    "description": "마이크로카피, 오류 메시지, 빈 상태, 행동 유도 문구를 작성하거나 검토합니다. 확인 대화상자나 온보딩 문구를 정할 때도 씁니다.",
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
  },
  {
    "id": "wshobson-agents--plugins-ui-design-skills-responsive-design",
    "name": "responsive-design",
    "repo": "wshobson/agents",
    "branch": "main",
    "path": "plugins/ui-design/skills/responsive-design",
    "category": "개발",
    "topic": "디자인",
    "tags": [
      "반응형",
      "CSS Grid"
    ],
    "summary": "컨테이너 쿼리와 유동 타이포그래피로 반응형 레이아웃을 구현합니다.",
    "description": "컨테이너 쿼리, 유동 타이포그래피, CSS Grid, 모바일 우선 기준점 전략을 다룹니다. 적응형 인터페이스나 컴포넌트 단위 반응형 동작을 만들 때 씁니다.",
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-knowledge-work-plugins--engineering-skills-testing-strategy",
    "name": "testing-strategy",
    "repo": "anthropics/knowledge-work-plugins",
    "branch": "main",
    "path": "engineering/skills/testing-strategy",
    "category": "개발",
    "topic": "구현",
    "tags": [
      "테스트 전략",
      "테스트 계획"
    ],
    "summary": "테스트 전략과 테스트 계획을 설계합니다.",
    "description": "무엇을 어떻게 테스트해야 할지 정할 때 사용합니다. 기능이나 시스템에 대한 테스트 전략과 계획을 세웁니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-knowledge-work-plugins--engineering-skills-debug",
    "name": "debug",
    "repo": "anthropics/knowledge-work-plugins",
    "branch": "main",
    "path": "engineering/skills/debug",
    "category": "개발",
    "topic": "구현",
    "tags": [
      "디버깅",
      "재현"
    ],
    "summary": "재현, 분리, 진단, 수정 순서로 디버깅을 진행합니다.",
    "description": "오류 메시지나 스택 트레이스가 있을 때, 또는 환경마다 동작이 다를 때 구조화된 디버깅 세션을 진행합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-knowledge-work-plugins--engineering-skills-system-design",
    "name": "system-design",
    "repo": "anthropics/knowledge-work-plugins",
    "branch": "main",
    "path": "engineering/skills/system-design",
    "category": "개발",
    "topic": "아키텍처",
    "tags": [
      "시스템 설계",
      "API",
      "데이터 모델"
    ],
    "summary": "시스템, 서비스, 아키텍처를 설계합니다.",
    "description": "시스템을 어떻게 구성할지 정할 때 사용합니다. API 설계, 데이터 모델링, 서비스 경계 설정을 돕습니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-knowledge-work-plugins--engineering-skills-architecture",
    "name": "architecture",
    "repo": "anthropics/knowledge-work-plugins",
    "branch": "main",
    "path": "engineering/skills/architecture",
    "category": "개발",
    "topic": "아키텍처",
    "tags": [
      "ADR",
      "기술 선택"
    ],
    "summary": "아키텍처 결정 기록(ADR)을 작성하고 평가합니다.",
    "description": "기술 선택지를 비교하거나, 설계 결정의 장단점과 결과를 문서화하거나, 시스템 설계 제안을 검토하거나, 요구사항과 제약에서 새 컴포넌트를 설계할 때 씁니다.",
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
  },
  {
    "id": "wshobson-agents--plugins-backend-development-skills-architecture-patterns",
    "name": "architecture-patterns",
    "repo": "wshobson/agents",
    "branch": "main",
    "path": "plugins/backend-development/skills/architecture-patterns",
    "category": "개발",
    "topic": "아키텍처",
    "tags": [
      "클린 아키텍처",
      "헥사고날",
      "DDD"
    ],
    "summary": "클린 아키텍처, 헥사고날, 도메인 주도 설계 패턴을 적용합니다.",
    "description": "새 마이크로서비스를 클린 아키텍처로 설계하거나, 모놀리스를 바운디드 컨텍스트로 리팩터링하거나, 헥사고날·어니언 아키텍처를 구현할 때 씁니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "wshobson-agents--plugins-backend-development-skills-api-design-principles",
    "name": "api-design-principles",
    "repo": "wshobson/agents",
    "branch": "main",
    "path": "plugins/backend-development/skills/api-design-principles",
    "category": "개발",
    "topic": "아키텍처",
    "tags": [
      "REST",
      "GraphQL",
      "API 설계"
    ],
    "summary": "REST와 GraphQL API 설계 원칙을 적용합니다.",
    "description": "새 API를 설계하거나, API 명세를 검토하거나, API 설계 표준을 정할 때 사용합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "wshobson-agents--plugins-backend-development-skills-microservices-patterns",
    "name": "microservices-patterns",
    "repo": "wshobson/agents",
    "branch": "main",
    "path": "plugins/backend-development/skills/microservices-patterns",
    "category": "개발",
    "topic": "아키텍처",
    "tags": [
      "마이크로서비스",
      "분산 시스템"
    ],
    "summary": "서비스 경계, 이벤트 기반 통신, 복원력 패턴으로 마이크로서비스를 설계합니다.",
    "description": "분산 시스템을 만들거나, 모놀리스를 분해하거나, 마이크로서비스를 구현할 때 사용합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "wshobson-agents--plugins-documentation-generation-skills-architecture-decision-records",
    "name": "architecture-decision-records",
    "repo": "wshobson/agents",
    "branch": "main",
    "path": "plugins/documentation-generation/skills/architecture-decision-records",
    "category": "개발",
    "topic": "아키텍처",
    "tags": [
      "ADR",
      "기술 결정 문서"
    ],
    "summary": "기술 결정을 ADR로 작성하고 유지합니다.",
    "description": "중요한 기술 결정을 문서화하거나, 과거의 아키텍처 선택을 검토하거나, 결정 절차를 정할 때 사용합니다.",
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-knowledge-work-plugins--engineering-skills-code-review",
    "name": "code-review",
    "repo": "anthropics/knowledge-work-plugins",
    "branch": "main",
    "path": "engineering/skills/code-review",
    "category": "개발",
    "topic": "리뷰",
    "tags": [
      "PR 리뷰",
      "보안",
      "성능"
    ],
    "summary": "코드 변경을 보안, 성능, 정확성 관점에서 리뷰합니다.",
    "description": "PR 주소나 diff를 주고 병합 전에 검토를 요청할 때 사용합니다.",
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
  },
  {
    "id": "wshobson-agents--plugins-developer-essentials-skills-code-review-excellence",
    "name": "code-review-excellence",
    "repo": "wshobson/agents",
    "branch": "main",
    "path": "plugins/developer-essentials/skills/code-review-excellence",
    "category": "개발",
    "topic": "리뷰",
    "tags": [
      "리뷰 방법",
      "피드백"
    ],
    "summary": "건설적인 피드백을 주는 코드 리뷰 방법을 안내합니다.",
    "description": "PR을 리뷰하거나, 리뷰 기준을 정하거나, 개발자를 멘토링할 때 사용합니다. 버그를 일찍 잡고 지식을 공유하는 리뷰를 목표로 합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "trailofbits-skills--plugins-differential-review-skills-differential-review",
    "name": "differential-review",
    "repo": "trailofbits/skills",
    "branch": "main",
    "path": "plugins/differential-review/skills/differential-review",
    "category": "개발",
    "topic": "리뷰",
    "tags": [
      "보안 리뷰",
      "diff",
      "영향 범위"
    ],
    "summary": "코드 변경을 보안 관점에서 리뷰하고 보고서를 만듭니다.",
    "description": "PR, 커밋, diff를 보안 취약점 관점에서 검토합니다. 코드베이스 크기에 맞춰 분석 깊이를 조절하고, git blame으로 맥락을 보고, 호출자 수로 영향 범위를 계산하고, 변경 코드의 테스트 범위를 확인한 뒤 마크다운 보고서를 작성합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "trailofbits-skills--plugins-second-opinion-skills-second-opinion",
    "name": "second-opinion",
    "repo": "trailofbits/skills",
    "branch": "main",
    "path": "plugins/second-opinion/skills/second-opinion",
    "category": "개발",
    "topic": "리뷰",
    "tags": [
      "외부 리뷰",
      "Codex"
    ],
    "summary": "다른 AI 도구에 독립적인 코드 리뷰를 요청합니다.",
    "description": "커밋되지 않은 변경, 브랜치 diff, 커밋에 대해 Codex나 Antigravity의 리뷰를 받아 옵니다. 외부 리뷰나 다른 의견이 필요할 때 사용합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "trailofbits-skills--plugins-review-walkthrough-skills-review-walkthrough",
    "name": "review-walkthrough",
    "repo": "trailofbits/skills",
    "branch": "main",
    "path": "plugins/review-walkthrough/skills/review-walkthrough",
    "category": "개발",
    "topic": "리뷰",
    "tags": [
      "리뷰 자료",
      "HTML"
    ],
    "summary": "코드 변경을 리뷰하기 위한 대화형 HTML 안내 자료를 만듭니다.",
    "description": "코드 변경 내용을 따라가며 볼 수 있는 대화형 HTML 워크스루를 생성합니다. 명시적으로 호출했을 때만 동작합니다.",
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-knowledge-work-plugins--engineering-skills-deploy-checklist",
    "name": "deploy-checklist",
    "repo": "anthropics/knowledge-work-plugins",
    "branch": "main",
    "path": "engineering/skills/deploy-checklist",
    "category": "개발",
    "topic": "배포",
    "tags": [
      "배포 전 점검",
      "롤백"
    ],
    "summary": "배포 전에 확인할 항목을 체크리스트로 점검합니다.",
    "description": "릴리스를 내보내기 직전, DB 마이그레이션이나 기능 플래그가 포함된 변경을 배포할 때 사용합니다. CI 상태와 승인을 확인하고 롤백 조건을 미리 문서화합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "wshobson-agents--plugins-cicd-automation-skills-github-actions-templates",
    "name": "github-actions-templates",
    "repo": "wshobson/agents",
    "branch": "main",
    "path": "plugins/cicd-automation/skills/github-actions-templates",
    "category": "개발",
    "topic": "배포",
    "tags": [
      "GitHub Actions",
      "CI/CD"
    ],
    "summary": "테스트, 빌드, 배포를 자동화하는 GitHub Actions 워크플로를 만듭니다.",
    "description": "GitHub Actions로 CI/CD를 구성하거나, 개발 워크플로를 자동화하거나, 재사용 가능한 워크플로 템플릿을 만들 때 사용합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "wshobson-agents--plugins-cicd-automation-skills-deployment-pipeline-design",
    "name": "deployment-pipeline-design",
    "repo": "wshobson/agents",
    "branch": "main",
    "path": "plugins/cicd-automation/skills/deployment-pipeline-design",
    "category": "개발",
    "topic": "배포",
    "tags": [
      "배포 파이프라인",
      "카나리"
    ],
    "summary": "승인 단계와 보안 검사를 포함한 다단계 CI/CD 파이프라인을 설계합니다.",
    "description": "무중단 배포 파이프라인 설계, 카나리 배포 전략, 여러 환경 간 승격 워크플로 구성, 실패한 배포 게이트 디버깅에 사용합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "wshobson-agents--plugins-kubernetes-operations-skills-gitops-workflow",
    "name": "gitops-workflow",
    "repo": "wshobson/agents",
    "branch": "main",
    "path": "plugins/kubernetes-operations/skills/gitops-workflow",
    "category": "개발",
    "topic": "배포",
    "tags": [
      "GitOps",
      "ArgoCD",
      "Kubernetes"
    ],
    "summary": "ArgoCD와 Flux로 선언형 Kubernetes 배포를 구성합니다.",
    "description": "GitOps 방식을 도입하거나, Kubernetes 배포를 자동화하거나, 선언형 인프라 관리를 구성할 때 사용합니다.",
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-knowledge-work-plugins--engineering-skills-incident-response",
    "name": "incident-response",
    "repo": "anthropics/knowledge-work-plugins",
    "branch": "main",
    "path": "engineering/skills/incident-response",
    "category": "개발",
    "topic": "배포",
    "tags": [
      "장애 대응",
      "포스트모템"
    ],
    "summary": "장애 분류, 상황 공유, 포스트모템 작성까지 장애 대응을 진행합니다.",
    "description": "운영 장애가 발생했을 때 사용합니다. 알림의 심각도를 판단하고, 진행 중 상황을 공유하고, 해결 후 비난 없는 포스트모템을 작성합니다.",
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
  },
  {
    "id": "trailofbits-skills--plugins-audit-context-building-skills-audit-context-building",
    "name": "audit-context-building",
    "repo": "trailofbits/skills",
    "branch": "main",
    "path": "plugins/audit-context-building/skills/audit-context-building",
    "category": "코드 분석",
    "topic": "아키텍처 분석",
    "tags": [
      "코드 이해",
      "감사 준비"
    ],
    "summary": "버그를 찾기 전에 코드베이스가 어떻게 동작하는지 먼저 파악합니다.",
    "description": "각 함수가 무엇을 가정하고, 무엇을 보장하고, 어디에 의존하는지 정리합니다. 익숙하지 않은 코드에 대한 감사, 위협 모델링, 아키텍처 리뷰를 시작할 때 사용합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "trailofbits-skills--plugins-trailmark-skills-trailmark",
    "name": "trailmark",
    "repo": "trailofbits/skills",
    "branch": "main",
    "path": "plugins/trailmark/skills/trailmark",
    "category": "코드 분석",
    "topic": "아키텍처 분석",
    "tags": [
      "코드 그래프",
      "영향 범위"
    ],
    "summary": "여러 언어의 소스와 바이너리에서 코드 그래프를 만들고 질의합니다.",
    "description": "보안 분석을 위한 코드 그래프를 구축합니다. 영향 범위, 오염 전파, 권한 경계, 진입점 목록 같은 사전 분석을 포함합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "trailofbits-skills--plugins-trailmark-skills-diagramming-code",
    "name": "diagramming-code",
    "repo": "trailofbits/skills",
    "branch": "main",
    "path": "plugins/trailmark/skills/diagramming-code",
    "category": "코드 분석",
    "topic": "아키텍처 분석",
    "tags": [
      "다이어그램",
      "Mermaid",
      "호출 그래프"
    ],
    "summary": "코드 그래프에서 Mermaid 다이어그램을 생성합니다.",
    "description": "호출 그래프, 클래스 계층, 모듈 의존성 지도, 포함 관계, 복잡도 히트맵, 공격 표면 데이터 흐름을 그림으로 만듭니다. 코드 구조를 시각화할 때 사용합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "trailofbits-skills--plugins-trailmark-skills-trailmark-structural",
    "name": "trailmark-structural",
    "repo": "trailofbits/skills",
    "branch": "main",
    "path": "plugins/trailmark/skills/trailmark-structural",
    "category": "코드 분석",
    "topic": "아키텍처 분석",
    "tags": [
      "구조 분석",
      "핫스팟"
    ],
    "summary": "코드 그래프를 만들어 구조 분석 결과를 보고합니다.",
    "description": "Trailmark로 그래프를 구축하고 사전 분석을 실행한 뒤 핫스팟, 오염 전파, 영향 범위, 권한 경계, 공격 표면을 보고합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "wshobson-agents--plugins-ship-mate-skills-scan",
    "name": "scan",
    "repo": "wshobson/agents",
    "branch": "main",
    "path": "plugins/ship-mate/skills/scan",
    "category": "코드 분석",
    "topic": "아키텍처 분석",
    "tags": [
      "프로젝트 문서",
      "AGENTS.md"
    ],
    "summary": "코드베이스를 스캔해 프로젝트 문서와 AGENTS.md를 생성합니다.",
    "description": "에이전트 기반 저장소를 새로 세팅하거나, 구조 변경 뒤 프로젝트 문서를 갱신하거나, 문서와 코드의 차이를 찾을 때 사용합니다. 처음에는 전체 스캔을, 이후에는 변경분 스캔을 실행합니다.",
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-claude-plugins-official--plugins-claude-security-skills-threat-model",
    "name": "threat-model",
    "repo": "anthropics/claude-plugins-official",
    "branch": "main",
    "path": "plugins/claude-security/skills/threat-model",
    "category": "코드 분석",
    "topic": "아키텍처 분석",
    "tags": [
      "위협 모델",
      "보안"
    ],
    "summary": "저장소의 위협 모델을 만들거나 갱신합니다.",
    "description": "Claude Security 플러그인의 스킬입니다. 저장소의 위협 모델을 작성·갱신하고, 플러그인이 만든 보고서의 발견 사항을 실제 배포 방식에 비춰 확인합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "wshobson-agents--plugins-python-development-skills-python-code-style",
    "name": "python-code-style",
    "repo": "wshobson/agents",
    "branch": "main",
    "path": "plugins/python-development/skills/python-code-style",
    "category": "코드 분석",
    "topic": "코드 스타일 분석",
    "tags": [
      "Python",
      "린트",
      "명명 규칙"
    ],
    "summary": "Python 코드 스타일, 린트, 포매팅, 명명 규칙, 문서화 기준을 다룹니다.",
    "description": "새 코드를 작성하거나, 스타일을 검토하거나, 린터를 설정하거나, docstring을 쓰거나, 프로젝트 표준을 정할 때 사용합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "wshobson-agents--plugins-python-development-skills-python-anti-patterns",
    "name": "python-anti-patterns",
    "repo": "wshobson/agents",
    "branch": "main",
    "path": "plugins/python-development/skills/python-anti-patterns",
    "category": "코드 분석",
    "topic": "코드 스타일 분석",
    "tags": [
      "Python",
      "안티패턴",
      "체크리스트"
    ],
    "summary": "Python 코드에서 흔한 안티패턴을 체크리스트로 점검합니다.",
    "description": "코드를 검토할 때, 구현을 마무리하기 전, 알려진 나쁜 관행에서 비롯된 문제를 디버깅할 때 사용합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-claude-plugins-official--plugins-champion-kit-skills-patterns",
    "name": "patterns",
    "repo": "anthropics/claude-plugins-official",
    "branch": "main",
    "path": "plugins/champion-kit/skills/patterns",
    "category": "코드 분석",
    "topic": "코드 스타일 분석",
    "tags": [
      "PR 이력",
      "팀 관행"
    ],
    "summary": "최근 PR과 저장소 이력에서 공유할 만한 패턴을 찾습니다.",
    "description": "고쳐야 할 반복 실수와 퍼뜨릴 만한 좋은 관행을 모두 찾습니다. 팀이 무엇을 재사용하고 무엇에서 배워야 하는지 알고 싶을 때 사용합니다.",
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
  },
  {
    "id": "wshobson-agents--plugins-skill-forge-essentials-skills-ai-debt-detector",
    "name": "ai-debt-detector",
    "repo": "wshobson/agents",
    "branch": "main",
    "path": "plugins/skill-forge-essentials/skills/ai-debt-detector",
    "category": "코드 분석",
    "topic": "리뷰",
    "tags": [
      "AI 생성 코드",
      "숨은 결함"
    ],
    "summary": "AI가 작성한 코드에 숨은 부채를 찾아냅니다.",
    "description": "코드를 생성했거나 AI 제안을 수락한 뒤, AI가 작성한 모듈을 검토할 때 사용합니다. 동작은 하지만 불안정해 보이거나, 오류 처리가 얇거나, 정리되지 않은 리소스가 의심될 때도 씁니다.",
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
  },
  {
    "id": "trailofbits-skills--plugins-static-analysis-skills-semgrep",
    "name": "semgrep",
    "repo": "trailofbits/skills",
    "branch": "main",
    "path": "plugins/static-analysis/skills/semgrep",
    "category": "코드 분석",
    "topic": "리뷰",
    "tags": [
      "Semgrep",
      "정적 분석"
    ],
    "summary": "코드베이스에 Semgrep 보안 스캔을 실행합니다.",
    "description": "사용 언어를 감지하고 규칙 세트를 고른 뒤, 승인을 받아 스캔을 실행하고 결과를 SARIF로 합칩니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "trailofbits-skills--plugins-static-analysis-skills-codeql",
    "name": "codeql",
    "repo": "trailofbits/skills",
    "branch": "main",
    "path": "plugins/static-analysis/skills/codeql",
    "category": "코드 분석",
    "topic": "리뷰",
    "tags": [
      "CodeQL",
      "오염 추적"
    ],
    "summary": "CodeQL의 데이터 흐름 분석으로 보안 취약점을 찾습니다.",
    "description": "함수 간 데이터 흐름과 오염 추적 분석으로 코드베이스의 취약점을 스캔합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "trailofbits-skills--plugins-variant-analysis-skills-variant-analysis",
    "name": "variant-analysis",
    "repo": "trailofbits/skills",
    "branch": "main",
    "path": "plugins/variant-analysis/skills/variant-analysis",
    "category": "코드 분석",
    "topic": "리뷰",
    "tags": [
      "유사 버그 탐색",
      "근본 원인"
    ],
    "summary": "이미 찾은 버그와 같은 원인의 다른 사례를 코드베이스에서 찾습니다.",
    "description": "특정 파일에서 취약점, 로직 버그, 나쁜 패턴이 발견된 직후 같은 문제가 다른 곳에도 있는지 확인할 때 사용합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "trailofbits-skills--plugins-sharp-edges-skills-sharp-edges",
    "name": "sharp-edges",
    "repo": "trailofbits/skills",
    "branch": "main",
    "path": "plugins/sharp-edges/skills/sharp-edges",
    "category": "코드 분석",
    "topic": "리뷰",
    "tags": [
      "API 설계 점검",
      "안전한 기본값"
    ],
    "summary": "실수를 유발하는 API, 위험한 설정, 설계를 찾아냅니다.",
    "description": "API 설계, 설정 스키마, 암호화 라이브러리의 사용성을 검토하거나 코드가 기본적으로 안전한지 평가할 때 사용합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "trailofbits-skills--plugins-supply-chain-risk-auditor-skills-supply-chain-risk-auditor",
    "name": "supply-chain-risk-auditor",
    "repo": "trailofbits/skills",
    "branch": "main",
    "path": "plugins/supply-chain-risk-auditor/skills/supply-chain-risk-auditor",
    "category": "코드 분석",
    "topic": "리뷰",
    "tags": [
      "의존성",
      "공급망 보안"
    ],
    "summary": "프로젝트 의존성의 공급망 위험을 감사합니다.",
    "description": "직접 의존성과 lockfile 전체에 대한 버전별 보안 권고, 방치되거나 보관된 업스트림, npm 배포자 집중도, 설치 시 스크립트 실행을 점검합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "trailofbits-skills--plugins-spec-to-code-compliance-skills-spec-to-code-compliance",
    "name": "spec-to-code-compliance",
    "repo": "trailofbits/skills",
    "branch": "main",
    "path": "plugins/spec-to-code-compliance/skills/spec-to-code-compliance",
    "category": "코드 분석",
    "topic": "리뷰",
    "tags": [
      "명세 대조",
      "문서 일치"
    ],
    "summary": "코드가 명세 문서와 일치하는지 대조합니다.",
    "description": "어떤 요구사항이 지켜지고, 어떤 것이 코드와 모순되고, 어떤 것이 빠졌는지, 문서에 없는 동작은 무엇인지 확인합니다. 구현을 백서, 프로토콜 명세, 설계 문서와 비교할 때 사용합니다.",
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
  },
  {
    "id": "composiohq-awesome-claude-skills--composio-skills-googlecalendar-automation",
    "name": "googlecalendar-automation",
    "repo": "ComposioHQ/awesome-claude-skills",
    "branch": "master",
    "path": "composio-skills/googlecalendar-automation",
    "category": "작업 정리·공유",
    "topic": "일정관리",
    "tags": [
      "Google Calendar",
      "Rube MCP"
    ],
    "summary": "Rube MCP(Composio)를 통해 Google Calendar 작업을 자동화합니다.",
    "description": "Composio의 Rube MCP 연결이 필요합니다. 사용 전에 현재 도구 스키마를 먼저 검색하도록 안내합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-knowledge-work-plugins--productivity-skills-task-management",
    "name": "task-management",
    "repo": "anthropics/knowledge-work-plugins",
    "branch": "main",
    "path": "productivity/skills/task-management",
    "category": "작업 정리·공유",
    "topic": "작업관리",
    "tags": [
      "TASKS.md",
      "할 일"
    ],
    "summary": "공유 TASKS.md 파일로 할 일을 관리합니다.",
    "description": "할 일을 확인하거나, 추가·완료 처리하거나, 약속한 일을 추적할 때 사용합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-knowledge-work-plugins--productivity-skills-update",
    "name": "update",
    "repo": "anthropics/knowledge-work-plugins",
    "branch": "main",
    "path": "productivity/skills/update",
    "category": "작업 정리·공유",
    "topic": "작업관리",
    "tags": [
      "작업 동기화",
      "트래커"
    ],
    "summary": "현재 활동을 바탕으로 할 일을 동기화하고 메모리를 갱신합니다.",
    "description": "프로젝트 트래커의 새 배정 작업을 TASKS.md로 가져오거나, 오래되었거나 기한이 지난 작업을 정리하거나, 채팅과 이메일에 묻힌 할 일을 찾을 때 사용합니다.",
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
  },
  {
    "id": "trailofbits-skills--plugins-github-triage-skills-github-triage",
    "name": "github-triage",
    "repo": "trailofbits/skills",
    "branch": "main",
    "path": "plugins/github-triage/skills/github-triage",
    "category": "작업 정리·공유",
    "topic": "작업관리",
    "tags": [
      "GitHub 이슈",
      "PR 정리"
    ],
    "summary": "저장소의 열린 GitHub 이슈와 PR을 gh CLI로 분류합니다.",
    "description": "열린 이슈와 PR을 정리합니다. 선택에 따라 준비된 PR을 리뷰·병합하고, 이미 해결된 이슈는 해결한 PR이나 커밋을 인용한 댓글과 함께 닫습니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "wshobson-agents--plugins-conductor-skills-track-management",
    "name": "track-management",
    "repo": "wshobson/agents",
    "branch": "main",
    "path": "plugins/conductor/skills/track-management",
    "category": "작업 정리·공유",
    "topic": "작업관리",
    "tags": [
      "작업 단위",
      "spec.md",
      "plan.md"
    ],
    "summary": "기능, 버그, 리팩터링을 트랙이라는 작업 단위로 관리합니다.",
    "description": "Conductor 트랙을 만들고 관리할 때 사용합니다. spec.md, plan.md 작성과 트랙의 진행 단계 관리에 적용됩니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-knowledge-work-plugins--engineering-skills-standup",
    "name": "standup",
    "repo": "anthropics/knowledge-work-plugins",
    "branch": "main",
    "path": "engineering/skills/standup",
    "category": "작업 정리·공유",
    "topic": "리포팅",
    "tags": [
      "스탠드업",
      "일일 보고"
    ],
    "summary": "최근 활동으로 스탠드업 보고 내용을 만듭니다.",
    "description": "어제의 커밋, PR, 티켓 이동을 요약해 어제 한 일, 오늘 할 일, 막힌 점 형식으로 정리합니다. 거친 메모를 공유 가능한 보고로 다듬을 때도 씁니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-knowledge-work-plugins--operations-skills-status-report",
    "name": "status-report",
    "repo": "anthropics/knowledge-work-plugins",
    "branch": "main",
    "path": "operations/skills/status-report",
    "category": "작업 정리·공유",
    "topic": "리포팅",
    "tags": [
      "주간 보고",
      "KPI",
      "리스크"
    ],
    "summary": "KPI, 리스크, 조치 항목을 담은 현황 보고서를 만듭니다.",
    "description": "경영진용 주간·월간 보고를 쓰거나, 프로젝트 상태를 녹색·노랑·빨강으로 요약하거나, 이해관계자의 판단이 필요한 리스크와 결정을 드러낼 때 사용합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-knowledge-work-plugins--product-management-skills-stakeholder-update",
    "name": "stakeholder-update",
    "repo": "anthropics/knowledge-work-plugins",
    "branch": "main",
    "path": "product-management/skills/stakeholder-update",
    "category": "작업 정리·공유",
    "topic": "리포팅",
    "tags": [
      "이해관계자 보고",
      "출시 공지"
    ],
    "summary": "대상과 주기에 맞춘 이해관계자 업데이트를 작성합니다.",
    "description": "경영진용 주간·월간 현황, 출시 공지, 리스크나 차단 요인 보고에 사용합니다. 같은 진행 상황을 경영진 요약, 엔지니어링 상세, 고객용 버전으로 바꿔 쓸 수 있습니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-claude-plugins-official--plugins-project-artifact-skills-project-artifact",
    "name": "project-artifact",
    "repo": "anthropics/claude-plugins-official",
    "branch": "main",
    "path": "plugins/project-artifact/skills/project-artifact",
    "category": "작업 정리·공유",
    "topic": "리포팅",
    "tags": [
      "프로젝트 현황",
      "상태 페이지"
    ],
    "summary": "프로젝트 현황을 탭 구성의 상태 페이지로 만들어 게시합니다.",
    "description": "한 번의 업데이트로 담기 어려운 큰 프로젝트에 씁니다. 개요와 성공 기준, 작업 흐름 순서, 다음 단계를 담고 필요하면 배경, 계획, 리스크, 결정 사항 탭을 추가합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-claude-plugins-official--plugins-session-report-skills-session-report",
    "name": "session-report",
    "repo": "anthropics/claude-plugins-official",
    "branch": "main",
    "path": "plugins/session-report/skills/session-report",
    "category": "작업 정리·공유",
    "topic": "리포팅",
    "tags": [
      "사용량 보고",
      "토큰"
    ],
    "summary": "Claude Code 세션 사용량을 탐색형 HTML 보고서로 만듭니다.",
    "description": "로컬 세션 기록에서 토큰, 캐시, 하위 에이전트, 스킬, 비용이 큰 프롬프트를 집계해 보고서로 보여 줍니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-claude-plugins-official--plugins-receipts-skills-receipts",
    "name": "receipts",
    "repo": "anthropics/claude-plugins-official",
    "branch": "main",
    "path": "plugins/receipts/skills/receipts",
    "category": "작업 정리·공유",
    "topic": "리포팅",
    "tags": [
      "사용 내역",
      "성과 보고"
    ],
    "summary": "내 Claude Code 사용 내역과 성과를 보고서로 만듭니다.",
    "description": "이 컴퓨터의 로컬 세션 기록으로 개인 사용·성과 보고서를 생성합니다. 관리자에게 사용 근거를 설명하거나 스스로 돌아볼 때 사용합니다.",
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-knowledge-work-plugins--engineering-skills-documentation",
    "name": "documentation",
    "repo": "anthropics/knowledge-work-plugins",
    "branch": "main",
    "path": "engineering/skills/documentation",
    "category": "작업 정리·공유",
    "topic": "리포팅",
    "tags": [
      "기술 문서",
      "README",
      "런북"
    ],
    "summary": "기술 문서를 작성하고 유지합니다.",
    "description": "README, 런북, 온보딩 가이드, API 문서, 아키텍처 문서 같은 기술 문서 작성 전반에 사용합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "wshobson-agents--plugins-documentation-generation-skills-changelog-automation",
    "name": "changelog-automation",
    "repo": "wshobson/agents",
    "branch": "main",
    "path": "plugins/documentation-generation/skills/changelog-automation",
    "category": "작업 정리·공유",
    "topic": "리포팅",
    "tags": [
      "변경 이력",
      "릴리스 노트"
    ],
    "summary": "커밋, PR, 릴리스에서 변경 이력을 자동으로 생성합니다.",
    "description": "Keep a Changelog 형식을 따릅니다. 릴리스 워크플로를 구성하거나, 릴리스 노트를 만들거나, 커밋 규칙을 표준화할 때 사용합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "composiohq-awesome-claude-skills--changelog-generator",
    "name": "changelog-generator",
    "repo": "ComposioHQ/awesome-claude-skills",
    "branch": "master",
    "path": "changelog-generator",
    "category": "작업 정리·공유",
    "topic": "리포팅",
    "tags": [
      "변경 이력",
      "릴리스 노트"
    ],
    "summary": "git 커밋을 분석해 사용자용 변경 이력을 만듭니다.",
    "description": "커밋 이력을 분석하고 변경 사항을 분류해, 기술적인 커밋 메시지를 고객이 읽기 쉬운 릴리스 노트로 바꿉니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "wshobson-agents--plugins-incident-response-skills-postmortem-writing",
    "name": "postmortem-writing",
    "repo": "wshobson/agents",
    "branch": "main",
    "path": "plugins/incident-response/skills/postmortem-writing",
    "category": "작업 정리·공유",
    "topic": "리포팅",
    "tags": [
      "포스트모템",
      "장애 보고"
    ],
    "summary": "근본 원인, 타임라인, 조치 항목을 담은 포스트모템을 작성합니다.",
    "description": "장애 리뷰를 진행하거나, 비난 없는 포스트모템 문서를 쓰거나, 장애 대응 절차를 개선할 때 사용합니다.",
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-knowledge-work-plugins--partner-built-slack-skills-slack-search",
    "name": "slack-search",
    "repo": "anthropics/knowledge-work-plugins",
    "branch": "main",
    "path": "partner-built/slack/skills/slack-search",
    "category": "작업 정리·공유",
    "topic": "메신저",
    "tags": [
      "Slack",
      "검색"
    ],
    "summary": "Slack에서 메시지, 파일, 채널, 사람을 찾는 방법을 안내합니다.",
    "description": "Slack 검색을 효과적으로 사용해 필요한 메시지, 파일, 채널, 사람을 찾습니다.",
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
  },
  {
    "id": "composiohq-awesome-claude-skills--composio-skills-slackbot-automation",
    "name": "slackbot-automation",
    "repo": "ComposioHQ/awesome-claude-skills",
    "branch": "master",
    "path": "composio-skills/slackbot-automation",
    "category": "작업 정리·공유",
    "topic": "메신저",
    "tags": [
      "Slackbot",
      "Rube MCP"
    ],
    "summary": "Rube MCP(Composio)를 통해 Slackbot 작업을 자동화합니다.",
    "description": "Composio의 Rube MCP 연결이 필요합니다. 사용 전에 현재 도구 스키마를 먼저 검색하도록 안내합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-claude-plugins-official--external_plugins-discord-skills-configure",
    "name": "discord:configure",
    "repo": "anthropics/claude-plugins-official",
    "branch": "main",
    "path": "external_plugins/discord/skills/configure",
    "category": "작업 정리·공유",
    "topic": "메신저",
    "tags": [
      "Discord",
      "채널 설정"
    ],
    "summary": "Claude Code의 Discord 채널을 설정합니다.",
    "description": "봇 토큰을 저장하고 접근 정책을 검토합니다. Discord 연결을 설정하거나 채널 상태를 확인할 때 사용합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "anthropics-claude-plugins-official--external_plugins-telegram-skills-configure",
    "name": "telegram:configure",
    "repo": "anthropics/claude-plugins-official",
    "branch": "main",
    "path": "external_plugins/telegram/skills/configure",
    "category": "작업 정리·공유",
    "topic": "메신저",
    "tags": [
      "Telegram",
      "채널 설정"
    ],
    "summary": "Claude Code의 Telegram 채널을 설정합니다.",
    "description": "봇 토큰을 저장하고 접근 정책을 검토합니다. Telegram 연결을 설정하거나 채널 상태를 확인할 때 사용합니다.",
    "addedAt": "2026-12-23"
  },
  {
    "id": "facebook-astryx--plugins-astryx-skills-astryx",
    "name": "astryx",
    "repo": "facebook/astryx",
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-23"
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
    "addedAt": "2026-12-27"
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
    "addedAt": "2026-12-27"
  }
];
