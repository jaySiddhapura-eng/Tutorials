const sectionGrid = document.querySelector("#section-grid");
const collectionRoot = document.querySelector("#collections");
const archive = document.querySelector("#tutorials");
const dateFormat = new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" });
const projects = collections.find(collection => collection.id === "projects");
const learningCollections = collections.filter(collection => collection !== projects);

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
}

function link(label, url, className) {
  const anchor = element("a", className, label);
  anchor.href = url;
  return anchor;
}

function mediaFigure(media) {
  const figure = element("figure", "entry-figure");
  const image = element("img");
  image.alt = media.alt ?? "";
  image.loading = "lazy";
  image.decoding = "async";
  image.addEventListener("error", () => figure.remove(), { once: true });
  image.src = media.src;
  figure.append(image);
  if (media.caption) {
    figure.append(element("figcaption", "", media.caption));
  }
  return figure;
}

function sectionTile(section) {
  const anchor = link("", `#${section.id}`, "section-tile");
  const marker = element("span", "tile-marker", "▰");
  marker.setAttribute("aria-hidden", "true");
  anchor.append(marker, element("h3", "", section.title), element("p", "", section.description));
  return anchor;
}

const archiveTile = {
  id: "tutorials",
  title: "Tutorials",
  description: "The original index, organized by topic.",
};
for (const section of [...learningCollections, archiveTile, projects]) {
  sectionGrid.append(sectionTile(section));
}

function entryCard(entry) {
  const card = element("article", "entry-card");
  const metadata = element("div", "entry-meta");
  metadata.append(element("p", "eyebrow", entry.tag));
  if (entry.date) {
    const date = new Date(`${entry.date}T00:00:00Z`);
    if (!Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === entry.date) {
      const time = element("time", "entry-date", dateFormat.format(date));
      time.dateTime = entry.date;
      metadata.append(time);
    }
  }
  card.append(metadata, element("h3", "", entry.title), element("p", "", entry.description));
  if (entry.body?.length) {
    const details = element("details", "entry-disclosure");
    const content = element("div", "entry-content");
    for (const part of entry.body) {
      if (part.heading) content.append(element("h4", "", part.heading));
      if (part.text) content.append(element("p", "", part.text));
      if (part.image?.src) content.append(mediaFigure(part.image));
    }
    details.append(element("summary", "text-link", entry.readLabel || "Read sample"), content);
    card.append(details);
  }
  if (entry.url) {
    card.append(link(entry.linkLabel || "Read more", entry.url, "text-link"));
  }
  return card;
}

for (const collection of collections) {
  const section = element("section", "section");
  const titleId = `${collection.id}-title`;
  section.id = collection.id;
  section.setAttribute("aria-labelledby", titleId);
  const title = element("h2", "", collection.title);
  title.id = titleId;
  const heading = element("div", "section-heading");
  heading.append(title);
  section.append(heading);
  if (collection.entries.length) {
    const grid = element("div", "entry-grid");
    grid.append(...collection.entries.map(entryCard));
    section.append(grid);
  } else {
    const empty = element("div", "empty");
    empty.append(element("p", "", collection.empty || "Entries will appear here as I publish them."));
    if (collection.id === "articles") {
      empty.append(link("Browse tutorial notes", "#tutorials", "text-link"));
    }
    section.append(empty);
  }
  collectionRoot.insertBefore(section, collection === projects ? null : archive);
}

const filters = document.querySelector("#filters");
const search = document.querySelector("#tutorial-search");
const archiveList = document.querySelector("#archive-list");
const status = document.querySelector("#result-count");
let activeTopic = "All";

function tutorialRow(tutorial) {
  const item = element("li");
  const disclosure = element("details", "tutorial-item");
  const summary = element("summary", "tutorial-row");
  summary.append(element("strong", "", tutorial.title), element("span", "topic", tutorial.topic));
  const intro = element("div", "tutorial-intro");
  intro.append(element("p", "", tutorial.description));
  for (const media of tutorial.images ?? []) {
    if (media.src) intro.append(mediaFigure(media));
  }
  intro.append(link("Open tutorial on GitHub", tutorial.url, "text-link"));
  disclosure.append(summary, intro);
  item.append(disclosure);
  return item;
}

function renderTutorials() {
  const query = search.value.trim().toLowerCase();
  const matches = tutorials.filter(tutorial => {
    const text = `${tutorial.title} ${tutorial.description} ${tutorial.topic}`.toLowerCase();
    return (activeTopic === "All" || tutorial.topic === activeTopic) && text.includes(query);
  });
  archiveList.replaceChildren(...matches.map(tutorialRow));
  status.textContent = `${matches.length} ${matches.length === 1 ? "tutorial" : "tutorials"} found`;
  if (!matches.length) {
    archiveList.append(element("li", "empty", "No tutorials match. Try a different topic or search term."));
  }
}

for (const topic of ["All", ...tutorialTopics]) {
  const button = element("button", "filter", topic);
  button.type = "button";
  button.setAttribute("aria-pressed", String(topic === activeTopic));
  button.addEventListener("click", () => {
    activeTopic = topic;
    for (const filter of filters.children) {
      filter.setAttribute("aria-pressed", String(filter === button));
    }
    renderTutorials();
  });
  filters.append(button);
}

search.addEventListener("input", renderTutorials);
renderTutorials();
document.querySelector("#archive-tools").hidden = false;

if (location.hash) {
  // The collection targets are added after the initial HTML is parsed.
  const target = document.getElementById(location.hash.slice(1));
  target?.scrollIntoView();
}
