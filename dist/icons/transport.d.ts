import { type IconDefinition } from "../create-icon";
export declare const TRANSPORT_DEFS: {
    readonly Pause: readonly [readonly ["rect", {
        readonly x: 4.5;
        readonly y: 3.75;
        readonly width: 3.75;
        readonly height: 12.5;
    }], readonly ["rect", {
        readonly x: 11.75;
        readonly y: 3.75;
        readonly width: 3.75;
        readonly height: 12.5;
    }]];
    readonly PauseFilled: readonly [readonly ["rect", {
        readonly x: 4.5;
        readonly y: 3.5;
        readonly width: 4;
        readonly height: 13;
        readonly fill: "currentColor";
        readonly stroke: "none";
    }], readonly ["rect", {
        readonly x: 11.5;
        readonly y: 3.5;
        readonly width: 4;
        readonly height: 13;
        readonly fill: "currentColor";
        readonly stroke: "none";
    }]];
    readonly Play: readonly [readonly ["polygon", {
        readonly points: "5.25,3.75 16.25,10 5.25,16.25";
    }]];
    readonly PlayFilled: readonly [readonly ["polygon", {
        readonly points: "5,3.25 16.75,10 5,16.75";
        readonly fill: "currentColor";
        readonly stroke: "none";
    }]];
    readonly Playlist: readonly [readonly ["path", {
        readonly d: "M3 5H13.5";
    }], readonly ["path", {
        readonly d: "M3 9.5H13.5";
    }], readonly ["path", {
        readonly d: "M3 14H9.5";
    }], readonly ["path", {
        readonly d: "M13 15.5V9L17 8V10.5";
    }], readonly ["rect", {
        readonly x: 10.6;
        readonly y: 14;
        readonly width: 3.2;
        readonly height: 2.5;
        readonly fill: "currentColor";
        readonly stroke: "none";
    }]];
    readonly PlaylistAdd: readonly [readonly ["path", {
        readonly d: "M3 5H15";
    }], readonly ["path", {
        readonly d: "M3 9.5H15";
    }], readonly ["path", {
        readonly d: "M3 14H9";
    }], readonly ["path", {
        readonly d: "M14 11V17";
    }], readonly ["path", {
        readonly d: "M11 14H17";
    }]];
    readonly Repeat: readonly [readonly ["path", {
        readonly d: "M4 9V6H15.5";
    }], readonly ["path", {
        readonly d: "M13 3.5L15.5 6L13 8.5";
    }], readonly ["path", {
        readonly d: "M16 11V14H4.5";
    }], readonly ["path", {
        readonly d: "M7 11.5L4.5 14L7 16.5";
    }]];
    readonly RepeatOff: readonly [readonly ["path", {
        readonly d: "M8.5 6H15.5";
    }], readonly ["path", {
        readonly d: "M13 3.5L15.5 6L13 8.5";
    }], readonly ["path", {
        readonly d: "M11.5 14H4.5";
    }], readonly ["path", {
        readonly d: "M7 11.5L4.5 14L7 16.5";
    }], readonly ["path", {
        readonly d: "M3.5 3.5L16.5 16.5";
    }]];
    readonly RepeatOnce: readonly [readonly ["path", {
        readonly d: "M4 9V6H15.5";
    }], readonly ["path", {
        readonly d: "M13 3.5L15.5 6L13 8.5";
    }], readonly ["path", {
        readonly d: "M16 11V14H4.5";
    }], readonly ["path", {
        readonly d: "M7 11.5L4.5 14L7 16.5";
    }], readonly ["path", {
        readonly d: "M9.5 8.5L10.5 7.5V12.5";
    }]];
    readonly Shuffle: readonly [readonly ["path", {
        readonly d: "M3.5 6H7.5L12.5 14H16.5";
    }], readonly ["path", {
        readonly d: "M14 11.5L16.5 14L14 16.5";
    }], readonly ["path", {
        readonly d: "M3.5 14H7.5L9 11.6";
    }], readonly ["path", {
        readonly d: "M11 8.4L12.5 6H16.5";
    }], readonly ["path", {
        readonly d: "M14 3.5L16.5 6L14 8.5";
    }]];
    readonly SkipBackFilled: readonly [readonly ["rect", {
        readonly x: 3.5;
        readonly y: 4;
        readonly width: 2.5;
        readonly height: 12;
        readonly fill: "currentColor";
        readonly stroke: "none";
    }], readonly ["polygon", {
        readonly points: "16.5,4 7.25,10 16.5,16";
        readonly fill: "currentColor";
        readonly stroke: "none";
    }]];
    readonly SkipForwardFilled: readonly [readonly ["polygon", {
        readonly points: "3.5,4 12.75,10 3.5,16";
        readonly fill: "currentColor";
        readonly stroke: "none";
    }], readonly ["rect", {
        readonly x: 14;
        readonly y: 4;
        readonly width: 2.5;
        readonly height: 12;
        readonly fill: "currentColor";
        readonly stroke: "none";
    }]];
    readonly TrackNext: readonly [readonly ["polygon", {
        readonly points: "3.75,4.25 12,10 3.75,15.75";
    }], readonly ["path", {
        readonly d: "M15.25 4.25V15.75";
    }]];
    readonly Volume: readonly [readonly ["path", {
        readonly d: "M3.5 7.75H6.5L11 4V16L6.5 12.25H3.5V7.75Z";
    }], readonly ["path", {
        readonly d: "M14 7.5L15.25 8.75V11.25L14 12.5";
    }], readonly ["path", {
        readonly d: "M16 5.5L17.5 7V13L16 14.5";
    }]];
    readonly VolumeOff: readonly [readonly ["path", {
        readonly d: "M3.5 7.75H6.5L11 4V16L6.5 12.25H3.5V7.75Z";
    }], readonly ["path", {
        readonly d: "M13.5 8L17.5 12";
    }], readonly ["path", {
        readonly d: "M17.5 8L13.5 12";
    }]];
};
export declare const transportIconDefs: IconDefinition[];
export declare const Pause: import("..").Icon;
export declare const PauseFilled: import("..").Icon;
export declare const Play: import("..").Icon;
export declare const PlayFilled: import("..").Icon;
export declare const Playlist: import("..").Icon;
export declare const PlaylistAdd: import("..").Icon;
export declare const Repeat: import("..").Icon;
export declare const RepeatOff: import("..").Icon;
export declare const RepeatOnce: import("..").Icon;
export declare const Shuffle: import("..").Icon;
export declare const SkipBackFilled: import("..").Icon;
export declare const SkipForwardFilled: import("..").Icon;
export declare const TrackNext: import("..").Icon;
export declare const Volume: import("..").Icon;
export declare const VolumeOff: import("..").Icon;
