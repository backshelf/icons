import { createIcon, type IconDefinition } from "../create-icon";

export const STATUS_DEFS = {
  AlertCircle: [
    ["path", { d: "M6.5 3H13.5L17 6.5V13.5L13.5 17H6.5L3 13.5V6.5L6.5 3Z" }],
    ["path", { d: "M10 6.75V10.75" }],
    ["rect", { x: 9.1, y: 12.6, width: 1.8, height: 1.8, fill: "currentColor", stroke: "none" }],
  ],
  AlertOctagon: [
    ["path", { d: "M6.75 2.75H13.25L17.25 6.75V13.25L13.25 17.25H6.75L2.75 13.25V6.75L6.75 2.75Z" }],
    ["path", { d: "M10 6.5V10.75" }],
    ["rect", { x: 9.1, y: 12.75, width: 1.8, height: 1.8, fill: "currentColor", stroke: "none" }],
  ],
  AlertTriangle: [
    ["path", { d: "M10 3.25L17.25 16.25H2.75L10 3.25Z" }],
    ["path", { d: "M10 8V11.5" }],
    ["rect", { x: 9.1, y: 13.25, width: 1.8, height: 1.8, fill: "currentColor", stroke: "none" }],
  ],
  Barcode: [
    ["rect", { x: 2.5, y: 4, width: 2, height: 12, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 6, y: 4, width: 1.25, height: 10, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 8.75, y: 4, width: 2.5, height: 10, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 12.75, y: 4, width: 1.25, height: 10, fill: "currentColor", stroke: "none" }],
    ["rect", { x: 15.5, y: 4, width: 2, height: 12, fill: "currentColor", stroke: "none" }],
  ],
  BrandGithub: [
    ["path", { d: "M7.75 15.5C4.5 16.5 4.5 14 3 13.5" }],
    ["path", { d: "M12.25 17V14L11.25 12.5C13.75 12.25 16 11.25 16 7.5L15 5.5L15.25 3.5L13 4.5H7L4.75 3.5L5 5.5L4 7.5C4 11.25 6.25 12.25 8.75 12.5L7.75 14V17" }],
  ],
  Circle: [
    ["path", { d: "M6.5 3H13.5L17 6.5V13.5L13.5 17H6.5L3 13.5V6.5L6.5 3Z" }],
  ],
  CircleCheck: [
    ["path", { d: "M6.5 3H13.5L17 6.5V13.5L13.5 17H6.5L3 13.5V6.5L6.5 3Z" }],
    ["path", { d: "M7 10.25L9.25 12.5L13.5 7.75" }],
  ],
  CircleDashed: [
    ["path", { d: "M7.5 3.25H12.5" }],
    ["path", { d: "M15 4.75L16.75 7.5" }],
    ["path", { d: "M16.75 12.5L15 15.25" }],
    ["path", { d: "M12.5 16.75H7.5" }],
    ["path", { d: "M5 15.25L3.25 12.5" }],
    ["path", { d: "M3.25 7.5L5 4.75" }],
  ],
  CircleDot: [
    ["path", { d: "M6.5 3H13.5L17 6.5V13.5L13.5 17H6.5L3 13.5V6.5L6.5 3Z" }],
    ["rect", { x: 8.5, y: 8.5, width: 3, height: 3, fill: "currentColor", stroke: "none" }],
  ],
  Clock: [
    ["path", { d: "M6.5 3H13.5L17 6.5V13.5L13.5 17H6.5L3 13.5V6.5L6.5 3Z" }],
    ["path", { d: "M10 6.25V10.25L12.75 12" }],
  ],
  ClockPause: [
    ["path", { d: "M16.75 9.5V6.5L13.5 3H6.5L3 6.5V13.5L6.5 17H10.5" }],
    ["path", { d: "M10 6.25V10L11.75 11" }],
    ["path", { d: "M13.75 12.75V17" }],
    ["path", { d: "M16.5 12.75V17" }],
  ],
  Crown: [
    ["path", { d: "M3 15.5V6L6.75 10L10 4.5L13.25 10L17 6V15.5H3Z" }],
  ],
  Eye: [
    ["path", { d: "M2.5 10L6 5.5H14L17.5 10L14 14.5H6L2.5 10Z" }],
    ["rect", { x: 8.5, y: 8.5, width: 3, height: 3, fill: "currentColor", stroke: "none" }],
  ],
  EyeOff: [
    ["path", { d: "M8.5 5.5H14L17.5 10L15 13.25" }],
    ["path", { d: "M11.5 14.5H6L2.5 10L5 6.75" }],
    ["path", { d: "M3 3L17 17" }],
  ],
  Folder: [
    ["path", { d: "M3 4.5H8.25L10 6.5H17V15.5H3V4.5Z" }],
  ],
  InfoCircle: [
    ["path", { d: "M6.5 3H13.5L17 6.5V13.5L13.5 17H6.5L3 13.5V6.5L6.5 3Z" }],
    ["rect", { x: 9.1, y: 6.25, width: 1.8, height: 1.8, fill: "currentColor", stroke: "none" }],
    ["path", { d: "M10 9.75V13.75" }],
  ],
  Keyboard: [
    ["rect", { x: 2.5, y: 5, width: 15, height: 10 }],
    ["path", { d: "M5.5 8.25H6.75" }],
    ["path", { d: "M9.375 8.25H10.625" }],
    ["path", { d: "M13.25 8.25H14.5" }],
    ["path", { d: "M6.5 11.75H13.5" }],
  ],
  Laptop: [
    ["rect", { x: 4, y: 4.5, width: 12, height: 8.5 }],
    ["path", { d: "M2.5 15.5H17.5" }],
  ],
  Loader: [
    ["path", { d: "M10 3H13.5L17 6.5V13.5L13.5 17H6.5L3 13.5V10" }],
  ],
  Lock: [
    ["rect", { x: 4, y: 9, width: 12, height: 8 }],
    ["path", { d: "M6.75 9V6L8.75 4H11.25L13.25 6V9" }],
    ["rect", { x: 9.1, y: 12, width: 1.8, height: 2.2, fill: "currentColor", stroke: "none" }],
  ],
  LockOpen: [
    ["rect", { x: 4, y: 9, width: 12, height: 8 }],
    ["path", { d: "M6.75 9V6L8.75 4H11.25L13.25 6" }],
    ["rect", { x: 9.1, y: 12, width: 1.8, height: 2.2, fill: "currentColor", stroke: "none" }],
  ],
  Monitor: [
    ["rect", { x: 2.75, y: 3.75, width: 14.5, height: 9.75 }],
    ["path", { d: "M7 16.5H13" }],
    ["path", { d: "M10 13.5V16.5" }],
  ],
  Moon: [
    ["path", { d: "M11.5 3.25H8L4 7.25V12.75L8 16.75H13.5L16.5 13.75H11.5L9.5 11.75V7.25L11.5 3.25Z" }],
  ],
  Settings: [
    ["path", { d: "M8.25 2.75H11.75L12.5 5L14.5 5.8L16.75 4.8L18 7.5L16 9.1V10.9L18 12.5L16.75 15.2L14.5 14.2L12.5 15L11.75 17.25H8.25L7.5 15L5.5 14.2L3.25 15.2L2 12.5L4 10.9V9.1L2 7.5L3.25 4.8L5.5 5.8L7.5 5L8.25 2.75Z" }],
    ["rect", { x: 8.25, y: 8.25, width: 3.5, height: 3.5 }],
  ],
  Square: [
    ["rect", { x: 3.5, y: 3.5, width: 13, height: 13 }],
  ],
  SquareCheckFilled: [
    ["path", { d: "M3 3H17V17H3V3ZM8.5 13.5L14.25 7.75L13 6.5L8.5 11L6.75 9.25L5.5 10.5L8.5 13.5Z", fill: "currentColor", stroke: "none", fillRule: "evenodd" }],
  ],
  SquaresFilled: [
    ["rect", { x: 7, y: 7, width: 10, height: 10, fill: "currentColor", stroke: "none" }],
    ["path", { d: "M3 13V3H13V5.5H5.5V13H3Z", fill: "currentColor", stroke: "none" }],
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
    ["path", { d: "M6 14L4.8 15.2" }],
  ],
  User: [
    ["rect", { x: 7.25, y: 3.5, width: 5.5, height: 5.5 }],
    ["path", { d: "M4 16.5V13.75L6.5 11.5H13.5L16 13.75V16.5" }],
  ],
  UserCircle: [
    ["path", { d: "M6.5 3H13.5L17 6.5V13.5L13.5 17H6.5L3 13.5V6.5L6.5 3Z" }],
    ["rect", { x: 8.25, y: 6.25, width: 3.5, height: 3.5 }],
    ["path", { d: "M6.25 15.25V13.5L8 12H12L13.75 13.5V15.25" }],
  ],
  Users: [
    ["rect", { x: 5.25, y: 4, width: 4.5, height: 4.5 }],
    ["path", { d: "M2.75 16V13.5L4.75 11.5H10.25L12.25 13.5V16" }],
    ["path", { d: "M12.5 4.75H15V8.5H12.5" }],
    ["path", { d: "M14 11.5H15.75L17.25 13V16" }],
  ],
  WifiOff: [
    ["path", { d: "M9.5 6.25H14.5L17.25 9" }],
    ["path", { d: "M2.75 9L5.5 6.25H6.25" }],
    ["path", { d: "M12 10.25L14 12.25" }],
    ["path", { d: "M6 12.25L8.25 10" }],
    ["rect", { x: 9, y: 14, width: 2, height: 2, fill: "currentColor", stroke: "none" }],
    ["path", { d: "M3 3L17 17" }],
  ],
} as const;

