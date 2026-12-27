import { isOfficial, topicKey, type Category, type Skill } from '../data/skills';
import { statsOf, type Review } from './reviews';

export type SortKey = 'installs' | 'name' | 'rating' | 'reviews' | 'recent';

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'installs', label: '인기순' },
  { value: 'name', label: '이름순' },
  { value: 'rating', label: '평점 높은순' },
  { value: 'reviews', label: '리뷰 많은순' },
  { value: 'recent', label: '최근 추가순' },
];

export type Publisher = 'official' | 'community';

export interface Query {
  text: string;
  /** 선택한 카테고리. 카테고리를 고르면 그 안의 모든 주제가 포함됩니다. */
  categories: Category[];
  /** 선택한 주제. topicKey() 값 */
  topics: string[];
  publishers: Publisher[];
  repos: string[];
  sort: SortKey;
}

export const EMPTY_QUERY: Query = {
  text: '',
  categories: [],
  topics: [],
  publishers: [],
  repos: [],
  sort: 'installs',
};

export function isFiltered(query: Query): boolean {
  return (
    query.text.trim() !== '' ||
    query.categories.length > 0 ||
    query.topics.length > 0 ||
    query.publishers.length > 0 ||
    query.repos.length > 0
  );
}

function matchesText(skill: Skill, text: string): boolean {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const haystack = [
    skill.name,
    skill.repo,
    skill.category,
    skill.topic,
    skill.summary,
    skill.description,
    ...skill.tags,
  ]
    .join(' ')
    .toLowerCase();
  return words.every((word) => haystack.includes(word));
}

function matchesSubject(skill: Skill, query: Query): boolean {
  if (query.categories.length === 0 && query.topics.length === 0) return true;
  return (
    query.categories.includes(skill.category) ||
    query.topics.includes(topicKey(skill.category, skill.topic))
  );
}

export function applyQuery(skills: Skill[], query: Query, reviews: Record<string, Review[]>): Skill[] {
  const filtered = skills.filter(
    (skill) =>
      matchesText(skill, query.text) &&
      matchesSubject(skill, query) &&
      (query.publishers.length === 0 ||
        query.publishers.includes(isOfficial(skill) ? 'official' : 'community')) &&
      (query.repos.length === 0 || query.repos.includes(skill.repo)),
  );

  const byName = (a: Skill, b: Skill) => a.name.localeCompare(b.name) || a.repo.localeCompare(b.repo);
  const stats = (skill: Skill) => statsOf(reviews[skill.id] ?? []);

  return [...filtered].sort((a, b) => {
    switch (query.sort) {
      case 'installs':
        // 설치 수가 집계된 스킬을 먼저, 그다음은 저장소 별 수 순서로 놓습니다.
        return (b.installs ?? 0) - (a.installs ?? 0) || b.repoStars - a.repoStars || byName(a, b);
      case 'rating':
        return stats(b).average - stats(a).average || stats(b).count - stats(a).count || byName(a, b);
      case 'reviews':
        return stats(b).count - stats(a).count || byName(a, b);
      case 'recent':
        return b.addedAt.localeCompare(a.addedAt) || byName(a, b);
      default:
        return byName(a, b);
    }
  });
}

export function toggle<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}
