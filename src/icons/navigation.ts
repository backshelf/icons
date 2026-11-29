import { createIcon, type IconDefinition } from "../create-icon";

export const NAVIGATION_DEFS = {
  ArrowDown: [
    ["path", { d: "M10 3.5V16" }],
    ["path", { d: "M5 11.5L10 16.5L15 11.5" }],
  ],
  ArrowLeft: [
    ["path", { d: "M16.5 10H4" }],
    ["path", { d: "M8.5 5L3.5 10L8.5 15" }],
  ],
  ArrowRight: [
    ["path", { d: "M3.5 10H16" }],
    ["path", { d: "M11.5 5L16.5 10L11.5 15" }],
  ],
  ArrowUp: [
    ["path", { d: "M10 16.5V4" }],
    ["path", { d: "M5 8.5L10 3.5L15 8.5" }],
  ],
  ArrowUpRight: [
    ["path", { d: "M5 15L15 5" }],
    ["path", { d: "M7.5 5H15V12.5" }],
  ],
  ArrowsDiagonal: [
    ["path", { d: "M12 4H16V8" }],
    ["path", { d: "M15.5 4.5L4.5 15.5" }],
    ["path", { d: "M8 16H4V12" }],
  ],
  ArrowsLeftRight: [
    ["path", { d: "M3.5 7H16" }],
    ["path", { d: "M12.5 4L16 7L12.5 10" }],
    ["path", { d: "M16.5 13H4" }],
    ["path", { d: "M7.5 10L4 13L7.5 16" }],
  ],
  ArrowsMaximize: [
    ["path", { d: "M12.5 3.5H16.5V7.5" }],
    ["path", { d: "M16 4L11.5 8.5" }],
    ["path", { d: "M7.5 16.5H3.5V12.5" }],
    ["path", { d: "M4 16L8.5 11.5" }],
    ["path", { d: "M16.5 12.5V16.5H12.5" }],
    ["path", { d: "M16 16L11.5 11.5" }],
    ["path", { d: "M3.5 7.5V3.5H7.5" }],
    ["path", { d: "M4 4L8.5 8.5" }],
  ],
  ArrowsMinimize: [
    ["path", { d: "M15.5 8.5H11.5V4.5" }],
    ["path", { d: "M16 4L11.5 8.5" }],
    ["path", { d: "M4.5 11.5H8.5V15.5" }],
    ["path", { d: "M4 16L8.5 11.5" }],
    ["path", { d: "M11.5 15.5V11.5H15.5" }],
    ["path", { d: "M16 16L11.5 11.5" }],
    ["path", { d: "M8.5 4.5V8.5H4.5" }],
    ["path", { d: "M4 4L8.5 8.5" }],
  ],
  ArrowsUpDown: [
    ["path", { d: "M7 3.5V16" }],
    ["path", { d: "M4 7L7 3.5L10 7" }],
    ["path", { d: "M13 16.5V4" }],
    ["path", { d: "M10 13L13 16.5L16 13" }],
  ],
  ChevronDown: [["path", { d: "M4.5 7.25L10 12.75L15.5 7.25" }]],
  ChevronLeft: [["path", { d: "M12.75 4.5L7.25 10L12.75 15.5" }]],
  ChevronRight: [["path", { d: "M7.25 4.5L12.75 10L7.25 15.5" }]],
  ChevronUp: [["path", { d: "M4.5 12.75L10 7.25L15.5 12.75" }]],
  ChevronsUpDown: [
    ["path", { d: "M6 7.5L10 3.5L14 7.5" }],
    ["path", { d: "M6 12.5L10 16.5L14 12.5" }],
  ],
  CornerDownRight: [
    ["path", { d: "M5 4V12H15.5" }],
    ["path", { d: "M12 8.5L15.5 12L12 15.5" }],
  ],
  DotsHorizontal: [
    ["rect", { x: 3.2, y: 8.8, width: 2.4, height: 2.4, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 8.8, y: 8.8, width: 2.4, height: 2.4, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 14.4, y: 8.8, width: 2.4, height: 2.4, fill: "currentColor", stroke: "none" }],
  ],
  DotsVertical: [
    ["rect", { x: 8.8, y: 3.2, width: 2.4, height: 2.4, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 8.8, y: 8.8, width: 2.4, height: 2.4, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 8.8, y: 14.4, width: 2.4, height: 2.4, fill: "currentColor", stroke: "none" }],
  ],
  ExternalLink: [
    ["path", { d: "M10.5 4.5H4.5V15.5H15.5V9.5" }],
    ["path", { d: "M9.5 10.5L16 4" }],
    ["path", { d: "M12 4H16V8" }],
  ],
  Focus: [
    ["path", { d: "M3.5 7V3.5H7" }],
    ["path", { d: "M13 3.5H16.5V7" }],
    ["path", { d: "M16.5 13V16.5H13" }],
    ["path", { d: "M7 16.5H3.5V13" }],
    ["rect", { x: 8.5, y: 8.5, width: 3, height: 3, fill: "currentColor", stroke: "none" }],
  ],
  GripVertical: [
    ["rect", { x: 6.2, y: 4.2, width: 2.2, height: 2.2, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 11.6, y: 4.2, width: 2.2, height: 2.2, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 6.2, y: 8.9, width: 2.2, height: 2.2, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 11.6, y: 8.9, width: 2.2, height: 2.2, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 6.2, y: 13.6, width: 2.2, height: 2.2, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 11.6, y: 13.6, width: 2.2, height: 2.2, fill: "currentColor", stroke: "none" }],
  ],
  Home: [
    ["path", { d: "M3 9.5L10 3.5L17 9.5" }],
    ["path", { d: "M5 8V16.5H15V8" }],
    ["path", { d: "M8.5 16.5V11.5H11.5V16.5" }],
  ],
  LayoutBoard: [
    ["rect", { x: 3, y: 3.5, width: 4, height: 13 }],
    ["rect", { x: 10, y: 3.5, width: 7, height: 5.5 }],
    ["rect", { x: 10, y: 11.5, width: 7, height: 5 }],
  ],
  LayoutGrid: [
    ["rect", { x: 3.25, y: 3.25, width: 5.25, height: 5.25 }],
    ["rect", { x: 11.5, y: 3.25, width: 5.25, height: 5.25 }],
    ["rect", { x: 3.25, y: 11.5, width: 5.25, height: 5.25 }],
    ["rect", { x: 11.5, y: 11.5, width: 5.25, height: 5.25 }],
  ],
  LayoutList: [
    ["rect", { x: 3, y: 3.5, width: 3.2, height: 3.2 }],
    ["path", { d: "M9 5.1H17" }],
    ["rect", { x: 3, y: 8.4, width: 3.2, height: 3.2 }],
    ["path", { d: "M9 10H17" }],
    ["rect", { x: 3, y: 13.3, width: 3.2, height: 3.2 }],
    ["path", { d: "M9 14.9H17" }],
  ],
  LayoutRows: [
    ["rect", { x: 3, y: 3.5, width: 14, height: 5 }],
    ["rect", { x: 3, y: 11.5, width: 14, height: 5 }],
  ],
  LayoutSidebar: [
    ["rect", { x: 2.75, y: 3.5, width: 14.5, height: 13 }],
    ["path", { d: "M7.5 3.5V16.5" }],
  ],
  PanelRightClose: [
    ["rect", { x: 2.75, y: 3.5, width: 14.5, height: 13 }],
    ["path", { d: "M12.5 3.5V16.5" }],
    ["path", { d: "M6.5 7.5L9 10L6.5 12.5" }],
  ],
  PanelRightOpen: [
    ["rect", { x: 2.75, y: 3.5, width: 14.5, height: 13 }],
    ["path", { d: "M12.5 3.5V16.5" }],
    ["path", { d: "M9 7.5L6.5 10L9 12.5" }],
  ],
} as const;

