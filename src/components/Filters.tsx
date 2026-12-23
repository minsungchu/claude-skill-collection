import type { CSSProperties } from 'react';
import { CATEGORIES, CATEGORY_COLOR, isOfficial, SKILLS, TOPICS, topicKey, type Skill } from '../data/skills';
import { toggle, type Publisher, type Query } from '../lib/filter';

interface FiltersProps {
  query: Query;
  onChange: (next: Query) => void;
}

const REPOS = Array.from(new Set(SKILLS.map((skill) => skill.repo))).sort((a, b) =>
  a.toLowerCase().localeCompare(b.toLowerCase()),
);

const PUBLISHERS: { value: Publisher; label: string }[] = [
  { value: 'official', label: 'Anthropic 공식' },
  { value: 'community', label: '커뮤니티' },
];

function countBy(predicate: (skill: Skill) => boolean): number {
  return SKILLS.filter(predicate).length;
}

export function Filters({ query, onChange }: FiltersProps) {
  return (
    <aside className="filters" aria-label="필터">
      {CATEGORIES.map((category) => {
        const categoryOn = query.categories.includes(category);
        return (
          <fieldset
            key={category}
            className="filter-group"
            style={{ '--category': CATEGORY_COLOR[category] } as CSSProperties}
          >
            <legend className="sr-only">{category}</legend>
            <label className="filter-option is-category">
              <input
                type="checkbox"
                checked={categoryOn}
                onChange={() => onChange({ ...query, categories: toggle(query.categories, category) })}
              />
              <span className="category-dot" aria-hidden="true" />
              <span className="filter-label">{category} 전체</span>
              <span className="filter-count">{countBy((skill) => skill.category === category)}</span>
            </label>
            {TOPICS[category].map((topic) => {
              const key = topicKey(category, topic);
              return (
                <label key={key} className="filter-option is-topic">
                  <input
                    type="checkbox"
                    checked={categoryOn || query.topics.includes(key)}
                    disabled={categoryOn}
                    onChange={() => onChange({ ...query, topics: toggle(query.topics, key) })}
                  />
                  <span className="filter-label">{topic}</span>
                  <span className="filter-count">
                    {countBy((skill) => skill.category === category && skill.topic === topic)}
                  </span>
                </label>
              );
            })}
          </fieldset>
        );
      })}

      <fieldset className="filter-group">
        <legend>출처</legend>
        {PUBLISHERS.map((publisher) => (
          <label key={publisher.value} className="filter-option">
            <input
              type="checkbox"
              checked={query.publishers.includes(publisher.value)}
              onChange={() => onChange({ ...query, publishers: toggle(query.publishers, publisher.value) })}
            />
            <span className="filter-label">{publisher.label}</span>
            <span className="filter-count">
              {countBy((skill) => isOfficial(skill) === (publisher.value === 'official'))}
            </span>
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
