import { Filters } from '../components/Filters';
import { SkillCard } from '../components/SkillCard';
import { SKILLS } from '../data/skills';
import { applyQuery, EMPTY_QUERY, isFiltered, SORT_OPTIONS, type Query, type SortKey } from '../lib/filter';
import { statsOf, useAllReviews } from '../lib/reviews';

interface ListPageProps {
  query: Query;
  onQueryChange: (next: Query) => void;
}

export function ListPage({ query, onQueryChange }: ListPageProps) {
  const reviews = useAllReviews();
  const results = applyQuery(SKILLS, query, reviews);
  const filtered = isFiltered(query);

  return (
    <main className="page">
      <section className="search-bar" aria-label="검색과 정렬">
        <label className="search">
          <span className="sr-only">스킬 검색</span>
          <svg className="search-icon" viewBox="0 0 20 20" aria-hidden="true">
            <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M12.8 12.8 17 17" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={query.text}
            onChange={(event) => onQueryChange({ ...query, text: event.target.value })}
            placeholder="이름, 설명, 태그로 검색"
          />
        </label>
        <label className="sort">
          <span>정렬</span>
          <select
            value={query.sort}
            onChange={(event) => onQueryChange({ ...query, sort: event.target.value as SortKey })}
          >
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </section>

      <div className="layout">
        <Filters query={query} onChange={onQueryChange} />

        <section className="results" aria-label="스킬 목록">
          <div className="results-head">
            <p aria-live="polite">
              {filtered ? `${SKILLS.length}개 중 ${results.length}개` : `스킬 ${SKILLS.length}개`}
            </p>
            {filtered && (
              <button
                type="button"
                className="button is-text"
                onClick={() => onQueryChange({ ...EMPTY_QUERY, sort: query.sort })}
              >
                필터 지우기
              </button>
            )}
          </div>

          {results.length > 0 ? (
            <ul className="grid">
              {results.map((skill) => (
                <SkillCard key={skill.id} skill={skill} stats={statsOf(reviews[skill.id] ?? [])} />
              ))}
            </ul>
          ) : (
            <div className="empty">
              <p className="empty-title">조건에 맞는 스킬이 없습니다</p>
              <p>검색어를 줄이거나 필터를 지워 보세요.</p>
              <button
                type="button"
                className="button"
                onClick={() => onQueryChange({ ...EMPTY_QUERY, sort: query.sort })}
              >
                필터 지우기
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
