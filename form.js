// Join form. Needs config.js (SCRIPT_URL, FACEBOOK_URL) loaded first.

// Pre-select the interest when a visitor arrives from a roadmap link, e.g. join.html?interest=Data%20Science
const wantedInterest = new URLSearchParams(location.search).get("interest");
if (wantedInterest) {
  const select = document.getElementById("interest");
  if (select && Array.from(select.options).some((o) => o.value === wantedInterest)) select.value = wantedInterest;
}

const form = document.getElementById("join-form");
const statusEl = document.getElementById("status");
const submitBtn = form.querySelector("button[type=submit]");
const goal = document.getElementById("goal");
const count = document.getElementById("count");

// Character counter for the textarea
goal.addEventListener("input", () => { count.textContent = goal.value.length; });

function setStatus(type, message, linkUrl) {
  statusEl.className = "status " + type;
  statusEl.textContent = message;
  if (linkUrl) {
    const a = document.createElement("a");
    a.href = linkUrl;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
    a.textContent = "Visit our Facebook page";
    statusEl.append(" ", a);
  }
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!form.reportValidity()) return;

  if (SCRIPT_URL.startsWith("REPLACE")) {
    setStatus("err", "The form is not connected yet. The site owner needs to set SCRIPT_URL.");
    return;
  }

  const payload = {
    name: form.elements.name.value.trim(),
    email: form.elements.email.value.trim(),
    interest: form.elements.interest.value,
    goal: form.elements.goal.value.trim(),
    mentor: form.elements.mentor.checked ? "Yes" : "",
    website: form.elements.website.value // spam trap, must stay empty
  };

  submitBtn.disabled = true;
  setStatus("busy", "Submitting...");

  try {
    // text/plain avoids a CORS preflight, which Apps Script does not handle.
    const res = await fetch(SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify(payload)
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    let data = {};
    try { data = await res.json(); } catch (_) { /* a non-JSON reply is fine */ }
    if (data.ok === false) throw new Error("Script reported an error");

    form.reset();
    count.textContent = "0";
    setStatus("ok", "Thanks, you’re on the list. We’ll email you about IT-Hub Nepal.", hasFacebook ? FACEBOOK_URL : "");
  } catch (err) {
    setStatus("err", "Could not submit. Check your connection and try again, or email us instead.");
  } finally {
    submitBtn.disabled = false;
  }
});
