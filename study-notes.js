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
    books: [{ name: "", timing: "", note: "" }],
    academy: [{ name: "", timing: "", note: "" }],
    lectures: [{ name: "", timing: "", note: "" }],
    references: [{ name: "", timing: "", note: "" }],
    tips: [{ note: "" }],
  },
  {
    id: "math", title: "수학",
    books: [{ name: "", timing: "", note: "" }],
    academy: [{ name: "", timing: "", note: "" }],
    lectures: [{ name: "", timing: "", note: "" }],
    references: [{ name: "", timing: "", note: "" }],
    tips: [{ note: "" }],
  },
  {
    id: "english", title: "영어",
    books: [{ name: "", timing: "", note: "" }],
    academy: [{ name: "", timing: "", note: "" }],
    lectures: [{ name: "", timing: "", note: "" }],
    references: [{ name: "", timing: "", note: "" }],
    tips: [{ note: "" }],
  },
  {
    id: "history", title: "한국사",
    books: [{ name: "", timing: "", note: "" }],
    academy: [{ name: "", timing: "", note: "" }],
    lectures: [{ name: "", timing: "", note: "" }],
    references: [{ name: "", timing: "", note: "" }],
    tips: [{ note: "" }],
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
