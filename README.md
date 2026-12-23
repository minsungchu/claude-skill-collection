# claude-skill-collection

Claude Code 스킬을 카드로 모아 보여 주는 웹사이트입니다. 필터, 정렬, 텍스트 검색으로 스킬을 찾고, 카드를 누르면 상세 화면에서 설명을 보고 리뷰를 남길 수 있습니다.

## 실행

```bash
npm install
npm run dev      # 개발 서버
npm run build    # 타입 검사 후 dist/ 에 빌드
npm run preview  # 빌드 결과 확인
```

## 배포

`main` 브랜치에 push하면 `.github/workflows/deploy.yml`이 빌드해서 GitHub Pages에 올립니다. 저장소 Settings → Pages → Source가 `GitHub Actions`로 설정되어 있어야 합니다.

주소: https://minsungchu.github.io/claude-skill-collection/

## 구성

| 경로 | 역할 |
| --- | --- |
| `src/data/skills.ts` | 스킬 데이터와 카테고리. 스킬을 추가할 때 이 파일만 수정합니다. |
| `src/lib/filter.ts` | 검색, 필터, 정렬 로직 |
| `src/lib/reviews.ts` | 리뷰 저장소 |
| `src/pages/ListPage.tsx` | 카드 목록 화면 |
| `src/pages/DetailPage.tsx` | 스킬 상세와 리뷰 화면 |
| `src/components/` | 카드, 필터, 별점, 리뷰 입력 폼 |
| `src/styles.css` | 다크 테마 스타일. 색과 글꼴은 파일 맨 위 `:root` 토큰에서 바꿉니다. |

기술 스택은 Vite, React, TypeScript입니다. 주소는 해시 라우팅(`#/skill/<id>`)을 써서 GitHub Pages 같은 정적 호스팅에 그대로 올릴 수 있습니다.

## 스킬 추가

`src/data/skills.ts`의 `SKILLS` 배열에 항목을 추가합니다. 같은 저장소의 스킬은 `fromRepo('owner/repo', '추가한 날짜', [...])` 안에 넣으면 `id`, GitHub 링크, 설치 명령이 자동으로 만들어집니다.

현재 들어 있는 19개는 샘플 데이터입니다. 설명은 각 저장소의 SKILL.md를 요약한 것이므로 공개 전에 원문과 대조해야 합니다.

## 리뷰 저장 방식

리뷰는 지금 브라우저 `localStorage`에 저장합니다. 그래서 작성한 브라우저에서만 보이고 다른 사람과 공유되지 않습니다.

여러 사람이 리뷰를 함께 보려면 서버 저장소가 필요합니다. `src/lib/reviews.ts`의 `load`, `save`를 서버 호출로 바꾸면 되고, 화면 코드는 `useReviews`, `addReview`, `removeReview`만 사용하므로 수정할 필요가 없습니다. 공개 리뷰로 바꿀 때는 로그인과 신고·삭제 권한도 함께 정해야 합니다.
