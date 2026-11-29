import { createIcon, type IconDefinition } from "../create-icon";

export const TRANSPORT_DEFS = {
  Pause: [
    ["rect", { x: 4.5, y: 3.75, width: 3.75, height: 12.5 }],
    ["rect", { x: 11.75, y: 3.75, width: 3.75, height: 12.5 }],
  ],
  PauseFilled: [
    ["rect", { x: 4.5, y: 3.5, width: 4, height: 13, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 11.5, y: 3.5, width: 4, height: 13, fill: "currentColor", stroke: "none" }],
  ],
  Play: [
    ["polygon", { points: "5.25,3.75 16.25,10 5.25,16.25" }],
  ],
  PlayFilled: [
    ["polygon", { points: "5,3.25 16.75,10 5,16.75", fill: "currentColor", stroke: "none" }],
  ],
  Playlist: [
    ["path", { d: "M3 5H13.5" }],
    ["path", { d: "M3 9.5H13.5" }],
    ["path", { d: "M3 14H9.5" }],
    ["path", { d: "M13 15.5V9L17 8V10.5" }],
    ["rect", { x: 10.6, y: 14, width: 3.2, height: 2.5, fill: "currentColor", stroke: "none" }],
  ],
  PlaylistAdd: [
    ["path", { d: "M3 5H15" }],
    ["path", { d: "M3 9.5H15" }],
    ["path", { d: "M3 14H9" }],
    ["path", { d: "M14 11V17" }],
    ["path", { d: "M11 14H17" }],
  ],
  Repeat: [
    ["path", { d: "M4 9V6H15.5" }],
    ["path", { d: "M13 3.5L15.5 6L13 8.5" }],
    ["path", { d: "M16 11V14H4.5" }],
    ["path", { d: "M7 11.5L4.5 14L7 16.5" }],
  ],
  RepeatOff: [
    ["path", { d: "M8.5 6H15.5" }],
    ["path", { d: "M13 3.5L15.5 6L13 8.5" }],
    ["path", { d: "M11.5 14H4.5" }],
    ["path", { d: "M7 11.5L4.5 14L7 16.5" }],
    ["path", { d: "M3.5 3.5L16.5 16.5" }],
  ],
  RepeatOnce: [
    ["path", { d: "M4 9V6H15.5" }],
    ["path", { d: "M13 3.5L15.5 6L13 8.5" }],
    ["path", { d: "M16 11V14H4.5" }],
    ["path", { d: "M7 11.5L4.5 14L7 16.5" }],
    ["path", { d: "M9.5 8.5L10.5 7.5V12.5" }],
  ],
  Shuffle: [
    ["path", { d: "M3.5 6H7.5L12.5 14H16.5" }],
    ["path", { d: "M14 11.5L16.5 14L14 16.5" }],
    ["path", { d: "M3.5 14H7.5L9 11.6" }],
    ["path", { d: "M11 8.4L12.5 6H16.5" }],
    ["path", { d: "M14 3.5L16.5 6L14 8.5" }],
  ],
  SkipBackFilled: [
    ["rect", { x: 3.5, y: 4, width: 2.5, height: 12, fill: "currentColor", stroke: "none" }],
    ["polygon", { points: "16.5,4 7.25,10 16.5,16", fill: "currentColor", stroke: "none" }],
  ],
  SkipForwardFilled: [
    ["polygon", { points: "3.5,4 12.75,10 3.5,16", fill: "currentColor", stroke: "none" }],
    ["rect", { x: 14, y: 4, width: 2.5, height: 12, fill: "currentColor", stroke: "none" }],
  ],
  TrackNext: [
    ["polygon", { points: "3.75,4.25 12,10 3.75,15.75" }],
    ["path", { d: "M15.25 4.25V15.75" }],
  ],
  Volume: [
    ["path", { d: "M3.5 7.75H6.5L11 4V16L6.5 12.25H3.5V7.75Z" }],
    ["path", { d: "M14 7.5L15.25 8.75V11.25L14 12.5" }],
    ["path", { d: "M16 5.5L17.5 7V13L16 14.5" }],
  ],
  VolumeOff: [
    ["path", { d: "M3.5 7.75H6.5L11 4V16L6.5 12.25H3.5V7.75Z" }],
    ["path", { d: "M13.5 8L17.5 12" }],
    ["path", { d: "M17.5 8L13.5 12" }],
  ],
} as const;

export const transportIconDefs: IconDefinition[] = Object.entries(
  TRANSPORT_DEFS
).map(([name, nodes]) => ({ name, category: "transport", nodes }));

export const Pause = createIcon("Pause", TRANSPORT_DEFS.Pause);
export const PauseFilled = createIcon("PauseFilled", TRANSPORT_DEFS.PauseFilled);
export const Play = createIcon("Play", TRANSPORT_DEFS.Play);
export const PlayFilled = createIcon("PlayFilled", TRANSPORT_DEFS.PlayFilled);
export const Playlist = createIcon("Playlist", TRANSPORT_DEFS.Playlist);
export const PlaylistAdd = createIcon("PlaylistAdd", TRANSPORT_DEFS.PlaylistAdd);
export const Repeat = createIcon("Repeat", TRANSPORT_DEFS.Repeat);
export const RepeatOff = createIcon("RepeatOff", TRANSPORT_DEFS.RepeatOff);
export const RepeatOnce = createIcon("RepeatOnce", TRANSPORT_DEFS.RepeatOnce);
export const Shuffle = createIcon("Shuffle", TRANSPORT_DEFS.Shuffle);
export const SkipBackFilled = createIcon("SkipBackFilled", TRANSPORT_DEFS.SkipBackFilled);
export const SkipForwardFilled = createIcon("SkipForwardFilled", TRANSPORT_DEFS.SkipForwardFilled);
export const TrackNext = createIcon("TrackNext", TRANSPORT_DEFS.TrackNext);
export const Volume = createIcon("Volume", TRANSPORT_DEFS.Volume);
export const VolumeOff = createIcon("VolumeOff", TRANSPORT_DEFS.VolumeOff);
