import { createIcon, type IconDefinition } from "../create-icon";

export const NOTES_DEFS = {
  Bold: [
    ["path", { d: "M5.5 3.75H11.5L13.75 6V7.75L11.75 9.75H5.5V3.75Z" }],
    ["path", { d: "M5.5 9.75H12.5L14.75 12V14L12.5 16.25H5.5V9.75Z" }],
  ],
  CursorText: [
    ["path", { d: "M7 3.5H13" }],
    ["path", { d: "M7 16.5H13" }],
    ["path", { d: "M10 3.5V16.5" }],
  ],
  File: [
    ["path", { d: "M4.5 3H12L15.5 6.5V17H4.5V3Z" }],
    ["path", { d: "M11.5 3V7H15.5" }],
  ],
  FileText: [
    ["path", { d: "M4.5 3H12L15.5 6.5V17H4.5V3Z" }],
    ["path", { d: "M11.5 3V7H15.5" }],
    ["path", { d: "M7.5 10.25H12.5" }],
    ["path", { d: "M7.5 13.5H12.5" }],
  ],
  Forms: [
    ["rect", { x: 3, y: 4.5, width: 14, height: 11 }],
    ["path", { d: "M9.5 4.5V15.5" }],
    ["path", { d: "M5.5 10H7" }],
    ["path", { d: "M12 10H14.5" }],
  ],
  Hash: [
    ["path", { d: "M4 7.5H16.5" }],
    ["path", { d: "M3.5 12.5H16" }],
    ["path", { d: "M8.25 3.5L6.5 16.5" }],
    ["path", { d: "M13.5 3.5L11.75 16.5" }],
  ],
  Italic: [
    ["path", { d: "M8.5 3.75H14.5" }],
    ["path", { d: "M5.5 16.25H11.5" }],
    ["path", { d: "M11.75 3.75L8.25 16.25" }],
  ],
  ListCheck: [
    ["path", { d: "M3 5.5L4.75 7.25L7.5 4.25" }],
    ["path", { d: "M10 5.75H17" }],
    ["path", { d: "M3 10.5L4.75 12.25L7.5 9.25" }],
    ["path", { d: "M10 10.75H17" }],
    ["path", { d: "M3 15.5L4.75 17.25L7.5 14.25" }],
    ["path", { d: "M10 15.75H17" }],
  ],
  Message: [
    ["path", { d: "M3.25 4H16.75V13.25H8.5L4.5 16.75V13.25H3.25V4Z" }],
  ],
  Notebook: [
    ["rect", { x: 4.5, y: 3, width: 12, height: 14 }],
    ["path", { d: "M8 3V17" }],
    ["path", { d: "M3 6.5H5.5" }],
    ["path", { d: "M3 10H5.5" }],
    ["path", { d: "M3 13.5H5.5" }],
    ["path", { d: "M10.75 7.25H14" }],
    ["path", { d: "M10.75 10.5H14" }],
  ],
  Photo: [
    ["rect", { x: 3, y: 3.75, width: 14, height: 12.5 }],
    ["path", { d: "M3.5 14L7.75 9.75L11.25 13.25L13.5 11L16.5 14" }],
    ["rect", { x: 11.75, y: 6.25, width: 2.25, height: 2.25, fill: "currentColor", stroke: "none" }],
  ],
  Section: [
    ["path", { d: "M3.5 4H16.5" }],
    ["rect", { x: 3.5, y: 7.5, width: 13, height: 5 }],
    ["path", { d: "M3.5 16H16.5" }],
  ],
} as const;

export const notesIconDefs: IconDefinition[] = Object.entries(
  NOTES_DEFS
).map(([name, nodes]) => ({ name, category: "notes", nodes }));

export const Bold = createIcon("Bold", NOTES_DEFS.Bold);
export const CursorText = createIcon("CursorText", NOTES_DEFS.CursorText);
export const File = createIcon("File", NOTES_DEFS.File);
export const FileText = createIcon("FileText", NOTES_DEFS.FileText);
export const Forms = createIcon("Forms", NOTES_DEFS.Forms);
export const Hash = createIcon("Hash", NOTES_DEFS.Hash);
export const Italic = createIcon("Italic", NOTES_DEFS.Italic);
export const ListCheck = createIcon("ListCheck", NOTES_DEFS.ListCheck);
export const Message = createIcon("Message", NOTES_DEFS.Message);
export const Notebook = createIcon("Notebook", NOTES_DEFS.Notebook);
export const Photo = createIcon("Photo", NOTES_DEFS.Photo);
export const Section = createIcon("Section", NOTES_DEFS.Section);
