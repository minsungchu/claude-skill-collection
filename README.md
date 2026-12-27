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
| `src/data/catalog.ts` | 스킬 목록. 스킬을 추가할 때 이 파일을 수정합니다. |
| `src/data/skills.ts` | 데이터 형식, 카테고리와 주제 정의 |
| `src/lib/filter.ts` | 검색, 필터, 정렬 로직 |
| `src/lib/reviews.ts` | 리뷰 저장소 |
| `src/pages/ListPage.tsx` | 카드 목록 화면 |
| `src/pages/DetailPage.tsx` | 스킬 상세와 리뷰 화면 |
| `src/components/` | 카드, 필터, 별점, 리뷰 입력 폼 |
| `src/styles.css` | 다크 테마 스타일. 색과 글꼴은 파일 맨 위 `:root` 토큰에서 바꿉니다. |

기술 스택은 Vite, React, TypeScript입니다. 주소는 해시 라우팅(`#/skill/<id>`)을 써서 GitHub Pages 같은 정적 호스팅에 그대로 올릴 수 있습니다.

## 스킬 목록

`src/data/catalog.ts`에 스킬 113개가 들어 있습니다. 아래 저장소를 내려받아 각 SKILL.md의 이름과 경로를 확인했고, 설명은 SKILL.md의 description을 한국어로 요약했습니다.

| 저장소 | 구분 |
| --- | --- |
| `anthropics/claude-plugins-official` | Anthropic 공식 플러그인 마켓플레이스 |
| `anthropics/knowledge-work-plugins` | Anthropic 공식 |
| `anthropics/skills` | Anthropic 공식 |
| `obra/superpowers`, `mattpocock/skills`, `vercel-labs/agent-skills`, `trailofbits/skills`, `wshobson/agents`, `ComposioHQ/awesome-claude-skills`, `facebook/astryx`, `Nutlope/hallmark`, `21st-dev/magic-mcp`, `lucasmarkes/hairline`, `heydamir/unslop`, `magicuidesign/magicui`, `educlopez/smoothui` | 커뮤니티 |

분류는 카테고리 3개와 그 안의 주제로 나눕니다.

- 개발: 기획, 디자인, 구현, 아키텍처, 리뷰, 배포
- 코드 분석: 아키텍처 분석, 코드 스타일 분석, 리뷰
- 작업 정리·공유: 일정관리, 작업관리, 리포팅, 메신저

이 사이트는 스킬의 안전성을 검증하지 않습니다. 설치 전에 원문을 확인해야 합니다.

## 스킬 추가

`src/data/catalog.ts`의 배열에 항목을 추가합니다. `repo`, `branch`, `path`로 GitHub 링크와 설치 명령이 만들어집니다. 카테고리와 주제는 `src/data/skills.ts`의 `TOPICS`에 정의된 값을 씁니다.

## 리뷰 저장 방식

리뷰는 지금 브라우저 `localStorage`에 저장합니다. 그래서 작성한 브라우저에서만 보이고 다른 사람과 공유되지 않습니다.

여러 사람이 리뷰를 함께 보려면 서버 저장소가 필요합니다. `src/lib/reviews.ts`의 `load`, `save`를 서버 호출로 바꾸면 되고, 화면 코드는 `useReviews`, `addReview`, `removeReview`만 사용하므로 수정할 필요가 없습니다. 공개 리뷰로 바꿀 때는 로그인과 신고·삭제 권한도 함께 정해야 합니다.
