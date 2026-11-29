import { createIcon, type IconDefinition } from "../create-icon";

export const STUDIO_DEFS = {
  Disc: [
    ["path", { d: "M6.5 3H13.5L17 6.5V13.5L13.5 17H6.5L3 13.5V6.5L6.5 3Z" }],
    ["rect", { x: 8.25, y: 8.25, width: 3.5, height: 3.5 }],
  ],
  FileMusic: [
    ["path", { d: "M4.5 3H12L15.5 6.5V17H4.5V3Z" }],
    ["path", { d: "M11.5 3V7H15.5" }],
    ["path", { d: "M10.5 13.75V9.5L12.75 9" }],
    ["rect", { x: 8.25, y: 12.75, width: 2.5, height: 2, fill: "currentColor", stroke: "none" }],
  ],
  Flask: [
    ["path", { d: "M7.5 3.25H12.5" }],
    ["path", { d: "M8.5 3.25V7.75L4.25 14.75V16.75H15.75V14.75L11.5 7.75V3.25" }],
    ["path", { d: "M6.25 12.25H13.75" }],
  ],
  Gauge: [
    ["path", { d: "M3 14.5V9L6.5 4.5H13.5L17 9V14.5" }],
    ["path", { d: "M10 12.5L13.5 8" }],
    ["rect", { x: 8.75, y: 11.75, width: 2.5, height: 2.5, fill: "currentColor", stroke: "none" }],
  ],
  GitBranch: [
    ["rect", { x: 4, y: 3, width: 3.2, height: 3.2 }],
    ["rect", { x: 4, y: 13.8, width: 3.2, height: 3.2 }],
    ["rect", { x: 12.8, y: 3, width: 3.2, height: 3.2 }],
    ["path", { d: "M5.6 6.2V13.8" }],
    ["path", { d: "M14.4 6.2V9.5L11.5 12H5.6" }],
  ],
  GitCommit: [
    ["rect", { x: 7.5, y: 7.5, width: 5, height: 5 }],
    ["path", { d: "M3 10H7.5" }],
    ["path", { d: "M12.5 10H17" }],
  ],
  GitFork: [
    ["rect", { x: 4, y: 3, width: 3.2, height: 3.2 }],
    ["rect", { x: 12.8, y: 3, width: 3.2, height: 3.2 }],
    ["rect", { x: 8.4, y: 13.8, width: 3.2, height: 3.2 }],
    ["path", { d: "M5.6 6.2V9.5L10 11.5L14.4 9.5V6.2" }],
    ["path", { d: "M10 11.5V13.8" }],
  ],
  GitMerge: [
    ["rect", { x: 4, y: 3, width: 3.2, height: 3.2 }],
    ["rect", { x: 4, y: 13.8, width: 3.2, height: 3.2 }],
    ["rect", { x: 12.8, y: 13.8, width: 3.2, height: 3.2 }],
    ["path", { d: "M5.6 6.2V13.8" }],
    ["path", { d: "M5.6 8H11.5L14.4 10.5V13.8" }],
  ],
  Key: [
    ["path", { d: "M5.5 7.5L8.5 4.5H11.5L13 6V9L10.5 11.5H7.5L5.5 9.5V7.5Z" }],
    ["path", { d: "M7.5 11.5L3.5 15.5V16.5H6V14.5H8V12.5" }],
  ],
  Metronome: [
    ["path", { d: "M7 3.5H13L16 16.5H4L7 3.5Z" }],
    ["path", { d: "M5.5 12.5H14.5" }],
    ["path", { d: "M10 12.5L14 5.5" }],
  ],
  Music: [
    ["path", { d: "M7.5 14.5V5L16.5 3.5V12.5" }],
    ["path", { d: "M7.5 8L16.5 6.5" }],
    ["rect", { x: 4.5, y: 13.25, width: 3.25, height: 2.75 }],
    ["rect", { x: 13.5, y: 11.5, width: 3.25, height: 2.75 }],
  ],
  MusicPlus: [
    ["path", { d: "M6.5 14.5V5L14.5 3.5V8.5" }],
    ["rect", { x: 3.75, y: 13.25, width: 3, height: 2.75 }],
    ["path", { d: "M14.5 11V17" }],
    ["path", { d: "M11.5 14H17.5" }],
  ],
  Piano: [
    ["rect", { x: 3, y: 4, width: 14, height: 12 }],
    ["path", { d: "M7.5 11V16" }],
    ["path", { d: "M12.5 11V16" }],
    ["rect", { x: 6.25, y: 4, width: 2.5, height: 7, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 11.25, y: 4, width: 2.5, height: 7, fill: "currentColor", stroke: "none" }],
  ],
  Plug: [
    ["path", { d: "M7.5 3V7" }],
    ["path", { d: "M12.5 3V7" }],
    ["path", { d: "M5 7H15V10.5L12 13.5H8L5 10.5V7Z" }],
    ["path", { d: "M10 13.5V17" }],
  ],
  Sliders: [
    ["path", { d: "M3 5.5H6.5" }],
    ["path", { d: "M10.5 5.5H17" }],
    ["rect", { x: 6.5, y: 3.75, width: 3.5, height: 3.5 }],
    ["path", { d: "M3 10H11" }],
    ["path", { d: "M15 10H17" }],
    ["rect", { x: 11.25, y: 8.25, width: 3.5, height: 3.5 }],
    ["path", { d: "M3 14.5H5" }],
    ["path", { d: "M9 14.5H17" }],
    ["rect", { x: 5.25, y: 12.75, width: 3.5, height: 3.5 }],
  ],
  Speaker: [
    ["rect", { x: 4.5, y: 2.75, width: 11, height: 14.5 }],
    ["rect", { x: 8.75, y: 5.25, width: 2.5, height: 2.5, fill: "currentColor", stroke: "none" }],
    ["path", { d: "M8.25 10H11.75L13 11.25V13.75L11.75 15H8.25L7 13.75V11.25L8.25 10Z" }],
  ],
  Versions: [
    ["rect", { x: 8.5, y: 4, width: 8.5, height: 12 }],
    ["path", { d: "M5.75 6V14" }],
    ["path", { d: "M3 7.5V12.5" }],
  ],
  Waveform: [
    ["rect", { x: 2.25, y: 8.25, width: 1.75, height: 3.5, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 5.75, y: 5, width: 1.75, height: 10, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 9.15, y: 2.5, width: 1.75, height: 15, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 12.5, y: 6.25, width: 1.75, height: 7.5, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 16, y: 8.25, width: 1.75, height: 3.5, fill: "currentColor", stroke: "none" }],
  ],
} as const;

