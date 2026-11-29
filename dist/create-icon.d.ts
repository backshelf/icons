import { type ComponentPropsWithRef, type ComponentType } from "react";
export type IconNodeTag = "path" | "rect" | "line" | "polyline" | "polygon" | "circle";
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
    readonly category: "navigation" | "transport" | "studio" | "actions" | "notes" | "status";
    readonly nodes: readonly IconNode[];
}
export declare const ICON_VIEWBOX = "0 0 20 20";
export declare const DEFAULT_SIZE = 20;
export declare const DEFAULT_STROKE_WIDTH = 1.6;
/**
 * Creates a tree-shakeable React icon component from declarative SVG primitives.
 * Sets `aria-hidden="true"` by default unless the caller supplies an accessible
 * name via `aria-label`, `aria-labelledby`, or `title`.
 */
export declare function createIcon(displayName: string, nodes: readonly IconNode[]): Icon;
/** Converts a PascalCase icon name into kebab-case for raw SVG file output. */
export declare function toKebabCase(name: string): string;
/** Serializes an icon's primitive nodes to a standalone raw SVG string. */
export declare function renderRawSvg(nodes: readonly IconNode[]): string;
