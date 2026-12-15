// ----- SETTINGS -----
// Live articles come from the free dev.to API.
// Change NEWS_TAG to change the topic, for example "career", "webdev" or "python".
const NEWS_TAG = "beginners";
const NEWS_COUNT = 3;

const newsList = document.getElementById("news-list");
const newsSource = document.getElementById("news-source");

function make(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function isHttps(url) {
  return typeof url === "string" && url.startsWith("https://");
}

// Builds one preview card. Text is set with textContent, never innerHTML, so API data cannot inject code.
function newsCard(a) {
  const card = make("article", "card news");

  if (isHttps(a.cover_image)) {
    const img = make("img");
    img.src = a.cover_image;
    img.alt = "";
    img.loading = "lazy";
    card.appendChild(img);
  }

  const parts = ["dev.to"];
  const date = new Date(a.published_at);
  if (!isNaN(date)) {
    parts.push(date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }));
  }
  if (a.reading_time_minutes) parts.push(a.reading_time_minutes + " min read");
  card.appendChild(make("p", "meta", parts.join(", ")));

  card.appendChild(make("h3", "", a.title));
  if (a.description) card.appendChild(make("p", "desc", a.description));

  const link = make("a", "more", "Read on dev.to");
  link.href = a.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.setAttribute("aria-label", "Read on dev.to: " + a.title);
  card.appendChild(link);
  return card;
}

async function loadNews() {
  if (!newsList) return;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const url = "https://dev.to/api/articles?tag=" + encodeURIComponent(NEWS_TAG) +
                "&top=7&per_page=" + NEWS_COUNT;
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    if (!Array.isArray(data)) throw new Error("Unexpected reply");

    const items = data.filter((a) => a && a.title && isHttps(a.url)).slice(0, NEWS_COUNT);
    if (items.length < NEWS_COUNT) throw new Error("Too few articles");

    newsList.replaceChildren(...items.map(newsCard));
    newsSource.textContent = "Top “" + NEWS_TAG + "” articles from dev.to this week, loaded live";
  } catch (err) {
    // Keep the saved cards already on the page.
  } finally {
    clearTimeout(timer);
  }
}

loadNews();