export const studioIconDefs: IconDefinition[] = Object.entries(
  STUDIO_DEFS
).map(([name, nodes]) => ({ name, category: "studio", nodes }));

export const Disc = createIcon("Disc", STUDIO_DEFS.Disc);
export const FileMusic = createIcon("FileMusic", STUDIO_DEFS.FileMusic);
export const Flask = createIcon("Flask", STUDIO_DEFS.Flask);
export const Gauge = createIcon("Gauge", STUDIO_DEFS.Gauge);
export const GitBranch = createIcon("GitBranch", STUDIO_DEFS.GitBranch);
export const GitCommit = createIcon("GitCommit", STUDIO_DEFS.GitCommit);
export const GitFork = createIcon("GitFork", STUDIO_DEFS.GitFork);
export const GitMerge = createIcon("GitMerge", STUDIO_DEFS.GitMerge);
export const Key = createIcon("Key", STUDIO_DEFS.Key);
export const Metronome = createIcon("Metronome", STUDIO_DEFS.Metronome);
export const Music = createIcon("Music", STUDIO_DEFS.Music);
export const MusicPlus = createIcon("MusicPlus", STUDIO_DEFS.MusicPlus);
export const Piano = createIcon("Piano", STUDIO_DEFS.Piano);
export const Plug = createIcon("Plug", STUDIO_DEFS.Plug);
export const Sliders = createIcon("Sliders", STUDIO_DEFS.Sliders);
export const Speaker = createIcon("Speaker", STUDIO_DEFS.Speaker);
export const Versions = createIcon("Versions", STUDIO_DEFS.Versions);
export const Waveform = createIcon("Waveform", STUDIO_DEFS.Waveform);
