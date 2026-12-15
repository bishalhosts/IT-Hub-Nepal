// ----- EDIT THIS LIST BY HAND -----
// 1. Put your PDF files in a folder named "pdfs", next to index.html.
// 2. Add one line per file below.
//      group: the engineering field, such as "Civil Engineering" (the filter on the page uses this)
//      type:  "Syllabus" or "Model questions"
//      title: what visitors see
//      note:  optional, such as the year or "Source: Nepal Engineering Council"
//      file:  "pdfs/your-file-name.pdf"   (leave "" to show "Coming soon")
// Only upload files you have the right to share, and name the source in note.
// GitHub's web upload accepts files up to 25 MB each.
const DOWNLOADS = [
  { group: "Computer Engineering", type: "Syllabus", title: "[Example — replace] Computer Engineering syllabus", note: "Source: [add the source and year]", file: "" },
  { group: "Computer Engineering", type: "Model questions", title: "[Example — replace] Computer Engineering model questions", note: "Source: [add the source and year]", file: "" },
  { group: "Civil Engineering", type: "Syllabus", title: "[Example — replace] Civil Engineering syllabus", note: "Source: [add the source and year]", file: "" }
];

(function () {
  const box = document.getElementById("downloads");
  const filter = document.getElementById("dl-filter");
  const select = document.getElementById("dl-group");
  if (!box) return;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  // Only plain PDF files from the pdfs folder, or an https address that ends in .pdf
  function fileOk(f) {
    return typeof f === "string" && (/^pdfs\/[^\/]+\.pdf$/i.test(f) || /^https:\/\/\S+\.pdf$/i.test(f));
  }

  function show(group) {
    box.replaceChildren();
    const items = DOWNLOADS.filter((d) => !group || d.group === group);
    items.forEach((d) => {
      const row = el("article", "fact");
      const left = el("div");
      left.appendChild(el("span", "tag", d.type));
      left.appendChild(el("h3", "", d.title));
      const right = el("div");
      if (d.note) right.appendChild(el("p", "", d.note));
      if (fileOk(d.file)) {
        const a = el("a", "", "Download PDF");
        a.href = encodeURI(d.file);
        a.setAttribute("download", "");
        if (d.file.startsWith("https://")) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
        a.setAttribute("aria-label", "Download PDF: " + d.title);
        right.appendChild(a);
      } else {
        right.appendChild(el("p", "soon", "Coming soon"));
      }
      row.appendChild(left);
      row.appendChild(right);
      box.appendChild(row);
    });
    if (!items.length) box.appendChild(el("p", "empty", "No files yet. Join the email list and we will tell you when they are added."));
  }

  const groups = Array.from(new Set(DOWNLOADS.map((d) => d.group)));
  if (groups.length > 1 && filter && select) {
    const all = el("option", "", "All fields");
    all.value = "";
    select.appendChild(all);
    groups.forEach((g) => { const o = el("option", "", g); o.value = g; select.appendChild(o); });
    select.addEventListener("change", () => show(select.value));
    filter.hidden = false;
  }
  show("");
})();
