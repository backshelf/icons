// src/create-icon.ts
import {
  createElement
} from "react";
var ICON_VIEWBOX = "0 0 20 20";
var DEFAULT_SIZE = 20;
var DEFAULT_STROKE_WIDTH = 1.6;
function createIcon(displayName, nodes) {
  function BackshelfIcon({
    size = DEFAULT_SIZE,
    strokeWidth = DEFAULT_STROKE_WIDTH,
    title,
    className,
    children,
    ...rest
  }) {
    const hasAccessibleName = Boolean(title) || Boolean(rest["aria-label"]) || Boolean(rest["aria-labelledby"]);
    return createElement("svg", {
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
      ...rest
    }, title ? createElement("title", { key: "__title" }, title) : null, ...nodes.map(([tag, attrs], index) => createElement(tag, { key: index, ...attrs })), children);
  }
  BackshelfIcon.displayName = displayName;
  return BackshelfIcon;
}
function toKebabCase(name) {
  return name.replace(/([a-z0-9])([A-Z])/g, "$1-$2").replace(/([A-Z])([A-Z][a-z])/g, "$1-$2").toLowerCase();
}
function toSvgAttr(key) {
  return key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
}
function renderRawSvg(nodes) {
  const inner = nodes.map(([tag, attrs]) => {
    const serialized = Object.entries(attrs).map(([k, v]) => `${toSvgAttr(k)}="${String(v)}"`).join(" ");
    return `<${tag} ${serialized}/>`;
  }).join("");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${ICON_VIEWBOX}" width="${DEFAULT_SIZE}" height="${DEFAULT_SIZE}" fill="none" stroke="currentColor" stroke-width="${DEFAULT_STROKE_WIDTH}" stroke-linecap="square" stroke-linejoin="miter" stroke-miterlimit="2">${inner}</svg>`;
}
// src/icons/navigation.ts
var NAVIGATION_DEFS = {
  ArrowDown: [
    ["path", { d: "M10 3.5V16" }],
    ["path", { d: "M5 11.5L10 16.5L15 11.5" }]
  ],
  ArrowLeft: [
    ["path", { d: "M16.5 10H4" }],
    ["path", { d: "M8.5 5L3.5 10L8.5 15" }]
  ],
  ArrowRight: [
    ["path", { d: "M3.5 10H16" }],
    ["path", { d: "M11.5 5L16.5 10L11.5 15" }]
  ],
  ArrowUp: [
    ["path", { d: "M10 16.5V4" }],
    ["path", { d: "M5 8.5L10 3.5L15 8.5" }]
  ],
  ArrowUpRight: [
    ["path", { d: "M5 15L15 5" }],
    ["path", { d: "M7.5 5H15V12.5" }]
  ],
  ArrowsDiagonal: [
    ["path", { d: "M12 4H16V8" }],
    ["path", { d: "M15.5 4.5L4.5 15.5" }],
    ["path", { d: "M8 16H4V12" }]
  ],
  ArrowsLeftRight: [
    ["path", { d: "M3.5 7H16" }],
    ["path", { d: "M12.5 4L16 7L12.5 10" }],
    ["path", { d: "M16.5 13H4" }],
    ["path", { d: "M7.5 10L4 13L7.5 16" }]
  ],
  ArrowsMaximize: [
    ["path", { d: "M12.5 3.5H16.5V7.5" }],
    ["path", { d: "M16 4L11.5 8.5" }],
    ["path", { d: "M7.5 16.5H3.5V12.5" }],
    ["path", { d: "M4 16L8.5 11.5" }],
    ["path", { d: "M16.5 12.5V16.5H12.5" }],
    ["path", { d: "M16 16L11.5 11.5" }],
    ["path", { d: "M3.5 7.5V3.5H7.5" }],
    ["path", { d: "M4 4L8.5 8.5" }]
  ],
  ArrowsMinimize: [
    ["path", { d: "M15.5 8.5H11.5V4.5" }],
    ["path", { d: "M16 4L11.5 8.5" }],
    ["path", { d: "M4.5 11.5H8.5V15.5" }],
    ["path", { d: "M4 16L8.5 11.5" }],
    ["path", { d: "M11.5 15.5V11.5H15.5" }],
    ["path", { d: "M16 16L11.5 11.5" }],
    ["path", { d: "M8.5 4.5V8.5H4.5" }],
    ["path", { d: "M4 4L8.5 8.5" }]
  ],
  ArrowsUpDown: [
    ["path", { d: "M7 3.5V16" }],
    ["path", { d: "M4 7L7 3.5L10 7" }],
    ["path", { d: "M13 16.5V4" }],
    ["path", { d: "M10 13L13 16.5L16 13" }]
  ],
  ChevronDown: [["path", { d: "M4.5 7.25L10 12.75L15.5 7.25" }]],
  ChevronLeft: [["path", { d: "M12.75 4.5L7.25 10L12.75 15.5" }]],
  ChevronRight: [["path", { d: "M7.25 4.5L12.75 10L7.25 15.5" }]],
  ChevronUp: [["path", { d: "M4.5 12.75L10 7.25L15.5 12.75" }]],
  ChevronsUpDown: [
    ["path", { d: "M6 7.5L10 3.5L14 7.5" }],
    ["path", { d: "M6 12.5L10 16.5L14 12.5" }]
  ],
  CornerDownRight: [
    ["path", { d: "M5 4V12H15.5" }],
    ["path", { d: "M12 8.5L15.5 12L12 15.5" }]
  ],
  DotsHorizontal: [
    ["rect", { x: 3.2, y: 8.8, width: 2.4, height: 2.4, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 8.8, y: 8.8, width: 2.4, height: 2.4, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 14.4, y: 8.8, width: 2.4, height: 2.4, fill: "currentColor", stroke: "none" }]
  ],
  DotsVertical: [
    ["rect", { x: 8.8, y: 3.2, width: 2.4, height: 2.4, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 8.8, y: 8.8, width: 2.4, height: 2.4, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 8.8, y: 14.4, width: 2.4, height: 2.4, fill: "currentColor", stroke: "none" }]
  ],
  ExternalLink: [
    ["path", { d: "M10.5 4.5H4.5V15.5H15.5V9.5" }],
    ["path", { d: "M9.5 10.5L16 4" }],
    ["path", { d: "M12 4H16V8" }]
  ],
  Focus: [
    ["path", { d: "M3.5 7V3.5H7" }],
    ["path", { d: "M13 3.5H16.5V7" }],
    ["path", { d: "M16.5 13V16.5H13" }],
    ["path", { d: "M7 16.5H3.5V13" }],
    ["rect", { x: 8.5, y: 8.5, width: 3, height: 3, fill: "currentColor", stroke: "none" }]
  ],
  GripVertical: [
    ["rect", { x: 6.2, y: 4.2, width: 2.2, height: 2.2, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 11.6, y: 4.2, width: 2.2, height: 2.2, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 6.2, y: 8.9, width: 2.2, height: 2.2, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 11.6, y: 8.9, width: 2.2, height: 2.2, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 6.2, y: 13.6, width: 2.2, height: 2.2, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 11.6, y: 13.6, width: 2.2, height: 2.2, fill: "currentColor", stroke: "none" }]
  ],
  Home: [
    ["path", { d: "M3 9.5L10 3.5L17 9.5" }],
    ["path", { d: "M5 8V16.5H15V8" }],
    ["path", { d: "M8.5 16.5V11.5H11.5V16.5" }]
  ],
  LayoutBoard: [
    ["rect", { x: 3, y: 3.5, width: 4, height: 13 }],
    ["rect", { x: 10, y: 3.5, width: 7, height: 5.5 }],
    ["rect", { x: 10, y: 11.5, width: 7, height: 5 }]
  ],
  LayoutGrid: [
    ["rect", { x: 3.25, y: 3.25, width: 5.25, height: 5.25 }],
    ["rect", { x: 11.5, y: 3.25, width: 5.25, height: 5.25 }],
    ["rect", { x: 3.25, y: 11.5, width: 5.25, height: 5.25 }],
    ["rect", { x: 11.5, y: 11.5, width: 5.25, height: 5.25 }]
  ],
  LayoutList: [
    ["rect", { x: 3, y: 3.5, width: 3.2, height: 3.2 }],
    ["path", { d: "M9 5.1H17" }],
    ["rect", { x: 3, y: 8.4, width: 3.2, height: 3.2 }],
    ["path", { d: "M9 10H17" }],
    ["rect", { x: 3, y: 13.3, width: 3.2, height: 3.2 }],
    ["path", { d: "M9 14.9H17" }]
  ],
  LayoutRows: [
    ["rect", { x: 3, y: 3.5, width: 14, height: 5 }],
    ["rect", { x: 3, y: 11.5, width: 14, height: 5 }]
  ],
  LayoutSidebar: [
    ["rect", { x: 2.75, y: 3.5, width: 14.5, height: 13 }],
    ["path", { d: "M7.5 3.5V16.5" }]
  ],
  PanelRightClose: [
    ["rect", { x: 2.75, y: 3.5, width: 14.5, height: 13 }],
    ["path", { d: "M12.5 3.5V16.5" }],
    ["path", { d: "M6.5 7.5L9 10L6.5 12.5" }]
  ],
  PanelRightOpen: [
    ["rect", { x: 2.75, y: 3.5, width: 14.5, height: 13 }],
    ["path", { d: "M12.5 3.5V16.5" }],
    ["path", { d: "M9 7.5L6.5 10L9 12.5" }]
  ]
};
var navigationIconDefs = Object.entries(NAVIGATION_DEFS).map(([name, nodes]) => ({ name, category: "navigation", nodes }));
var ArrowDown = createIcon("ArrowDown", NAVIGATION_DEFS.ArrowDown);
var ArrowLeft = createIcon("ArrowLeft", NAVIGATION_DEFS.ArrowLeft);
var ArrowRight = createIcon("ArrowRight", NAVIGATION_DEFS.ArrowRight);
var ArrowUp = createIcon("ArrowUp", NAVIGATION_DEFS.ArrowUp);
var ArrowUpRight = createIcon("ArrowUpRight", NAVIGATION_DEFS.ArrowUpRight);
var ArrowsDiagonal = createIcon("ArrowsDiagonal", NAVIGATION_DEFS.ArrowsDiagonal);
var ArrowsLeftRight = createIcon("ArrowsLeftRight", NAVIGATION_DEFS.ArrowsLeftRight);
var ArrowsMaximize = createIcon("ArrowsMaximize", NAVIGATION_DEFS.ArrowsMaximize);
var ArrowsMinimize = createIcon("ArrowsMinimize", NAVIGATION_DEFS.ArrowsMinimize);
var ArrowsUpDown = createIcon("ArrowsUpDown", NAVIGATION_DEFS.ArrowsUpDown);
var ChevronDown = createIcon("ChevronDown", NAVIGATION_DEFS.ChevronDown);
var ChevronLeft = createIcon("ChevronLeft", NAVIGATION_DEFS.ChevronLeft);
var ChevronRight = createIcon("ChevronRight", NAVIGATION_DEFS.ChevronRight);
var ChevronUp = createIcon("ChevronUp", NAVIGATION_DEFS.ChevronUp);
var ChevronsUpDown = createIcon("ChevronsUpDown", NAVIGATION_DEFS.ChevronsUpDown);
var CornerDownRight = createIcon("CornerDownRight", NAVIGATION_DEFS.CornerDownRight);
var DotsHorizontal = createIcon("DotsHorizontal", NAVIGATION_DEFS.DotsHorizontal);
var DotsVertical = createIcon("DotsVertical", NAVIGATION_DEFS.DotsVertical);
var ExternalLink = createIcon("ExternalLink", NAVIGATION_DEFS.ExternalLink);
var Focus = createIcon("Focus", NAVIGATION_DEFS.Focus);
var GripVertical = createIcon("GripVertical", NAVIGATION_DEFS.GripVertical);
var Home = createIcon("Home", NAVIGATION_DEFS.Home);
var LayoutBoard = createIcon("LayoutBoard", NAVIGATION_DEFS.LayoutBoard);
var LayoutGrid = createIcon("LayoutGrid", NAVIGATION_DEFS.LayoutGrid);
var LayoutList = createIcon("LayoutList", NAVIGATION_DEFS.LayoutList);
var LayoutRows = createIcon("LayoutRows", NAVIGATION_DEFS.LayoutRows);
var LayoutSidebar = createIcon("LayoutSidebar", NAVIGATION_DEFS.LayoutSidebar);
var PanelRightClose = createIcon("PanelRightClose", NAVIGATION_DEFS.PanelRightClose);
var PanelRightOpen = createIcon("PanelRightOpen", NAVIGATION_DEFS.PanelRightOpen);
// src/icons/transport.ts
var TRANSPORT_DEFS = {
  Pause: [
    ["rect", { x: 4.5, y: 3.75, width: 3.75, height: 12.5 }],
    ["rect", { x: 11.75, y: 3.75, width: 3.75, height: 12.5 }]
  ],
  PauseFilled: [
    ["rect", { x: 4.5, y: 3.5, width: 4, height: 13, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 11.5, y: 3.5, width: 4, height: 13, fill: "currentColor", stroke: "none" }]
  ],
  Play: [
    ["polygon", { points: "5.25,3.75 16.25,10 5.25,16.25" }]
  ],
  PlayFilled: [
    ["polygon", { points: "5,3.25 16.75,10 5,16.75", fill: "currentColor", stroke: "none" }]
  ],
  Playlist: [
    ["path", { d: "M3 5H13.5" }],
    ["path", { d: "M3 9.5H13.5" }],
    ["path", { d: "M3 14H9.5" }],
    ["path", { d: "M13 15.5V9L17 8V10.5" }],
    ["rect", { x: 10.6, y: 14, width: 3.2, height: 2.5, fill: "currentColor", stroke: "none" }]
  ],
  PlaylistAdd: [
    ["path", { d: "M3 5H15" }],
    ["path", { d: "M3 9.5H15" }],
    ["path", { d: "M3 14H9" }],
    ["path", { d: "M14 11V17" }],
    ["path", { d: "M11 14H17" }]
  ],
  Repeat: [
    ["path", { d: "M4 9V6H15.5" }],
    ["path", { d: "M13 3.5L15.5 6L13 8.5" }],
    ["path", { d: "M16 11V14H4.5" }],
    ["path", { d: "M7 11.5L4.5 14L7 16.5" }]
  ],
  RepeatOff: [
    ["path", { d: "M8.5 6H15.5" }],
    ["path", { d: "M13 3.5L15.5 6L13 8.5" }],
    ["path", { d: "M11.5 14H4.5" }],
    ["path", { d: "M7 11.5L4.5 14L7 16.5" }],
    ["path", { d: "M3.5 3.5L16.5 16.5" }]
  ],
  RepeatOnce: [
    ["path", { d: "M4 9V6H15.5" }],
    ["path", { d: "M13 3.5L15.5 6L13 8.5" }],
    ["path", { d: "M16 11V14H4.5" }],
    ["path", { d: "M7 11.5L4.5 14L7 16.5" }],
    ["path", { d: "M9.5 8.5L10.5 7.5V12.5" }]
  ],
  Shuffle: [
    ["path", { d: "M3.5 6H7.5L12.5 14H16.5" }],
    ["path", { d: "M14 11.5L16.5 14L14 16.5" }],
    ["path", { d: "M3.5 14H7.5L9 11.6" }],
    ["path", { d: "M11 8.4L12.5 6H16.5" }],
    ["path", { d: "M14 3.5L16.5 6L14 8.5" }]
  ],
  SkipBackFilled: [
    ["rect", { x: 3.5, y: 4, width: 2.5, height: 12, fill: "currentColor", stroke: "none" }],
    ["polygon", { points: "16.5,4 7.25,10 16.5,16", fill: "currentColor", stroke: "none" }]
  ],
  SkipForwardFilled: [
    ["polygon", { points: "3.5,4 12.75,10 3.5,16", fill: "currentColor", stroke: "none" }],
    ["rect", { x: 14, y: 4, width: 2.5, height: 12, fill: "currentColor", stroke: "none" }]
  ],
  TrackNext: [
    ["polygon", { points: "3.75,4.25 12,10 3.75,15.75" }],
    ["path", { d: "M15.25 4.25V15.75" }]
  ],
  Volume: [
    ["path", { d: "M3.5 7.75H6.5L11 4V16L6.5 12.25H3.5V7.75Z" }],
    ["path", { d: "M14 7.5L15.25 8.75V11.25L14 12.5" }],
    ["path", { d: "M16 5.5L17.5 7V13L16 14.5" }]
  ],
  VolumeOff: [
    ["path", { d: "M3.5 7.75H6.5L11 4V16L6.5 12.25H3.5V7.75Z" }],
    ["path", { d: "M13.5 8L17.5 12" }],
    ["path", { d: "M17.5 8L13.5 12" }]
  ]
};
var transportIconDefs = Object.entries(TRANSPORT_DEFS).map(([name, nodes]) => ({ name, category: "transport", nodes }));
var Pause = createIcon("Pause", TRANSPORT_DEFS.Pause);
var PauseFilled = createIcon("PauseFilled", TRANSPORT_DEFS.PauseFilled);
var Play = createIcon("Play", TRANSPORT_DEFS.Play);
var PlayFilled = createIcon("PlayFilled", TRANSPORT_DEFS.PlayFilled);
var Playlist = createIcon("Playlist", TRANSPORT_DEFS.Playlist);
var PlaylistAdd = createIcon("PlaylistAdd", TRANSPORT_DEFS.PlaylistAdd);
var Repeat = createIcon("Repeat", TRANSPORT_DEFS.Repeat);
var RepeatOff = createIcon("RepeatOff", TRANSPORT_DEFS.RepeatOff);
var RepeatOnce = createIcon("RepeatOnce", TRANSPORT_DEFS.RepeatOnce);
var Shuffle = createIcon("Shuffle", TRANSPORT_DEFS.Shuffle);
var SkipBackFilled = createIcon("SkipBackFilled", TRANSPORT_DEFS.SkipBackFilled);
var SkipForwardFilled = createIcon("SkipForwardFilled", TRANSPORT_DEFS.SkipForwardFilled);
var TrackNext = createIcon("TrackNext", TRANSPORT_DEFS.TrackNext);
var Volume = createIcon("Volume", TRANSPORT_DEFS.Volume);
var VolumeOff = createIcon("VolumeOff", TRANSPORT_DEFS.VolumeOff);
// src/icons/studio.ts
var STUDIO_DEFS = {
  Disc: [
    ["path", { d: "M6.5 3H13.5L17 6.5V13.5L13.5 17H6.5L3 13.5V6.5L6.5 3Z" }],
    ["rect", { x: 8.25, y: 8.25, width: 3.5, height: 3.5 }]
  ],
  FileMusic: [
    ["path", { d: "M4.5 3H12L15.5 6.5V17H4.5V3Z" }],
    ["path", { d: "M11.5 3V7H15.5" }],
    ["path", { d: "M10.5 13.75V9.5L12.75 9" }],
    ["rect", { x: 8.25, y: 12.75, width: 2.5, height: 2, fill: "currentColor", stroke: "none" }]
  ],
  Flask: [
    ["path", { d: "M7.5 3.25H12.5" }],
    ["path", { d: "M8.5 3.25V7.75L4.25 14.75V16.75H15.75V14.75L11.5 7.75V3.25" }],
    ["path", { d: "M6.25 12.25H13.75" }]
  ],
  Gauge: [
    ["path", { d: "M3 14.5V9L6.5 4.5H13.5L17 9V14.5" }],
    ["path", { d: "M10 12.5L13.5 8" }],
    ["rect", { x: 8.75, y: 11.75, width: 2.5, height: 2.5, fill: "currentColor", stroke: "none" }]
  ],
  GitBranch: [
    ["rect", { x: 4, y: 3, width: 3.2, height: 3.2 }],
    ["rect", { x: 4, y: 13.8, width: 3.2, height: 3.2 }],
    ["rect", { x: 12.8, y: 3, width: 3.2, height: 3.2 }],
    ["path", { d: "M5.6 6.2V13.8" }],
    ["path", { d: "M14.4 6.2V9.5L11.5 12H5.6" }]
  ],
  GitCommit: [
    ["rect", { x: 7.5, y: 7.5, width: 5, height: 5 }],
    ["path", { d: "M3 10H7.5" }],
    ["path", { d: "M12.5 10H17" }]
  ],
  GitFork: [
    ["rect", { x: 4, y: 3, width: 3.2, height: 3.2 }],
    ["rect", { x: 12.8, y: 3, width: 3.2, height: 3.2 }],
    ["rect", { x: 8.4, y: 13.8, width: 3.2, height: 3.2 }],
    ["path", { d: "M5.6 6.2V9.5L10 11.5L14.4 9.5V6.2" }],
    ["path", { d: "M10 11.5V13.8" }]
  ],
  GitMerge: [
    ["rect", { x: 4, y: 3, width: 3.2, height: 3.2 }],
    ["rect", { x: 4, y: 13.8, width: 3.2, height: 3.2 }],
    ["rect", { x: 12.8, y: 13.8, width: 3.2, height: 3.2 }],
    ["path", { d: "M5.6 6.2V13.8" }],
    ["path", { d: "M5.6 8H11.5L14.4 10.5V13.8" }]
  ],
  Key: [
    ["path", { d: "M5.5 7.5L8.5 4.5H11.5L13 6V9L10.5 11.5H7.5L5.5 9.5V7.5Z" }],
    ["path", { d: "M7.5 11.5L3.5 15.5V16.5H6V14.5H8V12.5" }]
  ],
  Metronome: [
    ["path", { d: "M7 3.5H13L16 16.5H4L7 3.5Z" }],
    ["path", { d: "M5.5 12.5H14.5" }],
    ["path", { d: "M10 12.5L14 5.5" }]
  ],
  Music: [
    ["path", { d: "M7.5 14.5V5L16.5 3.5V12.5" }],
    ["path", { d: "M7.5 8L16.5 6.5" }],
    ["rect", { x: 4.5, y: 13.25, width: 3.25, height: 2.75 }],
    ["rect", { x: 13.5, y: 11.5, width: 3.25, height: 2.75 }]
  ],
  MusicPlus: [
    ["path", { d: "M6.5 14.5V5L14.5 3.5V8.5" }],
    ["rect", { x: 3.75, y: 13.25, width: 3, height: 2.75 }],
    ["path", { d: "M14.5 11V17" }],
    ["path", { d: "M11.5 14H17.5" }]
  ],
  Piano: [
    ["rect", { x: 3, y: 4, width: 14, height: 12 }],
    ["path", { d: "M7.5 11V16" }],
    ["path", { d: "M12.5 11V16" }],
    ["rect", { x: 6.25, y: 4, width: 2.5, height: 7, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 11.25, y: 4, width: 2.5, height: 7, fill: "currentColor", stroke: "none" }]
  ],
  Plug: [
    ["path", { d: "M7.5 3V7" }],
    ["path", { d: "M12.5 3V7" }],
    ["path", { d: "M5 7H15V10.5L12 13.5H8L5 10.5V7Z" }],
    ["path", { d: "M10 13.5V17" }]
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
    ["rect", { x: 5.25, y: 12.75, width: 3.5, height: 3.5 }]
  ],
  Speaker: [
    ["rect", { x: 4.5, y: 2.75, width: 11, height: 14.5 }],
    ["rect", { x: 8.75, y: 5.25, width: 2.5, height: 2.5, fill: "currentColor", stroke: "none" }],
    ["path", { d: "M8.25 10H11.75L13 11.25V13.75L11.75 15H8.25L7 13.75V11.25L8.25 10Z" }]
  ],
  Versions: [
    ["rect", { x: 8.5, y: 4, width: 8.5, height: 12 }],
    ["path", { d: "M5.75 6V14" }],
    ["path", { d: "M3 7.5V12.5" }]
  ],
  Waveform: [
    ["rect", { x: 2.25, y: 8.25, width: 1.75, height: 3.5, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 5.75, y: 5, width: 1.75, height: 10, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 9.15, y: 2.5, width: 1.75, height: 15, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 12.5, y: 6.25, width: 1.75, height: 7.5, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 16, y: 8.25, width: 1.75, height: 3.5, fill: "currentColor", stroke: "none" }]
  ]
};
var studioIconDefs = Object.entries(STUDIO_DEFS).map(([name, nodes]) => ({ name, category: "studio", nodes }));
var Disc = createIcon("Disc", STUDIO_DEFS.Disc);
var FileMusic = createIcon("FileMusic", STUDIO_DEFS.FileMusic);
var Flask = createIcon("Flask", STUDIO_DEFS.Flask);
var Gauge = createIcon("Gauge", STUDIO_DEFS.Gauge);
var GitBranch = createIcon("GitBranch", STUDIO_DEFS.GitBranch);
var GitCommit = createIcon("GitCommit", STUDIO_DEFS.GitCommit);
var GitFork = createIcon("GitFork", STUDIO_DEFS.GitFork);
var GitMerge = createIcon("GitMerge", STUDIO_DEFS.GitMerge);
var Key = createIcon("Key", STUDIO_DEFS.Key);
var Metronome = createIcon("Metronome", STUDIO_DEFS.Metronome);
var Music = createIcon("Music", STUDIO_DEFS.Music);
var MusicPlus = createIcon("MusicPlus", STUDIO_DEFS.MusicPlus);
var Piano = createIcon("Piano", STUDIO_DEFS.Piano);
var Plug = createIcon("Plug", STUDIO_DEFS.Plug);
var Sliders = createIcon("Sliders", STUDIO_DEFS.Sliders);
var Speaker = createIcon("Speaker", STUDIO_DEFS.Speaker);
var Versions = createIcon("Versions", STUDIO_DEFS.Versions);
var Waveform = createIcon("Waveform", STUDIO_DEFS.Waveform);
// src/icons/actions.ts
var ACTIONS_DEFS = {
  Archive: [
    ["rect", { x: 2.75, y: 3.5, width: 14.5, height: 3.75 }],
    ["path", { d: "M4.25 7.25V16.5H15.75V7.25" }],
    ["path", { d: "M8 10.75H12" }]
  ],
  ArchiveOff: [
    ["path", { d: "M7.5 3.5H17.25V7.25H11" }],
    ["path", { d: "M2.75 7.25H5.5" }],
    ["path", { d: "M4.25 7.25V16.5H14" }],
    ["path", { d: "M15.75 11.75V7.25" }],
    ["path", { d: "M3 3L17 17" }]
  ],
  ArrowsSort: [
    ["path", { d: "M6.5 4V16" }],
    ["path", { d: "M3.75 6.75L6.5 4L9.25 6.75" }],
    ["path", { d: "M13.5 16V4" }],
    ["path", { d: "M10.75 13.25L13.5 16L16.25 13.25" }]
  ],
  Bookmark: [
    ["path", { d: "M5 3.25H15V16.75L10 13.25L5 16.75V3.25Z" }]
  ],
  Check: [
    ["path", { d: "M3.75 10.5L8 14.75L16.5 5.5" }]
  ],
  Copy: [
    ["rect", { x: 7, y: 7, width: 9.75, height: 9.75 }],
    ["path", { d: "M13 7V3.25H3.25V13H7" }]
  ],
  Download: [
    ["path", { d: "M10 3.25V12.5" }],
    ["path", { d: "M6 8.75L10 12.75L14 8.75" }],
    ["path", { d: "M3.5 13.5V16.5H16.5V13.5" }]
  ],
  Filter: [
    ["path", { d: "M3 4H17L11.75 10.25V16.5L8.25 14.5V10.25L3 4Z" }]
  ],
  Flag: [
    ["path", { d: "M4.5 17V3.25H15.5L13 7.75L15.5 12.25H4.5" }]
  ],
  FolderPlus: [
    ["path", { d: "M3 4.5H8.25L10 6.5H17V10.5" }],
    ["path", { d: "M3 4.5V15.5H10.5" }],
    ["path", { d: "M14.5 11.5V17" }],
    ["path", { d: "M11.75 14.25H17.25" }]
  ],
  FolderShare: [
    ["path", { d: "M3 4.5H8.25L10 6.5H17V10" }],
    ["path", { d: "M3 4.5V15.5H10.5" }],
    ["path", { d: "M12.5 16.5L17 12" }],
    ["path", { d: "M13.5 12H17V15.5" }]
  ],
  LibraryPlus: [
    ["rect", { x: 6.5, y: 3.25, width: 10.25, height: 10.25 }],
    ["path", { d: "M3.25 6.75V16.75H13.25" }],
    ["path", { d: "M11.6 6V10.75" }],
    ["path", { d: "M9.25 8.375H14" }]
  ],
  Link: [
    ["path", { d: "M8.5 11.5L11.5 8.5" }],
    ["path", { d: "M9.5 6.5L12 4H15L16 5V8L13.5 10.5" }],
    ["path", { d: "M10.5 13.5L8 16H5L4 15V12L6.5 9.5" }]
  ],
  LinkOff: [
    ["path", { d: "M9.5 6.5L12 4H15L16 5V8L13.5 10.5" }],
    ["path", { d: "M10.5 13.5L8 16H5L4 15V12L6.5 9.5" }],
    ["path", { d: "M3.5 3.5L16.5 16.5" }]
  ],
  Minus: [
    ["path", { d: "M4 10H16" }]
  ],
  Pencil: [
    ["path", { d: "M13.25 3.25L16.75 6.75L7 16.5H3.5V13L13.25 3.25Z" }],
    ["path", { d: "M11 5.5L14.5 9" }]
  ],
  PinFilled: [
    ["path", { d: "M12.25 2.75L17.25 7.75L15.75 9.25L14.5 8.75L11.25 12L12 14.5L10.75 15.75L7.5 12.5L4 16L3.25 15.25L6.75 11.75L3.5 8.5L4.75 7.25L7.25 8L10.5 4.75L10 3.5L12.25 2.75Z", fill: "currentColor", stroke: "none" }]
  ],
  Plus: [
    ["path", { d: "M10 3.75V16.25" }],
    ["path", { d: "M3.75 10H16.25" }]
  ],
  Redo: [
    ["path", { d: "M16.25 7.5H7.75L5 10.25V12.75L7.75 15.5H13.5" }],
    ["path", { d: "M13 4.25L16.25 7.5L13 10.75" }]
  ],
  Restore: [
    ["path", { d: "M4 5.5V9.5H8" }],
    ["path", { d: "M4.5 9.25L7.25 4.5H13.25L16.5 7.75V12.25L13.25 15.5H7.25L5.25 13.5" }],
    ["rect", { x: 8.75, y: 8.75, width: 2.5, height: 2.5, fill: "currentColor", stroke: "none" }]
  ],
  Search: [
    ["path", { d: "M5.5 3.25H11.5L13.75 5.5V11.5L11.5 13.75H5.5L3.25 11.5V5.5L5.5 3.25Z" }],
    ["path", { d: "M13 13L16.75 16.75" }]
  ],
  Sparkles: [
    ["path", { d: "M8.5 3L10 7.5L14.5 9L10 10.5L8.5 15L7 10.5L2.5 9L7 7.5L8.5 3Z" }],
    ["path", { d: "M15 12V16.5" }],
    ["path", { d: "M12.75 14.25H17.25" }]
  ],
  Star: [
    ["polygon", { points: "10,2.75 12.2,7.25 17.25,7.9 13.5,11.4 14.4,16.5 10,14 5.6,16.5 6.5,11.4 2.75,7.9 7.8,7.25" }]
  ],
  StarFilled: [
    ["polygon", { points: "10,2.5 12.35,7.15 17.5,7.85 13.7,11.45 14.65,16.75 10,14.15 5.35,16.75 6.3,11.45 2.5,7.85 7.65,7.15", fill: "currentColor", stroke: "none" }]
  ],
  Tag: [
    ["path", { d: "M3.25 3.25H9.75L16.75 10.25L10.25 16.75L3.25 9.75V3.25Z" }],
    ["rect", { x: 6.25, y: 6.25, width: 2, height: 2, fill: "currentColor", stroke: "none" }]
  ],
  TagOff: [
    ["path", { d: "M7 3.25H9.75L16.75 10.25L14 13" }],
    ["path", { d: "M11.75 15.25L10.25 16.75L3.25 9.75V7" }],
    ["path", { d: "M3 3L17 17" }]
  ],
  Trash: [
    ["path", { d: "M3.5 5.5H16.5" }],
    ["path", { d: "M7.5 5.5V3.25H12.5V5.5" }],
    ["path", { d: "M5 5.5L5.75 16.75H14.25L15 5.5" }],
    ["path", { d: "M8.25 8.75V13.5" }],
    ["path", { d: "M11.75 8.75V13.5" }]
  ],
  Undo: [
    ["path", { d: "M3.75 7.5H12.25L15 10.25V12.75L12.25 15.5H6.5" }],
    ["path", { d: "M7 4.25L3.75 7.5L7 10.75" }]
  ],
  Upload: [
    ["path", { d: "M10 12.75V3.5" }],
    ["path", { d: "M6 7.25L10 3.25L14 7.25" }],
    ["path", { d: "M3.5 13.5V16.5H16.5V13.5" }]
  ],
  X: [
    ["path", { d: "M4.5 4.5L15.5 15.5" }],
    ["path", { d: "M15.5 4.5L4.5 15.5" }]
  ]
};
var actionsIconDefs = Object.entries(ACTIONS_DEFS).map(([name, nodes]) => ({ name, category: "actions", nodes }));
var Archive = createIcon("Archive", ACTIONS_DEFS.Archive);
var ArchiveOff = createIcon("ArchiveOff", ACTIONS_DEFS.ArchiveOff);
var ArrowsSort = createIcon("ArrowsSort", ACTIONS_DEFS.ArrowsSort);
var Bookmark = createIcon("Bookmark", ACTIONS_DEFS.Bookmark);
var Check = createIcon("Check", ACTIONS_DEFS.Check);
var Copy = createIcon("Copy", ACTIONS_DEFS.Copy);
var Download = createIcon("Download", ACTIONS_DEFS.Download);
var Filter = createIcon("Filter", ACTIONS_DEFS.Filter);
var Flag = createIcon("Flag", ACTIONS_DEFS.Flag);
var FolderPlus = createIcon("FolderPlus", ACTIONS_DEFS.FolderPlus);
var FolderShare = createIcon("FolderShare", ACTIONS_DEFS.FolderShare);
var LibraryPlus = createIcon("LibraryPlus", ACTIONS_DEFS.LibraryPlus);
var Link = createIcon("Link", ACTIONS_DEFS.Link);
var LinkOff = createIcon("LinkOff", ACTIONS_DEFS.LinkOff);
var Minus = createIcon("Minus", ACTIONS_DEFS.Minus);
var Pencil = createIcon("Pencil", ACTIONS_DEFS.Pencil);
var PinFilled = createIcon("PinFilled", ACTIONS_DEFS.PinFilled);
var Plus = createIcon("Plus", ACTIONS_DEFS.Plus);
var Redo = createIcon("Redo", ACTIONS_DEFS.Redo);
var Restore = createIcon("Restore", ACTIONS_DEFS.Restore);
var Search = createIcon("Search", ACTIONS_DEFS.Search);
var Sparkles = createIcon("Sparkles", ACTIONS_DEFS.Sparkles);
var Star = createIcon("Star", ACTIONS_DEFS.Star);
var StarFilled = createIcon("StarFilled", ACTIONS_DEFS.StarFilled);
var Tag = createIcon("Tag", ACTIONS_DEFS.Tag);
var TagOff = createIcon("TagOff", ACTIONS_DEFS.TagOff);
var Trash = createIcon("Trash", ACTIONS_DEFS.Trash);
var Undo = createIcon("Undo", ACTIONS_DEFS.Undo);
var Upload = createIcon("Upload", ACTIONS_DEFS.Upload);
var X = createIcon("X", ACTIONS_DEFS.X);
// src/icons/notes.ts
var NOTES_DEFS = {
  Bold: [
    ["path", { d: "M5.5 3.75H11.5L13.75 6V7.75L11.75 9.75H5.5V3.75Z" }],
    ["path", { d: "M5.5 9.75H12.5L14.75 12V14L12.5 16.25H5.5V9.75Z" }]
  ],
  CursorText: [
    ["path", { d: "M7 3.5H13" }],
    ["path", { d: "M7 16.5H13" }],
    ["path", { d: "M10 3.5V16.5" }]
  ],
  File: [
    ["path", { d: "M4.5 3H12L15.5 6.5V17H4.5V3Z" }],
    ["path", { d: "M11.5 3V7H15.5" }]
  ],
  FileText: [
    ["path", { d: "M4.5 3H12L15.5 6.5V17H4.5V3Z" }],
    ["path", { d: "M11.5 3V7H15.5" }],
    ["path", { d: "M7.5 10.25H12.5" }],
    ["path", { d: "M7.5 13.5H12.5" }]
  ],
  Forms: [
    ["rect", { x: 3, y: 4.5, width: 14, height: 11 }],
    ["path", { d: "M9.5 4.5V15.5" }],
    ["path", { d: "M5.5 10H7" }],
    ["path", { d: "M12 10H14.5" }]
  ],
  Hash: [
    ["path", { d: "M4 7.5H16.5" }],
    ["path", { d: "M3.5 12.5H16" }],
    ["path", { d: "M8.25 3.5L6.5 16.5" }],
    ["path", { d: "M13.5 3.5L11.75 16.5" }]
  ],
  Italic: [
    ["path", { d: "M8.5 3.75H14.5" }],
    ["path", { d: "M5.5 16.25H11.5" }],
    ["path", { d: "M11.75 3.75L8.25 16.25" }]
  ],
  ListCheck: [
    ["path", { d: "M3 5.5L4.75 7.25L7.5 4.25" }],
    ["path", { d: "M10 5.75H17" }],
    ["path", { d: "M3 10.5L4.75 12.25L7.5 9.25" }],
    ["path", { d: "M10 10.75H17" }],
    ["path", { d: "M3 15.5L4.75 17.25L7.5 14.25" }],
    ["path", { d: "M10 15.75H17" }]
  ],
  Message: [
    ["path", { d: "M3.25 4H16.75V13.25H8.5L4.5 16.75V13.25H3.25V4Z" }]
  ],
  Notebook: [
    ["rect", { x: 4.5, y: 3, width: 12, height: 14 }],
    ["path", { d: "M8 3V17" }],
    ["path", { d: "M3 6.5H5.5" }],
    ["path", { d: "M3 10H5.5" }],
    ["path", { d: "M3 13.5H5.5" }],
    ["path", { d: "M10.75 7.25H14" }],
    ["path", { d: "M10.75 10.5H14" }]
  ],
  Photo: [
    ["rect", { x: 3, y: 3.75, width: 14, height: 12.5 }],
    ["path", { d: "M3.5 14L7.75 9.75L11.25 13.25L13.5 11L16.5 14" }],
    ["rect", { x: 11.75, y: 6.25, width: 2.25, height: 2.25, fill: "currentColor", stroke: "none" }]
  ],
  Section: [
    ["path", { d: "M3.5 4H16.5" }],
    ["rect", { x: 3.5, y: 7.5, width: 13, height: 5 }],
    ["path", { d: "M3.5 16H16.5" }]
  ]
};
var notesIconDefs = Object.entries(NOTES_DEFS).map(([name, nodes]) => ({ name, category: "notes", nodes }));
var Bold = createIcon("Bold", NOTES_DEFS.Bold);
var CursorText = createIcon("CursorText", NOTES_DEFS.CursorText);
var File = createIcon("File", NOTES_DEFS.File);
var FileText = createIcon("FileText", NOTES_DEFS.FileText);
var Forms = createIcon("Forms", NOTES_DEFS.Forms);
var Hash = createIcon("Hash", NOTES_DEFS.Hash);
var Italic = createIcon("Italic", NOTES_DEFS.Italic);
var ListCheck = createIcon("ListCheck", NOTES_DEFS.ListCheck);
var Message = createIcon("Message", NOTES_DEFS.Message);
var Notebook = createIcon("Notebook", NOTES_DEFS.Notebook);
var Photo = createIcon("Photo", NOTES_DEFS.Photo);
var Section = createIcon("Section", NOTES_DEFS.Section);
// src/icons/status.ts
var STATUS_DEFS = {
  AlertCircle: [
    ["path", { d: "M6.5 3H13.5L17 6.5V13.5L13.5 17H6.5L3 13.5V6.5L6.5 3Z" }],
    ["path", { d: "M10 6.75V10.75" }],
    ["rect", { x: 9.1, y: 12.6, width: 1.8, height: 1.8, fill: "currentColor", stroke: "none" }]
  ],
  AlertOctagon: [
    ["path", { d: "M6.75 2.75H13.25L17.25 6.75V13.25L13.25 17.25H6.75L2.75 13.25V6.75L6.75 2.75Z" }],
    ["path", { d: "M10 6.5V10.75" }],
    ["rect", { x: 9.1, y: 12.75, width: 1.8, height: 1.8, fill: "currentColor", stroke: "none" }]
  ],
  AlertTriangle: [
    ["path", { d: "M10 3.25L17.25 16.25H2.75L10 3.25Z" }],
    ["path", { d: "M10 8V11.5" }],
    ["rect", { x: 9.1, y: 13.25, width: 1.8, height: 1.8, fill: "currentColor", stroke: "none" }]
  ],
  Barcode: [
    ["rect", { x: 2.5, y: 4, width: 2, height: 12, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 6, y: 4, width: 1.25, height: 10, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 8.75, y: 4, width: 2.5, height: 10, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 12.75, y: 4, width: 1.25, height: 10, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 15.5, y: 4, width: 2, height: 12, fill: "currentColor", stroke: "none" }]
  ],
  BrandGithub: [
    ["path", { d: "M7.75 15.5C4.5 16.5 4.5 14 3 13.5" }],
    ["path", { d: "M12.25 17V14L11.25 12.5C13.75 12.25 16 11.25 16 7.5L15 5.5L15.25 3.5L13 4.5H7L4.75 3.5L5 5.5L4 7.5C4 11.25 6.25 12.25 8.75 12.5L7.75 14V17" }]
  ],
  Circle: [
    ["path", { d: "M6.5 3H13.5L17 6.5V13.5L13.5 17H6.5L3 13.5V6.5L6.5 3Z" }]
  ],
  CircleCheck: [
    ["path", { d: "M6.5 3H13.5L17 6.5V13.5L13.5 17H6.5L3 13.5V6.5L6.5 3Z" }],
    ["path", { d: "M7 10.25L9.25 12.5L13.5 7.75" }]
  ],
  CircleDashed: [
    ["path", { d: "M7.5 3.25H12.5" }],
    ["path", { d: "M15 4.75L16.75 7.5" }],
    ["path", { d: "M16.75 12.5L15 15.25" }],
    ["path", { d: "M12.5 16.75H7.5" }],
    ["path", { d: "M5 15.25L3.25 12.5" }],
    ["path", { d: "M3.25 7.5L5 4.75" }]
  ],
  CircleDot: [
    ["path", { d: "M6.5 3H13.5L17 6.5V13.5L13.5 17H6.5L3 13.5V6.5L6.5 3Z" }],
    ["rect", { x: 8.5, y: 8.5, width: 3, height: 3, fill: "currentColor", stroke: "none" }]
  ],
  Clock: [
    ["path", { d: "M6.5 3H13.5L17 6.5V13.5L13.5 17H6.5L3 13.5V6.5L6.5 3Z" }],
    ["path", { d: "M10 6.25V10.25L12.75 12" }]
  ],
  ClockPause: [
    ["path", { d: "M16.75 9.5V6.5L13.5 3H6.5L3 6.5V13.5L6.5 17H10.5" }],
    ["path", { d: "M10 6.25V10L11.75 11" }],
    ["path", { d: "M13.75 12.75V17" }],
    ["path", { d: "M16.5 12.75V17" }]
  ],
  Crown: [
    ["path", { d: "M3 15.5V6L6.75 10L10 4.5L13.25 10L17 6V15.5H3Z" }]
  ],
  Eye: [
    ["path", { d: "M2.5 10L6 5.5H14L17.5 10L14 14.5H6L2.5 10Z" }],
    ["rect", { x: 8.5, y: 8.5, width: 3, height: 3, fill: "currentColor", stroke: "none" }]
  ],
  EyeOff: [
    ["path", { d: "M8.5 5.5H14L17.5 10L15 13.25" }],
    ["path", { d: "M11.5 14.5H6L2.5 10L5 6.75" }],
    ["path", { d: "M3 3L17 17" }]
  ],
  Folder: [
    ["path", { d: "M3 4.5H8.25L10 6.5H17V15.5H3V4.5Z" }]
  ],
  InfoCircle: [
    ["path", { d: "M6.5 3H13.5L17 6.5V13.5L13.5 17H6.5L3 13.5V6.5L6.5 3Z" }],
    ["rect", { x: 9.1, y: 6.25, width: 1.8, height: 1.8, fill: "currentColor", stroke: "none" }],
    ["path", { d: "M10 9.75V13.75" }]
  ],
  Keyboard: [
    ["rect", { x: 2.5, y: 5, width: 15, height: 10 }],
    ["path", { d: "M5.5 8.25H6.75" }],
    ["path", { d: "M9.375 8.25H10.625" }],
    ["path", { d: "M13.25 8.25H14.5" }],
    ["path", { d: "M6.5 11.75H13.5" }]
  ],
  Laptop: [
    ["rect", { x: 4, y: 4.5, width: 12, height: 8.5 }],
    ["path", { d: "M2.5 15.5H17.5" }]
  ],
  Loader: [
    ["path", { d: "M10 3H13.5L17 6.5V13.5L13.5 17H6.5L3 13.5V10" }]
  ],
  Lock: [
    ["rect", { x: 4, y: 9, width: 12, height: 8 }],
    ["path", { d: "M6.75 9V6L8.75 4H11.25L13.25 6V9" }],
    ["rect", { x: 9.1, y: 12, width: 1.8, height: 2.2, fill: "currentColor", stroke: "none" }]
  ],
  LockOpen: [
    ["rect", { x: 4, y: 9, width: 12, height: 8 }],
    ["path", { d: "M6.75 9V6L8.75 4H11.25L13.25 6" }],
    ["rect", { x: 9.1, y: 12, width: 1.8, height: 2.2, fill: "currentColor", stroke: "none" }]
  ],
  Monitor: [
    ["rect", { x: 2.75, y: 3.75, width: 14.5, height: 9.75 }],
    ["path", { d: "M7 16.5H13" }],
    ["path", { d: "M10 13.5V16.5" }]
  ],
  Moon: [
    ["path", { d: "M11.5 3.25H8L4 7.25V12.75L8 16.75H13.5L16.5 13.75H11.5L9.5 11.75V7.25L11.5 3.25Z" }]
  ],
  Settings: [
    ["path", { d: "M8.25 2.75H11.75L12.5 5L14.5 5.8L16.75 4.8L18 7.5L16 9.1V10.9L18 12.5L16.75 15.2L14.5 14.2L12.5 15L11.75 17.25H8.25L7.5 15L5.5 14.2L3.25 15.2L2 12.5L4 10.9V9.1L2 7.5L3.25 4.8L5.5 5.8L7.5 5L8.25 2.75Z" }],
    ["rect", { x: 8.25, y: 8.25, width: 3.5, height: 3.5 }]
  ],
  Square: [
    ["rect", { x: 3.5, y: 3.5, width: 13, height: 13 }]
  ],
  SquareCheckFilled: [
    ["path", { d: "M3 3H17V17H3V3ZM8.5 13.5L14.25 7.75L13 6.5L8.5 11L6.75 9.25L5.5 10.5L8.5 13.5Z", fill: "currentColor", stroke: "none", fillRule: "evenodd" }]
  ],
  SquaresFilled: [
    ["rect", { x: 7, y: 7, width: 10, height: 10, fill: "currentColor", stroke: "none" }],
    ["path", { d: "M3 13V3H13V5.5H5.5V13H3Z", fill: "currentColor", stroke: "none" }]
  ],
  Sun: [
    ["rect", { x: 7.25, y: 7.25, width: 5.5, height: 5.5 }],
    ["path", { d: "M10 2.75V4.5" }],
    ["path", { d: "M10 15.5V17.25" }],
    ["path", { d: "M2.75 10H4.5" }],
    ["path", { d: "M15.5 10H17.25" }],
    ["path", { d: "M4.8 4.8L6 6" }],
    ["path", { d: "M14 14L15.2 15.2" }],
    ["path", { d: "M15.2 4.8L14 6" }],
    ["path", { d: "M6 14L4.8 15.2" }]
  ],
  User: [
    ["rect", { x: 7.25, y: 3.5, width: 5.5, height: 5.5 }],
    ["path", { d: "M4 16.5V13.75L6.5 11.5H13.5L16 13.75V16.5" }]
  ],
  UserCircle: [
    ["path", { d: "M6.5 3H13.5L17 6.5V13.5L13.5 17H6.5L3 13.5V6.5L6.5 3Z" }],
    ["rect", { x: 8.25, y: 6.25, width: 3.5, height: 3.5 }],
    ["path", { d: "M6.25 15.25V13.5L8 12H12L13.75 13.5V15.25" }]
  ],
  Users: [
    ["rect", { x: 5.25, y: 4, width: 4.5, height: 4.5 }],
    ["path", { d: "M2.75 16V13.5L4.75 11.5H10.25L12.25 13.5V16" }],
    ["path", { d: "M12.5 4.75H15V8.5H12.5" }],
    ["path", { d: "M14 11.5H15.75L17.25 13V16" }]
  ],
  WifiOff: [
    ["path", { d: "M9.5 6.25H14.5L17.25 9" }],
    ["path", { d: "M2.75 9L5.5 6.25H6.25" }],
    ["path", { d: "M12 10.25L14 12.25" }],
    ["path", { d: "M6 12.25L8.25 10" }],
    ["rect", { x: 9, y: 14, width: 2, height: 2, fill: "currentColor", stroke: "none" }],
    ["path", { d: "M3 3L17 17" }]
  ]
};
var statusIconDefs = Object.entries(STATUS_DEFS).map(([name, nodes]) => ({ name, category: "status", nodes }));
var AlertCircle = createIcon("AlertCircle", STATUS_DEFS.AlertCircle);
var AlertOctagon = createIcon("AlertOctagon", STATUS_DEFS.AlertOctagon);
var AlertTriangle = createIcon("AlertTriangle", STATUS_DEFS.AlertTriangle);
var Barcode = createIcon("Barcode", STATUS_DEFS.Barcode);
var BrandGithub = createIcon("BrandGithub", STATUS_DEFS.BrandGithub);
var Circle = createIcon("Circle", STATUS_DEFS.Circle);
var CircleCheck = createIcon("CircleCheck", STATUS_DEFS.CircleCheck);
var CircleDashed = createIcon("CircleDashed", STATUS_DEFS.CircleDashed);
var CircleDot = createIcon("CircleDot", STATUS_DEFS.CircleDot);
var Clock = createIcon("Clock", STATUS_DEFS.Clock);
var ClockPause = createIcon("ClockPause", STATUS_DEFS.ClockPause);
var Crown = createIcon("Crown", STATUS_DEFS.Crown);
var Eye = createIcon("Eye", STATUS_DEFS.Eye);
var EyeOff = createIcon("EyeOff", STATUS_DEFS.EyeOff);
var Folder = createIcon("Folder", STATUS_DEFS.Folder);
var InfoCircle = createIcon("InfoCircle", STATUS_DEFS.InfoCircle);
var Keyboard = createIcon("Keyboard", STATUS_DEFS.Keyboard);
var Laptop = createIcon("Laptop", STATUS_DEFS.Laptop);
var Loader = createIcon("Loader", STATUS_DEFS.Loader);
var Lock = createIcon("Lock", STATUS_DEFS.Lock);
var LockOpen = createIcon("LockOpen", STATUS_DEFS.LockOpen);
var Monitor = createIcon("Monitor", STATUS_DEFS.Monitor);
var Moon = createIcon("Moon", STATUS_DEFS.Moon);
var Settings = createIcon("Settings", STATUS_DEFS.Settings);
var Square = createIcon("Square", STATUS_DEFS.Square);
var SquareCheckFilled = createIcon("SquareCheckFilled", STATUS_DEFS.SquareCheckFilled);
var SquaresFilled = createIcon("SquaresFilled", STATUS_DEFS.SquaresFilled);
var Sun = createIcon("Sun", STATUS_DEFS.Sun);
var User = createIcon("User", STATUS_DEFS.User);
var UserCircle = createIcon("UserCircle", STATUS_DEFS.UserCircle);
var Users = createIcon("Users", STATUS_DEFS.Users);
var WifiOff = createIcon("WifiOff", STATUS_DEFS.WifiOff);
// src/index.ts
var ALL_ICON_DEFINITIONS = [
  ...navigationIconDefs,
  ...transportIconDefs,
  ...studioIconDefs,
  ...actionsIconDefs,
  ...notesIconDefs,
  ...statusIconDefs
];
export {
  ACTIONS_DEFS,
  ALL_ICON_DEFINITIONS,
  AlertCircle,
  AlertOctagon,
  AlertTriangle,
  Archive,
  ArchiveOff,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  ArrowsDiagonal,
  ArrowsLeftRight,
  ArrowsMaximize,
  ArrowsMinimize,
  ArrowsSort,
  ArrowsUpDown,
  Barcode,
  Bold,
  Bookmark,
  BrandGithub,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronsUpDown,
  Circle,
  CircleCheck,
  CircleDashed,
  CircleDot,
  Clock,
  ClockPause,
  Copy,
  CornerDownRight,
  Crown,
  CursorText,
  DEFAULT_SIZE,
  DEFAULT_STROKE_WIDTH,
  Disc,
  DotsHorizontal,
  DotsVertical,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  File,
  FileMusic,
  FileText,
  Filter,
  Flag,
  Flask,
  Focus,
  Folder,
  FolderPlus,
  FolderShare,
  Forms,
  Gauge,
  GitBranch,
  GitCommit,
  GitFork,
  GitMerge,
  GripVertical,
  Hash,
  Home,
  ICON_VIEWBOX,
  InfoCircle,
  Italic,
  Key,
  Keyboard,
  Laptop,
  LayoutBoard,
  LayoutGrid,
  LayoutList,
  LayoutRows,
  LayoutSidebar,
  LibraryPlus,
  Link,
  LinkOff,
  ListCheck,
  Loader,
  Lock,
  LockOpen,
  Message,
  Metronome,
  Minus,
  Monitor,
  Moon,
  Music,
  MusicPlus,
  NAVIGATION_DEFS,
  NOTES_DEFS,
  Notebook,
  PanelRightClose,
  PanelRightOpen,
  Pause,
  PauseFilled,
  Pencil,
  Photo,
  Piano,
  PinFilled,
  Play,
  PlayFilled,
  Playlist,
  PlaylistAdd,
  Plug,
  Plus,
  Redo,
  Repeat,
  RepeatOff,
  RepeatOnce,
  Restore,
  STATUS_DEFS,
  STUDIO_DEFS,
  Search,
  Section,
  Settings,
  Shuffle,
  SkipBackFilled,
  SkipForwardFilled,
  Sliders,
  Sparkles,
  Speaker,
  Square,
  SquareCheckFilled,
  SquaresFilled,
  Star,
  StarFilled,
  Sun,
  TRANSPORT_DEFS,
  Tag,
  TagOff,
  TrackNext,
  Trash,
  Undo,
  Upload,
  User,
  UserCircle,
  Users,
  Versions,
  Volume,
  VolumeOff,
  Waveform,
  WifiOff,
  X,
  actionsIconDefs,
  createIcon,
  navigationIconDefs,
  notesIconDefs,
  renderRawSvg,
  statusIconDefs,
  studioIconDefs,
  toKebabCase,
  transportIconDefs
};
