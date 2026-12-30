// 관리자 페이지: 로그인 없이 열리며, 주소의 # 뒤 비밀값이 맞을 때만 저장됩니다.
const adminKey = location.hash.slice(1);
const editor = document.getElementById("editor");
const tabs = document.getElementById("tabs");
const saveButton = document.getElementById("save");
const statusLine = document.getElementById("status");
const notice = document.getElementById("notice");

const SECTIONS = [
  ["hero", "첫 화면"],
  ["guidelines", "전체 가이드라인"],
  ["subjects", "과목별 노하우"],
  ["timeline", "기간별 전략"],
];

let content;
let version = 0;
let section = "hero";
let dirty = false;
let saving = false;
let canSave = false;
let edits = 0;
const openSubjects = new Set();

function make(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function button(label, onClick, className = "") {
  const node = make("button", { type: "button", textContent: label, className });
  node.addEventListener("click", onClick);
  return node;
}

function showNotice(message, action) {
  notice.replaceChildren(message, ...(action ? [action] : []));
  notice.hidden = !message;
}

function refreshSave() {
  saveButton.disabled = !canSave || !dirty || saving;
}

function changed() {
  dirty = true;
  edits += 1;
  statusLine.textContent = canSave ? "저장하지 않은 변경 사항이 있습니다" : "이 주소에서는 저장할 수 없습니다";
  refreshSave();
}

function field(label, target, key, multiline = false) {
  const input = make(multiline ? "textarea" : "input", { value: target[key] ?? "" });
  input.addEventListener("input", () => {
    target[key] = input.value;
    changed();
  });
  return make("label", { className: "field" }, label, input);
}

// 추가·삭제·순서 변경이 되는 목록
function listEditor({ list, itemName, blank, body, summary }) {
  const box = make("div", { className: "stack" });

  function draw(focusIndex, focusSelector) {
    box.replaceChildren(...list.map((item, index) => {
      const move = (step) => {
        list.splice(index, 1);
        list.splice(index + step, 0, item);
        changed();
        draw(index + step, step < 0 ? ".up" : ".down");
      };
      const up = button("위로", () => move(-1), "up");
      const down = button("아래로", () => move(1), "down");
      up.disabled = index === 0;
      down.disabled = index === list.length - 1;
      const remove = button("삭제", () => {
        if (!confirm(`이 ${itemName} 항목을 삭제할까요?`)) return;
        list.splice(index, 1);
        changed();
        draw(Math.min(index, list.length - 1), ".remove");
      }, "danger remove");
      const position = `${itemName} ${index + 1}`;
      for (const node of [up, down, remove]) node.setAttribute("aria-label", `${position} ${node.textContent}`);
      const tools = make("div", { className: "item-tools" }, up, down, remove);
      if (!summary) return make("div", { className: "item" }, ...body(item), tools);

      const details = make("details", { open: openSubjects.has(item) },
        make("summary", { textContent: summary(item) }),
        make("div", { className: "stack" }, ...body(item)));
      details.addEventListener("toggle", () => (details.open ? openSubjects.add(item) : openSubjects.delete(item)));
      details.addEventListener("input", () => { details.firstChild.textContent = summary(item); });
      return make("div", { className: "item" }, details, tools);
    }), button(`+ ${itemName} 추가`, () => {
      const item = blank();
      list.push(item);
      openSubjects.add(item);
      changed();
      draw(list.length - 1, "input");
    }, "add"));

    if (focusSelector) {
      const item = box.children[focusIndex];
      const target = item?.querySelector(focusSelector);
      (target && !target.disabled ? target : item?.querySelector("button:not(:disabled)") || box.lastChild).focus();
    }
  }

  draw();
  return box;
}

const headingFields = (key) => [
  field("섹션 제목", content.headings[key], "title"),
  field("섹션 설명", content.headings[key], "description"),
];

const views = {
  hero: () => [
    field("제목 위 문구", content.hero, "eyebrow"),
    field("제목", content.hero, "title"),
    field("소개 글", content.hero, "intro", true),
  ],
  guidelines: () => [
    ...headingFields("guidelines"),
    listEditor({
      list: content.guidelines,
      itemName: "가이드라인",
      blank: () => ({ title: "", note: "" }),
      body: (item) => [field("제목", item, "title"), field("내용", item, "note", true)],
    }),
  ],
  subjects: () => [
    ...headingFields("subjects"),
    listEditor({
      list: content.subjects,
      itemName: "과목",
      summary: (subject) => subject.title || "새 과목",
      blank: () => ({
        id: `subject-${Date.now().toString(36)}`,
        title: "",
        ...Object.fromEntries(StudyNotes.categories.map(([key]) => [key, []])),
      }),
      body: (subject) => [
        field("과목 이름", subject, "title"),
        ...StudyNotes.categories.flatMap(([key, label]) => [
          make("h3", { textContent: label }),
          listEditor({
            list: subject[key],
            itemName: label,
            blank: () => ({ name: "", timing: "", note: "" }),
            body: (item) => [
              field("이름·제목", item, "name"),
              field("이용 시기", item, "timing"),
              field("내용", item, "note", true),
            ],
          }),
        ]),
      ],
    }),
  ],
  timeline: () => [
    ...headingFields("timeline"),
    listEditor({
      list: content.periods,
      itemName: "기간",
      blank: () => ({ months: "", title: "", goal: "", routine: "", review: "" }),
      body: (item) => [
        field("기간", item, "months"),
        field("제목", item, "title"),
        field("목표", item, "goal", true),
        field("학습 루틴", item, "routine", true),
        field("회고", item, "review", true),
      ],
    }),
  ],
};

function show(key) {
  section = key;
  tabs.replaceChildren(...SECTIONS.map(([id, label]) => {
    const tab = button(label, () => {
      show(id);
      tabs.querySelector('[aria-current="true"]').focus();
    });
    tab.setAttribute("aria-current", String(id === section));
    return tab;
  }));
  editor.replaceChildren(make("h2", { textContent: SECTIONS.find(([id]) => id === key)[1] }), ...views[key]());
}

// 빈 항목은 화면에 나오지 않으므로 편집 목록에서도 뺍니다.
function prepare(source) {
  const copy = structuredClone(source);
  for (const subject of copy.subjects) {
    for (const [key] of StudyNotes.categories) {
      subject[key] = subject[key]
        .map(({ name = "", timing = "", note = "" }) => ({ name, timing, note }))
        .filter(({ name, timing, note }) => name || timing || note);
    }
  }
  return copy;
}

const request = (path, options = {}) => fetch(StudyNotes.apiUrl + path, {
  ...options,
  cache: "no-store",
  signal: AbortSignal.timeout(15000),
  headers: { Authorization: `Bearer ${adminKey}`, ...options.headers },
});

async function save() {
  if (!canSave || !dirty || saving) return;
  saving = true;
  refreshSave();
  statusLine.textContent = "저장하는 중…";
  showNotice("");
  const editsAtStart = edits;
  const body = prepare(content);
  try {
    const put = (baseVersion) => request("/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ baseVersion, content: body }),
    });
    let response = await put(version);
    if (response.status === 409) {
      if (!confirm("다른 창이나 기기에서 먼저 저장한 내용이 있습니다. 지금 화면의 내용으로 덮어쓸까요?")) {
        statusLine.textContent = "저장하지 않았습니다";
        showNotice("다른 곳에서 저장한 내용을 보려면 새로고침하세요. 지금 화면에서 고친 내용은 사라지니 필요하면 먼저 복사해 두세요.");
        return;
      }
      response = await put((await StudyNotes.load(15000)).version);
    }
    if (!response.ok) throw new Error(String(response.status));
    version = (await response.json()).version;
    dirty = edits !== editsAtStart;
    statusLine.textContent = dirty ? "저장하지 않은 변경 사항이 있습니다" : "저장했습니다. 사이트를 새로고침하면 보입니다";
  } catch (error) {
    console.error(error);
    statusLine.textContent = "저장하지 못했습니다";
    showNotice({
      401: "관리자 링크의 비밀값이 맞지 않습니다. 받은 링크로 다시 열어 주세요.",
      413: "내용이 너무 깁니다. 일부를 줄인 뒤 다시 저장해 주세요.",
    }[error.message] || "저장 서버에 연결하지 못했습니다. 이 창을 닫지 말고 잠시 후 다시 저장해 주세요.");
  } finally {
    saving = false;
    refreshSave();
  }
}

async function start() {
  showNotice("");
  statusLine.textContent = "불러오는 중…";
  try {
    const [saved, access] = await Promise.all([StudyNotes.load(15000), adminKey ? request("/access") : null]);
    if (access && !access.ok && access.status !== 401) throw new Error(String(access.status));
    canSave = Boolean(access?.ok);
    version = saved.version;
    content = prepare(saved.content || StudyNotes.defaults);
    show(section);
    statusLine.textContent = canSave ? "수정할 준비가 되었습니다" : "이 주소에서는 저장할 수 없습니다";
    if (!canSave) showNotice("내용은 볼 수 있지만 저장은 할 수 없습니다. 비밀값이 들어 있는 관리자 링크로 열어 주세요.");
  } catch (error) {
    console.error(error);
    statusLine.textContent = "불러오지 못했습니다";
    showNotice("저장 서버에 연결하지 못했습니다.", button("다시 시도", start));
  }
}

saveButton.addEventListener("click", save);
editor.addEventListener("submit", (event) => event.preventDefault());
window.addEventListener("hashchange", () => location.reload());
window.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
    event.preventDefault();
    save();
  }
});
window.addEventListener("beforeunload", (event) => {
  if (dirty) event.preventDefault();
});
start();
