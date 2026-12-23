export type Category =
  | '문서 작업'
  | '개발 워크플로'
  | '테스트·디버깅'
  | '디자인'
  | '스킬·도구 제작'
  | '글쓰기·협업';

export interface Skill {
  /** URL에 쓰는 고유 값. `<owner>-<repo>-<name>` 형식 */
  id: string;
  /** SKILL.md의 name */
  name: string;
  /** GitHub `owner/repo` */
  repo: string;
  /** 저장소 안에서 스킬 폴더 경로 */
  path: string;
  category: Category;
  tags: string[];
  /** 카드에 보이는 한 줄 설명 */
  summary: string;
  /** 상세 화면 설명: 무엇을 하고 언제 쓰는지 */
  description: string;
  /** 이 모음에 추가한 날짜 (YYYY-MM-DD) */
  addedAt: string;
}

export const CATEGORIES: Category[] = [
  '문서 작업',
  '개발 워크플로',
  '테스트·디버깅',
  '디자인',
  '스킬·도구 제작',
  '글쓰기·협업',
];

/** 카테고리별 표시 색. 카드 왼쪽 선과 점에 사용합니다. */
export const CATEGORY_COLOR: Record<Category, string> = {
  '문서 작업': '#7fb2e5',
  '개발 워크플로': '#86cda4',
  '테스트·디버깅': '#e6a96b',
  디자인: '#d49ad6',
  '스킬·도구 제작': '#a3a9f2',
  '글쓰기·협업': '#e5958a',
};

type Seed = Omit<Skill, 'id' | 'repo' | 'path' | 'addedAt'>;

function fromRepo(repo: string, addedAt: string, seeds: Seed[]): Skill[] {
  return seeds.map((seed) => ({
    ...seed,
    id: `${repo.replace('/', '-')}-${seed.name}`,
    repo,
    path: `skills/${seed.name}`,
    addedAt,
  }));
}

/**
 * 초기 샘플 데이터입니다. 스킬을 추가하려면 이 배열에 항목을 넣으면 됩니다.
 * 설명은 각 저장소의 SKILL.md를 요약한 것이므로, 공개 전에 원문과 대조해 주세요.
 */
