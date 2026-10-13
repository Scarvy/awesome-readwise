import { readFile, writeFile } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const readme = await readFile(new URL("README.md", root), "utf8");
const escape = (text) =>
  text.replace(
    /[&<>"']/g,
    (character) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        character
      ],
  );
const inline = (text) =>
  escape(text)
    .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2">$1</a>')
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/\*([^*]+)\*/g, "<em>$1</em>");
const projects = [];
let category = "", topic = "", detail = "";
for (const line of readme.split("\n")) {
  const heading = line.match(/^(#{2,4}) (.+)$/);
  if (heading) {
    const title = heading[2].replace(/\\/g, "");
    if (heading[1].length === 2) {
      category = title;
      topic = "";
      detail = "";
    } else {
      topic = title;
      detail = "";
    }
    continue;
  }
  const label = line.match(/^\s*(?:- )?\*\*(.+?):\*\*$/);
  if (label) {
    detail = label[1];
    continue;
  }
  if (!category || category === "Contributing") continue;
  const entry = line.match(/^\s*- \[(.+?)\]\((https?:\/\/[^\s)]+)\)(.*)$/);
  if (!entry) continue;
  const [, name, url, rest] = entry;
  const description = rest.replace(/^\s*[-–—]\s*/, "").trim();
  projects.push({
    name,
    url,
    description,
    category,
    topic: detail === "Other Apps" ? detail : topic || detail,
  });
}
if (!projects.length) throw new Error("No projects found in README.md");
const cards = projects.map(({ name, url, description, category, topic }) => {
  const label = [category, topic].filter(Boolean).join(" / ");
  const fallback = category === "Official Apps"
    ? "The official app from Readwise."
    : `Explore ${name}.`;
  const note = topic === "Shortcuts (for iPhone and iPad)"
    ? '<p class="note">These community shortcuts were last updated September 16, 2023 and may be outdated. <a href="https://discord.com/channels/886992134505398314/1092171483792556182">See the community discussion.</a></p>'
    : "";
  const favicon = `https://www.google.com/s2/favicons?domain=${
    encodeURIComponent(new URL(url).hostname)
  }&sz=32`;
  return `        <article class="project" data-category="${
    escape(category)
  }" data-topic="${escape(topic)}"><p class="topic">${
    escape(label)
  }</p><h3><a href="${escape(url)}"><img class="favicon" src="${
    escape(favicon)
  }" alt="" width="20" height="20" loading="lazy" decoding="async" referrerpolicy="no-referrer"><span class="project-name">${
    escape(name)
  }</span><span class="external-arrow" aria-hidden="true">↗</span></a></h3><p class="description">${
    inline(description || fallback)
  }</p>${note}</article>`;
}).join("\n");
const path = new URL("index.html", root);
const html = await readFile(path, "utf8");
const marker = /<!-- projects:start -->[\s\S]*?<!-- projects:end -->/;
if (!marker.test(html)) {
  throw new Error("Missing project markers in index.html");
}
await writeFile(
  path,
  html.replace(
    marker,
    `<!-- projects:start -->\n${cards}\n<!-- projects:end -->`,
  ),
);
console.log(`Built ${projects.length} directory entries from README.md.`);
