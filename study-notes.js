// 기록할 때는 아래 빈 따옴표 사이에 내용을 적습니다.
// 같은 종류에 여러 항목을 기록하려면 { name, timing, note } 행을 복사합니다.
// 공개 페이지에 올릴 수 있는 내용만 적어 주세요.
const guidelines = [
  { title: "공부 계획", note: "" },
  { title: "공통 학습 루틴", note: "" },
  { title: "모의고사와 복습", note: "" },
];

const subjects = [
  {
    id: "korean", title: "국어",
    books: [
      { name: "국일만 2.0 (독서, 문학)", note: "기본적인 독해법을 잡기 위해 반드시 읽어볼 것. 독서편과 문학편을 모두 읽는 데 2주 이상 걸리지 않음" },
      { name: "마더텅 기출문제집", note: "인강 기출문제집이 있다면 불필요" },
    ],
    academy: [{ name: "", timing: "", note: "" }],
    lectures: [
      { name: "김승리T (대성), 김동욱T (메가)", note: "인강 추천은 참고만 해도 된다. 먼저 국일만 2.0으로 기본적인 독해법을 잡고, 김동욱T와 김승리T 커리큘럼을 함께 따라가는 것을 추천한다." },
      { note: "김동욱T 인강은 독서 파트만 듣고 문학은 듣지 않아도 무방하다. 김동욱T 인강을 듣는다면 김승리T는 TIM, KBS, EB Schema부터 커리큘럼을 따라가도 무방하다." },
    ],
    references: [{ name: "", timing: "", note: "" }],
    tips: [
      { name: "인강을 들을 때 독해법에 집중하기", note: "어느 선생님이든 지문을 읽고 문제를 풀게 한 다음, 지문을 함께 다시 읽으며 내용을 해석하고 그 내용을 바탕으로 정답의 근거를 설명하는 방식으로 수업한다. 선생님이 읽고 풀어주시는 지문은 절대 수능에 나오지 않으므로 지문을 해석한 내용에 집중하면 안 된다.\n\n중요한 것은 새로운 지문을 만났을 때 어떻게 완벽히 읽고 이해할 수 있는가이다. 선생님이 지문을 해석하는 중간중간에 나오는 독해법에 집중하자. 어떻게 읽어야 하는지 직접 설명해 주시는 선생님은 많지 않으니 스스로 알아채야 한다.\n\nex)선생님이 지문의 어느 한 부분을 추가적인 설명없이 빠르게 읽고 지나간다면 '이런 부분은 중요도가 떨어지니 시간 단축을 위해 강약조절을 하시는거구나. 중요도가 떨어지는 이유는 이러이러해서겠구나. 새로운 지문에서도 이러한 부분은 빠르게 읽고 넘어가줘야겠다' 같은 생각을 해줘야한다." },
      { name: "수업 전 예습하기", note: "국어는 예습이 굉장히 중요하다. 수업 전에 주어진 지문을 스스로 최대한 완벽히 읽고 이해해 보자. 이해가 안 되더라도 시간을 들여 최대한 이해하려고 노력하는 과정에서 독해력이 늘 수 있다.\n\n이후 인강을 통해 자신이 맞게 이해했는지 확인하고, 잘못 읽은 부분이 있다면 어떻게 읽었어야 하는지 알아가자." },
    ],
  },
  {
    id: "math", title: "수학",
    books: [{ name: "", timing: "", note: "" }],
    academy: [{ name: "", timing: "", note: "" }],
    lectures: [
      { name: "김범준T", note: "김범준T의 풀커리를 따라가되, 타 강사님들의 N제와 실모도 풀어보는 것을 추천한다. 수학 역시 인강 추천은 참고만 해도 된다." },
    ],
    references: [{ name: "", timing: "", note: "" }],
    tips: [
      { name: "새로운 문제와 복습의 비율", note: "수학 실력을 늘리기 위해 대부분의 학생들이 새로운 문제만 계속해서 풀지만 절대로 그러면 안된다.  준킬러, 킬러 문제 중에서 풀지 못하고 해설을 본 문제, 굉장히 오랜 시간이 걸려서 푼 문제들은 1주일뒤 다시 풀면 거의 대부분 풀지 못하기 때문에 새로운 문제풀이 못지 않게 복습도 아주 중요하다( 새로운 문제 : 복습 비율을 6:4 정도로 가져가는걸 추천)\n\n그러나 수학 역시 목적은 처음 마주하는 문제를 풀어내는 것이므로 이미 푼 문제의 풀이과정을 외우는 식으로 복습하면 안된다. 문제를 푸는 과정에서 막혀 더이상 풀이가 진행되지 않는 부분이나 풀이가 찝찝한 부분이 있을 것이다. 이때 강의나 해설지를 보고 그 상황에서 해야했었던 생각을 정리한 후 처음부터 다시 풀어본다. 그 후엔 다음 복습법에 따라 복습한다." },
      { name: "복습법", note: "1. 문제집의 문제를 풀고 위의 방법으로 오답을 고친다. 풀었지만 찝찝한 문제도 해설을 보고 생각을 고쳐야 한다.\n\n2. 휴대폰이나 태블릿으로 틀린 문제, 오래 걸린 문제, 다시 봐야 할 것 같은 문제를 모두 찍어 날짜별로 갤러리에 정리한다.\n\n3. 3일, 7일, 2주, 1달처럼 주기를 정해 최소 3번 사진을 보고 노트에 복습한다.\n\n4. 문제를 보자마자 내가 놓친 사고와 내가 해야 했었던 발상들이 떠오르면 사진을 삭제한다. 이렇게 '해당 상황에서 했어야 했던 생각들'을 계속 쌓아간다." },
      { name: "순수 사고력과 시간 관리", note: "순수 사고력을 키우는 것도 중요하므로 문제가 안 풀리더라도 시간을 들여 풀려고 노력해야한다. 상반기에는 30분 이상 시간을 들여도 되지만, 하반기에는 15~20분 안에 풀리지 않으면 해설을 보자. 타이머도 반드시 이용하자" },
    ],
  },
  {
    id: "english", title: "영어",
    books: [{ name: "", timing: "", note: "" }],
    academy: [{ name: "", timing: "", note: "" }],
    lectures: [
      { name: "이명학T" },
    ],
    references: [{ name: "", timing: "", note: "" }],
    tips: [{ note: "" }],
  },
  {
    id: "history", title: "한국사",
    books: [{ name: "", timing: "", note: "" }],
    academy: [{ name: "", timing: "", note: "" }],
    lectures: [
      { name: "권용기T" },
    ],
    references: [{ name: "", timing: "", note: "" }],
    tips: [
      { note: "한국사는 반영 비율이 아주 낮으므로 현재 1~3등급이고 모의고사에서도 유지된다면 굳이 공부할 필요는 없다. 4등급 이하라면 하반기부터 한국사 인강을 조금씩 듣는 것을 추천한다." },
    ],
  },
  {
    id: "elective-1", title: "사회와문화",
    books: [{ name: "", timing: "", note: "" }],
    academy: [{ name: "", timing: "", note: "" }],
    lectures: [{ name: "", timing: "", note: "" }],
    references: [{ name: "", timing: "", note: "" }],
    tips: [{ note: "" }],
  },
  {
    id: "elective-2", title: "지구과학2",
    books: [{ name: "", timing: "", note: "" }],
    academy: [{ name: "", timing: "", note: "" }],
    lectures: [{ name: "", timing: "", note: "" }],
    references: [{ name: "", timing: "", note: "" }],
    tips: [{ note: "" }],
  },
];

