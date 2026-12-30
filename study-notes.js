// 저장된 기록을 불러와 화면에 표시합니다.
function element(tag, content, className) {
  const node = document.createElement(tag);
  if (content) node.textContent = content;
  if (className) node.className = className;
  return node;
}

function render({ hero, headings, guidelines, subjects, periods }) {
  for (const [key, value] of Object.entries(hero)) document.getElementById(`hero-${key}`).textContent = value;
  for (const [key, { title, description }] of Object.entries(headings)) {
    for (const node of document.querySelectorAll(`[data-heading="${key}"]`)) node.textContent = title;
    document.querySelector(`[data-description="${key}"]`).textContent = description;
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

    for (const [key, label] of StudyNotes.categories) {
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
}

StudyNotes.load(4000)
  .then(({ content }) => content || StudyNotes.defaults)
  .catch((error) => {
    console.warn("저장 서버에 연결하지 못해 기본 내용을 표시합니다.", error);
    return StudyNotes.defaults;
  })
  .then((content) => {
    render(content);
    // 기록이 늦게 그려지므로 주소의 #과목 위치로 다시 이동합니다.
    if (location.hash.length > 1 && location.hash !== "#top") location.replace(location.hash);
  });
