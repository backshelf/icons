import { type IconDefinition } from "../create-icon";
export declare const ACTIONS_DEFS: {
    readonly Archive: readonly [readonly ["rect", {
        readonly x: 2.75;
        readonly y: 3.5;
        readonly width: 14.5;
        readonly height: 3.75;
    }], readonly ["path", {
        readonly d: "M4.25 7.25V16.5H15.75V7.25";
    }], readonly ["path", {
        readonly d: "M8 10.75H12";
    }]];
    readonly ArchiveOff: readonly [readonly ["path", {
        readonly d: "M7.5 3.5H17.25V7.25H11";
    }], readonly ["path", {
        readonly d: "M2.75 7.25H5.5";
    }], readonly ["path", {
        readonly d: "M4.25 7.25V16.5H14";
    }], readonly ["path", {
        readonly d: "M15.75 11.75V7.25";
    }], readonly ["path", {
        readonly d: "M3 3L17 17";
    }]];
    readonly ArrowsSort: readonly [readonly ["path", {
        readonly d: "M6.5 4V16";
    }], readonly ["path", {
        readonly d: "M3.75 6.75L6.5 4L9.25 6.75";
    }], readonly ["path", {
        readonly d: "M13.5 16V4";
    }], readonly ["path", {
        readonly d: "M10.75 13.25L13.5 16L16.25 13.25";
    }]];
    readonly Bookmark: readonly [readonly ["path", {
        readonly d: "M5 3.25H15V16.75L10 13.25L5 16.75V3.25Z";
    }]];
    readonly Check: readonly [readonly ["path", {
        readonly d: "M3.75 10.5L8 14.75L16.5 5.5";
    }]];
    readonly Copy: readonly [readonly ["rect", {
        readonly x: 7;
        readonly y: 7;
        readonly width: 9.75;
        readonly height: 9.75;
    }], readonly ["path", {
        readonly d: "M13 7V3.25H3.25V13H7";
    }]];
    readonly Download: readonly [readonly ["path", {
        readonly d: "M10 3.25V12.5";
    }], readonly ["path", {
        readonly d: "M6 8.75L10 12.75L14 8.75";
    }], readonly ["path", {
        readonly d: "M3.5 13.5V16.5H16.5V13.5";
    }]];
    readonly Filter: readonly [readonly ["path", {
        readonly d: "M3 4H17L11.75 10.25V16.5L8.25 14.5V10.25L3 4Z";
    }]];
    readonly Flag: readonly [readonly ["path", {
        readonly d: "M4.5 17V3.25H15.5L13 7.75L15.5 12.25H4.5";
    }]];
    readonly FolderPlus: readonly [readonly ["path", {
        readonly d: "M3 4.5H8.25L10 6.5H17V10.5";
    }], readonly ["path", {
        readonly d: "M3 4.5V15.5H10.5";
    }], readonly ["path", {
        readonly d: "M14.5 11.5V17";
    }], readonly ["path", {
        readonly d: "M11.75 14.25H17.25";
    }]];
    readonly FolderShare: readonly [readonly ["path", {
        readonly d: "M3 4.5H8.25L10 6.5H17V10";
    }], readonly ["path", {
        readonly d: "M3 4.5V15.5H10.5";
    }], readonly ["path", {
        readonly d: "M12.5 16.5L17 12";
    }], readonly ["path", {
        readonly d: "M13.5 12H17V15.5";
    }]];
    readonly LibraryPlus: readonly [readonly ["rect", {
        readonly x: 6.5;
        readonly y: 3.25;
        readonly width: 10.25;
        readonly height: 10.25;
    }], readonly ["path", {
        readonly d: "M3.25 6.75V16.75H13.25";
    }], readonly ["path", {
        readonly d: "M11.6 6V10.75";
    }], readonly ["path", {
        readonly d: "M9.25 8.375H14";
    }]];
    readonly Link: readonly [readonly ["path", {
        readonly d: "M8.5 11.5L11.5 8.5";
    }], readonly ["path", {
        readonly d: "M9.5 6.5L12 4H15L16 5V8L13.5 10.5";
    }], readonly ["path", {
        readonly d: "M10.5 13.5L8 16H5L4 15V12L6.5 9.5";
    }]];
    readonly LinkOff: readonly [readonly ["path", {
        readonly d: "M9.5 6.5L12 4H15L16 5V8L13.5 10.5";
    }], readonly ["path", {
        readonly d: "M10.5 13.5L8 16H5L4 15V12L6.5 9.5";
    }], readonly ["path", {
        readonly d: "M3.5 3.5L16.5 16.5";
    }]];
    readonly Minus: readonly [readonly ["path", {
        readonly d: "M4 10H16";
    }]];
    readonly Pencil: readonly [readonly ["path", {
        readonly d: "M13.25 3.25L16.75 6.75L7 16.5H3.5V13L13.25 3.25Z";
    }], readonly ["path", {
        readonly d: "M11 5.5L14.5 9";
    }]];
    readonly PinFilled: readonly [readonly ["path", {
        readonly d: "M12.25 2.75L17.25 7.75L15.75 9.25L14.5 8.75L11.25 12L12 14.5L10.75 15.75L7.5 12.5L4 16L3.25 15.25L6.75 11.75L3.5 8.5L4.75 7.25L7.25 8L10.5 4.75L10 3.5L12.25 2.75Z";
        readonly fill: "currentColor";
        readonly stroke: "none";
    }]];
    readonly Plus: readonly [readonly ["path", {
        readonly d: "M10 3.75V16.25";
    }], readonly ["path", {
        readonly d: "M3.75 10H16.25";
    }]];
    readonly Redo: readonly [readonly ["path", {
        readonly d: "M16.25 7.5H7.75L5 10.25V12.75L7.75 15.5H13.5";
    }], readonly ["path", {
        readonly d: "M13 4.25L16.25 7.5L13 10.75";
    }]];
    readonly Restore: readonly [readonly ["path", {
        readonly d: "M4 5.5V9.5H8";
    }], readonly ["path", {
        readonly d: "M4.5 9.25L7.25 4.5H13.25L16.5 7.75V12.25L13.25 15.5H7.25L5.25 13.5";
    }], readonly ["rect", {
        readonly x: 8.75;
        readonly y: 8.75;
        readonly width: 2.5;
        readonly height: 2.5;
        readonly fill: "currentColor";
        readonly stroke: "none";
    }]];
    readonly Search: readonly [readonly ["path", {
        readonly d: "M5.5 3.25H11.5L13.75 5.5V11.5L11.5 13.75H5.5L3.25 11.5V5.5L5.5 3.25Z";
    }], readonly ["path", {
        readonly d: "M13 13L16.75 16.75";
    }]];
    readonly Sparkles: readonly [readonly ["path", {
        readonly d: "M8.5 3L10 7.5L14.5 9L10 10.5L8.5 15L7 10.5L2.5 9L7 7.5L8.5 3Z";
    }], readonly ["path", {
        readonly d: "M15 12V16.5";
    }], readonly ["path", {
        readonly d: "M12.75 14.25H17.25";
    }]];
    readonly Star: readonly [readonly ["polygon", {
        readonly points: "10,2.75 12.2,7.25 17.25,7.9 13.5,11.4 14.4,16.5 10,14 5.6,16.5 6.5,11.4 2.75,7.9 7.8,7.25";
    }]];
    readonly StarFilled: readonly [readonly ["polygon", {
        readonly points: "10,2.5 12.35,7.15 17.5,7.85 13.7,11.45 14.65,16.75 10,14.15 5.35,16.75 6.3,11.45 2.5,7.85 7.65,7.15";
        readonly fill: "currentColor";
        readonly stroke: "none";
    }]];
    readonly Tag: readonly [readonly ["path", {
        readonly d: "M3.25 3.25H9.75L16.75 10.25L10.25 16.75L3.25 9.75V3.25Z";
    }], readonly ["rect", {
        readonly x: 6.25;
        readonly y: 6.25;
        readonly width: 2;
        readonly height: 2;
        readonly fill: "currentColor";
        readonly stroke: "none";
    }]];
    readonly TagOff: readonly [readonly ["path", {
        readonly d: "M7 3.25H9.75L16.75 10.25L14 13";
    }], readonly ["path", {
        readonly d: "M11.75 15.25L10.25 16.75L3.25 9.75V7";
    }], readonly ["path", {
        readonly d: "M3 3L17 17";
    }]];
    readonly Trash: readonly [readonly ["path", {
        readonly d: "M3.5 5.5H16.5";
    }], readonly ["path", {
        readonly d: "M7.5 5.5V3.25H12.5V5.5";
    }], readonly ["path", {
        readonly d: "M5 5.5L5.75 16.75H14.25L15 5.5";
    }], readonly ["path", {
        readonly d: "M8.25 8.75V13.5";
    }], readonly ["path", {
        readonly d: "M11.75 8.75V13.5";
    }]];
    readonly Undo: readonly [readonly ["path", {
        readonly d: "M3.75 7.5H12.25L15 10.25V12.75L12.25 15.5H6.5";
    }], readonly ["path", {
        readonly d: "M7 4.25L3.75 7.5L7 10.75";
    }]];
    readonly Upload: readonly [readonly ["path", {
        readonly d: "M10 12.75V3.5";
    }], readonly ["path", {
        readonly d: "M6 7.25L10 3.25L14 7.25";
    }], readonly ["path", {
        readonly d: "M3.5 13.5V16.5H16.5V13.5";
    }]];
    readonly X: readonly [readonly ["path", {
        readonly d: "M4.5 4.5L15.5 15.5";
    }], readonly ["path", {
        readonly d: "M15.5 4.5L4.5 15.5";
    }]];
};
export declare const actionsIconDefs: IconDefinition[];
export declare const Archive: import("..").Icon;
export declare const ArchiveOff: import("..").Icon;
export declare const ArrowsSort: import("..").Icon;
export declare const Bookmark: import("..").Icon;
export declare const Check: import("..").Icon;
export declare const Copy: import("..").Icon;
export declare const Download: import("..").Icon;
export declare const Filter: import("..").Icon;
export declare const Flag: import("..").Icon;
export declare const FolderPlus: import("..").Icon;
export declare const FolderShare: import("..").Icon;
export declare const LibraryPlus: import("..").Icon;
export declare const Link: import("..").Icon;
export declare const LinkOff: import("..").Icon;
export declare const Minus: import("..").Icon;
export declare const Pencil: import("..").Icon;
export declare const PinFilled: import("..").Icon;
export declare const Plus: import("..").Icon;
export declare const Redo: import("..").Icon;
export declare const Restore: import("..").Icon;
export declare const Search: import("..").Icon;
export declare const Sparkles: import("..").Icon;
export declare const Star: import("..").Icon;
export declare const StarFilled: import("..").Icon;
export declare const Tag: import("..").Icon;
export declare const TagOff: import("..").Icon;
export declare const Trash: import("..").Icon;
export declare const Undo: import("..").Icon;
export declare const Upload: import("..").Icon;
export declare const X: import("..").Icon;
