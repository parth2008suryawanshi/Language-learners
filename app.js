const NOTES = { c: C_NOTES, py: PY_NOTES };
const NAMES = { c: "C", py: "Python" };
const $ = (s) => document.querySelector(s);
const content = $("#content");

// localStorage can be blocked, so every access is wrapped in try
function load(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
}
function save(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}
let done = load("done", {});
let lang = "c";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

function blockHTML(b) {
  if (b.t === "p") return `<p>${b.html}</p>`;
  if (b.t === "list") return `<ul>${b.items.map((i) => `<li>${i}</li>`).join("")}</ul>`;
  if (b.t === "table") {
    const [head, ...rows] = b.rows;
    return `<div class="tablewrap"><table><tr>${head.map((h) => `<th>${h}</th>`).join("")}</tr>` +
      rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("") + `</table></div>`;
  }
  const stdin = b.stdin ? `<div class="io">Input typed: <code>${esc(b.stdin.trim()).replace(/\n/g, " ⏎ ")}</code></div>` : "";
  const args = b.args.length ? `<div class="io">Run with arguments: <code>${b.args.join(" ")}</code></div>` : "";
  return `<div class="code"><div class="codehead"><span>${NAMES[lang]} example</span><button class="ghost copy">Copy code</button></div>
    <pre>${esc(b.code)}</pre>
    <details><summary>Show output</summary>${stdin}${args}<pre class="out">${esc(b.output)}</pre></details></div>`;
}

function renderSidebar(current) {
  const topics = NOTES[lang];
  $("#topicList").innerHTML = topics.map((t, i) =>
    `<li><a href="#${lang}-${i + 1}" class="${current === i ? "on" : ""} ${done[lang + i] ? "done" : ""}">${t.title}</a></li>`).join("");
  const count = topics.filter((_, i) => done[lang + i]).length;
  $("#progressText").textContent = `${NAMES[lang]} progress: ${count} of ${topics.length} topics`;
  $("#progressFill").style.width = (100 * count / topics.length) + "%";
  $("#quizLink").href = `#${lang}-quiz`;
  $("#quizLink").textContent = `Take the ${NAMES[lang]} quiz`;
  $("#tab-c").classList.toggle("on", lang === "c");
  $("#tab-py").classList.toggle("on", lang === "py");
  document.body.classList.toggle("py", lang === "py");
}

function showTopic(i) {
  const t = NOTES[lang][i];
  const last = NOTES[lang].length - 1;
  content.innerHTML = `<div class="crumb">${NAMES[lang]} · Topic ${i + 1} of ${last + 1}</div><h1>${t.title}</h1>` +
    t.blocks.map(blockHTML).join("") +
    `<div class="pager">
      ${i > 0 ? `<a href="#${lang}-${i}">← Previous</a>` : "<span></span>"}
      <button id="doneBtn">${done[lang + i] ? "Completed ✓ (undo)" : "Mark as completed"}</button>
      ${i < last ? `<a href="#${lang}-${i + 2}">Next →</a>` : `<a href="#${lang}-quiz">Quiz →</a>`}
    </div>`;
  renderSidebar(i);
  $("#doneBtn").onclick = () => {
    done[lang + i] = !done[lang + i];
    save("done", done);
    const y = window.scrollY;
    showTopic(i);
    window.scrollTo(0, y);
  };
}

function showQuiz() {
  const qs = QUIZ[lang];
  content.innerHTML = `<div class="crumb">${NAMES[lang]}</div><h1>${NAMES[lang]} quiz</h1><p>Choose one answer for each question, then check your score.</p>
    <form id="quiz">${qs.map(([q, opts], i) => `<fieldset><legend>${i + 1}. ${esc(q)}</legend>${opts.map((o, j) =>
      `<label><input type="radio" name="q${i}" value="${j}"> ${esc(o)}</label>`).join("")}</fieldset>`).join("")}
    <button>Check score</button> <button type="reset" class="ghost">Try again</button> <p id="score" aria-live="polite"></p></form>`;
  renderSidebar(-1);
  const form = $("#quiz");
  form.onsubmit = (e) => {
    e.preventDefault();
    let score = 0;
    qs.forEach(([, , answer], i) => {
      form.querySelectorAll(`[name=q${i}]`).forEach((r) => {
        r.parentElement.className = +r.value === answer ? "right" : r.checked ? "wrong" : "";
        if (r.checked && +r.value === answer) score++;
      });
    });
    $("#score").textContent = `You scored ${score} out of ${qs.length}.`;
  };
  form.onreset = () => {
    form.querySelectorAll("label").forEach((l) => (l.className = ""));
    $("#score").textContent = "";
  };
}

