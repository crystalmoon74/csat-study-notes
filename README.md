# 수능 공부 기록

수능 준비의 전체 가이드라인, 과목별 노하우, 기간별 학습 전략을 기록하는 GitHub Pages용 템플릿입니다. 작업 폴더에서 `index.html`을 열면 미리 볼 수 있습니다.

## 기록 업데이트

`study-notes.js` 위쪽의 `guidelines`, `subjects`, `periods`에서 빈 따옴표 안에 내용을 입력합니다.

| 기록 | 입력 항목 |
| --- | --- |
| `guidelines` | `title`에 항목 제목, `note`에 전체 가이드라인 내용 |
| `books` / `academy` / `lectures` / `references` | `name`에 이름·제목, `timing`에 이용 시기, `note`에 활용법과 소감 |
| `tips` | `note`에 과목별 공부 팁 |
| `periods` | `goal`에 목표, `routine`에 학습 루틴, `review`에 도움이 된 점과 보완점 |

- 교재나 강의가 여러 개라면 해당 배열에 `{ name: "", timing: "", note: "" }`를 쉼표로 구분해 추가합니다. 팁을 여러 개 적으려면 `tips`에 `{ note: "" }`를 추가합니다.
- 빈 항목은 화면에 ‘기록 예정’으로 표시됩니다. 연간 구간의 `months`와 `title`은 실제 일정에 맞게 바꿀 수 있습니다.

GitHub에서 `study-notes.js` 파일의 연필 아이콘을 눌러 수정하고 게시 브랜치에 커밋하면 GitHub Pages가 다시 배포됩니다.
