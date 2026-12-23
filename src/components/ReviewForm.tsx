import { useState, type FormEvent } from 'react';
import { addReview } from '../lib/reviews';

interface ReviewFormProps {
  skillId: string;
}

const RATING_LABELS = ['', '별로예요', '아쉬워요', '보통이에요', '좋아요', '아주 좋아요'];

export function ReviewForm({ skillId }: ReviewFormProps) {
  const [author, setAuthor] = useState('');
  const [rating, setRating] = useState(0);
  const [body, setBody] = useState('');
  const [error, setError] = useState('');

  function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (rating === 0) {
      setError('별점을 선택해 주세요.');
      return;
    }
    if (body.trim().length < 5) {
      setError('리뷰 내용을 5자 이상 적어 주세요.');
      return;
    }
    addReview({ skillId, author: author.trim() || '익명', rating, body: body.trim() });
    setRating(0);
    setBody('');
    setError('');
  }

  return (
    <form className="review-form" onSubmit={handleSubmit} noValidate>
      <h3>리뷰 쓰기</h3>

      <fieldset className="rating-input">
        <legend>별점</legend>
        <div className="rating-stars">
          {[1, 2, 3, 4, 5].map((n) => (
            <label key={n} className={n <= rating ? 'rating-star is-on' : 'rating-star'}>
              <input
                type="radio"
                name="rating"
                value={n}
                checked={rating === n}
                onChange={() => setRating(n)}
              />
              <span aria-hidden="true">★</span>
              <span className="sr-only">{n}점</span>
            </label>
          ))}
          <span className="rating-text" aria-live="polite">
            {RATING_LABELS[rating]}
          </span>
        </div>
      </fieldset>

      <label className="field">
        <span>닉네임</span>
        <input
          type="text"
          value={author}
          onChange={(event) => setAuthor(event.target.value)}
          placeholder="비워 두면 익명으로 등록됩니다"
          maxLength={30}
          autoComplete="nickname"
        />
      </label>

      <label className="field">
        <span>내용</span>
        <textarea
          value={body}
          onChange={(event) => setBody(event.target.value)}
          placeholder="어떤 작업에 써 봤고 결과가 어땠는지 적어 주세요"
          rows={4}
          maxLength={1000}
        />
      </label>

      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <button type="submit" className="button is-primary">
        리뷰 등록
      </button>
    </form>
  );
}
