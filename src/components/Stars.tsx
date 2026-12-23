interface StarsProps {
  /** 0~5. 소수는 반올림해서 표시합니다. */
  value: number;
}

/** 읽기 전용 별점 표시 */
export function Stars({ value }: StarsProps) {
  const filled = Math.round(value);
  return (
    <span className="stars" role="img" aria-label={`5점 만점에 ${value.toFixed(1)}점`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <span key={n} className={n <= filled ? 'star is-on' : 'star'} aria-hidden="true">
          ★
        </span>
      ))}
    </span>
  );
}