export const SKILLS: Skill[] = [
  ...fromRepo('anthropics/skills', '2026-12-23', [
    {
      name: 'pdf',
      category: '문서 작업',
      tags: ['PDF', '추출', '양식'],
      summary: 'PDF에서 텍스트와 표를 추출하고, 병합·분할·양식 작성까지 처리합니다.',
      description:
        'PDF 파일을 읽고 만드는 작업 전반을 다룹니다. 텍스트·표 추출, 여러 PDF 병합과 분할, 양식 필드 채우기, 새 PDF 생성에 사용합니다. PDF를 입력으로 받거나 결과물로 내야 할 때 씁니다.',
    },
    {
      name: 'docx',
      category: '문서 작업',
      tags: ['Word', '문서', '변경 내용 추적'],
      summary: 'Word 문서를 만들고 편집하며, 변경 내용 추적과 댓글을 다룹니다.',
      description:
        'Word(.docx) 문서 생성, 기존 문서 편집, 변경 내용 추적, 댓글 작업을 지원합니다. 보고서나 계약서처럼 Word 파일로 주고받는 문서를 다룰 때 씁니다.',
    },
    {
      name: 'xlsx',
      category: '문서 작업',
      tags: ['Excel', '수식', '데이터'],
      summary: '스프레드시트를 만들고 수식, 서식, 데이터 분석을 처리합니다.',
      description:
        'Excel(.xlsx) 파일을 만들고 수정합니다. 수식 작성, 서식 지정, 데이터 정리와 분석에 사용합니다. 표 형태 데이터가 입력이거나 결과물일 때 씁니다.',
    },
    {
      name: 'pptx',
      category: '문서 작업',
      tags: ['PowerPoint', '발표 자료'],
      summary: 'PowerPoint 발표 자료를 만들고 기존 슬라이드를 수정합니다.',
      description:
        'PowerPoint(.pptx) 발표 자료 생성과 편집을 다룹니다. 새 덱 만들기, 기존 덱의 내용·레이아웃 수정, 템플릿 활용에 사용합니다.',
    },
    {
      name: 'doc-coauthoring',
      category: '글쓰기·협업',
      tags: ['문서 작성', '제안서', '기술 문서'],
      summary: '맥락 수집, 구조 잡기, 독자 검증 순서로 문서를 함께 작성합니다.',
      description:
        '제안서, 기술 명세, 의사결정 문서를 단계별로 함께 쓰는 워크플로입니다. 필요한 맥락을 먼저 모으고, 구조를 잡은 뒤, 독자 입장에서 읽히는지 확인합니다.',
    },
    {
      name: 'internal-comms',
      category: '글쓰기·협업',
      tags: ['사내 공지', '주간 보고'],
      summary: '상황 보고, 사내 공지, 뉴스레터 같은 사내 커뮤니케이션 문서를 씁니다.',
      description:
        '주간 보고, 리더십 업데이트, 사내 뉴스레터, FAQ, 장애 보고처럼 회사 안에서 쓰는 글의 형식과 작성 방법을 안내합니다.',
    },
    {
      name: 'frontend-design',
      category: '디자인',
      tags: ['UI', '웹', '타이포그래피'],
      summary: '완성도 높은 웹 UI를 만들기 위한 디자인 방향과 구현 지침을 줍니다.',
      description:
        '웹 컴포넌트, 페이지, 애플리케이션 UI를 만들 때 색, 타이포그래피, 레이아웃을 의도적으로 정하도록 안내합니다. 템플릿처럼 보이는 결과를 피하고 싶을 때 씁니다.',
    },
    {
      name: 'canvas-design',
      category: '디자인',
      tags: ['포스터', '그래픽', 'PNG'],
      summary: '포스터나 그래픽 같은 시각 디자인을 PNG, PDF로 만듭니다.',
      description:
        '디자인 철학을 먼저 정한 뒤 포스터, 아트워크, 정적인 그래픽을 PNG나 PDF 파일로 만듭니다. 화면 UI가 아니라 한 장짜리 시각물을 만들 때 씁니다.',
    },
    {
      name: 'algorithmic-art',
      category: '디자인',
      tags: ['p5.js', '제너러티브 아트'],
      summary: 'p5.js 코드로 알고리즘 기반 아트를 만듭니다.',
      description:
        'p5.js로 제너러티브 아트를 만듭니다. 시드 기반 난수와 조절 가능한 매개변수를 써서 같은 결과를 다시 만들고 변형할 수 있습니다.',
    },
    {
      name: 'webapp-testing',
      category: '테스트·디버깅',
      tags: ['Playwright', '브라우저', '스크린샷'],
      summary: 'Playwright로 로컬 웹 앱을 열어 동작을 확인하고 스크린샷을 찍습니다.',
      description:
        '로컬에서 실행 중인 웹 앱을 Playwright로 조작해 프런트엔드 동작을 검증합니다. UI 디버깅, 스크린샷 캡처, 브라우저 로그 확인에 씁니다.',
    },
    {
      name: 'skill-creator',
      category: '스킬·도구 제작',
      tags: ['SKILL.md', '스킬 작성'],
      summary: '새 스킬을 만들고 기존 스킬을 개선하는 과정을 안내합니다.',
      description:
        '스킬의 폴더 구조, SKILL.md 작성법, 설명문 다듬기를 안내합니다. 직접 스킬을 만들거나 이미 있는 스킬이 잘 호출되도록 고칠 때 씁니다.',
    },
    {
      name: 'mcp-builder',
      category: '스킬·도구 제작',
      tags: ['MCP', '서버', 'API 연동'],
      summary: '외부 서비스와 연결하는 MCP 서버를 설계하고 구현합니다.',
      description:
        'LLM이 외부 서비스를 쓸 수 있게 하는 MCP 서버 제작 가이드입니다. 도구 설계, Python·TypeScript 구현, 평가 작성까지 다룹니다.',
    },
  ]),
  ...fromRepo('obra/superpowers', '2026-12-23', [
    {
      name: 'brainstorming',
      category: '개발 워크플로',
      tags: ['설계', '요구사항'],
      summary: '구현 전에 질문으로 요구사항과 설계를 구체화합니다.',
      description:
        '코드를 쓰기 전에 한 번에 하나씩 질문하며 목적, 제약, 설계를 정리합니다. 새 기능이나 구조 변경처럼 방향을 먼저 정해야 하는 작업에 씁니다.',
    },
    {
      name: 'writing-plans',
      category: '개발 워크플로',
      tags: ['구현 계획', '작업 분해'],
      summary: '정해진 설계를 작은 단계의 구현 계획으로 풀어 씁니다.',
      description:
        '설계가 정해진 뒤 파일 경로와 검증 방법까지 포함한 단계별 구현 계획을 작성합니다. 여러 단계로 이어지는 작업을 시작하기 전에 씁니다.',
    },
    {
      name: 'using-git-worktrees',
      category: '개발 워크플로',
      tags: ['git', 'worktree', '브랜치'],
      summary: 'git worktree로 현재 작업과 분리된 작업 공간을 만듭니다.',
      description:
        '기능 작업을 시작할 때 git worktree로 별도 디렉터리를 만들어 현재 작업 공간과 분리합니다. 여러 작업을 동시에 진행할 때 씁니다.',
    },
    {
      name: 'requesting-code-review',
      category: '개발 워크플로',
      tags: ['코드 리뷰', '검토'],
      summary: '작업을 마친 뒤 요구사항에 맞는지 코드 리뷰를 요청합니다.',
      description:
        '기능 구현이나 큰 작업 단위를 끝낸 뒤, 병합 전에 리뷰를 요청해 요구사항 충족 여부와 문제를 확인합니다.',
    },
    {
      name: 'test-driven-development',
      category: '테스트·디버깅',
      tags: ['TDD', '테스트'],
      summary: '실패하는 테스트를 먼저 쓰고 구현하는 순서를 지키게 합니다.',
      description:
        '실패하는 테스트 작성, 통과시키는 최소 구현, 리팩터링 순서로 진행합니다. 기능 추가와 버그 수정을 테스트부터 시작하고 싶을 때 씁니다.',
    },
    {
      name: 'systematic-debugging',
      category: '테스트·디버깅',
      tags: ['디버깅', '근본 원인'],
      summary: '수정안을 내기 전에 근본 원인부터 조사하게 합니다.',
      description:
        '버그, 테스트 실패, 예상과 다른 동작을 만났을 때 원인 조사, 패턴 분석, 가설 검증을 거친 뒤 수정합니다. 추측으로 고치는 일을 막습니다.',
    },
    {
      name: 'verification-before-completion',
      category: '테스트·디버깅',
      tags: ['검증', '완료 확인'],
      summary: '완료했다고 말하기 전에 검증 명령을 실행해 결과를 확인합니다.',
      description:
        '작업이 끝났다거나 고쳐졌다고 말하기 전에 테스트나 빌드 같은 검증 명령을 실제로 실행하고, 그 출력을 근거로 삼게 합니다.',
    },
  ]),
];

export function getSkill(id: string): Skill | undefined {
  return SKILLS.find((skill) => skill.id === id);
}

export function githubUrl(skill: Skill): string {
  return `https://github.com/${skill.repo}/tree/main/${skill.path}`;
}

export function installCommand(skill: Skill): string {
  return `npx skills add ${skill.repo} --skill ${skill.name}`;
}
