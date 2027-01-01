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

`src/data/catalog.ts`에 스킬 152개가 들어 있습니다(일반 52개, 블렌더 100개). 각 저장소를 내려받아 SKILL.md의 이름과 경로를 확인했고, 설명과 활용법은 SKILL.md 원문을 읽고 한국어로 작성했습니다.

분류는 카테고리와 그 안의 주제로 나눕니다.

- 개발: 기획, 디자인, 구현, 아키텍처, 리뷰, 배포
- 코드 분석: 아키텍처 분석, 코드 스타일 분석, 리뷰
- 작업 정리·공유: 일정관리, 작업관리, 리포팅, 메신저
- 콘텐츠 제작: 영상
- 블렌더: 기본·스크립트, 모델링, 재질·텍스처, 리깅·애니메이션, 조명·렌더·카메라, 시뮬레이션·효과, 게임 에셋·내보내기, 이미지→3D, 제품 영상, 아트 스타일

### 남기는 기준 (2026-12-27 정리)

113개에서 52개로 줄였습니다. 남긴 기준은 세 가지입니다.

1. skills.sh 누적 설치 수 상위 600위 안에 있는 스킬 (36개). 카드와 상세 화면에 설치 수를 표시합니다.
2. 직접 지정해 추가한 스킬 (9개). 유튜브 영상에서 소개된 디자인·영상 스킬입니다.
3. 위 기준으로 비게 되는 주제를 채우는 Anthropic 공식 스킬 (7개). 플러그인 마켓플레이스로 배포되는 스킬은 skills.sh 집계에 잡히지 않아 설치 수가 없습니다.

### 블렌더 스킬 (2027-01-01 추가)

별이 많은 저장소 3곳(`arjun988/blender-skills`, `EL4CTEO/blender-skills`, `kevinbadi/blender-skills`)의 91개와, 그 밖의 저장소에서 주제별로 1개씩 고른 9개를 합쳐 100개를 등록했습니다. `arjun988/blender-skills`의 95개 중 분량이 짧은 분위기·장르별 아트 방향 스킬 48개는 제외했습니다. 블렌더 스킬은 skills.sh 설치 수를 스킬별로 확인하지 못해 저장소 별 수만 표시합니다.

이 사이트는 스킬의 안전성을 검증하지 않습니다. 설치 전에 원문을 확인해야 합니다.

## 스킬 추가

`src/data/catalog.ts`의 배열에 항목을 추가합니다. `repo`, `branch`, `path`로 GitHub 링크와 설치 명령이 만들어집니다. 상세 화면에는 `description`(설명), `useCases`(어디에 쓰나), `examples`(활용 예시), `howTo`(이렇게 씁니다)가 순서대로 표시되고, 백틱으로 감싼 부분은 코드로 보입니다. 인기도는 `installs`·`weeklyInstalls`(skills.sh 설치 수)와 `repoStars`(저장소 GitHub 별 수)로 표시합니다. 카테고리와 주제는 `src/data/skills.ts`의 `TOPICS`에 정의된 값을 씁니다.

## 리뷰 저장 방식

리뷰는 지금 브라우저 `localStorage`에 저장합니다. 그래서 작성한 브라우저에서만 보이고 다른 사람과 공유되지 않습니다.

여러 사람이 리뷰를 함께 보려면 서버 저장소가 필요합니다. `src/lib/reviews.ts`의 `load`, `save`를 서버 호출로 바꾸면 되고, 화면 코드는 `useReviews`, `addReview`, `removeReview`만 사용하므로 수정할 필요가 없습니다. 공개 리뷰로 바꿀 때는 로그인과 신고·삭제 권한도 함께 정해야 합니다.
