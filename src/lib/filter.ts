import type { Category, Skill } from '../data/skills';
import { statsOf, type Review } from './reviews';

export type SortKey = 'name' | 'rating' | 'reviews' | 'recent';

export const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'name', label: '이름순' },
  { value: 'rating', label: '평점 높은순' },
  { value: 'reviews', label: '리뷰 많은순' },
  { value: 'recent', label: '최근 추가순' },
];

export interface Query {
  text: string;
  categories: Category[];
  repos: string[];
  sort: SortKey;
}

export const EMPTY_QUERY: Query = { text: '', categories: [], repos: [], sort: 'name' };

export function isFiltered(query: Query): boolean {
  return query.text.trim() !== '' || query.categories.length > 0 || query.repos.length > 0;
}

function matchesText(skill: Skill, text: string): boolean {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  if (words.length === 0) return true;
  const haystack = [skill.name, skill.repo, skill.category, skill.summary, skill.description, ...skill.tags]
    .join(' ')
    .toLowerCase();
  return words.every((word) => haystack.includes(word));
}

export function applyQuery(skills: Skill[], query: Query, reviews: Record<string, Review[]>): Skill[] {
  const filtered = skills.filter(
    (skill) =>
      matchesText(skill, query.text) &&
      (query.categories.length === 0 || query.categories.includes(skill.category)) &&
      (query.repos.length === 0 || query.repos.includes(skill.repo)),
  );

  const byName = (a: Skill, b: Skill) => a.name.localeCompare(b.name);
  const stats = (skill: Skill) => statsOf(reviews[skill.id] ?? []);

  return [...filtered].sort((a, b) => {
    switch (query.sort) {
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
