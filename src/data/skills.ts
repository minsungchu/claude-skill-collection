import { CATALOG } from './catalog';

export type Category = '개발' | '코드 분석' | '작업 정리·공유';

export interface Skill {
  /** URL에 쓰는 고유 값. `<owner>-<repo>--<path>` 형식 */
  id: string;
  /** SKILL.md의 name. 이름이 겹치면 `플러그인:스킬` 형식 */
  name: string;
  /** GitHub `owner/repo` */
  repo: string;
  /** 저장소 기본 브랜치 */
  branch: string;
  /** 저장소 안에서 스킬 폴더 경로 */
  path: string;
  category: Category;
  /** 카테고리 안의 주제. TOPICS에 정의된 값 */
  topic: string;
  tags: string[];
  /** 카드에 보이는 한 줄 설명 */
  summary: string;
  /** 상세 화면 설명: 무엇을 하고 언제 쓰는지 */
  description: string;
  /** 이 모음에 추가한 날짜 (YYYY-MM-DD) */
  addedAt: string;
}

export const CATEGORIES: Category[] = ['개발', '코드 분석', '작업 정리·공유'];

/** 카테고리별 주제. 필터에 이 순서로 표시합니다. */
export const TOPICS: Record<Category, string[]> = {
  개발: ['기획', '디자인', '구현', '아키텍처', '리뷰', '배포'],
  '코드 분석': ['아키텍처 분석', '코드 스타일 분석', '리뷰'],
  '작업 정리·공유': ['일정관리', '작업관리', '리포팅', '메신저'],
};

/** 카테고리별 표시 색. 카드 왼쪽 선과 점에 사용합니다. */
export const CATEGORY_COLOR: Record<Category, string> = {
  개발: '#7fb2e5',
  '코드 분석': '#e6a96b',
  '작업 정리·공유': '#86cda4',
};

/** Anthropic이 운영하는 저장소. 출처 표시에 사용합니다. */
const OFFICIAL_REPOS = new Set([
  'anthropics/skills',
  'anthropics/claude-plugins-official',
  'anthropics/knowledge-work-plugins',
]);

export function isOfficial(skill: Skill): boolean {
  return OFFICIAL_REPOS.has(skill.repo);
}

/** 주제 필터에 쓰는 키. 카테고리가 달라도 주제 이름이 같을 수 있어 둘을 묶습니다. */
export function topicKey(category: Category, topic: string): string {
  return `${category}/${topic}`;
}

/** 스킬을 추가하거나 고치려면 `catalog.ts`를 수정합니다. */
export const SKILLS: Skill[] = CATALOG;

export function getSkill(id: string): Skill | undefined {
  return SKILLS.find((skill) => skill.id === id);
}

export function githubUrl(skill: Skill): string {
  return `https://github.com/${skill.repo}/tree/${skill.branch}/${skill.path}`;
}

export function installCommand(skill: Skill): string {
  return `npx skills add ${githubUrl(skill)}`;
}
