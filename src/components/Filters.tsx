import type { CSSProperties } from 'react';
import { CATEGORIES, CATEGORY_COLOR, SKILLS, type Category } from '../data/skills';
import { toggle, type Query } from '../lib/filter';

interface FiltersProps {
  query: Query;
  onChange: (next: Query) => void;
}

const REPOS = Array.from(new Set(SKILLS.map((skill) => skill.repo))).sort();

function countBy(predicate: (skill: (typeof SKILLS)[number]) => boolean): number {
  return SKILLS.filter(predicate).length;
}

export function Filters({ query, onChange }: FiltersProps) {
  return (
    <aside className="filters" aria-label="필터">
      <fieldset className="filter-group">
        <legend>카테고리</legend>
        {CATEGORIES.map((category: Category) => (
          <label
            key={category}
            className="filter-option"
            style={{ '--category': CATEGORY_COLOR[category] } as CSSProperties}
          >
            <input
              type="checkbox"
              checked={query.categories.includes(category)}
              onChange={() => onChange({ ...query, categories: toggle(query.categories, category) })}
            />
            <span className="category-dot" aria-hidden="true" />
            <span className="filter-label">{category}</span>
            <span className="filter-count">{countBy((skill) => skill.category === category)}</span>
          </label>
        ))}
      </fieldset>

      <fieldset className="filter-group">
        <legend>저장소</legend>
        {REPOS.map((repo) => (
          <label key={repo} className="filter-option">
            <input
              type="checkbox"
              checked={query.repos.includes(repo)}
              onChange={() => onChange({ ...query, repos: toggle(query.repos, repo) })}
            />
            <span className="filter-label">{repo}</span>
            <span className="filter-count">{countBy((skill) => skill.repo === repo)}</span>
          </label>
        ))}
      </fieldset>
    </aside>
  );
}
