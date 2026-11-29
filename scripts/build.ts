import { mkdir, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { ALL_ICON_DEFINITIONS, renderRawSvg, toKebabCase } from "../src/index";
import { buildGallery } from "./build-gallery";

const ROOT = join(import.meta.dir, "..");
const DIST = join(ROOT, "dist");
const SVG_DIR = join(ROOT, "svg");

await rm(DIST, { recursive: true, force: true });
await rm(SVG_DIR, { recursive: true, force: true });
await mkdir(DIST, { recursive: true });
await mkdir(SVG_DIR, { recursive: true });

const result = await Bun.build({
  entrypoints: [join(ROOT, "src/index.ts")],
  outdir: DIST,
  target: "browser",
  format: "esm",
  external: ["react", "react/jsx-runtime"],
  minify: false,
  splitting: false,
});

if (!result.success) {
  for (const log of result.logs) console.error(log);
  process.exit(1);
}

const tsc = Bun.spawnSync(["bunx", "tsc", "--emitDeclarationOnly"], {
  cwd: ROOT,
  stdout: "inherit",
  stderr: "inherit",
});
if (tsc.exitCode !== 0) {
  process.exit(tsc.exitCode);
}

for (const def of ALL_ICON_DEFINITIONS) {
  const filename = `${toKebabCase(def.name)}.svg`;
  await writeFile(join(SVG_DIR, filename), renderRawSvg(def.nodes) + "\n", "utf8");
}

await buildGallery();

console.log(
  `Built @backshelf/icons: ${ALL_ICON_DEFINITIONS.length} icons (dist/, svg/, gallery.html)`
);
