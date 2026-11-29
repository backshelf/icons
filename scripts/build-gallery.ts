import { writeFile } from "node:fs/promises";
import { join } from "node:path";
import { ALL_ICON_DEFINITIONS, renderRawSvg, toKebabCase } from "../src/index";

const ROOT = join(import.meta.dir, "..");

export async function buildGallery(): Promise<void> {
  const payload = ALL_ICON_DEFINITIONS.map((def) => ({
    name: def.name,
    kebab: toKebabCase(def.name),
    category: def.category,
    svg: renderRawSvg(def.nodes),
  }));

  const html = `<!doctype html>
<html lang="en" class="dark">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>@backshelf/icons — Specimen Gallery (${payload.length})</title>
  <style>
    :root { --bg: #fdfdfd; --sunk: #f4f4f4; --ink: #121212; --soft: #666; --rule: #e2e2e2; --accent: #c4451d; }
    .dark { --bg: #0e0e0e; --sunk: #161616; --ink: #f5f5f5; --soft: #999; --rule: #262626; --accent: #f59b67; }
    * { box-sizing: border-box; }
    body { margin: 0; font: 13px/1.5 ui-monospace, SFMono-Regular, Menlo, monospace; background: var(--bg); color: var(--ink); }
    header { position: sticky; top: 0; z-index: 10; display: flex; flex-wrap: wrap; gap: 12px; align-items: center; justify-content: space-between; padding: 14px 20px; background: var(--bg); border-bottom: 1px solid var(--rule); }
    h1 { margin: 0; font-size: 14px; letter-spacing: 0.08em; text-transform: uppercase; }
    .controls { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; }
    input, button, select { font: inherit; color: var(--ink); background: var(--sunk); border: 1px solid var(--rule); padding: 6px 10px; border-radius: 2px; }
    button { cursor: pointer; }
    button:hover { border-color: var(--ink); }
    main { padding: 20px; max-width: 1360px; margin: 0 auto; }
    section { margin-bottom: 28px; }
    h2 { margin: 0 0 12px; font-size: 11px; letter-spacing: 0.14em; text-transform: uppercase; color: var(--soft); border-bottom: 1px solid var(--rule); padding-bottom: 6px; }
    .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(136px, 1fr)); gap: 1px; background: var(--rule); border: 1px solid var(--rule); }
    .card { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 10px; padding: 18px 8px; background: var(--bg); cursor: pointer; transition: background 80ms; }
    .card:hover { background: var(--sunk); }
    .card svg { width: var(--sz, 20px); height: var(--sz, 20px); display: block; }
    .name { font-size: 10px; color: var(--soft); text-align: center; word-break: break-word; }
    .toast { position: fixed; bottom: 16px; right: 16px; padding: 8px 12px; background: var(--ink); color: var(--bg); font-size: 11px; opacity: 0; pointer-events: none; transition: opacity 120ms; }
    .toast.show { opacity: 1; }
  </style>
</head>
<body>
  <header>
    <h1>@backshelf/icons // ${payload.length} glyphs // 20×20</h1>
    <div class="controls">
      <input id="q" type="search" placeholder="Filter icons…" aria-label="Filter icons" />
      <select id="sz" aria-label="Preview size">
        <option value="14">14px</option>
        <option value="16">16px</option>
        <option value="20" selected>20px</option>
        <option value="28">28px</option>
        <option value="36">36px</option>
      </select>
      <button id="theme" type="button">Light / Dark</button>
    </div>
  </header>
  <main id="root"></main>
  <div id="toast" class="toast"></div>
  <script>
    const ICONS = ${JSON.stringify(payload)};
    const root = document.getElementById("root");
    const q = document.getElementById("q");
    const sz = document.getElementById("sz");
    const toast = document.getElementById("toast");
    let timer;
    function notify(msg) {
      toast.textContent = msg;
      toast.classList.add("show");
      clearTimeout(timer);
      timer = setTimeout(() => toast.classList.remove("show"), 1200);
    }
    function render() {
      const needle = q.value.trim().toLowerCase();
      const filtered = needle ? ICONS.filter(i => i.name.toLowerCase().includes(needle) || i.category.includes(needle)) : ICONS;
      const groups = new Map();
      for (const icon of filtered) {
        if (!groups.has(icon.category)) groups.set(icon.category, []);
        groups.get(icon.category).push(icon);
      }
      root.innerHTML = [...groups.entries()].map(([cat, list]) => \`
        <section>
          <h2>\${cat} (\${list.length})</h2>
          <div class="grid">\${list.map(i => \`
            <div class="card" data-name="\${i.name}" title="Copy \${i.name}">
              \${i.svg}
              <span class="name">\${i.name}</span>
            </div>\`).join("")}
          </div>
        </section>\`).join("");
    }
    root.addEventListener("click", (e) => {
      const card = e.target.closest(".card");
      if (!card) return;
      const name = card.dataset.name;
      navigator.clipboard?.writeText(name);
      notify("Copied " + name);
    });
    q.addEventListener("input", render);
    sz.addEventListener("change", () => document.documentElement.style.setProperty("--sz", sz.value + "px"));
    document.getElementById("theme").addEventListener("click", () => document.documentElement.classList.toggle("dark"));
    render();
  </script>
</body>
</html>
`;

  await writeFile(join(ROOT, "gallery.html"), html, "utf8");
}

if (import.meta.main) {
  await buildGallery();
  console.log(`Generated gallery.html with ${ALL_ICON_DEFINITIONS.length} icons.`);
}
