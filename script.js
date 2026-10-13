(() => {
  const cards = [...document.querySelectorAll(".project")];
  cards.forEach((card) => {
    const icon = card.querySelector(".favicon");
    if (!icon) return;
    const hideUnavailableIcon = () => {
      icon.hidden = true;
    };
    icon.addEventListener("error", hideUnavailableIcon);
    if (icon.complete && !icon.naturalWidth) hideUnavailableIcon();
  });
  const projects = document.querySelector("#projects");
  const search = document.querySelector("#search");
  const topic = document.querySelector("#topic");
  const sort = document.querySelector("#sort");
  const categoryNav = document.querySelector("#categories");
  const categorySelect = document.querySelector("#category-select");
  const categories = [...new Set(cards.map((card) => card.dataset.category))];
  const sectionIcons = {
    '': ['M2 2h7v7H2zM11 2h7v7h-7zM2 11h7v7H2zM11 11h7v7h-7z'],
    'Official apps': ['M6 1a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2H6Zm2 14h4v2H8v-2Z'],
    'Imports': ['M9 2h2v8l2.5-2.5L15 9l-5 5-5-5 1.5-1.5L9 10V2ZM2 13h2v3h12v-3h2v5H2v-5Z'],
    'Exports': ['M9 14h2V6l2.5 2.5L15 7l-5-5-5 5 1.5 1.5L9 6v8ZM2 13h2v3h12v-3h2v5H2v-5Z'],
    'Backups': ['M2 2h16v4H2V2ZM3 8h14v10H3V8Zm4 2v2h6v-2H7Z'],
    'Reading & highlights': ['M2 3c3-1 5-.5 7 1v14c-2-1.5-4-2-7-1V3Zm9 1c2-1.5 4-2 7-1v14c-3-1-5-.5-7 1V4Z'],
    'Automation & sharing': ['M11 1 2 12h7l-1 7 10-12h-7l1-6Z'],
    'AI & assistants': ['m10 2 2.3 5.7L18 10l-5.7 2.3L10 18l-2.3-5.7L2 10l5.7-2.3L10 2Zm6-2 1.1 2.9L20 4l-2.9 1.1L16 8l-1.1-2.9L12 4l2.9-1.1L16 0Z'],
    'Developer tools': ['m6 4 1.5 1.5L3 10l4.5 4.5L6 16l-6-6 6-6Zm8 0 6 6-6 6-1.5-1.5L17 10l-4.5-4.5L14 4ZM11 1l2 .5-4 18-2-.5 4-18Z'],
    'Guides & community': ['M7 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM1 18v-3a6 6 0 0 1 12 0v3H1ZM15 2a3 3 0 1 1 0 6h-1a5 5 0 0 0 0-6h1Zm0 8a5 5 0 0 1 4 5v3h-4v-3c0-1.8-.6-3.5-1.6-4.8L15 10Z'],
  };
  function sectionIcon(value) {
    const namespace = 'http://www.w3.org/2000/svg';
    const icon = document.createElementNS(namespace, 'svg');
    for (const [key, value] of Object.entries({
      class: 'section-icon', viewBox: '0 0 20 20', width: '24', height: '24',
      fill: 'currentColor', 'aria-hidden': 'true',
    })) icon.setAttribute(key, value);
    for (const drawing of sectionIcons[value] || sectionIcons['']) {
      const path = document.createElementNS(namespace, 'path');
      path.setAttribute('d', drawing);
      path.setAttribute('fill-rule', 'evenodd');
      path.setAttribute('clip-rule', 'evenodd');
      icon.append(path);
    }
    return icon;
  }
  let category = "";
  const normalize = (value) =>
    value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const searchable = new Map(
    cards.map((card) => [card, normalize(card.textContent)]),
  );

  function categoryButton(value, label) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "category";
    button.dataset.category = value;
    const title = document.createElement("span");
    title.className = 'category-label';
    title.textContent = label;
    const count = document.createElement("span");
    count.className = 'category-count';
    count.textContent = value
      ? cards.filter((card) => card.dataset.category === value).length
      : cards.length;
    button.append(sectionIcon(value), title, count);
    button.addEventListener("click", () => selectCategory(value));
    categoryNav.append(button);
    categorySelect.add(new Option(`${label} (${count.textContent})`, value));
  }
  categorySelect.replaceChildren();
  categoryButton("", "All projects & resources");
  categories.forEach((value) => categoryButton(value, value));
  function selectCategory(value) {
    category = value;
    updateTopics();
    render();
  }
  categorySelect.addEventListener("change", () => selectCategory(categorySelect.value));
  document.querySelector(".mobile-categories").hidden = false;

  function updateTopics() {
    const previous = topic.value;
    const topics = [
      ...new Set(
        cards.filter((card) => !category || card.dataset.category === category)
          .map((card) => card.dataset.topic).filter(Boolean),
      ),
    ].sort((a, b) => a.localeCompare(b));
    topic.replaceChildren(new Option("All apps & topics", ""));
    topics.forEach((value) => topic.add(new Option(value, value)));
    if (topics.includes(previous)) topic.value = previous;
  }

  function render(syncUrl = true) {
    const words = normalize(search.value.trim()).split(/\s+/).filter(Boolean);
    let count = 0;
    cards.forEach((card) => {
      card.hidden = Boolean(
        (category && card.dataset.category !== category) ||
          (topic.value && card.dataset.topic !== topic.value) ||
          !words.every((word) => searchable.get(card).includes(word)),
      );
      if (!card.hidden) count++;
    });
    const ordered = sort.value === "name"
      ? [...cards].sort((a, b) =>
        a.querySelector("h3").textContent.localeCompare(
          b.querySelector("h3").textContent,
        )
      )
      : cards;
    ordered.forEach((card) => projects.append(card));
    categoryNav.querySelectorAll("button").forEach((button) =>
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.category === category),
      )
    );
    categorySelect.value = category;
    document.querySelectorAll("[data-category-summary]").forEach(summary => {
      summary.hidden = summary.dataset.categorySummary !== category;
    });
    document.querySelector("#results-title").replaceChildren(
      sectionIcon(category), document.createTextNode(category || "All projects & resources"),
    );
    document.querySelector('#mobile-category-icon').replaceChildren(sectionIcon(category));
    document.querySelector("#result-count").textContent =
      `${count} of ${cards.length} entries`;
    document.querySelector("#empty").hidden = count !== 0;
    if (syncUrl) {
      const url = new URL(location.href);
      for (
        const [key, value] of Object.entries({
          q: search.value.trim(),
          category,
          topic: topic.value,
          sort: sort.value === "name" ? "name" : "",
        })
      ) {
        if (value) url.searchParams.set(key, value);
        else url.searchParams.delete(key);
      }
      // File previews can restrict History API calls. Search still works there.
      try {
        history.replaceState(null, "", url);
      } catch { /* No URL persistence in restricted previews. */ }
    }
  }

  function restoreUrl() {
    const params = new URLSearchParams(location.search);
    search.value = params.get("q") || "";
    category = categories.includes(params.get("category"))
      ? params.get("category")
      : "";
    topic.value = "";
    updateTopics();
    if (
      [...topic.options].some((option) => option.value === params.get("topic"))
    ) topic.value = params.get("topic");
    sort.value = params.get("sort") === "name" ? "name" : "directory";
    render(false);
  }
  function reset() {
    search.value = "";
    category = "";
    topic.value = "";
    sort.value = "directory";
    updateTopics();
    render();
    search.focus();
  }
  document.querySelector("#filters").hidden = false;
  document.querySelector("#filters").addEventListener(
    "submit",
    (event) => event.preventDefault(),
  );
  search.addEventListener("input", () => render());
  topic.addEventListener("change", () => render());
  sort.addEventListener("change", () => render());
  document.querySelector("#reset").addEventListener("click", reset);
  document.querySelector("#empty-reset").addEventListener("click", reset);
  window.addEventListener("popstate", restoreUrl);
  document.addEventListener("keydown", (event) => {
    const editing = event.target.closest(
      'input, textarea, select, [contenteditable="true"]',
    );
    if (
      (event.key === "/" && !editing && !event.metaKey && !event.ctrlKey &&
        !event.altKey) ||
      (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey))
    ) {
      event.preventDefault();
      search.focus();
    }
  });
  restoreUrl();
})();
