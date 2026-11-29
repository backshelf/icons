import { createIcon, type IconDefinition } from "../create-icon";

export const ACTIONS_DEFS = {
  Archive: [
    ["rect", { x: 2.75, y: 3.5, width: 14.5, height: 3.75 }],
    ["path", { d: "M4.25 7.25V16.5H15.75V7.25" }],
    ["path", { d: "M8 10.75H12" }],
  ],
  ArchiveOff: [
    ["path", { d: "M7.5 3.5H17.25V7.25H11" }],
    ["path", { d: "M2.75 7.25H5.5" }],
    ["path", { d: "M4.25 7.25V16.5H14" }],
    ["path", { d: "M15.75 11.75V7.25" }],
    ["path", { d: "M3 3L17 17" }],
  ],
  ArrowsSort: [
    ["path", { d: "M6.5 4V16" }],
    ["path", { d: "M3.75 6.75L6.5 4L9.25 6.75" }],
    ["path", { d: "M13.5 16V4" }],
    ["path", { d: "M10.75 13.25L13.5 16L16.25 13.25" }],
  ],
  Bookmark: [
    ["path", { d: "M5 3.25H15V16.75L10 13.25L5 16.75V3.25Z" }],
  ],
  Check: [
    ["path", { d: "M3.75 10.5L8 14.75L16.5 5.5" }],
  ],
  Copy: [
    ["rect", { x: 7, y: 7, width: 9.75, height: 9.75 }],
    ["path", { d: "M13 7V3.25H3.25V13H7" }],
  ],
  Download: [
    ["path", { d: "M10 3.25V12.5" }],
    ["path", { d: "M6 8.75L10 12.75L14 8.75" }],
    ["path", { d: "M3.5 13.5V16.5H16.5V13.5" }],
  ],
  Filter: [
    ["path", { d: "M3 4H17L11.75 10.25V16.5L8.25 14.5V10.25L3 4Z" }],
  ],
  Flag: [
    ["path", { d: "M4.5 17V3.25H15.5L13 7.75L15.5 12.25H4.5" }],
  ],
  FolderPlus: [
    ["path", { d: "M3 4.5H8.25L10 6.5H17V10.5" }],
    ["path", { d: "M3 4.5V15.5H10.5" }],
    ["path", { d: "M14.5 11.5V17" }],
    ["path", { d: "M11.75 14.25H17.25" }],
  ],
  FolderShare: [
    ["path", { d: "M3 4.5H8.25L10 6.5H17V10" }],
    ["path", { d: "M3 4.5V15.5H10.5" }],
    ["path", { d: "M12.5 16.5L17 12" }],
    ["path", { d: "M13.5 12H17V15.5" }],
  ],
  LibraryPlus: [
    ["rect", { x: 6.5, y: 3.25, width: 10.25, height: 10.25 }],
    ["path", { d: "M3.25 6.75V16.75H13.25" }],
    ["path", { d: "M11.6 6V10.75" }],
    ["path", { d: "M9.25 8.375H14" }],
  ],
  Link: [
    ["path", { d: "M8.5 11.5L11.5 8.5" }],
    ["path", { d: "M9.5 6.5L12 4H15L16 5V8L13.5 10.5" }],
    ["path", { d: "M10.5 13.5L8 16H5L4 15V12L6.5 9.5" }],
  ],
  LinkOff: [
    ["path", { d: "M9.5 6.5L12 4H15L16 5V8L13.5 10.5" }],
    ["path", { d: "M10.5 13.5L8 16H5L4 15V12L6.5 9.5" }],
    ["path", { d: "M3.5 3.5L16.5 16.5" }],
  ],
  Minus: [
    ["path", { d: "M4 10H16" }],
  ],
  Pencil: [
    ["path", { d: "M13.25 3.25L16.75 6.75L7 16.5H3.5V13L13.25 3.25Z" }],
    ["path", { d: "M11 5.5L14.5 9" }],
  ],
  PinFilled: [
    ["path", { d: "M12.25 2.75L17.25 7.75L15.75 9.25L14.5 8.75L11.25 12L12 14.5L10.75 15.75L7.5 12.5L4 16L3.25 15.25L6.75 11.75L3.5 8.5L4.75 7.25L7.25 8L10.5 4.75L10 3.5L12.25 2.75Z", fill: "currentColor", stroke: "none" }],
  ],
  Plus: [
    ["path", { d: "M10 3.75V16.25" }],
    ["path", { d: "M3.75 10H16.25" }],
  ],
  Redo: [
    ["path", { d: "M16.25 7.5H7.75L5 10.25V12.75L7.75 15.5H13.5" }],
    ["path", { d: "M13 4.25L16.25 7.5L13 10.75" }],
  ],
  Restore: [
    ["path", { d: "M4 5.5V9.5H8" }],
    ["path", { d: "M4.5 9.25L7.25 4.5H13.25L16.5 7.75V12.25L13.25 15.5H7.25L5.25 13.5" }],
    ["rect", { x: 8.75, y: 8.75, width: 2.5, height: 2.5, fill: "currentColor", stroke: "none" }],
  ],
  Search: [
    ["path", { d: "M5.5 3.25H11.5L13.75 5.5V11.5L11.5 13.75H5.5L3.25 11.5V5.5L5.5 3.25Z" }],
    ["path", { d: "M13 13L16.75 16.75" }],
  ],
  Sparkles: [
    ["path", { d: "M8.5 3L10 7.5L14.5 9L10 10.5L8.5 15L7 10.5L2.5 9L7 7.5L8.5 3Z" }],
    ["path", { d: "M15 12V16.5" }],
    ["path", { d: "M12.75 14.25H17.25" }],
  ],
  Star: [
    ["polygon", { points: "10,2.75 12.2,7.25 17.25,7.9 13.5,11.4 14.4,16.5 10,14 5.6,16.5 6.5,11.4 2.75,7.9 7.8,7.25" }],
  ],
  StarFilled: [
    ["polygon", { points: "10,2.5 12.35,7.15 17.5,7.85 13.7,11.45 14.65,16.75 10,14.15 5.35,16.75 6.3,11.45 2.5,7.85 7.65,7.15", fill: "currentColor", stroke: "none" }],
  ],
  Tag: [
    ["path", { d: "M3.25 3.25H9.75L16.75 10.25L10.25 16.75L3.25 9.75V3.25Z" }],
    ["rect", { x: 6.25, y: 6.25, width: 2, height: 2, fill: "currentColor", stroke: "none" }],
  ],
  TagOff: [
    ["path", { d: "M7 3.25H9.75L16.75 10.25L14 13" }],
    ["path", { d: "M11.75 15.25L10.25 16.75L3.25 9.75V7" }],
    ["path", { d: "M3 3L17 17" }],
  ],
  Trash: [
    ["path", { d: "M3.5 5.5H16.5" }],
    ["path", { d: "M7.5 5.5V3.25H12.5V5.5" }],
    ["path", { d: "M5 5.5L5.75 16.75H14.25L15 5.5" }],
    ["path", { d: "M8.25 8.75V13.5" }],
    ["path", { d: "M11.75 8.75V13.5" }],
  ],
  Undo: [
    ["path", { d: "M3.75 7.5H12.25L15 10.25V12.75L12.25 15.5H6.5" }],
    ["path", { d: "M7 4.25L3.75 7.5L7 10.75" }],
  ],
  Upload: [
    ["path", { d: "M10 12.75V3.5" }],
    ["path", { d: "M6 7.25L10 3.25L14 7.25" }],
    ["path", { d: "M3.5 13.5V16.5H16.5V13.5" }],
  ],
  X: [
    ["path", { d: "M4.5 4.5L15.5 15.5" }],
    ["path", { d: "M15.5 4.5L4.5 15.5" }],
  ],
} as const;

