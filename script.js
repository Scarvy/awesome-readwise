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
    title.textContent = label;
    const count = document.createElement("span");
    count.textContent = value
      ? cards.filter((card) => card.dataset.category === value).length
      : cards.length;
    button.append(title, count);
    button.addEventListener("click", () => selectCategory(value));
    categoryNav.append(button);
    categorySelect.add(new Option(`${label} (${count.textContent})`, value));
  }
  categorySelect.replaceChildren();
  categoryButton("", "All projects & resources");
  categories.forEach((value) =>
    categoryButton(
      value,
      value === "AI - Agent Skills, MCP, and CLI"
        ? "AI, agent skills & CLI"
        : value,
    )
  );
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
    document.querySelector("#results-title").textContent = category ||
      "All projects & resources";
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
