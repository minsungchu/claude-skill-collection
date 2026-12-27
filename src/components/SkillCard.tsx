import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORY_COLOR, formatCount, type Skill } from '../data/skills';
import type { ReviewStats } from '../lib/reviews';

interface SkillCardProps {
  skill: Skill;
  stats: ReviewStats;
}

export function SkillCard({ skill, stats }: SkillCardProps) {
  const style = { '--category': CATEGORY_COLOR[skill.category] } as CSSProperties;

  return (
    <li className="card" style={style}>
      <Link to={`/skill/${skill.id}`} className="card-link">
        <p className="card-repo">
          <span>{skill.repo}</span>
          <span className="card-installs">
            {skill.installs !== undefined
              ? `설치 ${formatCount(skill.installs)}`
              : `저장소 별 ${formatCount(skill.repoStars)}`}
          </span>
        </p>
        <h2 className="card-name">{skill.name}</h2>
        <p className="card-summary">{skill.summary}</p>
        <div className="card-foot">
          <span className="category">
            <span className="category-dot" aria-hidden="true" />
            {skill.category}
            <span className="category-topic">{skill.topic}</span>
          </span>
          {stats.count > 0 ? (
            <span className="card-rating">
              <span className="star is-on" aria-hidden="true">
                ★
              </span>
              <span>
                {stats.average.toFixed(1)}
                <span className="card-rating-count"> 리뷰 {stats.count}개</span>
              </span>
            </span>
          ) : (
            <span className="card-rating is-empty">리뷰 없음</span>
          )}
        </div>
      </Link>
    </li>
  );
}
