import { useSyncExternalStore } from 'react';

export interface Review {
  id: string;
  skillId: string;
  author: string;
  /** 1~5 */
  rating: number;
  body: string;
  /** ISO 날짜 문자열 */
  createdAt: string;
}

export interface ReviewStats {
  count: number;
  /** 리뷰가 없으면 0 */
  average: number;
}

/**
 * 리뷰 저장소.
 *
 * 지금은 브라우저 localStorage에 저장합니다. 그래서 리뷰는 작성한 브라우저에서만 보입니다.
 * 여러 사람이 리뷰를 함께 보려면 이 파일의 load/save만 서버 호출(예: Supabase)로 바꾸면 됩니다.
 * 화면 쪽은 useReviews, addReview, removeReview만 사용합니다.
 */
const STORAGE_KEY = 'claude-skill-collection.reviews.v1';

type ReviewMap = Record<string, Review[]>;

const EMPTY: Review[] = [];
let cache: ReviewMap = load();
const listeners = new Set<() => void>();

function load(): ReviewMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? (parsed as ReviewMap) : {};
  } catch {
    return {};
  }
}

function save(next: ReviewMap): void {
  cache = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // 저장 공간을 쓸 수 없어도 현재 탭에서는 메모리 값으로 동작합니다.
  }
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      cache = load();
      listener();
    }
  };
  window.addEventListener('storage', onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

export function addReview(input: Omit<Review, 'id' | 'createdAt'>): void {
  const review: Review = {
    ...input,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
  };
  save({ ...cache, [input.skillId]: [review, ...(cache[input.skillId] ?? [])] });
}

export function removeReview(skillId: string, reviewId: string): void {
  const rest = (cache[skillId] ?? []).filter((review) => review.id !== reviewId);
  save({ ...cache, [skillId]: rest });
}

export function statsOf(reviews: Review[]): ReviewStats {
  if (reviews.length === 0) return { count: 0, average: 0 };
  const total = reviews.reduce((sum, review) => sum + review.rating, 0);
  return { count: reviews.length, average: total / reviews.length };
}

/** 스킬 하나의 리뷰 목록 (최신순) */
export function useReviews(skillId: string): Review[] {
  return useSyncExternalStore(subscribe, () => cache[skillId] ?? EMPTY);
}

/** 모든 스킬의 리뷰. 목록 화면의 평점 표시와 정렬에 사용합니다. */
export function useAllReviews(): ReviewMap {
  return useSyncExternalStore(subscribe, () => cache);
}
