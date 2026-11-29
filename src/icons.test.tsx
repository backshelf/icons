import { describe, expect, it } from "bun:test";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as Icons from "./index";

const ROOT = join(import.meta.dir, "..");

describe("@backshelf/icons", () => {
  it("exports every icon in ALL_ICON_DEFINITIONS without duplicates", () => {
    const names = Icons.ALL_ICON_DEFINITIONS.map((d) => d.name);
    expect(new Set(names).size).toBe(names.length);
    expect(names.length).toBeGreaterThanOrEqual(115);

    const record = Icons as Record<string, unknown>;
    for (const def of Icons.ALL_ICON_DEFINITIONS) {
      expect(typeof record[def.name]).toBe("function");
    }
  });

  it("renders valid 20x20 SVGs with sharp stroke defaults and aria-hidden", () => {
    const record = Icons as Record<string, Icons.Icon>;
    for (const def of Icons.ALL_ICON_DEFINITIONS) {
      const Comp = record[def.name]!;
      const html = renderToStaticMarkup(createElement(Comp));
      expect(html).toContain('viewBox="0 0 20 20"');
      expect(html).toContain('width="20"');
      expect(html).toContain('height="20"');
      expect(html).toContain('stroke-linecap="square"');
      expect(html).toContain('stroke-linejoin="miter"');
      expect(html).toContain('aria-hidden="true"');
      expect(def.nodes.length).toBeGreaterThan(0);
    }
  });

  it("supports size, strokeWidth, className, title, and aria-label", () => {
    const html = renderToStaticMarkup(
      createElement(Icons.Search, {
        size: 16,
        strokeWidth: 2,
        className: "size-4 text-ink",
        "aria-label": "Search workspace",
      })
    );
    expect(html).toContain('width="16"');
    expect(html).toContain('height="16"');
    expect(html).toContain('stroke-width="2"');
    expect(html).toContain('class="size-4 text-ink"');
    expect(html).toContain('aria-label="Search workspace"');
    expect(html).not.toContain('aria-hidden="true"');

    const withTitle = renderToStaticMarkup(
      createElement(Icons.PlayFilled, { title: "Play" })
    );
    expect(withTitle).toContain("<title>Play</title>");
    expect(withTitle).not.toContain('aria-hidden="true"');
  });

  it("emits matching raw SVG files for every icon when built", async () => {
    const svgDir = join(ROOT, "svg");
    expect(existsSync(svgDir)).toBe(true);
    for (const def of Icons.ALL_ICON_DEFINITIONS) {
      const file = join(svgDir, `${Icons.toKebabCase(def.name)}.svg`);
      expect(existsSync(file)).toBe(true);
      const raw = (await readFile(file, "utf8")).trim();
      expect(raw).toBe(Icons.renderRawSvg(def.nodes));
      expect(raw).not.toContain("fillRule=");
    }
  });
});