export const statusIconDefs: IconDefinition[] = Object.entries(
  STATUS_DEFS
).map(([name, nodes]) => ({ name, category: "status", nodes }));

export const AlertCircle = createIcon("AlertCircle", STATUS_DEFS.AlertCircle);
export const AlertOctagon = createIcon("AlertOctagon", STATUS_DEFS.AlertOctagon);
export const AlertTriangle = createIcon("AlertTriangle", STATUS_DEFS.AlertTriangle);
export const Barcode = createIcon("Barcode", STATUS_DEFS.Barcode);
export const BrandGithub = createIcon("BrandGithub", STATUS_DEFS.BrandGithub);
export const Circle = createIcon("Circle", STATUS_DEFS.Circle);
export const CircleCheck = createIcon("CircleCheck", STATUS_DEFS.CircleCheck);
export const CircleDashed = createIcon("CircleDashed", STATUS_DEFS.CircleDashed);
export const CircleDot = createIcon("CircleDot", STATUS_DEFS.CircleDot);
export const Clock = createIcon("Clock", STATUS_DEFS.Clock);
export const ClockPause = createIcon("ClockPause", STATUS_DEFS.ClockPause);
export const Crown = createIcon("Crown", STATUS_DEFS.Crown);
export const Eye = createIcon("Eye", STATUS_DEFS.Eye);
export const EyeOff = createIcon("EyeOff", STATUS_DEFS.EyeOff);
export const Folder = createIcon("Folder", STATUS_DEFS.Folder);
export const InfoCircle = createIcon("InfoCircle", STATUS_DEFS.InfoCircle);
export const Keyboard = createIcon("Keyboard", STATUS_DEFS.Keyboard);
export const Laptop = createIcon("Laptop", STATUS_DEFS.Laptop);
export const Loader = createIcon("Loader", STATUS_DEFS.Loader);
export const Lock = createIcon("Lock", STATUS_DEFS.Lock);
export const LockOpen = createIcon("LockOpen", STATUS_DEFS.LockOpen);
export const Monitor = createIcon("Monitor", STATUS_DEFS.Monitor);
export const Moon = createIcon("Moon", STATUS_DEFS.Moon);
export const Settings = createIcon("Settings", STATUS_DEFS.Settings);
export const Square = createIcon("Square", STATUS_DEFS.Square);
export const SquareCheckFilled = createIcon("SquareCheckFilled", STATUS_DEFS.SquareCheckFilled);
export const SquaresFilled = createIcon("SquaresFilled", STATUS_DEFS.SquaresFilled);
export const Sun = createIcon("Sun", STATUS_DEFS.Sun);
export const User = createIcon("User", STATUS_DEFS.User);
export const UserCircle = createIcon("UserCircle", STATUS_DEFS.UserCircle);
export const Users = createIcon("Users", STATUS_DEFS.Users);
export const WifiOff = createIcon("WifiOff", STATUS_DEFS.WifiOff);
