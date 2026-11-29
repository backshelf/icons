# @backshelf/icons

Sharp `20×20` industrial geometric SVG icons for React and the web.

> **Disclosure:** Most of the code and icon geometry in this repository was written by an AI model.

## Design Spec

- **Grid:** Strict `20×20` `viewBox` with a 2px optical inset (`2..18` active live area).
- **Stroke:** `1.6px` default weight, `stroke-linecap="square"`, `stroke-linejoin="miter"`, `stroke-miterlimit="2"`.
- **Geometry:** 90° orthogonals and 45° chamfers with solid geometric fills reserved for playback and emphasis glyphs.
- **Zero runtime dependencies:** Tree-shakeable ESM React components + raw `.svg` assets.

## Installation

Pin directly to a git tag:

```json
{
  "dependencies": {
    "@backshelf/icons": "github:backshelf/icons#v0.1.0"
  }
}
```

## Usage

```tsx
import { PlayFilled, GitBranch, Search } from "@backshelf/icons";

export function Example() {
  return (
    <div>
      <Search className="size-4" />
      <PlayFilled size={18} />
      <GitBranch size={16} strokeWidth={1.75} aria-label="Branch" />
    </div>
  );
}
```

Icons set `aria-hidden="true"` automatically unless `aria-label`, `aria-labelledby`, or `title` is provided.

## Scripts

```bash
bun install
bun run build     # builds dist/ (ESM + .d.ts), svg/*.svg, and gallery.html
bun run test      # verifies all exports, viewBoxes, props, and SVG outputs
bun run typecheck # runs bun check
```
