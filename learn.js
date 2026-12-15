// Learn page: roadmap buttons and the quiz.

// Roadmap buttons: show one path at a time (all paths stay visible if JS is off)
const rmTabs = document.getElementById("rm-tabs");
if (rmTabs) {
  const buttons = rmTabs.querySelectorAll("button");
  const panels = document.querySelectorAll(".panel");
  const showPanel = (id) => {
    panels.forEach((p) => { p.hidden = p.id !== id; });
    buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.panel === id)));
  };
  buttons.forEach((b) => b.addEventListener("click", () => showPanel(b.dataset.panel)));
  rmTabs.hidden = false;
  showPanel(buttons[0].dataset.panel);
}

// "Which direction fits me?" quiz. Each answer adds points to one or more directions.
(function () {
  const box = document.getElementById("quiz");
  if (!box) return;
  const NAMES = { web: ["Web Development", "rm-web"], mobile: ["Mobile App", "rm-mobile"], data: ["Data Science", "rm-data"], sec: ["Cybersecurity", "rm-sec"], ux: ["UI-UX Design", "rm-ux"] };
  const QUESTIONS = [
    ["Which sounds like a good afternoon?", [
      ["Building a page or app and watching it come alive", "web:2,mobile:1"],
      ["Digging through numbers to find a pattern", "data:2"],
      ["Working out how something could be broken", "sec:2"],
      ["Sketching how a screen should look and feel", "ux:2"]]],
    ["Where should your work run?", [
      ["In the browser, for anyone with a link", "web:2,ux:1"],
      ["On the phones people carry everywhere", "mobile:2"],
      ["Behind the scenes, in reports and models", "data:2"],
      ["In the background, keeping systems safe", "sec:2"]]],
    ["How do you feel about math and statistics?", [
      ["I like them", "data:2"],
      ["Fine when I need them", "web:1,mobile:1,sec:1"],
      ["I would rather avoid them", "ux:1,web:1"]]],
    ["What do people say you are good at?", [
      ["Spotting small details that look off", "ux:2,sec:1"],
      ["Sticking with a hard problem until it works", "sec:1,mobile:1,web:1"],
      ["Explaining things clearly", "ux:1,data:1"]]],
    ["What would you like to have made in six months?", [
      ["A working website for a local shop", "web:2"],
      ["A simple app on my own phone", "mobile:2"],
      ["A small analysis of real data", "data:2"],
      ["A write-up of a security lab I solved", "sec:2"],
      ["A redesign of a screen I use every day", "ux:2"]]]
  ];
  let step = 0;
  let score = {};

  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }
  function btn(text, onClick, cls) {
    const b = el("button", "qbtn" + (cls ? " " + cls : ""), text);
    b.type = "button";
    b.addEventListener("click", onClick);
    return b;
  }
  function intro() {
    box.replaceChildren(
      el("h3", "", "Not sure where to start?"),
      el("p", "", "Answer five quick questions and we will point you to a roadmap. It is a rough guide, not a test."),
      btn("Start the quiz", start));
  }
  function start() {
    step = 0;
    score = { web: 0, mobile: 0, data: 0, sec: 0, ux: 0 };
    ask();
  }
  function ask() {
    const q = QUESTIONS[step];
    box.replaceChildren(el("p", "meta", "Question " + (step + 1) + " of " + QUESTIONS.length), el("h3", "", q[0]));
    const list = el("div", "choices");
    q[1].forEach((o) => list.appendChild(btn(o[0], () => {
      o[1].split(",").forEach((p) => { const kv = p.split(":"); score[kv[0]] += Number(kv[1]); });
      step++;
      if (step < QUESTIONS.length) ask(); else result();
    })));
    box.appendChild(list);
  }
  function result() {
    const best = Object.keys(score).sort((a, b) => score[b] - score[a])[0];
    const info = NAMES[best];
    box.replaceChildren(
      el("p", "meta", "Your result"),
      el("h3", "", "Start with: " + info[0]),
      el("p", "", "This fits your answers best. Try it for four weeks before you switch."),
      btn("Show this roadmap", () => {
        const tab = document.querySelector('[data-panel="' + info[1] + '"]');
        if (tab) tab.click();
        document.getElementById("rm-tabs").scrollIntoView();
      }),
      btn("Take the quiz again", start, "ghost"));
  }
  intro();
})();
