export {
  createIcon,
  DEFAULT_SIZE,
  DEFAULT_STROKE_WIDTH,
  ICON_VIEWBOX,
  renderRawSvg,
  toKebabCase,
  type Icon,
  type IconDefinition,
  type IconNode,
  type IconNodeAttrs,
  type IconNodeTag,
  type IconProps,
} from "./create-icon";

export * from "./icons/navigation";
export * from "./icons/transport";
export * from "./icons/studio";
export * from "./icons/actions";
export * from "./icons/notes";
export * from "./icons/status";

import { actionsIconDefs } from "./icons/actions";
import { navigationIconDefs } from "./icons/navigation";
import { notesIconDefs } from "./icons/notes";
import { statusIconDefs } from "./icons/status";
import { studioIconDefs } from "./icons/studio";
import { transportIconDefs } from "./icons/transport";
import type { IconDefinition } from "./create-icon";

export const ALL_ICON_DEFINITIONS: readonly IconDefinition[] = [
  ...navigationIconDefs,
  ...transportIconDefs,
  ...studioIconDefs,
  ...actionsIconDefs,
  ...notesIconDefs,
  ...statusIconDefs,
];