export const navigationIconDefs: IconDefinition[] = Object.entries(
  NAVIGATION_DEFS
).map(([name, nodes]) => ({ name, category: "navigation", nodes }));

export const ArrowDown = createIcon("ArrowDown", NAVIGATION_DEFS.ArrowDown);
export const ArrowLeft = createIcon("ArrowLeft", NAVIGATION_DEFS.ArrowLeft);
export const ArrowRight = createIcon("ArrowRight", NAVIGATION_DEFS.ArrowRight);
export const ArrowUp = createIcon("ArrowUp", NAVIGATION_DEFS.ArrowUp);
export const ArrowUpRight = createIcon("ArrowUpRight", NAVIGATION_DEFS.ArrowUpRight);
export const ArrowsDiagonal = createIcon("ArrowsDiagonal", NAVIGATION_DEFS.ArrowsDiagonal);
export const ArrowsLeftRight = createIcon("ArrowsLeftRight", NAVIGATION_DEFS.ArrowsLeftRight);
export const ArrowsMaximize = createIcon("ArrowsMaximize", NAVIGATION_DEFS.ArrowsMaximize);
export const ArrowsMinimize = createIcon("ArrowsMinimize", NAVIGATION_DEFS.ArrowsMinimize);
export const ArrowsUpDown = createIcon("ArrowsUpDown", NAVIGATION_DEFS.ArrowsUpDown);
export const ChevronDown = createIcon("ChevronDown", NAVIGATION_DEFS.ChevronDown);
export const ChevronLeft = createIcon("ChevronLeft", NAVIGATION_DEFS.ChevronLeft);
export const ChevronRight = createIcon("ChevronRight", NAVIGATION_DEFS.ChevronRight);
export const ChevronUp = createIcon("ChevronUp", NAVIGATION_DEFS.ChevronUp);
export const ChevronsUpDown = createIcon("ChevronsUpDown", NAVIGATION_DEFS.ChevronsUpDown);
export const CornerDownRight = createIcon("CornerDownRight", NAVIGATION_DEFS.CornerDownRight);
export const DotsHorizontal = createIcon("DotsHorizontal", NAVIGATION_DEFS.DotsHorizontal);
export const DotsVertical = createIcon("DotsVertical", NAVIGATION_DEFS.DotsVertical);
export const ExternalLink = createIcon("ExternalLink", NAVIGATION_DEFS.ExternalLink);
export const Focus = createIcon("Focus", NAVIGATION_DEFS.Focus);
export const GripVertical = createIcon("GripVertical", NAVIGATION_DEFS.GripVertical);
export const Home = createIcon("Home", NAVIGATION_DEFS.Home);
export const LayoutBoard = createIcon("LayoutBoard", NAVIGATION_DEFS.LayoutBoard);
export const LayoutGrid = createIcon("LayoutGrid", NAVIGATION_DEFS.LayoutGrid);
export const LayoutList = createIcon("LayoutList", NAVIGATION_DEFS.LayoutList);
export const LayoutRows = createIcon("LayoutRows", NAVIGATION_DEFS.LayoutRows);
export const LayoutSidebar = createIcon("LayoutSidebar", NAVIGATION_DEFS.LayoutSidebar);
export const PanelRightClose = createIcon("PanelRightClose", NAVIGATION_DEFS.PanelRightClose);
export const PanelRightOpen = createIcon("PanelRightOpen", NAVIGATION_DEFS.PanelRightOpen);