export const actionsIconDefs: IconDefinition[] = Object.entries(
  ACTIONS_DEFS
).map(([name, nodes]) => ({ name, category: "actions", nodes }));

export const Archive = createIcon("Archive", ACTIONS_DEFS.Archive);
export const ArchiveOff = createIcon("ArchiveOff", ACTIONS_DEFS.ArchiveOff);
export const ArrowsSort = createIcon("ArrowsSort", ACTIONS_DEFS.ArrowsSort);
export const Bookmark = createIcon("Bookmark", ACTIONS_DEFS.Bookmark);
export const Check = createIcon("Check", ACTIONS_DEFS.Check);
export const Copy = createIcon("Copy", ACTIONS_DEFS.Copy);
export const Download = createIcon("Download", ACTIONS_DEFS.Download);
export const Filter = createIcon("Filter", ACTIONS_DEFS.Filter);
export const Flag = createIcon("Flag", ACTIONS_DEFS.Flag);
export const FolderPlus = createIcon("FolderPlus", ACTIONS_DEFS.FolderPlus);
export const FolderShare = createIcon("FolderShare", ACTIONS_DEFS.FolderShare);
export const LibraryPlus = createIcon("LibraryPlus", ACTIONS_DEFS.LibraryPlus);
export const Link = createIcon("Link", ACTIONS_DEFS.Link);
export const LinkOff = createIcon("LinkOff", ACTIONS_DEFS.LinkOff);
export const Minus = createIcon("Minus", ACTIONS_DEFS.Minus);
export const Pencil = createIcon("Pencil", ACTIONS_DEFS.Pencil);
export const PinFilled = createIcon("PinFilled", ACTIONS_DEFS.PinFilled);
export const Plus = createIcon("Plus", ACTIONS_DEFS.Plus);
export const Redo = createIcon("Redo", ACTIONS_DEFS.Redo);
export const Restore = createIcon("Restore", ACTIONS_DEFS.Restore);
export const Search = createIcon("Search", ACTIONS_DEFS.Search);
export const Sparkles = createIcon("Sparkles", ACTIONS_DEFS.Sparkles);
export const Star = createIcon("Star", ACTIONS_DEFS.Star);
export const StarFilled = createIcon("StarFilled", ACTIONS_DEFS.StarFilled);
export const Tag = createIcon("Tag", ACTIONS_DEFS.Tag);
export const TagOff = createIcon("TagOff", ACTIONS_DEFS.TagOff);
export const Trash = createIcon("Trash", ACTIONS_DEFS.Trash);
export const Undo = createIcon("Undo", ACTIONS_DEFS.Undo);
export const Upload = createIcon("Upload", ACTIONS_DEFS.Upload);
export const X = createIcon("X", ACTIONS_DEFS.X);
