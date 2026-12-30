# 수능 공부 기록

수능 준비의 전체 가이드라인, 과목별 노하우, 기간별 학습 전략을 기록하는 사이트입니다. 화면은 GitHub Pages에서, 저장된 내용은 Cloudflare Workers와 D1에서 제공합니다.

## 내용 수정

비밀값이 들어 있는 관리자 링크(`admin.html#비밀값`)를 열어 수정하고 **저장**을 누릅니다. 로그인은 필요 없으며, 사이트를 새로고침하면 바로 반영됩니다. 링크를 아는 사람은 누구나 수정할 수 있으니 공개된 곳에 적지 마세요.

## 파일

| 파일 | 역할 |
| --- | --- |
| `index.html`, `study-notes.js`, `style.css` | 공개 사이트 |
| `admin.html`, `admin.js`, `admin.css` | 관리자 페이지 |
| `content.js` | 저장 서버 주소, 서버에 연결되지 않을 때 표시할 기본 내용 |
| `worker/` | 저장 서버 |

관리자 페이지에서 저장한 내용은 `content.js`에 기록되지 않습니다. 저장 서버는 최근 50개 버전을 보관합니다.

## 저장 서버 관리

`worker` 폴더에서 실행합니다.

- 서버 배포: `npx wrangler deploy`
- 비밀값 변경(링크가 유출됐을 때): `npx wrangler secret put ADMIN_KEY`
- PC에서 시험: `.dev.vars`에 `ADMIN_KEY`와 `ALLOWED_ORIGIN=http://localhost:8000`을 적고 `npx wrangler d1 execute csat-study-notes --local --file schema.sql`, `npx wrangler dev`를 차례로 실행합니다. 사이트는 저장소 폴더에서 `python -m http.server 8000`으로 엽니다.
