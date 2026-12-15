// ----- EDIT THIS LIST BY HAND -----
// One line per opening. Delete the examples and add your own.
//   type:  "Job", "Internship" or "Event"
//   date:  YYYY-MM-DD. For jobs and internships, the last day to apply. For events, the event day.
//          The item hides itself after that day, so nothing expired stays on the page.
//          Leave date out to keep an item until you delete it yourself.
//   link:  the full address of the original post, starting with https://
const LISTINGS_CHECKED = "December 2026"; // change this whenever you check the list
const LISTINGS = [
  { type: "Internship", title: "[Example — replace] Junior web developer intern", org: "Company name, Kathmandu", date: "2027-01-31", link: "#" },
  { type: "Job", title: "[Example — replace] Junior Python developer", org: "Company name, Lalitpur", date: "2027-02-10", link: "#" },
  { type: "Event", title: "[Example — replace] Open-source workshop for beginners", org: "Community name, Birgunj", date: "2027-02-20", link: "#" }
];

(function () {
  const box = document.getElementById("listings");
  const noteEl = document.getElementById("listings-note");
  if (!box) return;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function parse(s) {
    const p = String(s).split("-").map(Number);
    return new Date(p[0], p[1] - 1, p[2]);
  }
  const when = (i) => (i.date ? parse(i.date).getTime() : 8.64e15);

  function show(list, note) {
  box.replaceChildren();
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const open = list.filter((i) => !i.date || parse(i.date) >= today)
                       .sort((a, b) => when(a) - when(b));

  open.forEach((i) => {
    const row = el("article", "fact");

    const left = el("div");
    left.appendChild(el("span", "tag", i.type));
    left.appendChild(el("h3", "", i.title));

    const right = el("div");
    right.appendChild(el("p", "", i.org));
    if (i.date) {
      const label = i.type === "Event" ? "Date: " : "Apply by: ";
      const text = parse(i.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
      right.appendChild(el("p", "", label + text));
    }
    if (i.link === "#" || (typeof i.link === "string" && i.link.startsWith("https://"))) {
      const a = el("a", "", "Open the original post");
      a.href = i.link;
      if (i.link !== "#") { a.target = "_blank"; a.rel = "noopener noreferrer"; }
      a.setAttribute("aria-label", "Open the original post: " + i.title);
      right.appendChild(a);
    }

    row.appendChild(left);
    row.appendChild(right);
    box.appendChild(row);
  });

  if (!open.length) {
    box.appendChild(el("p", "empty", "Nothing is listed right now. Follow our Facebook page, or tell us on the Join page what you are looking for."));
  }
  if (noteEl) noteEl.textContent = note + " Know about an opening? Tell us on the Join page.";
  }

  show(LISTINGS, "Last checked: " + LISTINGS_CHECKED + ".");

  // If the Apps Script is connected, read the live list from the "Listings" tab of your Sheet.
  // If that fails, the hand-kept list above stays on the page.
  if (typeof SCRIPT_URL === "string" && SCRIPT_URL.startsWith("https://")) {
    fetch(SCRIPT_URL + "?action=listings")
      .then((r) => r.json())
      .then((d) => { if (d && d.ok && Array.isArray(d.listings)) show(d.listings, "Updated from our live list."); })
      .catch(() => {});
  }
})();
