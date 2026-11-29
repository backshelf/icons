import {
  type ComponentPropsWithRef,
  type ComponentType,
  createElement,
} from "react";

export type IconNodeTag =
  | "path"
  | "rect"
  | "line"
  | "polyline"
  | "polygon"
  | "circle";

export type IconNodeAttrs = Record<string, string | number>;

export type IconNode = readonly [tag: IconNodeTag, attrs: IconNodeAttrs];

export interface IconProps extends Omit<ComponentPropsWithRef<"svg">, "strokeWidth"> {
  /** Pixel or CSS size applied to both width and height (default 20). */
  size?: number | string;
  /** Stroke thickness on the 20x20 coordinate space (default 1.6). */
  strokeWidth?: number | string;
  /** Optional accessible title rendered inside the SVG. */
  title?: string;
}

export type Icon = ComponentType<IconProps>;

export interface IconDefinition {
  readonly name: string;
  readonly category:
    | "navigation"
    | "transport"
    | "studio"
    | "actions"
    | "notes"
    | "status";
  readonly nodes: readonly IconNode[];
}

export const ICON_VIEWBOX = "0 0 20 20";
export const DEFAULT_SIZE = 20;
export const DEFAULT_STROKE_WIDTH = 1.6;

/**
 * Creates a tree-shakeable React icon component from declarative SVG primitives.
 * Sets `aria-hidden="true"` by default unless the caller supplies an accessible
 * name via `aria-label`, `aria-labelledby`, or `title`.
 */
export function createIcon(
  displayName: string,
  nodes: readonly IconNode[]
): Icon {
  function BackshelfIcon({
    size = DEFAULT_SIZE,
    strokeWidth = DEFAULT_STROKE_WIDTH,
    title,
    className,
    children,
    ...rest
  }: IconProps) {
    const hasAccessibleName =
      Boolean(title) ||
      Boolean(rest["aria-label"]) ||
      Boolean(rest["aria-labelledby"]);

    return createElement(
      "svg",
      {
        xmlns: "http://www.w3.org/2000/svg",
        viewBox: ICON_VIEWBOX,
        width: size,
        height: size,
        fill: "none",
        stroke: "currentColor",
        strokeWidth,
        strokeLinecap: "square",
        strokeLinejoin: "miter",
        strokeMiterlimit: 2,
        "aria-hidden": hasAccessibleName ? undefined : true,
        focusable: "false",
        className,
        ...rest,
      },
      title ? createElement("title", { key: "__title" }, title) : null,
      ...nodes.map(([tag, attrs], index) =>
        createElement(tag, { key: index, ...attrs })
      ),
      children
    );
  }

  BackshelfIcon.displayName = displayName;
  return BackshelfIcon;
}

/** Converts a PascalCase icon name into kebab-case for raw SVG file output. */
export function toKebabCase(name: string): string {
  return name
    .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
    .replace(/([A-Z])([A-Z][a-z])/g, "$1-$2")
    .toLowerCase();
}

function toSvgAttr(key: string): string {
  return key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
}

/** Serializes an icon's primitive nodes to a standalone raw SVG string. */
export function renderRawSvg(nodes: readonly IconNode[]): string {
  const inner = nodes
    .map(([tag, attrs]) => {
      const serialized = Object.entries(attrs)
        .map(([k, v]) => `${toSvgAttr(k)}="${String(v)}"`)
        .join(" ");
      return `<${tag} ${serialized}/>`;
    })
    .join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${ICON_VIEWBOX}" width="${DEFAULT_SIZE}" height="${DEFAULT_SIZE}" fill="none" stroke="currentColor" stroke-width="${DEFAULT_STROKE_WIDTH}" stroke-linecap="square" stroke-linejoin="miter" stroke-miterlimit="2">${inner}</svg>`;
}
