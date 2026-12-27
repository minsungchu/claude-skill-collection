import { useEffect, useState, type CSSProperties } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ReviewForm } from '../components/ReviewForm';
import { Stars } from '../components/Stars';
import { CATEGORY_COLOR, formatCount, getSkill, githubUrl, installCommand, isOfficial } from '../data/skills';
import { removeReview, statsOf, useReviews } from '../lib/reviews';

const dateFormat = new Intl.DateTimeFormat('ko-KR', { dateStyle: 'medium' });

/** `백틱`으로 감싼 부분을 코드로 표시합니다. */
function withCode(text: string) {
  return text.split('`').map((part, index) => (index % 2 === 1 ? <code key={index}>{part}</code> : part));
}

export function DetailPage() {
  const { id = '' } = useParams();
  const skill = getSkill(id);
  const reviews = useReviews(id);
  const stats = statsOf(reviews);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!skill) {
    return (
      <main className="page">
        <div className="empty">
          <p className="empty-title">스킬을 찾을 수 없습니다</p>
          <p>주소가 바뀌었거나 목록에서 빠진 스킬입니다.</p>
          <Link to="/" className="button">
            목록으로
          </Link>
        </div>
      </main>
    );
  }

  const command = installCommand(skill);

  async function copyCommand() {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <main className="page detail" style={{ '--category': CATEGORY_COLOR[skill.category] } as CSSProperties}>
      <Link to="/" className="back-link">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M9.5 3.5 5 8l4.5 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        목록으로
      </Link>

      <header className="detail-head">
        <p className="detail-repo">
          {skill.repo}/{skill.path}
        </p>
        <h1>{skill.name}</h1>
        <p className="detail-summary">{skill.summary}</p>
        <div className="detail-meta">
          <span className="category">
            <span className="category-dot" aria-hidden="true" />
            {skill.category}
            <span className="category-topic">{skill.topic}</span>
          </span>
          {stats.count > 0 ? (
            <a href="#reviews" className="detail-rating">
              <Stars value={stats.average} />
              <span>
                {stats.average.toFixed(1)} (리뷰 {stats.count}개)
              </span>
            </a>
          ) : (
            <a href="#reviews" className="detail-rating is-empty">
              리뷰 없음
            </a>
          )}
        </div>
      </header>

      <div className="detail-body">
        <div className="detail-main">
          <section>
            <h2>설명</h2>
            <p className="prose">{withCode(skill.description)}</p>
            <ul className="tags" aria-label="태그">
              {skill.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2>어디에 쓰나</h2>
            <ul className="points">
              {skill.useCases.map((item) => (
                <li key={item}>{withCode(item)}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2>활용 예시</h2>
            <ul className="examples">
              {skill.examples.map((item) => (
                <li key={item}>{withCode(item)}</li>
              ))}
            </ul>
          </section>

          <section>
            <h2>이렇게 씁니다</h2>
            <ul className="points">
              {skill.howTo.map((item) => (
                <li key={item}>{withCode(item)}</li>
              ))}
            </ul>
            <p className="notice">
              설치한 스킬은 요청 내용이 맞으면 Claude Code가 알아서 적용합니다. <code>/스킬이름</code>으로 직접 부를 수도 있습니다.
            </p>
          </section>

          <section id="reviews" className="reviews">
            <h2>리뷰 {stats.count > 0 && <span className="count">{stats.count}</span>}</h2>

            {reviews.length > 0 ? (
              <ul className="review-list">
                {reviews.map((review) => (
                  <li key={review.id} className="review">
                    <div className="review-head">
                      <strong>{review.author}</strong>
                      <Stars value={review.rating} />
                      <time dateTime={review.createdAt}>{dateFormat.format(new Date(review.createdAt))}</time>
                      <button
                        type="button"
                        className="button is-text"
                        onClick={() => removeReview(skill.id, review.id)}
                        aria-label={`${review.author}의 리뷰 삭제`}
                      >
                        삭제
                      </button>
                    </div>
                    <p className="prose">{review.body}</p>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="reviews-empty">아직 리뷰가 없습니다. 써 본 경험을 첫 리뷰로 남겨 주세요.</p>
            )}

            <ReviewForm skillId={skill.id} />
            <p className="notice">리뷰는 지금 이 브라우저에만 저장됩니다. 다른 사람에게는 보이지 않습니다.</p>
          </section>
        </div>

        <aside className="detail-side" aria-label="설치와 원문">
          <h2>설치</h2>
          <div className="command">
            <code>{command}</code>
          </div>
          <button type="button" className="button" onClick={copyCommand}>
            {copied ? '복사됨' : '설치 명령 복사'}
          </button>
          <p className="side-note">
            이 사이트는 스킬의 안전성을 검증하지 않습니다. 설치 전에 GitHub에서 SKILL.md와 스크립트 내용을 확인하세요.
          </p>
          <a className="button is-primary" href={githubUrl(skill)} target="_blank" rel="noreferrer">
            GitHub에서 보기
          </a>
          <h2 className="side-heading">인기도</h2>
          <dl className="facts is-popularity">
            <div>
              <dt>누적 설치</dt>
              <dd>{skill.installs !== undefined ? formatCount(skill.installs) : '집계 없음'}</dd>
            </div>
            <div>
              <dt>최근 1주 설치</dt>
              <dd>{skill.weeklyInstalls !== undefined ? skill.weeklyInstalls.toLocaleString('ko-KR') : '집계 없음'}</dd>
            </div>
            <div>
              <dt>저장소 GitHub 별</dt>
              <dd>{formatCount(skill.repoStars)}</dd>
            </div>
          </dl>
          <p className="side-note">
            설치 수는 skills.sh 기준이며 플러그인으로 설치한 경우는 포함되지 않습니다. 별 수는 저장소 전체의 수치입니다. 2026-12-27 기준.
          </p>
          <dl className="facts">
            <div>
              <dt>저장소</dt>
              <dd>{skill.repo}</dd>
            </div>
            <div>
              <dt>출처</dt>
              <dd>{isOfficial(skill) ? 'Anthropic 공식' : '커뮤니티'}</dd>
            </div>
            <div>
              <dt>추가한 날</dt>
              <dd>{dateFormat.format(new Date(skill.addedAt))}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </main>
  );
}