const periods = [
  { months: "12~2월", title: "겨울방학", goal: "", routine: "", review: "" },
  { months: "3~5월", title: "1학기 초반", goal: "", routine: "", review: "" },
  { months: "6~8월", title: "6월 모평부터 여름방학까지", goal: "", routine: "", review: "" },
  { months: "9~10월", title: "9월 모평 이후", goal: "", routine: "", review: "" },
  { months: "11월", title: "수능 직전", goal: "", routine: "", review: "" },
];

// 아래 코드는 기록을 화면에 표시합니다.
const categories = [
  ["books", "문제집"],
  ["academy", "학원"],
  ["lectures", "인강"],
  ["references", "참고 서적"],
  ["tips", "TIP"],
];

function element(tag, content, className) {
  const node = document.createElement(tag);
  if (content) node.textContent = content;
  if (className) node.className = className;
  return node;
}

const guidelineNotes = document.getElementById("guideline-notes");
for (const { title, note } of guidelines) {
  const card = element("article", "", "subject-card");
  card.append(element("h3", title), element("p", note || "기록 예정", note ? "record-note" : "empty"));
  guidelineNotes.append(card);
}

const subjectLinks = document.getElementById("subject-links");
const subjectNotes = document.getElementById("subject-notes");

for (const subject of subjects) {
  const link = element("a", subject.title);
  link.href = `#${subject.id}`;
  subjectLinks.append(link);

  const card = element("article", "", "subject-card");
  card.id = subject.id;
  card.append(element("h3", subject.title));

  for (const [key, label] of categories) {
    const category = element("div", "", "category");
    const records = subject[key].filter(({ name, timing, note }) => name || timing || note);
    category.append(element("h4", label));

    if (!records.length) category.append(element("p", "기록 예정", "empty"));

    for (const { name, timing, note } of records) {
      const record = element("div", "", "record");
      if (name) record.append(element("p", name, "record-name"));
      if (timing) record.append(element("p", timing, "record-time"));
      if (note) record.append(element("p", note, "record-note"));
      category.append(record);
    }

    card.append(category);
  }

  subjectNotes.append(card);
}

const periodNotes = document.getElementById("period-notes");
for (const { months, title, goal, routine, review } of periods) {
  const period = element("li", "", "period");
  const body = element("div", "", "period-body");
  const fields = element("dl", "", "period-fields");
  for (const [label, note] of [["목표", goal], ["학습 루틴", routine], ["회고", review]]) {
    const field = element("div");
    field.append(element("dt", label), element("dd", note || "기록 예정", note ? "record-note" : "empty"));
    fields.append(field);
  }
  body.append(element("h3", title), fields);
  period.append(element("p", months, "period-months"), body);
  periodNotes.append(period);
}