function showHome() {
  const examples = [...C_NOTES, ...PY_NOTES].flatMap((t) => t.blocks).filter((b) => b.t === "code").length;
  content.innerHTML = `<h1>Learn C and Python in one place</h1>
    <p>${C_NOTES.length + PY_NOTES.length} topics and ${examples} example programs with their real output. Search, track your progress, and test yourself with quizzes.</p>
    <div class="cards">
      <a class="card" href="#c-1"><b>C</b>${C_NOTES.length} topics, from Hello World to pointers, files and linked lists</a>
      <a class="card" href="#py-1"><b>Python</b>${PY_NOTES.length} topics, from basics to classes, generators and decorators</a>
    </div>`;
  renderSidebar(-1);
}

function plain(t) {
  return t.blocks.map((b) => b.t === "p" ? b.html : b.t === "list" ? b.items.join(" ") : b.t === "table" ? b.rows.flat().join(" ") : esc(b.code))
    .join(" ").replace(/<[^>]+>/g, "").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}

function showSearch(term) {
  const q = term.toLowerCase();
  const hits = [];
  for (const l of ["c", "py"]) NOTES[l].forEach((t, i) => {
    const text = plain(t);
    const at = text.toLowerCase().indexOf(q);
    const inTitle = t.title.toLowerCase().includes(q);
    if (at < 0 && !inTitle) return;
    const from = Math.max(0, at - 40);
    const snip = at < 0 ? esc(text.slice(0, 100)) :
      esc(text.slice(from, at)) + "<mark>" + esc(text.slice(at, at + q.length)) + "</mark>" + esc(text.slice(at + q.length, at + 70));
    hits.push({ inTitle, html: `<a class="result" href="#${l}-${i + 1}"><b>${NAMES[l]}: ${t.title}</b><small>…${snip}…</small></a>` });
  });
  hits.sort((a, b) => b.inTitle - a.inTitle);
  content.innerHTML = `<h1>Search results</h1><p>${hits.length} topic(s) match “${esc(term)}”.</p>` + hits.map((h) => h.html).join("");
}

// The part after # decides which page is shown, e.g. #c-3 or #py-quiz
function route() {
  const [l, page] = location.hash.slice(1).split("-");
  $("#search").value = "";
  document.body.classList.remove("menu");
  if (NOTES[l]) {
    lang = l;
    if (page === "quiz") showQuiz();
    else showTopic(Math.min(Math.max((+page || 1) - 1, 0), NOTES[l].length - 1));
  } else showHome();
  window.scrollTo(0, 0);
}

content.addEventListener("click", (e) => {
  if (e.target.classList.contains("copy")) {
    const btn = e.target;
    const pre = btn.closest(".code").querySelector("pre");
    const selectIt = () => { getSelection().selectAllChildren(pre); btn.textContent = "Press Ctrl+C"; };
    navigator.clipboard ? navigator.clipboard.writeText(pre.textContent).then(() => (btn.textContent = "Copied"), selectIt) : selectIt();
  }
  if (e.target.closest(".result")) $("#search").value = "";
});
$("#search").addEventListener("input", (e) => e.target.value.trim() ? showSearch(e.target.value.trim()) : route());
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && document.activeElement !== $("#search")) { e.preventDefault(); $("#search").focus(); }
});
$("#menuBtn").onclick = () => document.body.classList.toggle("menu");
$("#themeBtn").onclick = () => {
  const root = document.documentElement;
  const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
  root.dataset.theme = dark ? "light" : "dark";
  save("theme", root.dataset.theme);
};
const savedTheme = load("theme", null);
if (savedTheme) document.documentElement.dataset.theme = savedTheme;
window.addEventListener("hashchange", route);
route();
