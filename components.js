
(function(){
/* ===== icons.jsx (inlined so the playbook also works when opened directly from the unzipped folder) ===== */
/* ============================================================================
   ICON SYSTEM — consistent 24px line icons, stroke = currentColor
   <Icon name="modelling" /> ;  exported to window.Icon
   ============================================================================ */
const {
  createElement: h
} = React;
const ICON_PATHS = {
  /* ---- strategy icons (Lucide-standard geometry, 24px grid) ---- */
  "modelling": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M2 3h20"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m7 21 5-5 5 5"
  })),
  "cold-calling": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "m18 14 4 4-4 4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m18 2 4 4-4 4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M2 6h1.972a4 4 0 0 1 3.6 2.2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"
  })),
  "targeted-questioning": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "6"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "2"
  })),
  "active-listening": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M6 8.5a6.5 6.5 0 1 1 13 0c0 6-6 6-6 10a3.5 3.5 0 1 1-7 0"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M15 8.5a2.5 2.5 0 0 0-5 0v1a2 2 0 1 1 0 4"
  })),
  "breaking-the-plane": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M3 5v14"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M21 12H7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m15 18 6-6-6-6"
  })),
  "think-pair-share": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1"
  })),
  "mini-whiteboards": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M18.375 2.625a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4Z"
  })),
  "agree-challenge-build": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17"
  })),
  "movement": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M12 2v20"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m15 19-3 3-3-3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m19 9 3 3-3 3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M2 12h20"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m5 9-3 3 3 3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m9 5 3-3 3 3"
  })),
  "peer-self-assessment": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", {
    width: "8",
    height: "4",
    x: "8",
    y: "2",
    rx: "1",
    ry: "1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m9 14 2 2 4-4"
  })),
  "intensive-interactions": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 12h.01"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 12h.01"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 12h.01"
  })),
  "praise": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z"
  })),
  "low-stakes-quiz": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "5",
    width: "6",
    height: "6",
    rx: "1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m3 17 2 2 4-4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M13 6h8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M13 12h8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M13 18h8"
  })),
  "whole-class-feedback": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M13 8H7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M17 12H7"
  })),
  "responsive-teaching": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M21 3v5h-5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 16H3v5"
  })),
  /* ---- phase / section ---- */
  "found": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", {
    width: "7",
    height: "7",
    x: "14",
    y: "3",
    rx: "1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M10 21V8a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1H3"
  })),
  "i-do": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "7",
    r: "4"
  })),
  "we-do": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "9",
    cy: "7",
    r: "4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M22 21v-2a4 4 0 0 0-3-3.87"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16 3.13a4 4 0 0 1 0 7.75"
  })),
  "you-do": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "9",
    cy: "7",
    r: "4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m16 11 2 2 4-4"
  })),
  "research": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M12 7v14"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"
  })),
  "ethos": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z"
  })),
  "cross": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M12 4v16M6 9.5h12"
  })),
  /* ---- UI ---- */
  "search": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("circle", {
    cx: "11",
    cy: "11",
    r: "8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m21 21-4.35-4.35"
  })),
  "print": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6"
  }), /*#__PURE__*/React.createElement("rect", {
    x: "6",
    y: "14",
    width: "12",
    height: "8",
    rx: "1"
  })),
  "check": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M20 6 9 17l-5-5"
  })),
  "check-circle": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m9 12 2 2 4-4"
  })),
  "plus-circle": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "10"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 12h8"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 8v8"
  })),
  "edit": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m15 5 4 4"
  })),
  "menu": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M4 6h16"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 12h16"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 18h16"
  })),
  "close": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M18 6 6 18"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m6 6 12 12"
  })),
  "arrow-right": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M5 12h14"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m12 5 7 7-7 7"
  })),
  "arrow-left": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "m12 19-7-7 7-7"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M19 12H5"
  })),
  "chevron-right": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "m9 18 6-6-6-6"
  })),
  "chevron-down": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "m6 9 6 6 6-6"
  })),
  "book": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M12 6.5C10 4.8 7 4 3 4v14c4 0 7 .8 9 2.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 6.5V20.5c1.6-1.4 3.6-2.2 6-2.4V3.2c-2.4.3-4.4 1.4-6 3.3z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M18 6h3v13"
  })),
  "download": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m7 10 5 5 5-5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 15V3"
  })),
  "list": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M3 12h.01"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 18h.01"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 6h.01"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 12h13"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 18h13"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M8 6h13"
  })),
  "map": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M15 5.764v15"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9 3.236v15"
  })),
  "warn": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 9v4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 17h.01"
  })),
  "steps": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M10 12h11"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M10 18h11"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M10 6h11"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 10h2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 6h1v4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M6 18H4c0-1 2-2 2-3s-1-1.5-2-1"
  })),
  "eye": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "3"
  })),
  "inclusion": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("circle", {
    cx: "16",
    cy: "4",
    r: "1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m18 19 1-7-6 1"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m5 8 3-3 5.5 3-2.36 3.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4.24 14.5a5 5 0 0 0 6.88 6"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M13.76 17.5a5 5 0 0 0-6.88-6"
  })),
  "sparkle": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M20 3v4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M22 5h-4"
  })),
  "mail": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", {
    width: "20",
    height: "16",
    x: "2",
    y: "4",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"
  })),
  "sliders": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("line", {
    x1: "21",
    x2: "14",
    y1: "4",
    y2: "4"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "10",
    x2: "3",
    y1: "4",
    y2: "4"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "21",
    x2: "12",
    y1: "12",
    y2: "12"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "8",
    x2: "3",
    y1: "12",
    y2: "12"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "21",
    x2: "16",
    y1: "20",
    y2: "20"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "12",
    x2: "3",
    y1: "20",
    y2: "20"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "14",
    x2: "14",
    y1: "2",
    y2: "6"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "8",
    x2: "8",
    y1: "10",
    y2: "14"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "16",
    x2: "16",
    y1: "18",
    y2: "22"
  })),
  "image": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("rect", {
    width: "18",
    height: "18",
    x: "3",
    y: "3",
    rx: "2",
    ry: "2"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "9",
    cy: "9",
    r: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"
  })),
  "brain": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    d: "M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4"
  })),
  "whatsapp": /*#__PURE__*/React.createElement("g", null, /*#__PURE__*/React.createElement("path", {
    fill: "currentColor",
    stroke: "none",
    d: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"
  }))
};
function Icon({
  name,
  size = 24,
  stroke = 2,
  className = "",
  style = {}
}) {
  const path = ICON_PATHS[name] || ICON_PATHS["sparkle"];
  return h("svg", {
    className,
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: stroke,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    style,
    "aria-hidden": "true"
  }, path);
}
window.Icon = Icon;
})();


(function(){
/* ===== researchGraphics.jsx (inlined so the playbook also works when opened directly from the unzipped folder) ===== */
/* ============================================================================
   RESEARCH GRAPHICS — a bespoke conceptual illustration per research area.
   Brand palette, geometric, professional. viewBox 0 0 220 140.
   <ResearchGraphic id="rosenshine" />  →  window.ResearchGraphic
   ============================================================================ */
(function () {
  const G = "#16633b",
    G2 = "#2c9a5f",
    T = "#1f7d86",
    GD = "#d99a14",
    GD2 = "#f4c23d",
    INK = "#13201a",
    DK = "#0c3a23",
    W = "#ffffff";
  const TINT = {
    green: "#e7f1ea",
    teal: "#e2f0f1",
    gold: "#fbf0d6"
  };
  const h = React.createElement;

  // small helpers ----------------------------------------------------------
  const star = (cx, cy, r, fill, key) => {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const ang = -Math.PI / 2 + i * Math.PI / 5;
      const rr = i % 2 ? r * 0.46 : r;
      pts.push((cx + rr * Math.cos(ang)).toFixed(1) + "," + (cy + rr * Math.sin(ang)).toFixed(1));
    }
    return h("polygon", {
      key,
      points: pts.join(" "),
      fill
    });
  };
  const cube = (x, y, s, front, top, side, key) => h("g", {
    key
  }, h("polygon", {
    points: `${x},${y} ${x + s * 0.28},${y - s * 0.28} ${x + s + s * 0.28},${y - s * 0.28} ${x + s},${y}`,
    fill: top
  }), h("polygon", {
    points: `${x + s},${y} ${x + s + s * 0.28},${y - s * 0.28} ${x + s + s * 0.28},${y + s - s * 0.28} ${x + s},${y + s}`,
    fill: side
  }), h("rect", {
    x,
    y,
    width: s,
    height: s,
    rx: 2,
    fill: front
  }));
  const SCENES = {
    /* 1 — Rosenshine: staircase of explicit steps to a goal flag */
    rosenshine: {
      tint: "green",
      art: [h("rect", {
        key: 1,
        x: 16,
        y: 104,
        width: 40,
        height: 24,
        rx: 3,
        fill: T
      }), h("rect", {
        key: 2,
        x: 56,
        y: 86,
        width: 40,
        height: 42,
        rx: 3,
        fill: G2
      }), h("rect", {
        key: 3,
        x: 96,
        y: 66,
        width: 40,
        height: 62,
        rx: 3,
        fill: T
      }), h("rect", {
        key: 4,
        x: 136,
        y: 44,
        width: 40,
        height: 84,
        rx: 3,
        fill: G
      }), h("circle", {
        key: 5,
        cx: 36,
        cy: 94,
        r: 9,
        fill: GD2,
        stroke: W,
        strokeWidth: 2
      }), h("line", {
        key: 6,
        x1: 168,
        y1: 44,
        x2: 168,
        y2: 14,
        stroke: INK,
        strokeWidth: 3,
        strokeLinecap: "round"
      }), h("polygon", {
        key: 7,
        points: "168,16 194,24 168,33",
        fill: GD2
      })]
    },
    /* 2 — Cognitive Load: funnel into a 3-slot working memory */
    clt: {
      tint: "teal",
      art: [h("circle", {
        key: 1,
        cx: 62,
        cy: 14,
        r: 5,
        fill: G2
      }), h("circle", {
        key: 2,
        cx: 92,
        cy: 9,
        r: 5,
        fill: GD2
      }), h("circle", {
        key: 3,
        cx: 122,
        cy: 15,
        r: 5,
        fill: T
      }), h("circle", {
        key: 4,
        cx: 150,
        cy: 10,
        r: 5,
        fill: G2
      }), h("circle", {
        key: 5,
        cx: 106,
        cy: 21,
        r: 5,
        fill: GD
      }), h("polygon", {
        key: 6,
        points: "46,32 174,32 130,64 90,64",
        fill: W,
        stroke: T,
        strokeWidth: 3,
        strokeLinejoin: "round"
      }), h("rect", {
        key: 7,
        x: 98,
        y: 64,
        width: 24,
        height: 12,
        fill: W,
        stroke: T,
        strokeWidth: 3
      }), h("rect", {
        key: 8,
        x: 68,
        y: 86,
        width: 84,
        height: 34,
        rx: 9,
        fill: W,
        stroke: G,
        strokeWidth: 3
      }), h("circle", {
        key: 9,
        cx: 90,
        cy: 103,
        r: 7,
        fill: G
      }), h("circle", {
        key: 10,
        cx: 110,
        cy: 103,
        r: 7,
        fill: T
      }), h("circle", {
        key: 11,
        cx: 130,
        cy: 103,
        r: 7,
        fill: GD2
      })]
    },
    /* 3 — Vygotsky: ZPD ring, learner reaching a more-knowledgeable other */
    vygotsky: {
      tint: "green",
      art: [h("ellipse", {
        key: 1,
        cx: 110,
        cy: 78,
        rx: 74,
        ry: 46,
        fill: "none",
        stroke: GD,
        strokeWidth: 3,
        strokeDasharray: "6 7"
      }), h("g", {
        key: 2,
        stroke: G2,
        strokeWidth: 3,
        strokeLinecap: "round"
      }, h("line", {
        x1: 92,
        y1: 108,
        x2: 122,
        y2: 62
      }), h("line", {
        x1: 104,
        y1: 112,
        x2: 134,
        y2: 66
      }), h("line", {
        x1: 97,
        y1: 100,
        x2: 114,
        y2: 96
      }), h("line", {
        x1: 104,
        y1: 88,
        x2: 121,
        y2: 84
      }), h("line", {
        x1: 111,
        y1: 76,
        x2: 128,
        y2: 72
      })), h("circle", {
        key: 3,
        cx: 78,
        cy: 104,
        r: 11,
        fill: G
      }), h("circle", {
        key: 4,
        cx: 142,
        cy: 56,
        r: 11,
        fill: T
      }), h("circle", {
        key: 5,
        cx: 142,
        cy: 56,
        r: 4,
        fill: GD2
      })]
    },
    /* 4 — Piaget: children actively constructing knowledge from blocks */
    piaget: {
      tint: "gold",
      art: [cube(46, 84, 34, G2, G, DK, "a"), cube(96, 84, 34, T, "#2a8f98", "#0c3d42", "b"), cube(71, 48, 34, GD2, GD, "#9c6c0a", "c"), h("path", {
        key: "arr",
        d: "M150,40 q22,4 16,28",
        fill: "none",
        stroke: INK,
        strokeWidth: 2.5,
        strokeLinecap: "round"
      }), h("polygon", {
        key: "arrh",
        points: "160,66 168,68 166,58",
        fill: INK
      })]
    },
    /* 5 — Teach Like a Champion: champion rosette */
    tlac: {
      tint: "green",
      art: [h("polygon", {
        key: 1,
        points: "96,92 112,92 108,128 100,118 92,128",
        fill: G
      }), h("polygon", {
        key: 2,
        points: "108,92 124,92 128,128 116,120 108,128",
        fill: T
      }), h("g", {
        key: 3,
        stroke: GD,
        strokeWidth: 3,
        strokeLinecap: "round"
      }, h("line", {
        x1: 110,
        y1: 18,
        x2: 110,
        y2: 30
      }), h("line", {
        x1: 150,
        y1: 30,
        x2: 142,
        y2: 40
      }), h("line", {
        x1: 70,
        y1: 30,
        x2: 78,
        y2: 40
      }), h("line", {
        x1: 160,
        y1: 66,
        x2: 148,
        y2: 66
      }), h("line", {
        x1: 60,
        y1: 66,
        x2: 72,
        y2: 66
      })), h("circle", {
        key: 4,
        cx: 110,
        cy: 64,
        r: 34,
        fill: W,
        stroke: GD,
        strokeWidth: 4
      }), h("circle", {
        key: 5,
        cx: 110,
        cy: 64,
        r: 26,
        fill: GD2
      }), star(110, 64, 17, DK, "st")]
    },
    /* 6 — Formative Assessment: gauge + check, adapt loop */
    formative: {
      tint: "teal",
      art: [h("path", {
        key: 1,
        d: "M52,104 A58,58 0 0 1 168,104",
        fill: W,
        stroke: G,
        strokeWidth: 3
      }), h("g", {
        key: 2,
        stroke: T,
        strokeWidth: 3,
        strokeLinecap: "round"
      }, h("line", {
        x1: 60,
        y1: 90,
        x2: 68,
        y2: 86
      }), h("line", {
        x1: 74,
        y1: 66,
        x2: 80,
        y2: 73
      }), h("line", {
        x1: 110,
        y1: 54,
        x2: 110,
        y2: 63
      }), h("line", {
        x1: 146,
        y1: 66,
        x2: 140,
        y2: 73
      }), h("line", {
        x1: 160,
        y1: 90,
        x2: 152,
        y2: 86
      })), h("line", {
        key: 3,
        x1: 110,
        y1: 104,
        x2: 138,
        y2: 70,
        stroke: G,
        strokeWidth: 4,
        strokeLinecap: "round"
      }), h("circle", {
        key: 4,
        cx: 110,
        cy: 104,
        r: 7,
        fill: INK
      }), h("circle", {
        key: 5,
        cx: 170,
        cy: 50,
        r: 16,
        fill: G
      }), h("path", {
        key: 6,
        d: "M163,50 l5,5 9,-10",
        fill: "none",
        stroke: W,
        strokeWidth: 3,
        strokeLinecap: "round",
        strokeLinejoin: "round"
      })]
    },
    /* 7 — Retrieval: forgetting curve with retrieval boosts */
    retrieval: {
      tint: "gold",
      art: [h("line", {
        key: 1,
        x1: 38,
        y1: 22,
        x2: 38,
        y2: 112,
        stroke: INK,
        strokeWidth: 3,
        strokeLinecap: "round"
      }), h("line", {
        key: 2,
        x1: 38,
        y1: 112,
        x2: 194,
        y2: 112,
        stroke: INK,
        strokeWidth: 3,
        strokeLinecap: "round"
      }), h("path", {
        key: 3,
        d: "M44,46 Q66,84 84,86 L84,52 Q108,90 126,90 L126,56 Q152,92 188,96",
        fill: "none",
        stroke: G,
        strokeWidth: 3.5,
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }), h("g", {
        key: 4,
        fill: GD
      }, h("polygon", {
        points: "84,50 78,62 90,62"
      }), h("polygon", {
        points: "126,54 120,66 132,66"
      })), h("circle", {
        key: 5,
        cx: 44,
        cy: 46,
        r: 4,
        fill: G
      })]
    },
    /* 8 — Metacognition: head with a self-monitoring loop */
    metacognition: {
      tint: "green",
      art: [h("path", {
        key: 1,
        d: "M110,28 a42,42 0 1 1 -30,72 l-14,2 6,-16 a42,42 0 0 1 38,-58 z",
        fill: W,
        stroke: G,
        strokeWidth: 3,
        strokeLinejoin: "round"
      }), h("path", {
        key: 2,
        d: "M124,58 a20,20 0 1 1 -20,-16",
        fill: "none",
        stroke: T,
        strokeWidth: 3.5,
        strokeLinecap: "round"
      }), h("polygon", {
        key: 3,
        points: "100,40 116,40 108,30",
        fill: T
      }), h("circle", {
        key: 4,
        cx: 108,
        cy: 70,
        r: 9,
        fill: GD2
      }), h("line", {
        key: 5,
        x1: 108,
        y1: 79,
        x2: 108,
        y2: 86,
        stroke: GD,
        strokeWidth: 3,
        strokeLinecap: "round"
      })]
    },
    /* 9 — Dialogic: two voices in exchange */
    dialogic: {
      tint: "teal",
      art: [h("g", {
        key: 1
      }, h("rect", {
        x: 30,
        y: 34,
        width: 78,
        height: 46,
        rx: 13,
        fill: G
      }), h("polygon", {
        points: "46,80 46,98 64,80",
        fill: G
      }), h("circle", {
        cx: 52,
        cy: 57,
        r: 5,
        fill: W
      }), h("circle", {
        cx: 69,
        cy: 57,
        r: 5,
        fill: W
      }), h("circle", {
        cx: 86,
        cy: 57,
        r: 5,
        fill: W
      })), h("g", {
        key: 2
      }, h("rect", {
        x: 112,
        y: 62,
        width: 78,
        height: 46,
        rx: 13,
        fill: GD2
      }), h("polygon", {
        points: "174,108 174,126 156,108",
        fill: GD2
      }), h("line", {
        x1: 126,
        y1: 80,
        x2: 176,
        y2: 80,
        stroke: DK,
        strokeWidth: 4,
        strokeLinecap: "round"
      }), h("line", {
        x1: 126,
        y1: 92,
        x2: 164,
        y2: 92,
        stroke: DK,
        strokeWidth: 4,
        strokeLinecap: "round"
      })), h("path", {
        key: 3,
        d: "M150,40 q24,6 16,24",
        fill: "none",
        stroke: T,
        strokeWidth: 3,
        strokeLinecap: "round"
      }), h("polygon", {
        key: 4,
        points: "160,62 169,66 169,55",
        fill: T
      })]
    },
    /* 10 — Feedback: where I am → where to go, with an improve-loop */
    feedback: {
      tint: "gold",
      art: [h("path", {
        key: 1,
        d: "M44,98 C80,98 78,52 116,52 C150,52 150,70 176,58",
        fill: "none",
        stroke: G,
        strokeWidth: 3,
        strokeDasharray: "2 8",
        strokeLinecap: "round"
      }), h("circle", {
        key: 2,
        cx: 44,
        cy: 98,
        r: 9,
        fill: GD2,
        stroke: GD,
        strokeWidth: 2
      }), h("circle", {
        key: 3,
        cx: 108,
        cy: 53,
        r: 6,
        fill: T
      }), h("line", {
        key: 4,
        x1: 182,
        y1: 30,
        x2: 182,
        y2: 62,
        stroke: INK,
        strokeWidth: 3,
        strokeLinecap: "round"
      }), h("polygon", {
        key: 5,
        points: "182,30 158,37 182,46",
        fill: G
      }), h("path", {
        key: 6,
        d: "M176,68 q-26,18 -44,2",
        fill: "none",
        stroke: T,
        strokeWidth: 2.5,
        strokeLinecap: "round"
      }), h("polygon", {
        key: 7,
        points: "134,62 130,74 142,72",
        fill: T
      })]
    },
    /* 11 — Kounin: teacher 'withitness' — an aware eye over the whole class */
    behaviour: {
      tint: "green",
      art: [h("path", {
        key: 1,
        d: "M74,38 Q110,14 146,38 Q110,62 74,38 Z",
        fill: W,
        stroke: G,
        strokeWidth: 3,
        strokeLinejoin: "round"
      }), h("circle", {
        key: 2,
        cx: 110,
        cy: 38,
        r: 11,
        fill: T
      }), h("circle", {
        key: 3,
        cx: 110,
        cy: 38,
        r: 4,
        fill: GD2
      }), h("path", {
        key: 4,
        d: "M70,70 Q110,52 150,70",
        fill: "none",
        stroke: T,
        strokeWidth: 2.5,
        strokeLinecap: "round",
        opacity: .6
      }), h("path", {
        key: 5,
        d: "M60,84 Q110,60 160,84",
        fill: "none",
        stroke: T,
        strokeWidth: 2.5,
        strokeLinecap: "round",
        opacity: .35
      }), h("g", {
        key: 6
      }, [64, 90, 116, 142].map((x, i) => h("rect", {
        key: "r1" + i,
        x,
        y: 100,
        width: 22,
        height: 14,
        rx: 3,
        fill: i % 2 ? T : G2
      })), [78, 104, 130].map((x, i) => h("rect", {
        key: "r2" + i,
        x,
        y: 120,
        width: 22,
        height: 14,
        rx: 3,
        fill: i % 2 ? G2 : T
      })))]
    }
  };

  /* Quiet editorial treatment: tinted panel + one line icon from the site's own
     icon language (no bespoke scene art). */
  const RC_ICON = {
    rosenshine: "steps",
    clt: "agree-challenge-build",
    vygotsky: "we-do",
    piaget: "found",
    tlac: "praise",
    formative: "check-circle",
    retrieval: "responsive-teaching",
    metacognition: "brain",
    dialogic: "think-pair-share",
    feedback: "whole-class-feedback",
    behaviour: "eye"
  };
  function ResearchGraphic({
    id,
    className
  }) {
    const s = SCENES[id];
    /* 3.0: one calm panel colour for every research card — gold is reserved for reflection/action surfaces */
    const tint = TINT.green;
    return h("div", {
      className: "rc-illus" + (className ? " " + className : ""),
      style: {
        background: tint
      },
      "aria-hidden": "true"
    }, h(window.Icon, {
      name: RC_ICON[id] || "research",
      size: 52,
      stroke: 1.4
    }));
  }
  window.ResearchGraphic = ResearchGraphic;
})();
})();


(function(){
/* ===== dialogue.jsx — professional dialogue prompts + EEF conversation cycle ===== */
(function () {
  const h = React.createElement;
  const STAGE_C = ["#16633b", "#1f7d86", "#2c9a5f", "#c9941f", "#0c3a23"];

  /* Cycle ring graphic — recreates the five-stage diagram from the EEF's
     'Professional Development Conversation Cycle' tool in our brand palette. */
  function CycleRing({
    size = 280,
    active = -1,
    mini = false
  }) {
    const c = size / 2,
      R = size * (mini ? 0.34 : 0.355);
    const P = deg => {
      const a = deg * Math.PI / 180;
      return [c + R * Math.cos(a), c + R * Math.sin(a)];
    };
    const nodes = [0, 1, 2, 3, 4].map(i => {
      const [x, y] = P(-90 + i * 72);
      return {
        x,
        y,
        i
      };
    });
    if (mini) {
      return h("svg", {
        width: size,
        height: size,
        viewBox: `0 0 ${size} ${size}`,
        className: "dlg-ring",
        "aria-hidden": true
      }, h("circle", {
        cx: c,
        cy: c,
        r: R,
        fill: "none",
        stroke: "var(--line-strong)",
        strokeWidth: 1.5
      }), nodes.map(n => h("circle", {
        key: n.i,
        cx: n.x,
        cy: n.y,
        r: n.i === active ? 5.5 : 3,
        fill: n.i === active ? "var(--gold-400)" : "var(--green-200)",
        stroke: n.i === active ? "var(--green-800)" : "none",
        strokeWidth: 1.5
      })), active >= 0 && h("text", {
        x: c,
        y: c + 5,
        textAnchor: "middle",
        fontSize: 14,
        fontWeight: 800,
        fill: "var(--green-800)",
        fontFamily: "var(--display)"
      }, active + 1));
    }
    const nr = size * 0.093;
    const gap = Math.asin((nr + 6) / R) * 180 / Math.PI;
    const arcs = [0, 1, 2, 3, 4].map(i => {
      const a1 = -90 + i * 72 + gap,
        a2 = -90 + (i + 1) * 72 - gap - 5;
      const [x1, y1] = P(a1),
        [x2, y2] = P(a2);
      return h("path", {
        key: i,
        d: `M ${x1.toFixed(1)} ${y1.toFixed(1)} A ${R} ${R} 0 0 1 ${x2.toFixed(1)} ${y2.toFixed(1)}`,
        fill: "none",
        stroke: "var(--green-200)",
        strokeWidth: 2.5,
        markerEnd: "url(#pdc-arr)"
      });
    });
    return h("svg", {
      width: "100%",
      viewBox: `0 0 ${size} ${size}`,
      className: "pdc-ring",
      role: "img",
      "aria-label": "The five-stage professional development conversation cycle: prepare, build knowledge, develop practice, embed and review, review goals"
    }, h("defs", null, h("marker", {
      id: "pdc-arr",
      viewBox: "0 0 10 10",
      refX: 8,
      refY: 5,
      markerWidth: 7,
      markerHeight: 7,
      orient: "auto-start-reverse"
    }, h("path", {
      d: "M0,0 L10,5 L0,10 z",
      fill: "var(--green-500)"
    }))), arcs, nodes.map(n => h("g", {
      key: n.i
    }, h("circle", {
      cx: n.x,
      cy: n.y,
      r: nr,
      fill: "#fff",
      stroke: STAGE_C[n.i],
      strokeWidth: 3
    }), h("text", {
      x: n.x,
      y: n.y + nr * 0.34,
      textAnchor: "middle",
      fontSize: nr * 0.95,
      fontWeight: 800,
      fill: STAGE_C[n.i],
      fontFamily: "var(--display)"
    }, n.i + 1))), size >= 220 && h("text", {
      x: c,
      y: c - 4,
      textAnchor: "middle",
      fontSize: size * 0.09,
      fontWeight: 800,
      fill: "var(--green-800)",
      fontFamily: "var(--display)"
    }, "5"), size >= 220 && h("text", {
      x: c,
      y: c + size * 0.055,
      textAnchor: "middle",
      fontSize: size * 0.04,
      fontWeight: 700,
      fill: "var(--ink-500)",
      letterSpacing: ".1em"
    }, "CONVERSATIONS"));
  }

  /* Reflection prompts card — one per section of the playbook */
  function DialogueCard({
    sec,
    className,
    compact
  }) {
    const ctx = window.useCtx();
    const D = ctx.content.dialogue;
    if (!D || !D.sections || !D.sections[sec]) return null;
    const s = D.sections[sec];
    const stage = D.cycle[s.stage - 1] || {};
    /* 3.0: on the home page each phase station shows one quiet row rather than the full strip;
       the prompts themselves are unchanged and open on the Research page (and in edit mode). */
    if (compact && !ctx.editMode) return h("div", {
      className: "dlg-row" + (className ? " " + className : "")
    }, h(CycleRing, {
      mini: true,
      active: s.stage - 1,
      size: 36
    }), h("div", {
      className: "dlg-row-txt"
    }, h("span", {
      className: "dlg-kick"
    }, "Professional dialogue \u00b7 for staff and phase meetings"), h("span", {
      className: "dlg-row-stage"
    }, "Stage " + s.stage + " \u2014 " + stage.title, " \u00b7 " + s.questions.length + " conversation prompts")), h("a", {
      className: "dlg-more",
      href: "#/research",
      onClick: e => {
        e.preventDefault();
        ctx.go({ view: "research" });
      }
    }, "See the prompts", h(window.Icon, {
      name: "arrow-right",
      size: 13
    })));
    return h("section", {
      className: "dlg-card" + (className ? " " + className : "")
    }, h("div", {
      className: "dlg-head"
    }, h(CycleRing, {
      mini: true,
      active: s.stage - 1,
      size: 48
    }), h("div", null, h("div", {
      className: "dlg-kick"
    }, "Professional dialogue \u00b7 for staff and phase meetings"), h("div", {
      className: "dlg-stage"
    }, "Conversation cycle · Stage " + s.stage + " — " + stage.title))), h(window.Editable, {
      className: "dlg-lead text-pretty",
      tag: "p",
      value: s.lead,
      path: ["dialogue", "sections", sec, "lead"]
    }), h(window.EList, {
      items: s.questions,
      path: ["dialogue", "sections", sec, "questions"],
      className: "dlg-qs",
      addLabel: "Add question",
      render: (q, i, tools) => h("li", {
        key: i
      }, h("span", {
        className: "dlg-qmark"
      }, "Q" + (i + 1)), h("span", {
        className: "dlg-qtxt"
      }, h(window.Editable, {
        value: q,
        path: ["dialogue", "sections", sec, "questions", i],
        tag: "span"
      }), tools))
    }), h("div", {
      className: "dlg-cite"
    }, h(window.Icon, {
      name: "research",
      size: 14
    }), h("span", null, "Prompts adapted from the ", h("a", {
      href: D.sourceUrl,
      target: "_blank",
      rel: "noopener noreferrer"
    }, D.sourceTitle), " — " + D.sourceOrg), sec !== "research" && h("a", {
      className: "dlg-more no-print",
      href: "#/research",
      onClick: e => {
        e.preventDefault();
        ctx.go({ view: "research" });
      }
    }, "See the full cycle", h(window.Icon, {
      name: "arrow-right",
      size: 13
    }))));
  }

  /* Full cycle panel — shown on the Research page */
  function PDCyclePanel() {
    const ctx = window.useCtx();
    const D = ctx.content.dialogue;
    if (!D) return null;
    return h("section", {
      className: "pdc"
    }, h("div", {
      className: "pdc-head"
    }, h("div", {
      className: "kicker"
    }, "Professional dialogue"), h("h2", {
      className: "text-pretty"
    }, "How we talk about this evidence"), h(window.Editable, {
      className: "pdc-lead text-pretty",
      tag: "p",
      value: D.intro,
      path: ["dialogue", "intro"]
    })), h("div", {
      className: "pdc-grid"
    }, h("figure", {
      className: "pdc-fig"
    }, h(CycleRing, {
      size: 290
    }), h("figcaption", {
      className: "pdc-figcap"
    }, "The five-stage cycle — " + D.sourceTitle + " (" + D.sourceOrg + ")")), h("ol", {
      className: "pdc-stages"
    }, D.cycle.map((st, i) => h("li", {
      key: i
    }, h("span", {
      className: "pdc-n",
      style: {
        background: STAGE_C[i]
      }
    }, i + 1), h("div", null, h("h4", null, st.title), h("p", null, st.points.join(" · "))))))), h(DialogueCard, {
      sec: "research"
    }), h("div", {
      className: "pdc-actions no-print"
    }, h("button", {
      className: "act-btn primary",
      onClick: () => ctx.go({
        view: "plan"
      })
    }, h(window.Icon, {
      name: "edit",
      size: 17
    }), "Open my action plan")), h("p", {
      className: "pdc-cite"
    }, D.sourceNote));
  }
  Object.assign(window, {
    CycleRing,
    DialogueCard,
    PDCyclePanel
  });
})();
})();


(function(){
/* ===== tools.jsx — term focus band, reflection journal, action plan, print view ===== */
(function () {
  const h = React.createElement;
  const {
    useState,
    useRef,
    useEffect
  } = React;
  const PLAN_KEY = "pbpro-plan-v1";
  const STAGE_C = ["#16633b", "#1f7d86", "#2c9a5f", "#c9941f", "#0c3a23"];
  const readJSON = (k, f) => {
    try {
      return JSON.parse(localStorage.getItem(k)) || f;
    } catch (e) {
      return f;
    }
  };
  const writeJSON = (k, v) => {
    try {
      localStorage.setItem(k, JSON.stringify(v));
    } catch (e) {}
  };
  const esc = s => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/\n/g, "<br>");

  /* --- Reflection journal (strategy page) --- */
  function ReflectionJournal({
    id
  }) {
    const ctx = window.useCtx();
    const [saved, setSaved] = useState(false);
    const ref = useRef(null);
    const notes = ctx.notes || {};
    const save = () => {
      const t = ref.current.innerText.replace(/\u00a0/g, " ").trim();
      if (t === (notes[id] || "")) return;
      ctx.setNote(id, t);
      setSaved(true);
      window.pbAnnounce && window.pbAnnounce("Reflection saved on this device");
      setTimeout(() => setSaved(false), 1500);
    };
    return h("div", {
      className: "journal no-print"
    }, h("div", {
      className: "jr-head"
    }, h("span", {
      className: "jr-ic"
    }, h(window.Icon, {
      name: "edit",
      size: 16
    })), h("div", null, h("h2", {
      className: "jr-title",
      id: "jr-title-" + id
    }, "My reflection \u2014 what impact did I see?"), h("p", {
      id: "jr-help-" + id
    }, "A line or two of classroom evidence. Saved on this device only \u2014 it appears in your action plan, ready for your PD conversation.")), saved && h("span", {
      className: "jr-saved"
    }, h(window.Icon, {
      name: "check",
      size: 13
    }), " Saved")), h("div", {
      className: "jr-box",
      ref,
      role: "textbox",
      "aria-multiline": "true",
      "aria-labelledby": "jr-title-" + id,
      "aria-describedby": "jr-help-" + id,
      tabIndex: 0,
      contentEditable: true,
      suppressContentEditableWarning: true,
      "data-ph": "e.g. More children answered first time this week \u2014 including two of my quieter children\u2026",
      onBlur: save,
      dangerouslySetInnerHTML: {
        __html: esc(notes[id] || "")
      }
    }));
  }

  /* --- Fillable field --- */
  let planFieldSeq = 0;
  function PlanField({
    label,
    value,
    onSave,
    small
  }) {
    const ref = useRef(null);
    const fid = useRef("apf-" + ++planFieldSeq).current;
    return h("div", {
      className: "ap-field" + (small ? " small" : "")
    }, h("label", {
      id: fid + "-l",
      htmlFor: fid
    }, label), h("div", {
      className: "ap-box",
      id: fid,
      ref,
      role: "textbox",
      "aria-multiline": small ? "false" : "true",
      "aria-labelledby": fid + "-l",
      tabIndex: 0,
      contentEditable: true,
      suppressContentEditableWarning: true,
      onBlur: () => onSave(ref.current.innerText.replace(/\u00a0/g, " ").trim()),
      dangerouslySetInnerHTML: {
        __html: esc(value)
      }
    }));
  }
  const PLAN_ROWS = [{
    id: "r1",
    stages: [1],
    title: "Prepare, Reflect and Plan",
    fields: [["date", "Date"], ["focus", "Agreed focus"], ["short", "Short term goal"], ["long", "Long term goal"]]
  }, {
    id: "r2",
    stages: [2],
    title: "Build Knowledge and Motivate",
    fields: [["date", "Date"], ["impact", "Impact on children"], ["evidence", "What does the evidence tell us?"], ["bets", "Identified as 'best bets'"]]
  }, {
    id: "r3",
    stages: [3, 4],
    title: "Develop and embed practice",
    fields: [["date", "Date"], ["develop", "Support for developing practice"], ["embed", "Support for embedding practice"], ["context", "Context for practice"]]
  }, {
    id: "r4",
    stages: [5],
    title: "Agree new goals",
    fields: [["date", "Date"], ["successes", "Successes"], ["shortRev", "Review short term goals"], ["longRev", "Review long term goals"]]
  }];

  /* --- Personal action plan (fillable + printable) --- */
  function ActionPlanView() {
    const ctx = window.useCtx();
    const C = ctx.content,
      D = C.dialogue || {};
    const [plan, setPlanState] = useState(() => {
      const p = readJSON(PLAN_KEY, {}) || {};
      /* 3.0: tolerate legacy or partial saved plans */
      return {
        name: typeof p.name === "string" ? p.name : "",
        role: typeof p.role === "string" ? p.role : "",
        rows: p.rows && typeof p.rows === "object" ? p.rows : {},
        evidence: p.evidence
      };
    });
    useEffect(() => {
      window.scrollTo(0, 0);
    }, []);
    const commit = n => {
      setPlanState(n);
      writeJSON(PLAN_KEY, n);
    };
    const saveTop = k => v => commit({
      ...plan,
      [k]: v
    });
    const saveField = (row, f) => v => commit({
      ...plan,
      rows: {
        ...plan.rows,
        [row]: {
          ...(plan.rows[row] || {}),
          [f]: v
        }
      }
    });
    const reset = () => {
      if (confirm("Start a new action plan? Your current plan on this device will be cleared.")) commit({
        name: "",
        role: "",
        rows: {}
      });
    };
    const notes = ctx.notes || {};
    const evid = C.strategies.filter(s => !s.hidden && (ctx.tried[s.id] || notes[s.id]));
    const emailPlan = () => {
      const L = ["Professional Development Action Plan \u2014 " + C.meta.school];
      if (plan.name) L.push("Name: " + plan.name + (plan.role ? " (" + plan.role + ")" : ""));
      PLAN_ROWS.forEach(r => {
        const d = plan.rows[r.id] || {};
        if (r.fields.some(([k]) => d[k])) {
          L.push("", r.title.toUpperCase());
          r.fields.forEach(([k, lab]) => {
            if (d[k]) L.push(lab + ": " + d[k]);
          });
        }
      });
      if (evid.length) {
        L.push("", "CLASSROOM EVIDENCE");
        evid.forEach(s => L.push("\u2022 " + s.title + (notes[s.id] ? " \u2014 " + notes[s.id] : " (tried)")));
      }
      L.push("", "For the designed version: open " + location.href + " and choose Print / PDF, then attach the saved PDF to this email.");
      location.href = "mailto:?subject=" + encodeURIComponent("PD action plan \u2014 " + (plan.name || C.meta.school)) + "&body=" + encodeURIComponent(L.join("\n"));
    };
    return h("div", {
      className: "page view-enter ap-page",
      style: window.phaseVars("i-do")
    }, h("div", {
      className: "qr-toolbar no-print"
    }, h("a", {
      className: "dt-back",
      href: "#/",
      onClick: e => {
        e.preventDefault();
        ctx.go({ view: "home" });
      }
    }, h(window.Icon, {
      name: "arrow-left",
      size: 16
    }), "Back to journey"), h("div", {
      className: "qr-share"
    }, h("button", {
      className: "act-btn",
      onClick: emailPlan,
      title: "Opens an email with your plan as text \u2014 attach the saved PDF for the designed version"
    }, h(window.Icon, {
      name: "mail",
      size: 18
    }), "Email my plan"), h("button", {
      className: "act-btn primary",
      onClick: () => window.print()
    }, h(window.Icon, {
      name: "print",
      size: 18
    }), "Print / PDF"))), h("p", {
      className: "pb-hint no-print"
    }, "To share as a PDF: press Print / PDF, choose \u2018Save as PDF\u2019 as the destination, then attach the saved file to an email.", h("span", { className: "hint-more" }, " \u2018Email my plan\u2019 drafts the email for you with your plan as text.")), h("p", {
      className: "ap-coach no-print"
    }, "Working with a coaching partner this half term? ", h("a", {
      href: "#/coaching",
      onClick: e => { e.preventDefault(); ctx.go({ view: "coaching" }); }
    }, (C.coaching && C.coaching.title) || "Instructional Coaching"), " sets out the visits and the conversation. This plan is for your own goals."), h("div", {
      className: "print-only print-header"
    }, h("div", {
      className: "ph-left"
    }, h("img", {
      src: C.meta.logo || "icons/shield.png",
      alt: ""
    }), h("div", null, h("div", {
      className: "ph-school"
    }, C.meta.school), h("div", {
      className: "ph-motto"
    }, C.meta.motto))), h("div", {
      className: "ph-right"
    }, h("div", {
      className: "ph-doc"
    }, "Professional Development Action Plan"), h("div", {
      className: "ph-meta"
    }, C.meta.title), h("div", {
      className: "ph-date"
    }, "Version " + C.meta.version + " \u00b7 Updated " + C.meta.updated))), h("div", {
      className: "page-head ap-head"
    }, h("div", null, h("div", {
      className: "kicker"
    }, "Professional development"), h("h1", {
      className: "text-pretty"
    }, "My action plan"), h("p", {
      className: "ph-lead text-pretty"
    }, "This plan supports professional development conversations between individuals \u2014 peer to peer, or leader to educator. The time between conversations is flexible, as long as momentum and impact are maintained. ", h("span", {
      className: "no-print"
    }, "Everything you type saves automatically on this device."))), window.CycleRing && h("div", {
      className: "ap-ring"
    }, h(window.CycleRing, {
      size: 160
    }))), h("div", {
      className: "ap-who"
    }, h(PlanField, {
      label: "Name",
      value: plan.name,
      onSave: saveTop("name"),
      small: true
    }), h(PlanField, {
      label: "Role",
      value: plan.role,
      onSave: saveTop("role"),
      small: true
    })), PLAN_ROWS.map(row => h("section", {
      key: row.id,
      className: "ap-row"
    }, h("div", {
      className: "ap-row-h"
    }, h("span", {
      className: "ap-badges"
    }, row.stages.map(n => h("span", {
      key: n,
      className: "ap-n",
      style: {
        background: STAGE_C[n - 1]
      }
    }, n))), h("h3", null, row.title), row.stages.length > 1 && D.cycle && h("span", {
      className: "ap-row-sub"
    }, row.stages.map(n => (D.cycle[n - 1] || {}).title).join(" \u00b7 "))), h("div", {
      className: "ap-grid"
    }, row.fields.map(([f, label]) => h(PlanField, {
      key: f,
      label,
      value: (plan.rows[row.id] || {})[f] || "",
      onSave: saveField(row.id, f),
      small: f === "date"
    }))))), evid.length === 0 && h("section", {
      className: "ap-evid ap-evid-empty no-print"
    }, h("h3", null, h(window.Icon, {
      name: "check-circle",
      size: 18
    }), "My classroom evidence"), h("p", {
      className: "ap-evid-lead"
    }, "Mark a strategy as tried, or add a reflection on its page, and it appears here.")), evid.length > 0 && h("section", {
      className: "ap-evid"
    }, h("h3", null, h(window.Icon, {
      name: "check-circle",
      size: 18
    }), "My classroom evidence"), h("p", {
      className: "ap-evid-lead"
    }, "Strategies you've tried, with your reflections \u2014 ready to bring to the conversation."), h("ul", null, evid.map(s => h("li", {
      key: s.id
    }, h("b", null, s.title), notes[s.id] ? h("span", null, " \u2014 " + notes[s.id]) : h("em", null, " \u2014 tried; add a reflection on the strategy page."))))), D.sourceNote && h("p", {
      className: "ap-reset no-print"
    }, h("button", {
      className: "ap-reset-btn",
      onClick: reset
    }, "Start a new plan"), " This clears every box on this page."), h("p", {
      className: "ap-cite"
    }, "Template adapted from the ", h("a", {
      href: D.sourceUrl,
      target: "_blank",
      rel: "noopener noreferrer"
    }, D.sourceTitle), " action plan \u2014 " + D.sourceOrg + "."));
  }

  /* --- Whole-playbook print view --- */
  function PrintView() {
    const ctx = window.useCtx();
    const C = ctx.content,
      D = C.dialogue;
    useEffect(() => {
      window.scrollTo(0, 0);
    }, []);
    const stratsOf = pid => C.strategies.filter(s => s.phase === pid && !s.hidden);
    return h("div", {
      className: "pb-book view-enter",
      style: window.phaseVars("i-do")
    }, h("div", {
      className: "qr-toolbar no-print"
    }, h("a", {
      className: "dt-back",
      href: "#/",
      onClick: e => {
        e.preventDefault();
        ctx.go({ view: "home" });
      }
    }, h(window.Icon, {
      name: "arrow-left",
      size: 16
    }), "Back to journey"), h("button", {
      className: "act-btn primary",
      onClick: () => window.print()
    }, h(window.Icon, {
      name: "print",
      size: 18
    }), "Print / Save as PDF")), h("p", {
      className: "pb-hint no-print"
    }, "This view lays the whole playbook out for print \u2014 cover, ethos, foundations, research and every strategy card. In the print dialog choose 'Save as PDF', then attach the saved file to an email to share it with governors or colleagues."), h("section", {
      className: "pb-cover"
    }, h("img", {
      className: "pb-logo",
      src: C.meta.logo || "icons/shield.png",
      alt: ""
    }), h("div", {
      className: "pb-school"
    }, C.meta.school), h("div", {
      className: "pb-motto"
    }, C.meta.motto), h("h1", null, C.meta.title), h("p", {
      className: "pb-intro text-pretty"
    }, C.meta.intro), h("div", {
      className: "pb-meta"
    }, "Version " + (C.meta.version || 1) + " \u00b7 Updated " + C.meta.updated)), h("section", {
      className: "pb-toc"
    }, h("h2", null, "Contents"), h("ol", {
      className: "pb-toc-list"
    }, C.ethos && h("li", null, h("span", {
      className: "pb-toc-k"
    }, C.ethos.kicker || "Prologue"), h("span", null, C.ethos.title)), h("li", null, h("span", {
      className: "pb-toc-k"
    }, C.preconditions.chapter), h("span", null, C.preconditions.title)), h("li", null, h("span", {
      className: "pb-toc-k"
    }, "Evidence base"), h("span", null, "Research-informed practice")), D && h("li", null, h("span", {
      className: "pb-toc-k"
    }, "Professional dialogue"), h("span", null, "The professional development conversation cycle")), C.phases.map(p => h("li", {
      key: p.id
    }, h("span", {
      className: "pb-toc-k"
    }, p.chapter), h("span", null, p.label + " \u2014 " + p.name), h("ol", {
      className: "pb-toc-sub"
    }, stratsOf(p.id).map(s => h("li", {
      key: s.id
    }, s.title))))))), C.ethos && h("section", {
      className: "pb-sec pb-sec-first"
    }, h("div", {
      className: "kicker"
    }, C.ethos.kicker || "Prologue"), h("h2", null, C.ethos.title), h("p", {
      className: "pb-lead"
    }, C.ethos.lead), h("p", {
      className: "pb-ctx"
    }, C.ethos.context), h("ul", {
      className: "pb-list"
    }, (C.ethos.points || []).map((p, i) => h("li", {
      key: i
    }, p)))), h("section", {
      className: "pb-sec"
    }, h("div", {
      className: "kicker"
    }, C.preconditions.chapter + " \u00b7 Foundations"), h("h2", null, C.preconditions.title), h("p", {
      className: "pb-lead"
    }, C.preconditions.lead), C.preconditions.groups.map((g, i) => h("div", {
      key: g.id,
      className: "pb-group"
    }, h("h3", null, i + 1 + ". " + g.title), h("ul", {
      className: "pb-list"
    }, g.items.map((it, j) => h("li", {
      key: j
    }, it)))))), h("section", {
      className: "pb-sec"
    }, h("div", {
      className: "kicker"
    }, "Evidence base"), h("h2", null, "Research-informed practice"), h("p", {
      className: "pb-lead"
    }, C.researchIntro), C.research.map(r => h("div", {
      key: r.id,
      className: "pb-research"
    }, h("h3", null, r.name), h("div", {
      className: "pb-who"
    }, r.who), h("p", null, r.text)))), D && h("section", {
      className: "pb-sec"
    }, h("div", {
      className: "kicker"
    }, "Professional dialogue"), h("h2", null, "The professional development conversation cycle"), h("p", {
      className: "pb-lead"
    }, D.intro), h("ol", {
      className: "pb-cycle"
    }, D.cycle.map((st, i) => h("li", {
      key: i
    }, h("b", null, i + 1 + ". " + st.title), " \u2014 " + st.points.join("; ") + "."))), h("p", {
      className: "pb-cite"
    }, D.sourceNote)), C.phases.map(p => h(React.Fragment, {
      key: p.id
    }, h("section", {
      className: "pb-phase",
      style: window.phaseVars(p.id)
    }, h("div", {
      className: "kicker"
    }, p.chapter), h("h2", null, p.label + " \u2014 " + p.name), h("p", {
      className: "pb-lead"
    }, p.lead || p.tagline), h("h3", {
      className: "pb-ch-sub"
    }, "Strategies in this chapter"), h("ol", {
      className: "pb-ch-list"
    }, stratsOf(p.id).map(s => h("li", {
      key: s.id
    }, h("b", null, s.title), h("span", null, " \u2014 " + s.summary))))), stratsOf(p.id).map(s => h("div", {
      key: s.id,
      className: "pb-cardwrap",
      style: window.phaseVars(s.phase)
    }, h(window.QRCard, {
      s
    }))))), h("footer", {
      className: "pb-foot"
    }, C.meta.school + " \u00b7 " + C.meta.title + " \u00b7 v" + (C.meta.version || 1) + ", " + C.meta.updated));
  }
  Object.assign(window, {
    ReflectionJournal,
    ActionPlanView,
    PrintView
  });
})();
})();


(function(){
/* ===== media.jsx — classroom video clips + five-picture reel (research page) ===== */
(function () {
  const h = React.createElement;
  const {
    useState,
    useRef,
    useEffect
  } = React;
  function VideoCard({
    it,
    idx
  }) {
    const ctx = window.useCtx();
    const ref = useRef(null);
    const [on, setOn] = useState(false);
    const P = ["researchMedia", "videos", idx];
    const toggle = () => {
      const v = ref.current;
      if (!v) return;
      if (v.paused) {
        v.play();
        setOn(true);
      } else {
        v.pause();
        setOn(false);
      }
    };
    return h("figure", {
      className: "vc"
    }, it.src ? h("div", {
      className: "vc-frame"
    }, h("video", {
      ref,
      src: it.src,
      poster: it.poster || undefined,
      muted: true,
      loop: true,
      playsInline: true,
      preload: "metadata",
      onClick: toggle,
      onEnded: () => setOn(false)
    }), h("button", {
      className: "vc-play" + (on ? " on" : ""),
      onClick: toggle,
      "aria-label": on ? "Pause clip" : "Play clip"
    }, on ? h("span", {
      className: "vc-pause"
    }) : h("span", {
      className: "vc-tri"
    })), h("span", {
      className: "vc-len"
    }, "0:10")) : h("div", {
      className: "vc-frame vc-ph"
    }, h(window.Icon, {
      name: "image",
      size: 26
    }), h("span", null, "Clip coming soon"), ctx.editMode && h("em", null, "Drop the video file into assets/videos/ then paste its path below.")), ctx.editMode && h("input", {
      className: "vc-src",
      value: it.src || "",
      spellCheck: false,
      placeholder: "assets/videos/clip.mp4",
      onChange: e => ctx.edit([...P, "src"], e.target.value)
    }), h("figcaption", null, h("span", {
      className: "vc-note"
    }, h(window.Editable, {
      value: it.note,
      path: [...P, "note"],
      tag: "span"
    })), h("span", {
      className: "vc-t"
    }, h(window.Editable, {
      value: it.title,
      path: [...P, "title"],
      tag: "span"
    }))));
  }
  function PhotoReel() {
    const ctx = window.useCtx();
    const slides = ctx.content.researchMedia.reel;
    const [i, setI] = useState(0);
    const [playing, setPlaying] = useState(true);
    const any = slides.some(s => s.src);
    useEffect(() => {
      if (!playing || ctx.editMode) return;
      const t = setTimeout(() => setI(v => (v + 1) % slides.length), 4000);
      return () => clearTimeout(t);
    }, [i, playing, slides.length, ctx.editMode]);
    const go = d => setI(v => (v + d + slides.length) % slides.length);
    const s = slides[i];
    return h("div", {
      className: "reel"
    }, h("div", {
      className: "reel-bars"
    }, slides.map((_, k) => h("span", {
      key: k,
      className: "rb" + (k < i ? " done" : k === i ? " act" : ""),
      onClick: () => setI(k)
    }, k === i && playing && !ctx.editMode ? h("i", {
      key: "a" + i,
      className: "rb-fill"
    }) : null))), h("div", {
      className: "reel-frame"
    }, s.src || ctx.editMode ? h(window.PhotoSlot, {
      key: "s" + i,
      src: s.src,
      alt: s.caption || "",
      path: ["researchMedia", "reel", i, "src"],
      label: "Add picture " + (i + 1) + " of " + slides.length
    }) : h("div", {
      className: "reel-ph"
    }, h(window.Icon, {
      name: "image",
      size: 26
    }), h("span", null, "Picture " + (i + 1) + " coming soon")), h("div", {
      className: "reel-cap"
    }, h("span", {
      className: "reel-n"
    }, i + 1 + " / " + slides.length), h("span", {
      className: "reel-c"
    }, h(window.Editable, {
      value: s.caption,
      path: ["researchMedia", "reel", i, "caption"],
      tag: "span"
    }))), h("button", {
      className: "reel-z prev",
      "aria-label": "Previous picture",
      onClick: () => go(-1)
    }), h("button", {
      className: "reel-z next",
      "aria-label": "Next picture",
      onClick: () => go(1)
    })), h("div", {
      className: "reel-ctrl"
    }, h("button", {
      className: "reel-pp",
      onClick: () => setPlaying(p => !p)
    }, playing ? "Pause" : "Play"), !any && h("span", {
      className: "reel-hint"
    }, "Drop five pictures onto the frame in Edit mode.")));
  }
  function ResearchMedia() {
    const ctx = window.useCtx();
    const M = ctx.content.researchMedia;
    if (!M) return null;
    /* 3.0: show each media block to readers only once it holds real media;
       in edit mode both blocks always appear so clips and pictures can be added. */
    const hasVideos = (M.videos || []).some(v => v && v.src);
    const hasReel = (M.reel || []).some(s => s && s.src);
    if (!ctx.editMode && !hasVideos && !hasReel) return null;
    return h("section", {
      className: "rm"
    }, (ctx.editMode || hasVideos) && h("div", {
      className: "rm-head"
    }, h("div", {
      className: "kicker"
    }, "In motion"), h("h2", {
      className: "text-pretty"
    }, h(window.Editable, {
      value: M.videosTitle,
      path: ["researchMedia", "videosTitle"],
      tag: "span"
    })), h(window.Editable, {
      className: "rm-lead text-pretty",
      tag: "p",
      value: M.videosLead,
      path: ["researchMedia", "videosLead"]
    })), (ctx.editMode || hasVideos) && h("div", {
      className: "vc-row"
    }, M.videos.map((it, idx) => h(VideoCard, {
      key: idx,
      it,
      idx
    }))), (ctx.editMode || hasReel) && h("div", {
      className: "rm-reel-row"
    }, h("div", {
      className: "rm-reel-side"
    }, h("div", {
      className: "kicker"
    }, "Picture reel"), h("h2", {
      className: "text-pretty"
    }, h(window.Editable, {
      value: M.reelTitle,
      path: ["researchMedia", "reelTitle"],
      tag: "span"
    })), h(window.Editable, {
      className: "rm-lead text-pretty",
      tag: "p",
      value: M.reelLead,
      path: ["researchMedia", "reelLead"]
    })), h(PhotoReel, null)));
  }
  Object.assign(window, {
    ResearchMedia
  });
})();
})();


(function(){
/* ===== components.jsx (inlined so the playbook also works when opened directly from the unzipped folder) ===== */
/* ============================================================================
   SHARED COMPONENTS + helpers  → window
   ============================================================================ */
const {
  useState,
  useRef,
  useEffect,
  useContext,
  useMemo
} = React;

/* phase accent theming ----------------------------------------------------- */
const PHASE_THEME = {
  "i-do": {
    "--accent": "var(--i-do)",
    "--accent-soft": "var(--i-do-soft)",
    "--accent-ink": "var(--i-do-ink)",
    "--accent-sh": "rgba(22,99,59,.32)",
    "--accent-200": "var(--green-200)"
  },
  "we-do": {
    "--accent": "var(--we-do)",
    "--accent-soft": "var(--we-do-soft)",
    "--accent-ink": "var(--we-do-ink)",
    "--accent-sh": "rgba(31,125,134,.32)",
    "--accent-200": "var(--we-do-200,#bfe2e5)"
  },
  "you-do": {
    "--accent": "var(--you-do)",
    "--accent-soft": "var(--you-do-soft)",
    "--accent-ink": "var(--you-do-ink)",
    "--accent-sh": "rgba(201,148,31,.32)",
    "--accent-200": "var(--gold-200)"
  },
  "found": {
    "--accent": "var(--found)",
    "--accent-soft": "var(--found-soft)",
    "--accent-ink": "var(--found-ink)",
    "--accent-sh": "rgba(90,106,95,.3)",
    "--accent-200": "#cfd6cf"
  }
};
const phaseVars = p => PHASE_THEME[p] || PHASE_THEME["i-do"];
window.phaseVars = phaseVars;
window.PHASE_THEME = PHASE_THEME;
const useCtx = () => useContext(window.PBContext);
window.useCtx = useCtx;

/* ---- Editable inline text ------------------------------------------------ */
function Editable({
  value,
  path,
  tag = "span",
  className = "",
  style
}) {
  const ctx = useCtx();
  const ref = useRef(null);
  if (!ctx.editMode) {
    return React.createElement(tag, {
      className,
      style
    }, value);
  }
  return React.createElement(tag, {
    ref,
    className: className + " editable",
    style,
    contentEditable: true,
    suppressContentEditableWarning: true,
    spellCheck: false,
    /* Enter finishes the edit. A browser would otherwise start a new line inside the text, and the
       two lines were then saved run together with no space between them. */
    onKeyDown: e => {
      if (e.key === "Enter" && !e.isComposing) {
        e.preventDefault();
        e.target.blur();
      }
    },
    /* pasted text goes in as plain text on one line */
    onPaste: e => {
      const t = (e.clipboardData && e.clipboardData.getData("text/plain")) || "";
      e.preventDefault();
      document.execCommand("insertText", false, t.replace(/\s*[\r\n]+\s*/g, " "));
    },
    onBlur: e => {
      /* innerText keeps line breaks that textContent drops; each becomes one space */
      const raw = typeof e.target.innerText === "string" ? e.target.innerText : e.target.textContent;
      const t = raw.replace(/\s*[\r\n]+\s*/g, " ").replace(/\u00a0/g, " ").replace(/ {2,}/g, " ").trim();
      if (t !== value) ctx.edit(path, t);
    },
    dangerouslySetInnerHTML: {
      __html: escapeHtml(value)
    }
  });
}
function escapeHtml(s) {
  return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
window.Editable = Editable;

/* ---- Editable list ------------------------------------------------------- */
function EList({
  items,
  path,
  className = "",
  render,
  ordered = false,
  addLabel = "Add item"
}) {
  const ctx = useCtx();
  const Tag = ordered ? "ol" : "ul";
  return React.createElement(React.Fragment, null, React.createElement(Tag, {
    className
  }, (items || []).map((it, i) => render(it, i, ctx.editMode && React.createElement("span", {
    className: "edit-li-tools",
    contentEditable: false
  }, React.createElement("button", {
    className: "eli-btn",
    title: "Remove",
    onMouseDown: e => {
      e.preventDefault();
      /* text still being typed in another item is saved first, so removing this one does not lose it */
      const a = document.activeElement;
      if (a && a.isContentEditable) a.blur();
      ctx.listOp(path, "remove", i);
    }
  }, React.createElement(Icon, {
    name: "close",
    size: 13
  })))))), ctx.editMode && React.createElement("button", {
    className: "eli-add",
    onClick: () => ctx.listOp(path, "add")
  }, React.createElement(Icon, {
    name: "plus-circle",
    size: 16
  }), addLabel));
}
window.EList = EList;

/* ---- Progress ring ------------------------------------------------------- */
function ProgressRing({
  value,
  total,
  size = 42
}) {
  const pct = total ? value / total : 0;
  const r = (size - 7) / 2,
    c = 2 * Math.PI * r;
  return React.createElement("div", {
    className: "ring",
    style: {
      width: size,
      height: size
    }
  }, React.createElement("svg", {
    width: size,
    height: size
  }, React.createElement("circle", {
    cx: size / 2,
    cy: size / 2,
    r,
    fill: "none",
    stroke: "var(--green-100)",
    strokeWidth: 4.5
  }), React.createElement("circle", {
    cx: size / 2,
    cy: size / 2,
    r,
    fill: "none",
    stroke: "var(--green-600)",
    strokeWidth: 4.5,
    strokeLinecap: "round",
    strokeDasharray: c,
    strokeDashoffset: c * (1 - pct),
    style: {
      transition: "stroke-dashoffset .5s ease"
    }
  })), React.createElement("div", {
    className: "ring-num"
  }, value));
}
window.ProgressRing = ProgressRing;

/* ---- Logo ---------------------------------------------------------------- */
function Logo({
  className
}) {
  const ctx = useCtx();
  const m = ctx.content.meta;
  /* the crest is shown at 24 to 36px on screen: use the small file unless the school has set its own logo */
  const src = !m.logo || m.logo === "icons/shield.png" ? "icons/shield-sm.png" : m.logo;
  return React.createElement("img", {
    src,
    alt: (m.school || "School") + " logo",
    className
  });
}
window.Logo = Logo;

/* ---- Site sections, shared by the menu and the footer ----------------------- */
function pbNavLinks(C) {
  return [["The learning journey", { view: "home" }, "#/"],
    ["Why this matters", { view: "ethos" }, "#/ethos"],
    ["Preconditions of learning", { view: "foundations" }, "#/foundations"],
    ["Research evidence", { view: "research" }, "#/research"],
    [(C.coaching && C.coaching.title) || "Instructional Coaching with the playbook", { view: "coaching" }, "#/coaching"],
    [(C.classroom && C.classroom.title) || "What’s happening in my class?", { view: "classroom" }, "#/classroom"],
    [(C.writing && C.writing.title) || "Improving Writing", { view: "writing" }, "#/writing"],
    ["Playbook flipbook", { view: "flipbook" }, "#/flipbook"],
    ["My action plan", { view: "plan" }, "#/plan"]];
}
window.pbNavLinks = pbNavLinks;
/* which menu entry the current page belongs to (a strategy page belongs to the learning journey) */
function pbNavSection(route) {
  const v = route && route.view;
  if (v === "coachvisit" || v === "coachcards") return "coaching";
  if (["strategy", "card", "cards", "home"].indexOf(v) >= 0 || !v) return "home";
  return v;
}

/* ---- Playbook flipbook (#/flipbook): the page-turning book, its PDF and a link to share -------
   The book itself is built by flipbook/flipbook.js, which is loaded only when this page opens,
   with its styles and the page-turning engine (vendor/page-flip.js). The same book is at
   /flipbook/ for people without access to the playbook, and as downloads/playbook-flipbook.pdf. */
function pbLoadOnce(tag, attrs) {
  const key = attrs.src || attrs.href;
  window.__pbLoaded = window.__pbLoaded || {};
  if (window.__pbLoaded[key]) return window.__pbLoaded[key];
  window.__pbLoaded[key] = new Promise((res, rej) => {
    const e = document.createElement(tag);
    Object.keys(attrs).forEach(k => e.setAttribute(k, attrs[k]));
    e.onload = () => res();
    e.onerror = () => { delete window.__pbLoaded[key]; rej(new Error(key)); };
    document.head.appendChild(e);
  });
  return window.__pbLoaded[key];
}
function FlipbookView() {
  const h = React.createElement, Icon = window.Icon;
  const ref = React.useRef(null);
  const [failed, setFailed] = React.useState(false);
  const [copied, setCopied] = React.useState("");
  const shareUrl = location.origin + "/flipbook/";
  React.useEffect(() => { window.scrollTo(0, 0); }, []);
  React.useEffect(() => {
    let destroy = null, gone = false;
    Promise.all([
      pbLoadOnce("link", { rel: "stylesheet", href: "flipbook/flipbook.css" }),
      pbLoadOnce("script", { src: "vendor/page-flip.js" }).then(() => pbLoadOnce("script", { src: "flipbook/flipbook.js" }))
    ]).then(() => {
      if (gone || !ref.current) return;
      return window.PBFlipbook.mount(ref.current, {}).then(d => { if (gone) d(); else destroy = d; });
    }).catch(() => { if (!gone) setFailed(true); });
    return () => { gone = true; if (destroy) destroy(); };
  }, []);
  const copy = () => {
    const done = ok => { setCopied(ok ? "Link copied" : "Copy the link: " + shareUrl); setTimeout(() => setCopied(""), 4000); };
    try { navigator.clipboard.writeText(shareUrl).then(() => done(true), () => done(false)); } catch (e) { done(false); }
  };
  const mail = "mailto:?subject=" + encodeURIComponent("Our Teaching & Learning Playbook") + "&body=" +
    encodeURIComponent("Page through our Teaching & Learning Playbook as a flipbook: " + shareUrl + "\n\nThe PDF version is attached, or download it here: " + location.origin + "/downloads/playbook-flipbook.pdf");
  return h("div", { className: "page view-enter flip-page" },
    h("div", { className: "page-head" },
      h("div", { className: "kicker" }, "Share the playbook"),
      h("h1", { className: "text-pretty" }, "Playbook flipbook"),
      h("p", { className: "ph-lead text-pretty" }, "The playbook as a 20-page book to page through on any screen. Download the PDF to attach to an email, or send the link: it opens without signing in.")),
    h("div", { className: "flip-actions no-print" },
      h("a", { className: "act-btn primary", href: "downloads/playbook-flipbook.pdf", download: "" }, h(Icon, { name: "download", size: 18 }), "Download PDF (1.5 MB)"),
      h("a", { className: "act-btn", href: mail }, h(Icon, { name: "mail", size: 18 }), "Email the link"),
      h("button", { type: "button", className: "act-btn", onClick: copy }, h(Icon, { name: "list", size: 18 }), "Copy link"),
      h("a", { className: "act-btn", href: "flipbook/", target: "_blank", rel: "noopener" }, h(Icon, { name: "book", size: 18 }), "Open on its own page"),
      h("span", { className: "flip-copied", role: "status" }, copied)),
    failed ? h("p", { className: "flip-fail" }, "The flipbook could not load. Check your connection and refresh the page, or download the PDF.")
      : h("div", { className: "flip-host", ref }));
}
window.FlipbookView = FlipbookView;

/* ---- Appearance: follow the device, or always light, or always dark ------- */
const THEME_KEY = "pbpro-theme-v1";
window.pbThemePref = function () {
  try {
    const v = localStorage.getItem(THEME_KEY);
    return v === "light" || v === "dark" ? v : "auto";
  } catch (e) {
    return "auto";
  }
};
window.pbSetThemePref = function (v) {
  try {
    if (v === "auto") localStorage.removeItem(THEME_KEY);else localStorage.setItem(THEME_KEY, v);
  } catch (e) {}
  window.dispatchEvent(new Event("pb-theme"));
};

/* ---- Menu: every section of the playbook, one tap away on any screen ------- */
function NavMenu({
  onClose,
  openerRef
}) {
  const ctx = useCtx();
  const C = ctx.content;
  const panelRef = React.useRef(null);
  const [pref, setPref] = React.useState(window.pbThemePref());
  const here = pbNavSection(ctx.route);
  React.useEffect(() => {
    const first = panelRef.current && panelRef.current.querySelector("a, button");
    first && first.focus();
    const onKey = e => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll("a[href], button, input");
        if (!f.length) return;
        const a = f[0],
          z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault();
          z.focus();
        } else if (!e.shiftKey && document.activeElement === z) {
          e.preventDefault();
          a.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.classList.add("menu-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.classList.remove("menu-open");
      const o = openerRef && openerRef.current;
      o && o.focus && o.focus();
    };
  }, []);
  const pick = go => {
    onClose();
    ctx.go(go);
  };
  const choose = v => {
    setPref(v);
    window.pbSetThemePref(v);
  };
  const h = React.createElement;
  return h("div", {
    className: "menu-ov no-print"
  }, h("div", {
    className: "menu-backdrop",
    onClick: onClose
  }), h("div", {
    className: "menu-panel",
    id: "pb-menu",
    ref: panelRef,
    role: "dialog",
    "aria-modal": "true",
    "aria-label": "Menu"
  }, h("div", {
    className: "menu-head"
  }, h("span", {
    className: "menu-title"
  }, "Menu"), h("button", {
    type: "button",
    className: "menu-close",
    onClick: onClose,
    "aria-label": "Close menu"
  }, h(Icon, {
    name: "close",
    size: 20
  }))), h("button", {
    type: "button",
    className: "menu-search",
    onClick: () => {
      onClose();
      ctx.setSearch(true);
    }
  }, h(Icon, {
    name: "search",
    size: 18
  }), "Search the playbook"), h("nav", {
    "aria-label": "Playbook sections"
  }, h("ul", {
    className: "menu-list"
  }, pbNavLinks(C).map(([label, go, href]) => h("li", {
    key: href
  }, h("a", {
    href,
    className: "menu-link" + (here === go.view ? " on" : ""),
    "aria-current": here === go.view ? "page" : undefined,
    onClick: e => {
      e.preventDefault();
      pick(go);
    }
  }, h("span", null, label), h(Icon, {
    name: "chevron-right",
    size: 18
  })))))), h("fieldset", {
    className: "menu-theme"
  }, h("legend", null, "Appearance"), h("div", {
    className: "mt-opts"
  }, [["auto", "Match device"], ["light", "Light"], ["dark", "Dark"]].map(([v, l]) => h("label", {
    key: v,
    className: "mt-opt" + (pref === v ? " on" : "")
  }, h("input", {
    type: "radio",
    name: "pb-theme",
    value: v,
    checked: pref === v,
    onChange: () => choose(v)
  }), h("span", null, l)))))));
}
window.NavMenu = NavMenu;

/* ---- TopBar -------------------------------------------------------------- */
function TopBar() {
  const ctx = useCtx();
  const C = ctx.content;
  const [menu, setMenu] = React.useState(false);
  const menuBtn = React.useRef(null);
  return React.createElement(React.Fragment, null, React.createElement("header", {
    className: "topbar no-print"
  }, React.createElement("div", {
    className: "topbar-inner"
  }, React.createElement("div", {
    className: "brand",
    role: "button",
    tabIndex: 0,

    onKeyDown: e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        ctx.go({
          view: "home"
        });
      }
    },
    onClick: () => ctx.go({
      view: "home"
    })
  }, React.createElement(Logo, {
    className: "brand-logo"
  }), React.createElement("div", {
    className: "brand-txt"
  }, React.createElement("span", {
    className: "brand-school"
  }, C.meta.school), React.createElement("span", {
    className: "brand-sub"
  }, C.meta.title)), React.createElement("span", {
    className: "sr-only"
  }, " home")), React.createElement("div", {
    className: "topbar-spacer"
  }), React.createElement("div", {
    className: "tb-actions"
  }, React.createElement("button", {
    className: "tb-btn tb-plan",
    onClick: () => ctx.go({
      view: "plan"
    }),
    title: "My professional development action plan"
  }, React.createElement(Icon, {
    name: "list",
    size: 16
  }), React.createElement("span", {
    className: "lbl"
  }, "My action plan"), React.createElement("span", {
    className: "lbl-short"
  }, "My plan")), React.createElement("button", {
    className: "tb-search",
    onClick: () => ctx.setSearch(true),
    title: "Search (press /)",
    "aria-label": "Search the playbook"
  }, React.createElement(Icon, {
    name: "search",
    size: 18
  }), React.createElement("span", null, "Search the playbook"), React.createElement("kbd", null, "/")), React.createElement("button", {
    type: "button",
    ref: menuBtn,
    className: "tb-btn tb-menu",
    "aria-label": "Menu",
    onClick: () => setMenu(true),
    "aria-haspopup": "dialog",
    "aria-expanded": menu,
    "aria-controls": menu ? "pb-menu" : undefined
  }, React.createElement(Icon, {
    name: "menu",
    size: 18
  }), React.createElement("span", {
    className: "lbl-menu"
  }, "Menu"))))), menu && React.createElement(NavMenu, {
    onClose: () => setMenu(false),
    openerRef: menuBtn
  }));
}
window.TopBar = TopBar;

/* ---- Edit banner --------------------------------------------------------- */
function EditBanner() {
  const ctx = useCtx();
  if (!ctx.editMode) return null;
  return React.createElement("div", {
    className: "edit-banner no-print"
  }, React.createElement("div", {
    className: "wrap2"
  }, React.createElement(Icon, {
    name: "edit",
    size: 16
  }), React.createElement("span", null, React.createElement("b", null, "Edit mode. "), "Click any text to change it. Changes stay on this device only. Other staff see them only after you export the content file and it is published."), React.createElement("button", {
    className: "eb-btn",
    onClick: ctx.exportContent
  }, React.createElement(Icon, {
    name: "download",
    size: 15
  }), "Export content file"), React.createElement("button", {
    className: "eb-btn ghost",
    onClick: ctx.resetContent,
    title: "Discard local changes"
  }, "Reset"), React.createElement("button", {
    className: "eb-btn ghost",
    onClick: ctx.toggleEdit
  }, "Done")));
}
window.EditBanner = EditBanner;

/* ---- Footer -------------------------------------------------------------- */
function Footer() {
  const ctx = useCtx();
  const C = ctx.content;
  const links = pbNavLinks(C);
  const mailHref = "mailto:" + (C.meta.contact || "") + "?subject=" + encodeURIComponent("The Teaching & Learning Playbook \u2014 for our school");
  const h = React.createElement;
  /* One grid, four areas: brand and about, explore, for playbook leads, your data on this device. */
  return h("footer", { className: "footer no-print" },
    h("div", { className: "footer-inner" },
      h("div", { className: "f-brand-col" },
        h("div", { className: "f-brand" },
          h(Logo, { className: null }),
          h("div", null,
            h("div", { className: "fb-t" }, C.meta.school),
            h("div", { className: "fb-s" }, C.meta.motto),
            h("div", { className: "fb-doc" }, C.meta.title))),
        h("div", { className: "f-about" },
          h("div", { className: "f-line" }, "Version " + C.meta.version + " \u00b7 Updated " + C.meta.updated),
          h("div", { className: "f-line" }, "Created by St Anne's Catholic Primary, supported by Inclusive Improvement"),
          h("a", { className: "f-pitch", href: mailHref }, "Contact us \u2014 want this playbook for your school?"))),
      h("nav", { className: "f-col f-nav", "aria-label": "Playbook sections" },
        h("div", { className: "f-h" }, "Explore"),
        links.map(([label, go, href], i) => h("a", {
          key: i,
          href,
          onClick: e => {
            e.preventDefault();
            ctx.go(go);
          }
        }, label))),
      h("div", { className: "f-col f-leads" },
        h("div", { className: "f-h" }, "For playbook leads"),
        h("button", {
          className: "f-link f-edit",
          onClick: () => { ctx.toggleEdit(); window.scrollTo(0, 0); },
          "aria-pressed": !!ctx.editMode
        }, ctx.editMode ? "Finish editing" : "Edit this playbook"),
        h("button", { className: "f-link f-setup", onClick: ctx.openSetup }, "School setup"),
        C.coaching && C.coaching.title && h("a", {
          className: "f-link f-coach",
          href: "#/coaching",
          onClick: e => { e.preventDefault(); ctx.go({ view: "coaching" }); }
        }, "Running the coaching half term"),
        h("div", { className: "f-line f-small" }, "Edits stay on this device until the content file is exported and published.")),
      h("div", { className: "f-col f-data" },
        h("div", { className: "f-h" }, "Your data on this device"),
        h("button", { className: "f-link f-clear", onClick: window.clearMyData }, "Clear my notes and details"),
        h("button", {
          className: "f-link f-review",
          onClick: () => window.dispatchEvent(new Event("pb-open-review"))
        }, "Leave a review of the playbook"),
        h("details", { className: "f-privacy" },
          h("summary", { className: "f-link" }, "How we use your details"),
          h("p", null, window.privacyText(C.meta))),
        h("div", { className: "f-line f-small" }, "Reflections, action plan and tried marks are saved in this browser only. On a shared device, clear them when you finish."))),
    h("div", { className: "f-bottom" },
      h("div", { className: "f-bottom-inner" },
        h("span", null, "\u00a9 2026 " + C.meta.school),
        h("span", { className: "f-dot" }),
        h("span", null, "Designed by W. Gopaul"),
        h("span", { className: "f-dot" }),
        h("span", null, "Version " + (C.meta.version || 1)))));
}
window.Footer = Footer;

/* ---- small helpers ---- */
function Bullets({
  items,
  path,
  variant = ""
}) {
  return React.createElement(EList, {
    items,
    path,
    className: "b-list " + variant,
    addLabel: "Add point",
    render: (it, i, tools) => React.createElement("li", {
      key: i
    }, React.createElement("span", {
      className: "bullet"
    }), React.createElement(Editable, {
      value: it,
      path: [...path, i],
      tag: "span"
    }), tools)
  });
}
window.Bullets = Bullets;
})();


(function(){
/* ===== views.jsx (inlined so the playbook also works when opened directly from the unzipped folder) ===== */
/* ============================================================================
   VIEWS — Home (journey), Foundations, Research, Ethos  → window
   ============================================================================ */

/* ---- strategy chip (used on home + foundations) -------------------------- */
function StratChip({
  s
}) {
  const ctx = useCtx();
  return React.createElement("button", {
    className: "strat-chip" + (ctx.tried[s.id] ? " tried" : "") + (s.hidden ? " is-hidden" : ""),
    onClick: () => ctx.go({
      view: "strategy",
      id: s.id
    })
  }, React.createElement("span", {
    className: "sc-ico"
  }, React.createElement(Icon, {
    name: s.icon,
    size: 23
  })), React.createElement("span", {
    className: "sc-body"
  }, React.createElement("span", {
    className: "sc-title"
  }, s.title, s.draft && React.createElement("span", {
    className: "sc-draft"
  }, "Draft")), React.createElement("span", {
    className: "sc-sum"
  }, s.summary)), React.createElement("span", {
    className: "sc-tick",
    "aria-hidden": "true"
  }, React.createElement(Icon, {
    name: "check-circle",
    size: 20
  })));
}

/* ---- phase station ------------------------------------------------------- */
function PhaseStation({
  phase,
  index
}) {
  const ctx = useCtx();
  const withIdx = ctx.content.strategies.map((s, i) => ({
    s,
    i
  })).filter(x => x.s.phase === phase.id);
  const items = withIdx.filter(x => ctx.editMode || !x.s.hidden);
  const liveCount = withIdx.filter(x => !x.s.hidden).length;
  const isPhone = window.useIsPhone() && !ctx.editMode;
  const [more, setMore] = React.useState(false);
  const pCards = liveCount > 0 && React.createElement("button", {
    className: "ps-cards no-print",
    onClick: () => ctx.go({
      view: "cards",
      id: phase.id
    })
  }, React.createElement(Icon, {
    name: "print",
    size: 14
  }), "Print all " + liveCount + " cards");
  const pDialogue = window.DialogueCard && React.createElement(window.DialogueCard, {
    sec: phase.id,
    className: "in-phase",
    compact: true
  });
  return React.createElement("div", {
    className: "phase-station",
    id: "phase-" + phase.id,
    style: phaseVars(phase.id)
  }, React.createElement("div", {
    className: "ps-grid"
  }, React.createElement("div", {
    className: "ps-head"
  }, React.createElement("div", {
    className: "ps-num"
  }, React.createElement("div", {
    className: "ps-badge"
  }, React.createElement(Icon, {
    name: phase.id,
    size: 27
  })), React.createElement("div", null, React.createElement("div", {
    className: "ps-label"
  }, phase.label), React.createElement("div", {
    className: "ps-chapter"
  }, phase.chapter))), React.createElement("h3", null, phase.name), React.createElement("div", {
    className: "ps-name"
  }, liveCount + " strategies"), React.createElement("p", {
    className: "ps-tagline text-pretty"
  }, phase.tagline), !isPhone && pCards), React.createElement("div", {
    className: "ps-strats"
  }, items.map(({
    s,
    i
  }) => ctx.editMode ? React.createElement("div", {
    key: s.id,
    className: "chip-wrap"
  }, React.createElement(StratChip, {
    s
  }), React.createElement("button", {
    className: "sc-vis",
    title: s.hidden ? "Show this strategy" : "Hide this strategy",
    "aria-label": (s.hidden ? "Show " : "Hide ") + s.title,
    "aria-pressed": !!s.hidden,
    onClick: e => {
      e.stopPropagation();
      ctx.edit(["strategies", i, "hidden"], !s.hidden);
    }
  }, React.createElement(Icon, {
    name: "eye",
    size: 14
  }))) : React.createElement(StratChip, {
    key: s.id,
    s
  })), ctx.editMode && React.createElement("button", {
    className: "ps-add",
    onClick: () => ctx.addStrategy(phase.id)
  }, React.createElement(Icon, {
    name: "plus-circle",
    size: 17
  }), "Add your own strategy"))), !isPhone && pDialogue, isPhone && React.createElement("div", {
    className: "ps-more-wrap no-print"
  }, React.createElement("button", {
    className: "ps-more",
    "aria-expanded": more,
    "aria-controls": "ps-more-" + phase.id,
    onClick: () => setMore(o => !o)
  }, "More: print the cards, dialogue prompts", React.createElement(Icon, {
    name: "chevron-down",
    size: 16
  })), more && React.createElement("div", {
    className: "ps-more-body",
    id: "ps-more-" + phase.id
  }, pCards, pDialogue)));
}

/* ---- foundations band ---------------------------------------------------- */
function FoundationsBand() {
  const ctx = useCtx();
  const compact = window.useIsPhone() && !ctx.editMode;   /* on a phone or tablet this band follows the strategies */
  const ethosMode = ctx.content.meta.ethosMode || "faith";
  const cards = [ethosMode !== "none" && {
    icon: "ethos",
    tone: "gold",
    title: "Why this matters",
    desc: ethosMode === "faith" ? "What our ethos and faith mean for every lesson." : "What our values mean for every lesson.",
    go: {
      view: "ethos"
    }
  }, {
    icon: "found",
    tone: "green",
    title: "Preconditions of learning",
    desc: "The five conditions every lesson is built on.",
    go: {
      view: "foundations"
    }
  }, {
    icon: "research",
    tone: "teal",
    title: "Research evidence",
    desc: "The science and theory that underpin the playbook.",
    go: {
      view: "research"
    }
  }, ctx.content.coaching && ctx.content.coaching.title && {
    icon: "think-pair-share",
    tone: "blue",
    title: ctx.content.coaching.title,
    desc: "How teachers use the playbook in pairs, half term by half term.",
    go: {
      view: "coaching"
    }
  }, ctx.content.classroom && ctx.content.classroom.title && {
    icon: "eye",
    tone: "plum",
    title: ctx.content.classroom.title,
    desc: "For teachers and TAs: pick what you are seeing and find strategies to try.",
    go: {
      view: "classroom"
    }
  }, ctx.content.writing && ctx.content.writing.title && {
    icon: "edit",
    tone: "clay",
    title: ctx.content.writing.title,
    desc: "Writing Excellence in eight areas, planning a writing unit, the research, and coaching writing.",
    go: {
      view: "writing"
    }
  }, {
    icon: "book",
    tone: "green",
    title: "Playbook flipbook",
    desc: "Page through the playbook as a book, or download the PDF to share by email.",
    go: {
      view: "flipbook"
    }
  }].filter(Boolean);
  return React.createElement("div", {
    className: "found-band",
    style: phaseVars("found")
  }, React.createElement("div", {
    className: "fb-side"
  }, React.createElement("span", {
    className: "fb-badge"
  }, React.createElement(Icon, {
    name: "found",
    size: 15
  }), "Foundations"), React.createElement("h3", null, compact ? "What the journey rests on" : "Before the journey begins"), React.createElement("p", {
    className: "text-pretty"
  }, "Great teaching rests on shared foundations: our faith, the right conditions for learning and a strong evidence base.")), React.createElement("div", {
    className: "fb-links"
  }, cards.map((c, i) => React.createElement(c.soon ? "div" : "button", {
    key: i,
    className: "fcard tone-" + c.tone + (c.soon ? " fc-soon" : ""),
    onClick: c.soon ? undefined : () => ctx.go(c.go)
  }, React.createElement("span", {
    className: "fi"
  }, React.createElement(Icon, {
    name: c.icon,
    size: 21
  })), React.createElement("h4", null, c.title), React.createElement("p", {
    className: "text-pretty"
  }, c.desc), c.soon ? React.createElement("span", {
    className: "fc-go"
  }, "Coming soon") : React.createElement("span", {
    className: "fc-go"
  }, "Open ", React.createElement(Icon, {
    name: "arrow-right",
    size: 14
  }))))));
}

/* ---- HOME ---------------------------------------------------------------- */
function firstSentence(t) {
  const m = String(t || "").match(/^.*?[.!?](?=\s|$)/);
  return m ? m[0] : String(t || "");
}
/* ---- "I Do · We Do · You Do" heading --------------------------------------
   Each phase word is a button. Pointing at it (mouse) or moving to it (keyboard) opens a
   small panel naming the phase (Explicit Instruction, Active Practice, Independent Practice)
   and listing its strategies as links. Clicking the word goes to that phase's section below.
   On a touch screen the first tap opens the panel and a second tap goes to the section. */
function PhaseWord({
  phase
}) {
  const ctx = useCtx();
  const [open, setOpen] = React.useState(false);
  const wrapRef = React.useRef(null);
  const btnRef = React.useRef(null);
  const timer = React.useRef(0);
  const ptr = React.useRef({ type: "", wasOpen: false });
  const quiet = React.useRef(false);   /* focus returned by Escape must not reopen the panel */
  const panelId = "pw-panel-" + phase.id;
  const strats = ctx.content.strategies.filter(s => s.phase === phase.id && !s.hidden);
  const show = () => { clearTimeout(timer.current); setOpen(true); };
  const hideSoon = () => { clearTimeout(timer.current); timer.current = setTimeout(() => setOpen(false), 180); };
  React.useEffect(() => () => clearTimeout(timer.current), []);
  React.useEffect(() => {
    if (!open) return;
    const onDoc = e => { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false); };
    const onKey = e => {
      if (e.key !== "Escape") return;
      setOpen(false);
      if (wrapRef.current && wrapRef.current.contains(document.activeElement) && btnRef.current) {
        quiet.current = true;
        btnRef.current.focus();
      }
    };
    document.addEventListener("pointerdown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);
  const jump = () => {
    setOpen(false);
    const toPhase = () => {
      scrollToId("phase-" + phase.id);
      const t = document.getElementById("phase-" + phase.id);
      if (t) { t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); }
    };
    /* a filter showing another phase would hide the section, so show all first */
    if (ctx.filter !== "all" && ctx.filter !== phase.id) { ctx.setFilter("all"); setTimeout(toPhase, 60); } else toPhase();
  };
  return React.createElement("span", {
    className: "pw" + (open ? " open" : ""),
    ref: wrapRef,
    style: phaseVars(phase.id),
    onPointerEnter: e => { if (e.pointerType === "mouse") show(); },
    onPointerLeave: e => { if (e.pointerType === "mouse") hideSoon(); },
    onBlur: e => { if (!wrapRef.current || !wrapRef.current.contains(e.relatedTarget)) setOpen(false); }
  }, React.createElement("button", {
    type: "button",
    ref: btnRef,
    className: "pw-btn",
    "aria-expanded": open,
    "aria-controls": panelId,
    title: phase.name,
    onPointerDown: e => { ptr.current = { type: e.pointerType, wasOpen: open }; },
    onFocus: () => {
      if (quiet.current) { quiet.current = false; return; }
      if (ptr.current.type && ptr.current.type !== "mouse") return;   /* a tap: the click decides */
      show();
    },
    onClick: () => {
      const p = ptr.current;
      ptr.current = { type: "", wasOpen: false };
      if (p.type && p.type !== "mouse" && !p.wasOpen) {
        show();
        /* bring the panel on screen when the heading is near the bottom */
        setTimeout(() => {
          const el = document.getElementById(panelId);
          if (el && el.scrollIntoView) el.scrollIntoView({ block: "nearest", behavior: "smooth" });
        }, 30);
        return;
      }
      jump();
    }
  }, phase.label, React.createElement("span", {
    className: "pw-caret",
    "aria-hidden": "true"
  }, React.createElement(Icon, {
    name: "chevron-down",
    size: 16
  }))), React.createElement("span", {
    className: "pw-panel",
    id: panelId,
    hidden: !open,
    onPointerEnter: e => { if (e.pointerType === "mouse") show(); }
  }, React.createElement("span", {
    className: "pw-kick"
  }, phase.chapter + " · " + phase.label), React.createElement("span", {
    className: "pw-name"
  }, phase.name), phase.tagline && React.createElement("span", {
    className: "pw-tag"
  }, phase.tagline), React.createElement("span", {
    className: "pw-count"
  }, strats.length + (strats.length === 1 ? " strategy" : " strategies")), React.createElement("ul", {
    className: "pw-list"
  }, strats.map(s => React.createElement("li", {
    key: s.id
  }, React.createElement("a", {
    className: "pw-strat",
    href: "#/strategy/" + s.id,
    onClick: e => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;   /* let "open in new tab" work */
      e.preventDefault();
      setOpen(false);
      ctx.go({ view: "strategy", id: s.id });
    }
  }, React.createElement("span", {
    className: "pw-ico",
    "aria-hidden": "true"
  }, React.createElement(Icon, {
    name: s.icon,
    size: 18
  })), React.createElement("span", null, s.title))))), React.createElement("button", {
    type: "button",
    className: "pw-go",
    onClick: jump
  }, "Go to " + phase.name, React.createElement(Icon, {
    name: "arrow-right",
    size: 14
  }))));
}
function JourneyHeading({
  phases
}) {
  return React.createElement("h2", {
    className: "text-pretty journey-h"
  }, phases.map((p, i) => React.createElement(React.Fragment, {
    key: p.id
  }, i > 0 && React.createElement("span", {
    className: "jh-dot"
  }, " · "), React.createElement(PhaseWord, {
    phase: p
  }))));
}
window.JourneyHeading = JourneyHeading;
function HomeView() {
  const ctx = useCtx();
  const C = ctx.content;
  const visibleStrats = C.strategies.filter(s => !s.hidden);
  const total = visibleStrats.length;
  const triedCount = visibleStrats.filter(s => ctx.tried[s.id]).length;
  const isPhone = window.useIsPhone() && !ctx.editMode;   /* Edit mode always uses the full layout */
  const filter = isPhone ? "all" : ctx.filter;            /* a phone has phase buttons in place of the filter */
  const showFound = filter === "all" || filter === "found";
  const pMeta = React.createElement("div", {
    className: "hero-meta"
  }, React.createElement("div", {
    className: "prog-pill"
  }, React.createElement("div", {
    className: "pl-txt"
  }, triedCount ? [React.createElement("b", { key: "n" }, triedCount), triedCount === 1 ? " strategy" : " strategies", " marked as tried. Your own record, kept on this device."] : "Mark a strategy as tried to keep your own record. It stays on this device.")), React.createElement("div", {
    className: "hero-stats"
  }, React.createElement("div", {
    className: "hero-stat"
  }, React.createElement("b", null, C.phases.length), " teaching phases"), React.createElement("span", {
    className: "dot"
  }), React.createElement("div", {
    className: "hero-stat"
  }, React.createElement("b", null, C.research.length), " research influences"), React.createElement("span", {
    className: "dot"
  }), React.createElement("div", {
    className: "hero-stat"
  }, React.createElement("b", null, (C.preconditions && C.preconditions.groups || []).length || 5), " preconditions")));
  const pFigure = React.createElement("figure", {
    className: "hero-figure"
  }, React.createElement(window.PhotoSlot, {
    src: C.meta.heroPhoto,
    alt: C.meta.heroPhotoAlt || "",
    path: ["meta", "heroPhoto"],
    label: "Add your hero photo",
    eager: true
  }));
  /* phone: three buttons that jump to the phases, in place of the filter chips */
  const pPhaseJump = isPhone && React.createElement("nav", {
    className: "phase-jump no-print",
    "aria-label": "Jump to a phase"
  }, C.phases.map(p => React.createElement("button", {
    key: p.id,
    className: "phase-jump-btn",
    style: phaseVars(p.id),
    onClick: () => {
      scrollToId("phase-" + p.id);
      const t = document.getElementById("phase-" + p.id);
      if (t) { t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); }
    }
  }, p.label)));
  const pFound = showFound && React.createElement(FoundationsBand, null);
  /* motion.js: the hero arrives once a visit; the journey heading lights up with the scroll */
  const heroRef = React.useRef(null);
  const journeyRef = React.useRef(null);
  React.useLayoutEffect(() => {
    if (window.pbMotion) window.pbMotion.heroEnter(heroRef.current);
  }, []);
  React.useEffect(() => {
    if (!window.pbMotion || !journeyRef.current) return;
    return window.pbMotion.journeyMoment(journeyRef.current.querySelector(".journey-h"));
  }, [ctx.editMode]);
  return React.createElement("div", {
    className: "view-enter"
  }, /* hero */
  React.createElement("section", {
    className: "hero",
    ref: heroRef
  }, React.createElement("div", {
    className: "hero-inner hero-grid"
  }, React.createElement("div", {
    className: "hero-copy"
  }, React.createElement("div", {
    className: "hero-crest"
  }, React.createElement(Logo, null), React.createElement("div", {
    className: "c-txt"
  }, C.meta.school, React.createElement("em", null, C.meta.motto))), React.createElement("h1", {
    className: "text-pretty"
  }, "Teaching & Learning ", React.createElement("span", {
    className: "gold"
  }, "Playbook")), (isPhone ? React.createElement("p", {
    className: "hero-lead text-pretty"
  }, firstSentence(C.meta.intro)) : React.createElement(Editable, {
    className: "hero-lead text-pretty",
    path: ["meta", "intro"],
    tag: "p",
    value: C.meta.intro
  })), !isPhone && pMeta), !isPhone && (C.meta.heroPhoto || ctx.editMode) && pFigure)), pPhaseJump, /* journey */
  React.createElement("section", {
    className: "section"
  }, React.createElement("div", {
    className: "sec-head",
    ref: journeyRef
  }, React.createElement("div", null, React.createElement("div", {
    className: "kicker sh-kick"
  }, "The learning journey"), React.createElement(JourneyHeading, {
    phases: C.phases
  }), React.createElement("p", {
    className: "sec-sub text-pretty"
  }, "The gradual release of responsibility — from teacher-led instruction to confident, independent practice. Choose I Do, We Do or You Do to see its strategies, or tap any strategy below to open it."))), /* filter */
  !isPhone && React.createElement("div", {
    className: "filterbar no-print",
    role: "group",
    "aria-label": "Show strategies by phase"
  }, React.createElement("span", {
    className: "fb-label",
    "aria-hidden": "true"
  }, "Show"), [["all", "All"], ["found", "Foundations"], ["i-do", "I Do"], ["we-do", "We Do"], ["you-do", "You Do"]].map(([id, label]) => {
    const on = filter === id;
    const vars = id === "all" ? {} : phaseVars(id === "found" ? "found" : id);
    return React.createElement("button", {
      key: id,
      className: "chip-filter" + (on ? " on" : ""),
      "aria-pressed": on,
      style: {
        ...vars,
        ...(on ? {
          background: "var(--accent,var(--green-700))",
          borderColor: "var(--accent,var(--green-700))"
        } : {})
      },
      onClick: () => ctx.setFilter(id)
    }, id !== "all" && React.createElement("span", {
      className: "cf-dot"
    }), label);
  })), React.createElement("div", {
    className: "journey-rail"
  }, !isPhone && pFound, !isPhone && showFound && filter === "all" && React.createElement("div", {
    className: "connector"
  }, React.createElement("div", {
    className: "cn"
  }, React.createElement(Icon, {
    name: "chevron-down",
    size: 18
  }))), C.phases.map((p, i) => {
    if (filter !== "all" && filter !== "found" && filter !== p.id) return null;
    if (filter === "found") return null;
    return React.createElement(React.Fragment, {
      key: p.id
    }, React.createElement(PhaseStation, {
      phase: p,
      index: i
    }), !isPhone && filter === "all" && i < C.phases.length - 1 && React.createElement("div", {
      className: "connector"
    }, React.createElement("div", {
      className: "cn"
    }, React.createElement(Icon, {
      name: "chevron-down",
      size: 18
    }))));
  }), isPhone && pFound, isPhone && React.createElement("div", {
    className: "home-tail"
  }, pMeta, (C.meta.heroPhoto || ctx.editMode) && pFigure))));
}
window.HomeView = HomeView;

/* ---- FOUNDATIONS (preconditions) ---------------------------------------- */
function FoundationsView() {
  const ctx = useCtx();
  const P = ctx.content.preconditions;
  return React.createElement("div", {
    className: "page view-enter",
    style: phaseVars("found")
  }, React.createElement("a", {
    className: "dt-back no-print",
    href: "#/",
    onClick: e => {
      e.preventDefault();
      ctx.go({ view: "home" });
    }
  }, React.createElement(Icon, {
    name: "arrow-left",
    size: 16
  }), "Back to journey"), React.createElement("div", {
    className: "page-head"
  }, React.createElement("div", {
    className: "kicker"
  }, P.chapter + " · Foundations"), React.createElement("h1", {
    className: "text-pretty"
  }, P.title), React.createElement(Editable, {
    className: "ph-lead text-pretty",
    tag: "p",
    path: ["preconditions", "lead"],
    value: P.lead
  })), React.createElement("div", {
    className: "precond-grid"
  }, P.groups.map((g, gi) => React.createElement("div", {
    key: g.id,
    className: "precond"
  }, React.createElement("div", {
    className: "precond-head"
  }, React.createElement("div", {
    className: "pc-n"
  }, gi + 1), React.createElement("h3", null, React.createElement(Editable, {
    value: g.title,
    path: ["preconditions", "groups", gi, "title"],
    tag: "span"
  }))), React.createElement("div", {
    className: "precond-body"
  }, React.createElement(Bullets, {
    items: g.items,
    path: ["preconditions", "groups", gi, "items"],
    variant: ""
  }))))), window.DialogueCard && React.createElement(window.DialogueCard, {
    sec: "found"
  }));
}
window.FoundationsView = FoundationsView;

/* ---- RESEARCH ------------------------------------------------------------ */
function ResearchView() {
  const ctx = useCtx();
  const C = ctx.content;
  const stratsUsing = rid => C.strategies.filter(s => !s.hidden && (s.research || []).includes(rid));
  return React.createElement("div", {
    className: "page view-enter"
  }, React.createElement("a", {
    className: "dt-back no-print",
    href: "#/",
    onClick: e => {
      e.preventDefault();
      ctx.go({ view: "home" });
    }
  }, React.createElement(Icon, {
    name: "arrow-left",
    size: 16
  }), "Back to journey"), React.createElement("div", {
    className: "page-head"
  }, React.createElement("div", {
    className: "kicker"
  }, "Evidence base"), React.createElement("h1", {
    className: "text-pretty"
  }, "Research-informed practice"), React.createElement(Editable, {
    className: "ph-lead text-pretty",
    tag: "p",
    path: ["researchIntro"],
    value: C.researchIntro
  })), React.createElement("div", {
    className: "research-grid"
  }, C.research.map((r, ri) => {
    const used = stratsUsing(r.id);
    return React.createElement("div", {
      key: r.id,
      className: "rcard"
    }, React.createElement("div", {
      className: "rc-graphic"
    }, React.createElement(window.ResearchGraphic, {
      id: r.id
    })), React.createElement("div", {
      className: "rc-body"
    }, React.createElement("h3", null, React.createElement(Editable, {
      value: r.name,
      path: ["research", ri, "name"],
      tag: "span"
    })), React.createElement("div", {
      className: "rc-who"
    }, r.who), React.createElement(Editable, {
      className: "text-pretty",
      tag: "p",
      value: r.text,
      path: ["research", ri, "text"]
    }), used.length > 0 && React.createElement("div", {
      className: "rc-used"
    }, used.map(s => React.createElement("button", {
      key: s.id,
      className: "rc-tag",
      onClick: () => ctx.go({
        view: "strategy",
        id: s.id
      })
    }, s.title)))));
  })), window.PDCyclePanel && React.createElement(window.PDCyclePanel, null), Array.isArray(C.researchGallery) && C.researchGallery.length > 0 && React.createElement("section", {
    className: "research-practice"
  }, React.createElement("div", {
    className: "rp-head"
  }, React.createElement("div", {
    className: "kicker"
  }, "In our classrooms"), React.createElement("h2", {
    className: "text-pretty"
  }, C.researchGalleryTitle), C.researchGalleryLead && React.createElement("p", {
    className: "rp-lead text-pretty"
  }, C.researchGalleryLead)), React.createElement("div", {
    className: "rp-grid"
  }, C.researchGallery.map((g, gi) => React.createElement("figure", {
    key: gi,
    className: "rp-item"
  }, React.createElement(window.PhotoSlot, {
    src: g.src,
    alt: g.alt || "",
    path: ["researchGallery", gi, "src"],
    imgStyle: g.pos ? {
      objectPosition: g.pos
    } : undefined
  }), React.createElement("figcaption", null, g.note && React.createElement("span", {
    className: "rp-note"
  }, g.note), React.createElement("span", {
    className: "rp-cap"
  }, g.caption)))))), window.ResearchMedia && React.createElement(window.ResearchMedia, null));
}
window.ResearchView = ResearchView;

/* ---- ETHOS --------------------------------------------------------------- */
function EthosView() {
  const ctx = useCtx();
  const E = ctx.content.ethos;
  return React.createElement("div", {
    className: "page view-enter"
  }, React.createElement("a", {
    className: "dt-back no-print",
    href: "#/",
    onClick: e => {
      e.preventDefault();
      ctx.go({ view: "home" });
    }
  }, React.createElement(Icon, {
    name: "arrow-left",
    size: 16
  }), "Back to journey"), React.createElement("div", {
    className: "ethos-hero"
  }, React.createElement("div", {
    className: "eh-k"
  }, E.kicker), React.createElement("h1", {
    className: "text-pretty"
  }, React.createElement(Editable, {
    value: E.title,
    path: ["ethos", "title"],
    tag: "span"
  })), React.createElement(Editable, {
    className: "eh-lead text-pretty",
    tag: "p",
    value: E.lead,
    path: ["ethos", "lead"]
  }), React.createElement("div", {
    style: {
      marginTop: "26px",
      fontWeight: 700,
      color: "var(--gold-200)",
      fontSize: "15px"
    }
  }, React.createElement(Editable, {
    value: E.context,
    path: ["ethos", "context"],
    tag: "span"
  })), React.createElement("div", {
    className: "ethos-points"
  }, React.createElement(EList, {
    items: E.points,
    path: ["ethos", "points"],
    addLabel: "Add value",
    render: (it, i, tools) => React.createElement("li", {
      key: i,
      className: "ethos-point"
    }, React.createElement("span", {
      className: "ep-ic"
    }, React.createElement(Icon, {
      name: "ethos",
      size: 18
    })), React.createElement("p", null, React.createElement(Editable, {
      value: it,
      path: ["ethos", "points", i],
      tag: "span"
    }), tools))
  }))), (E.photo || E.photo2 || E.photo3 || ctx.editMode) && React.createElement("div", {
    className: "ethos-gallery" + (E.photo3 || ctx.editMode ? " three" : "")
  }, (E.photo || ctx.editMode) && React.createElement("figure", {
    className: "eg-item"
  }, React.createElement(window.PhotoSlot, {
    src: E.photo,
    alt: E.photoAlt || "",
    path: ["ethos", "photo"]
  })), (E.photo2 || ctx.editMode) && React.createElement("figure", {
    className: "eg-item"
  }, React.createElement(window.PhotoSlot, {
    src: E.photo2,
    alt: E.photo2Alt || "",
    path: ["ethos", "photo2"]
  }), E.photo2 && React.createElement("figcaption", null, React.createElement("span", {
    className: "eg-q"
  }, "\u201C"), "Every child, known and valued.")), (E.photo3 || ctx.editMode) && React.createElement("figure", {
    className: "eg-item"
  }, React.createElement(window.PhotoSlot, {
    src: E.photo3,
    alt: E.photo3Alt || "",
    path: ["ethos", "photo3"]
  }))), window.DialogueCard && React.createElement(window.DialogueCard, {
    sec: "ethos"
  }));
}
window.EthosView = EthosView;
})();


(function(){
/* ===== detail.jsx (inlined so the playbook also works when opened directly from the unzipped folder) ===== */
/* ============================================================================
   STRATEGY DETAIL + QUICK-REFERENCE CARD  → window
   ============================================================================ */
const {
  useEffect
} = React;
function useIsPhone() {
  const q = "(max-width: 880px)";   /* phones and tablets held upright */
  const get = () => !!(window.matchMedia && window.matchMedia(q).matches);
  const [v, setV] = React.useState(get);
  useEffect(() => {
    if (!window.matchMedia) return;
    const m = window.matchMedia(q);
    const on = () => setV(m.matches);
    m.addEventListener ? m.addEventListener("change", on) : m.addListener(on);
    return () => { m.removeEventListener ? m.removeEventListener("change", on) : m.removeListener(on); };
  }, []);
  return v;
}
window.useIsPhone = useIsPhone;
function Block({
  variant,
  icon,
  title,
  count,
  tag,
  id,
  lead,
  collapsible,
  children
}) {
  const [open, setOpen] = React.useState(false);
  const inner = [React.createElement("span", {
    key: "i",
    className: "bh-ico"
  }, React.createElement(Icon, {
    name: icon,
    size: 19
  })), collapsible ? React.createElement("span", {
    key: "t",
    className: "bh-title"
  }, title) : React.createElement("h2", {
    key: "t",
    className: "bh-title"
  }, title), tag && React.createElement("span", {
    key: "g",
    className: "bh-tag"
  }, tag)];
  if (collapsible) {
    /* folded on a phone: the heading is a button; the body always prints */
    const bid = (id || "blk-" + variant) + "-body";
    return React.createElement("section", {
      className: "block bh-" + variant + " is-collapsible" + (open ? " is-open" : ""),
      id: id || undefined
    }, React.createElement("h2", {
      className: "bh-fold"
    }, React.createElement("button", {
      className: "block-head block-toggle",
      "aria-expanded": open,
      "aria-controls": bid,
      onClick: () => setOpen(o => !o)
    }, inner, React.createElement("span", {
      className: "bh-chev",
      "aria-hidden": "true"
    }, React.createElement(Icon, {
      name: "chevron-down",
      size: 18
    })))), React.createElement("div", {
      className: "block-body",
      id: bid,
      hidden: !open
    }, lead, children));
  }
  return React.createElement("section", {
    className: "block bh-" + variant,
    id: id || undefined
  }, React.createElement("div", {
    className: "block-head"
  }, inner), lead, children);
}

/* smooth-scroll helper (avoids scrollIntoView) */
function scrollToId(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const y = el.getBoundingClientRect().top + window.scrollY - 72;
  window.scrollTo(0, y);
}
window.scrollToId = scrollToId;
function StrategyDetail({
  id
}) {
  const ctx = useCtx();
  const C = ctx.content;
  const isPhone = window.useIsPhone() && !ctx.editMode;   /* Edit mode always uses the full layout */
  const [moreOpen, setMoreOpen] = React.useState(false);
  const idx = C.strategies.findIndex(s => s.id === id);
  const s = C.strategies[idx];
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);
  if (!s) return React.createElement("div", {
    className: "page"
  }, "Strategy not found.");
  const phase = C.phases.find(p => p.id === s.phase);
  const tried = ctx.tried[s.id];
  const vis = C.strategies.filter(x => !x.hidden || x.id === s.id);
  const vIdx = vis.findIndex(x => x.id === s.id);
  const prev = vis[vIdx - 1],
    next = vis[vIdx + 1];
  const evidence = (s.research || []).map(rid => C.research.find(r => r.id === rid)).filter(Boolean);
  const P = ["strategies", idx];
  const hasList = k => Array.isArray(s[k]) && (s[k].length > 0 || ctx.editMode);
  /* The page is assembled from named parts so that a phone can show them in a different order
     from a desktop: steps straight after the purpose, the photograph and reflection lower down,
     and two sections folded. The parts themselves are the same at every width. */
  const pPrintHead = React.createElement("div", {
    className: "print-only print-header"
  }, React.createElement("div", {
    className: "ph-left"
  }, React.createElement("img", {
    src: C.meta.logo || "icons/shield.png",
    alt: ""
  }), React.createElement("div", null, React.createElement("div", {
    className: "ph-school"
  }, C.meta.school), React.createElement("div", {
    className: "ph-motto"
  }, C.meta.motto))), React.createElement("div", {
    className: "ph-right"
  }, React.createElement("div", {
    className: "ph-doc"
  }, C.meta.title), React.createElement("div", {
    className: "ph-meta"
  }, phase.label + " \u00b7 " + phase.name), React.createElement("div", {
    className: "ph-date"
  }, "Version " + C.meta.version + " \u00b7 Updated " + C.meta.updated)));
  const pBack = React.createElement("a", {
    className: "dt-back no-print",
    href: "#/",
    onClick: e => {
      e.preventDefault();
      ctx.go({ view: "home" });
      /* return to the phase this strategy belongs to, not the top of the home page */
      const pid = s.phase;
      setTimeout(() => { try { scrollToId("phase-" + pid); } catch (err) {} }, 120);
    }
  }, React.createElement(Icon, {
    name: "arrow-left",
    size: 16
  }), "Back to journey");
  const pHead = React.createElement("div", {
    className: "dt-head"
  }, React.createElement("span", {
    className: "dt-phase"
  }, React.createElement(Icon, {
    name: phase.id,
    size: 16
  }), phase.label, " · ", phase.name), React.createElement("h1", {
    className: "text-pretty"
  }, React.createElement(Editable, {
    value: s.title,
    path: [...P, "title"],
    tag: "span"
  })), React.createElement(Editable, {
    className: "dt-sum text-pretty",
    tag: "p",
    value: s.summary,
    path: [...P, "summary"]
  }), React.createElement("div", {
    className: "dt-reviewed"
  }, React.createElement("span", {
    className: "rv-dot",
    "aria-hidden": "true"
  }), "Last reviewed \u00b7 ", React.createElement(Editable, {
    value: s.reviewed || C.meta.updated,
    path: [...P, "reviewed"],
    tag: "span"
  })), React.createElement("div", {
    className: "dt-icon-badge"
  }, React.createElement(Icon, {
    name: s.icon,
    size: 40,
    stroke: 1.6
  })));
  const pPhoto = (s.photo || ctx.editMode) && React.createElement("figure", {
    className: "dt-photo"
  }, React.createElement(window.PhotoSlot, {
    src: s.photo,
    alt: s.photoAlt || "",
    path: [...P, "photo"],
    label: "Add a classroom photo"
  }), s.photo && React.createElement("figcaption", null, React.createElement(Icon, {
    name: s.icon,
    size: 14
  }), phase.label + " in our classrooms"));
  const pActionsWide = React.createElement("div", {
    className: "dt-actions no-print"
  }, React.createElement("button", {
    className: "act-btn " + (tried ? "tried" : "primary"),
    "aria-pressed": !!tried,
    onClick: () => {
      ctx.toggleTried(s.id);
      window.pbAnnounce && window.pbAnnounce(tried ? "Removed from your tried strategies" : "Marked as tried \u2014 added to your action plan");
    }
  }, React.createElement(Icon, {
    name: tried ? "check-circle" : "plus-circle",
    size: 18
  }), tried ? "You've tried this" : "Mark as tried"), React.createElement("button", {
    className: "act-btn",
    onClick: () => ctx.go({
      view: "card",
      id: s.id
    })
  }, React.createElement(Icon, {
    name: "list",
    size: 18
  }), "Quick-reference card"), ctx.content.coaching && React.createElement("button", {
    className: "act-btn",
    onClick: () => ctx.go({
      view: "coachvisit",
      id: s.id
    })
  }, React.createElement(Icon, {
    name: "check-circle",
    size: 18
  }), "Coaching card"), React.createElement("button", {
    className: "act-btn",
    onClick: () => window.print()
  }, React.createElement(Icon, {
    name: "print",
    size: 18
  }), "Print / PDF"));
  const pActionsPhone = React.createElement("div", {
    className: "dt-actions dt-actions-phone no-print"
  }, React.createElement("button", {
    className: "act-btn " + (tried ? "tried" : "primary"),
    "aria-pressed": !!tried,
    onClick: () => {
      ctx.toggleTried(s.id);
      window.pbAnnounce && window.pbAnnounce(tried ? "Removed from your tried strategies" : "Marked as tried \u2014 added to your action plan");
    }
  }, React.createElement(Icon, {
    name: tried ? "check-circle" : "plus-circle",
    size: 18
  }), tried ? "You've tried this" : "Mark as tried"), React.createElement("button", {
    className: "act-btn act-more",
    "aria-expanded": moreOpen,
    "aria-controls": "dt-more",
    onClick: () => setMoreOpen(o => !o)
  }, "More", React.createElement(Icon, {
    name: "chevron-down",
    size: 16
  })), moreOpen && React.createElement("div", {
    className: "dt-more",
    id: "dt-more"
  }, React.createElement("button", {
    className: "act-btn",
    onClick: () => ctx.go({
      view: "card",
      id: s.id
    })
  }, React.createElement(Icon, {
    name: "list",
    size: 18
  }), "Quick-reference card"), ctx.content.coaching && React.createElement("button", {
    className: "act-btn",
    onClick: () => ctx.go({
      view: "coachvisit",
      id: s.id
    })
  }, React.createElement(Icon, {
    name: "check-circle",
    size: 18
  }), "Coaching card"), React.createElement("button", {
    className: "act-btn",
    onClick: () => window.print()
  }, React.createElement(Icon, {
    name: "print",
    size: 18
  }), "Print / PDF")));
  const pJournal = window.ReflectionJournal && React.createElement(window.ReflectionJournal, {
    id: s.id
  });
  const pDraft = s.draft && React.createElement("div", {
    className: "draft-note"
  }, React.createElement("span", {
    className: "dn-ico"
  }, React.createElement(Icon, {
    name: "warn",
    size: 20
  })), React.createElement("div", null, React.createElement("b", null, "Guidance in development. "), "The full teacher steps, routines and execution notes for this strategy are still being written and will follow in a later version."));
  const pPurpose = React.createElement("div", {
    className: "purpose",
    id: "sec-purpose"
  }, React.createElement("span", {
    className: "p-ico"
  }, React.createElement(Icon, {
    name: "targeted-questioning",
    size: 22
  })), React.createElement("div", null, React.createElement("h2", {
    className: "p-title"
  }, "Purpose"), React.createElement(Editable, {
    className: "text-pretty",
    tag: "p",
    value: s.purpose,
    path: [...P, "purpose"]
  })));
  const pUse = hasList("useWhen") && React.createElement(Block, {
    collapsible: isPhone,
    variant: "use",
    icon: "eye",
    title: "You could use this when…",
    count: s.useWhen.length,
    id: "sec-use"
  }, React.createElement(Bullets, {
    items: s.useWhen,
    path: [...P, "useWhen"],
    variant: "use"
  }));
  const pSteps = hasList("steps") && React.createElement(Block, {
    lead: C.meta.firstStepLabel && !s.draft ? React.createElement("span", { className: "first-step-label no-print" }, C.meta.firstStepLabel) : null,
    variant: "steps",
    icon: "steps",
    title: "Teacher steps",
    count: s.draft ? null : s.steps.length,
    id: "sec-steps"
  }, React.createElement(EList, {
    items: s.steps,
    path: [...P, "steps"],
    className: "steps-list",
    ordered: true,
    addLabel: "Add step",
    render: (it, i, tools) => React.createElement("li", {
      key: i
    }, React.createElement("span", {
      className: "st-txt"
    }, React.createElement(Editable, {
      value: it,
      path: [...P, "steps", i],
      tag: "span"
    }), tools))
  }));
  const pRoutines = hasList("routines") && React.createElement(Block, {
    collapsible: isPhone,
    variant: "routine",
    icon: "active-listening",
    title: "Visible routines for children",
    count: s.routines.length,
    id: "sec-routines"
  }, React.createElement(Bullets, {
    items: s.routines,
    path: [...P, "routines"],
    variant: ""
  }));
  const pExcellent = hasList("excellent") && React.createElement(Block, {
    lead: C.meta.coachingStepLabel && !s.draft ? React.createElement("p", { className: "coach-step-label no-print" }, C.meta.coachingStepLabel) : null,
    variant: "excellent",
    icon: "praise",
    title: "What excellent execution looks like",
    count: s.excellent.length,
    id: "sec-excellent"
  }, React.createElement(Bullets, {
    items: s.excellent,
    path: [...P, "excellent"],
    variant: "excellent"
  }));
  const pGrid = (hasList("routines") || hasList("excellent")) && React.createElement("div", {
    className: "block-grid"
  }, pRoutines, pExcellent);
  const pErrors = hasList("errors") && React.createElement(Block, {
    variant: "error",
    icon: "warn",
    title: "Common errors that weaken impact",
    count: s.errors.length
  }, React.createElement(EList, {
    items: s.errors,
    path: [...P, "errors"],
    className: "b-list error",
    addLabel: "Add pitfall",
    render: (it, i, tools) => React.createElement("li", {
      key: i
    }, React.createElement("span", {
      className: "x"
    }, React.createElement(Icon, {
      name: "close",
      size: 15
    })), React.createElement(Editable, {
      value: it,
      path: [...P, "errors", i],
      tag: "span"
    }), tools)
  }));
  const pLeaders = hasList("leaders") && React.createElement(Block, {
    variant: "leaders",
    icon: "check-circle",
    title: "How leaders know it's working",
    count: s.leaders.length
  }, React.createElement(Bullets, {
    items: s.leaders,
    path: [...P, "leaders"],
    variant: "use"
  }));
  const pInclusion = hasList("inclusion") && React.createElement(Block, {
    variant: "inclusion",
    icon: "inclusion",
    title: "Inclusion — adapting for every child",
    count: s.inclusion.length,
    tag: "SEND",
    id: "send-adaptations"
  }, React.createElement("p", {
    style: {
      margin: "-4px 0 14px",
      color: "var(--ink-500)",
      fontSize: "14.5px"
    }
  }, "When considering the needs of individual children — including those with SEND — you may need to adapt. This could include:"), React.createElement(Bullets, {
    items: s.inclusion,
    path: [...P, "inclusion"],
    variant: "inclusion"
  }), C.meta.inclusionNote && React.createElement(Editable, {
    className: "inclusion-note",
    tag: "p",
    path: ["meta", "inclusionNote"],
    value: C.meta.inclusionNote
  }));
  const pNav = React.createElement("div", {
    className: "dt-nav no-print"
  }, prev ? React.createElement("a", {
    className: "prev",
    href: "#/strategy/" + prev.id,
    onClick: e => {
      e.preventDefault();
      ctx.go({
        view: "strategy",
        id: prev.id
      });
    }
  }, React.createElement("span", {
    className: "nv-k"
  }, React.createElement(Icon, {
    name: "arrow-left",
    size: 13
  }), "Previous"), React.createElement("span", {
    className: "nv-t"
  }, prev.title)) : React.createElement("span"), next ? React.createElement("a", {
    className: "next",
    href: "#/strategy/" + next.id,
    onClick: e => {
      e.preventDefault();
      ctx.go({
        view: "strategy",
        id: next.id
      });
    }
  }, React.createElement("span", {
    className: "nv-k"
  }, "Next", React.createElement(Icon, {
    name: "arrow-right",
    size: 13
  })), React.createElement("span", {
    className: "nv-t"
  }, next.title)) : React.createElement("span"));
  const pPrintFoot = React.createElement("div", {
    className: "print-only print-footer"
  }, React.createElement("span", null, C.meta.school + " \u00b7 " + C.meta.title), React.createElement("span", null, "Version " + C.meta.version + " \u00b7 Updated " + C.meta.updated));
  const jumps = [["sec-steps", "Steps", hasList("steps")], ["sec-excellent", "Excellent", hasList("excellent")], ["send-adaptations", "Inclusion", hasList("inclusion")]].filter(j => j[2]);
  const pJump = jumps.length > 0 && React.createElement("nav", {
    className: "dt-jump no-print",
    "aria-label": "On this page"
  }, jumps.map(([jid, label]) => React.createElement("button", {
    key: jid,
    className: "dt-jump-btn",
    onClick: () => {
      scrollToId(jid);
      const t = document.getElementById(jid);
      if (t) { t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); }
    }
  }, label)));
  /* Every part has a key, so that when the layout changes (a phone is turned on its side) React
     moves the parts and keeps what is in them, such as a reflection being typed. */
  const order = isPhone
    ? [["ph", pPrintHead], ["back", pBack], ["head", pHead], ["acts-p", pActionsPhone], ["jump", pJump], ["draft", pDraft], ["purpose", pPurpose], ["steps", pSteps], ["photo", pPhoto], ["exc", pExcellent], ["err", pErrors], ["inc", pInclusion], ["lead", pLeaders], ["use", pUse], ["rout", pRoutines], ["nav", pNav], ["journal", pJournal], ["pf", pPrintFoot]]
    : [["ph", pPrintHead], ["back", pBack], ["head", pHead], ["photo", pPhoto], ["acts-w", pActionsWide], ["journal", pJournal], ["draft", pDraft], ["purpose", pPurpose], ["use", pUse], ["steps", pSteps], ["grid", pGrid], ["err", pErrors], ["lead", pLeaders], ["inc", pInclusion], ["nav", pNav], ["pf", pPrintFoot]];
  const mainParts = order.filter(([, el]) => el).map(([k, el]) => React.cloneElement(el, { key: k }));
  return React.createElement("div", {
    className: "detail view-enter",
    style: phaseVars(s.phase)
  }, React.createElement("div", null, mainParts), /* sidebar */
  React.createElement("aside", {
    className: "dt-side no-print"
  }, hasList("inclusion") && React.createElement("div", {
    className: "side-card send-card"
  }, React.createElement("div", {
    className: "send-head"
  }, React.createElement("span", {
    className: "send-ic"
  }, React.createElement(Icon, {
    name: "inclusion",
    size: 19
  })), React.createElement("div", null, React.createElement("div", {
    className: "send-k"
  }, "SEND support"), React.createElement("div", {
    className: "send-n"
  }, s.inclusion.length + " adaptation" + (s.inclusion.length === 1 ? "" : "s")))), React.createElement("p", {
    className: "send-lead"
  }, "Remove barriers so every child can access this strategy. Plan adaptations in advance, not as an afterthought."), React.createElement("button", {
    className: "send-jump",
    onClick: () => scrollToId("send-adaptations")
  }, "See the adaptations", React.createElement(Icon, {
    name: "arrow-right",
    size: 14
  }))), (s.coaching || ctx.editMode) && React.createElement("div", {
    className: "side-card coach-card"
  }, React.createElement("h3", null, React.createElement(Icon, {
    name: "edit",
    size: 15
  }), "Our coaching notes"), ctx.editMode ? React.createElement(Editable, {
    className: "coach-body",
    tag: "p",
    value: s.coaching || "",
    path: [...P, "coaching"]
  }) : React.createElement("p", {
    className: "coach-body"
  }, s.coaching), ctx.editMode && !s.coaching && React.createElement("p", {
    className: "coach-empty"
  }, "Space for your school\u2019s CPD links, peer-observation focus or coaching prompts.")), React.createElement("div", {
    className: "side-card meet-card"
  }, React.createElement("h3", null, React.createElement(Icon, {
    name: "think-pair-share",
    size: 15
  }), "Professional dialogue"), React.createElement("p", {
    className: "meet-for"
  }, "For staff and phase meetings. Coaching steps come from “excellent execution”."), React.createElement("ul", {
    className: "meet-list"
  }, (C.dialogue && C.dialogue.sections && C.dialogue.sections[s.phase] ? C.dialogue.sections[s.phase].questions : ["Where has this landed well this week?", "What got in the way \u2014 and for which children?", "What will you try before we next meet?"]).map((q, i) => React.createElement("li", {
    key: i
  }, q))), C.dialogue && React.createElement("a", {
    className: "meet-cite",
    href: C.dialogue.sourceUrl,
    target: "_blank",
    rel: "noopener noreferrer"
  }, "Adapted from the " + C.dialogue.sourceTitle + " \u2014 " + C.dialogue.sourceOrg)), evidence.length > 0 && React.createElement("div", {
    className: "side-card"
  }, React.createElement("h3", null, "Research evidence"), evidence.map(r => React.createElement("div", {
    key: r.id,
    className: "evidence-chip",
    onClick: () => ctx.go({
      view: "research"
    })
  }, React.createElement("span", {
    className: "ec-ico"
  }, React.createElement(Icon, {
    name: "research",
    size: 16
  })), React.createElement("div", {
    className: "ec-txt"
  }, React.createElement("div", {
    className: "ec-name"
  }, r.name), React.createElement("div", {
    className: "ec-who"
  }, r.who))))), React.createElement("div", {
    className: "side-card side-nav-card"
  }, React.createElement("h3", {
    id: "side-nav-title"
  }, "On this page"), React.createElement("nav", {
    className: "side-nav",
    "aria-labelledby": "side-nav-title"
  }, [["sec-purpose", "Purpose", true], ["sec-use", "When to use", hasList("useWhen")], ["sec-steps", "Teacher steps", hasList("steps")], ["sec-routines", "Routines for children", hasList("routines")], ["sec-excellent", "Excellent execution", hasList("excellent")], ["send-adaptations", "Inclusion", hasList("inclusion")]].filter(e => e[2]).map(([k, label]) => React.createElement("a", {
    key: k,
    href: "#" + k,
    onClick: e => {
      e.preventDefault();
      scrollToId(k);
      const t = document.getElementById(k);
      if (t) { t.setAttribute("tabindex", "-1"); t.focus({ preventScroll: true }); }
    },
    style: {
      cursor: "pointer"
    }
  }, React.createElement("span", {
    className: "n-dot"
  }), label)))), React.createElement("div", {
    className: "side-card",
    style: {
      background: "var(--accent-soft)",
      borderColor: "transparent"
    }
  }, React.createElement("h3", {
    style: {
      color: "var(--accent-ink)"
    }
  }, "Phase"), React.createElement("div", {
    style: {
      fontFamily: "var(--display)",
      fontWeight: 800,
      fontSize: "22px",
      color: "var(--accent-ink)",
      letterSpacing: "-.02em"
    }
  }, phase.label), React.createElement("div", {
    style: {
      fontSize: "14px",
      color: "var(--accent-ink)",
      opacity: .8,
      marginTop: "2px"
    }
  }, phase.name), React.createElement("p", {
    style: {
      fontSize: "13.5px",
      color: "var(--accent-ink)",
      opacity: .85,
      marginTop: "10px",
      lineHeight: 1.5
    }
  }, phase.tagline))));
}
window.StrategyDetail = StrategyDetail;

/* ---- QUICK-REFERENCE CARD (one page, printable) ------------------------- */
function QRCard({
  s
}) {
  const ctx = useCtx();
  const C = ctx.content;
  const phase = C.phases.find(p => p.id === s.phase);
  const evidence = (s.research || []).map(rid => C.research.find(r => r.id === rid)).filter(Boolean);
  /* ord: numbered. tick: numbered to match the coaching card, with a box to mark the chosen step.
     note: a line of small print under the list. */
  const Col = (title, icon, items, ord, opts) => items && items.length ? React.createElement("div", {
    className: "qr-col"
  }, React.createElement("div", {
    className: "qr-col-h"
  }, React.createElement(Icon, {
    name: icon,
    size: 16
  }), title), React.createElement(ord ? "ol" : "ul", {
    className: "qr-list" + (ord ? " ord" : "") + (opts && opts.tick ? " tick" : "")
  }, items.map((it, i) => React.createElement("li", {
    key: i
  }, it, opts && opts.tick && React.createElement("span", {
    className: "qr-tick",
    "aria-hidden": "true"
  })))), opts && opts.note && React.createElement("p", {
    className: "qr-note"
  }, opts.note)) : null;
  return React.createElement("article", {
    className: "qr-card"
  }, React.createElement("header", {
    className: "qr-head"
  }, React.createElement("div", {
    className: "qr-ic"
  }, React.createElement(Icon, {
    name: s.icon,
    size: 30
  })), React.createElement("div", {
    className: "qr-titles"
  }, React.createElement("div", {
    className: "qr-phase"
  }, phase.label + " \u00b7 " + phase.name), React.createElement("h1", null, s.title)), React.createElement("img", {
    className: "qr-crest",
    src: C.meta.logo || "icons/shield.png",
    alt: ""
  })), React.createElement("p", {
    className: "qr-purpose text-pretty"
  }, s.purpose), React.createElement("div", {
    className: "qr-grid"
  }, Col("When to use it", "eye", s.useWhen), Col("Teacher steps", "steps", s.steps, true), Col("Routines for children", "active-listening", s.routines), Col("Excellent execution", "praise", s.excellent, true, { tick: true }), Col("Common errors", "warn", s.errors), Col("Inclusion \u00b7 SEND", "inclusion", s.inclusion, false, { note: C.meta.inclusionNote })), C.dialogue && C.dialogue.sections && C.dialogue.sections[s.phase] && React.createElement("div", {
    className: "qr-dialogue"
  }, React.createElement("div", {
    className: "qr-dlg-h"
  }, React.createElement(Icon, {
    name: "think-pair-share",
    size: 15
  }), "Professional dialogue focus", React.createElement("span", {
    className: "qr-dlg-stage"
  }, "Cycle stage " + C.dialogue.sections[s.phase].stage + " \u00b7 " + (C.dialogue.cycle[C.dialogue.sections[s.phase].stage - 1] || {}).title)), React.createElement("ul", {
    className: "qr-dlg-list"
  }, C.dialogue.sections[s.phase].questions.map((q, i) => React.createElement("li", {
    key: i
  }, q))), React.createElement("div", {
    className: "qr-dlg-cite"
  }, "Adapted from the " + C.dialogue.sourceTitle + " \u2014 " + C.dialogue.sourceOrg)), React.createElement("footer", {
    className: "qr-foot"
  }, React.createElement("span", null, C.meta.school + " \u00b7 " + C.meta.title + " \u00b7 v" + C.meta.version + ", " + C.meta.updated), evidence.length > 0 && React.createElement("span", {
    className: "qr-ev"
  }, "Evidence: " + evidence.map(e => e.who).join(" \u00b7 "))));
}
window.QRCard = QRCard;
function CardView({
  id
}) {
  const ctx = useCtx();
  const C = ctx.content;
  const s = C.strategies.find(x => x.id === id);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);
  if (!s) return React.createElement("div", {
    className: "page"
  }, "Not found.");

  /* share links — send a summary + a direct link to this card on the live site */
  const shareUrl = location.origin + location.pathname + "#/card/" + s.id;
  const shareText = s.title + " — " + C.meta.title + " (" + C.meta.school + ")\n\n" + s.purpose + "\n\nOpen the quick-reference card: " + shareUrl;
  const mailHref = "mailto:?subject=" + encodeURIComponent(s.title + " — " + C.meta.title) + "&body=" + encodeURIComponent(shareText);
  const waHref = "https://wa.me/?text=" + encodeURIComponent(shareText);
  return React.createElement("div", {
    className: "card-page view-enter",
    style: phaseVars(s.phase)
  }, React.createElement("div", {
    className: "qr-toolbar no-print"
  }, React.createElement("a", {
    className: "dt-back",
    href: "#/strategy/" + s.id,
    onClick: e => {
      e.preventDefault();
      ctx.go({ view: "strategy", id: s.id });
    }
  }, React.createElement(Icon, {
    name: "arrow-left",
    size: 16
  }), "Full strategy"), React.createElement("div", {
    className: "qr-share"
  }, React.createElement("a", {
    className: "act-btn",
    href: mailHref,
    title: "Share this card by email"
  }, React.createElement(Icon, {
    name: "mail",
    size: 18
  }), "Email"), React.createElement("a", {
    className: "act-btn",
    href: waHref,
    target: "_blank",
    rel: "noopener noreferrer",
    title: "Share this card on WhatsApp"
  }, React.createElement(Icon, {
    name: "whatsapp",
    size: 18
  }), "WhatsApp"), React.createElement("button", {
    className: "act-btn primary",
    onClick: () => window.print()
  }, React.createElement(Icon, {
    name: "print",
    size: 18
  }), "Print this card"))), React.createElement(QRCard, {
    s
  }));
}
function CardsView({
  phase
}) {
  const ctx = useCtx();
  const C = ctx.content;
  const p = C.phases.find(x => x.id === phase);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [phase]);
  if (!p) return React.createElement("div", {
    className: "page"
  }, "Phase not found.");
  const list = C.strategies.filter(s => s.phase === phase && !s.hidden);
  return React.createElement("div", {
    className: "card-page cards-all view-enter",
    style: phaseVars(phase)
  }, React.createElement("div", {
    className: "qr-toolbar no-print"
  }, React.createElement("a", {
    className: "dt-back",
    href: "#/",
    onClick: e => {
      e.preventDefault();
      ctx.go({ view: "home" });
    }
  }, React.createElement(Icon, {
    name: "arrow-left",
    size: 16
  }), "Back to journey"), React.createElement("button", {
    className: "act-btn primary",
    onClick: () => window.print()
  }, React.createElement(Icon, {
    name: "print",
    size: 18
  }), "Print all " + list.length + " cards")), React.createElement("div", {
    className: "cards-intro no-print"
  }, React.createElement("div", {
    className: "kicker"
  }, p.label + " \u00b7 " + p.name), React.createElement("h1", {
    className: "text-pretty"
  }, "Quick-reference cards"), React.createElement("p", {
    className: "text-pretty"
  }, "One card per strategy \u2014 print the set for the staffroom wall or planning folders.")), list.map(s => React.createElement(QRCard, {
    key: s.id,
    s
  })));
}
window.CardView = CardView;
window.CardsView = CardsView;
})();


(function(){
/* ===== access gate — one-time, light-touch email capture ===== */
(function () {
  const {
    useState
  } = React;
  const GATE_KEY = "pbpro-access-v1";
  /* The gate key holds only a flag and a time. Name and email go to the school's form and are not
     kept in the browser, so the next person to use a shared device cannot read them. A record
     saved by an earlier version is trimmed the first time it is read. */
  function readAccess() {
    try {
      const r = JSON.parse(localStorage.getItem(GATE_KEY) || "null");
      if (!r || typeof r !== "object") return null;
      if ("name" in r || "email" in r || "school" in r || "role" in r) {
        const slim = { ok: true, ts: r.ts || new Date().toISOString() };
        try { localStorage.setItem(GATE_KEY, JSON.stringify(slim)); } catch (e) {}
        return slim;
      }
      return r;
    } catch (e) {
      return null;
    }
  }
  function privacyText(meta) {
    return "Your name and email, and your school and role if you give them, go to " + (meta.school || "the school") + " so we can see who is using the playbook. They are held for us by our website host, Netlify. They are not kept in this browser, are never sold and are never used for marketing. To see your details or have them removed, email " + (meta.contact || "the school office") + ".";
  }
  /* footer: "Clear my notes and details" */
  function clearMyData() {
    if (!confirm("Clear from this device:\n\n\u2022 your reflections on strategies\n\u2022 your action plan\n\u2022 your \u201Ctried\u201D marks\n\u2022 the record that you have opened the playbook (you will be asked for your name and email next time)\n\nEdits made in Edit mode are not affected. This cannot be undone.")) return;
    ["pbpro-notes-v1", "pbpro-plan-v1", "pbpro-tried-v1", GATE_KEY].forEach(k => { try { localStorage.removeItem(k); } catch (e) {} });
    location.hash = "#/";
    location.reload();
  }
  window.privacyText = privacyText;
  window.clearMyData = clearMyData;
  function AccessGate({
    meta,
    onUnlock
  }) {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [school, setSchool] = useState("");
    const [role, setRole] = useState("");
    const [err, setErr] = useState("");
    const [busy, setBusy] = useState(false);
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    const [errField, setErrField] = useState("");
    const fail = (field, msg) => {
      setErr(msg);
      setErrField(field);
      const el = document.getElementById("gate-" + field);
      if (el) el.focus();
    };
    const submit = async e => {
      e.preventDefault();
      if (!name.trim()) return fail("name", "Please enter your name.");
      if (!emailOk) return fail("email", "Please enter a valid email address.");
      setErrField("");
      setErr("");
      setBusy(true);
      const record = {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        school: school.trim(),
        role,
        ts: new Date().toISOString()
      };
      try {
        await fetch("/", {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded"
          },
          body: new URLSearchParams({
            "form-name": "playbook-access",
            "bot-field": "",
            ...record
          }).toString()
        });
      } catch (_e) {/* offline or local preview — never block access */}
      const flag = { ok: true, ts: record.ts };
      try {
        localStorage.setItem(GATE_KEY, JSON.stringify(flag));
      } catch (_e) {}
      onUnlock(flag);
    };
    return React.createElement("div", {
      className: "gate",
      role: "dialog",
      "aria-modal": true,
      "aria-label": "Get access to the playbook"
    }, React.createElement("div", {
      className: "gate-card"
    }, React.createElement("img", {
      className: "gate-logo",
      src: !meta.logo || meta.logo === "icons/shield.png" ? "icons/shield-sm.png" : meta.logo,
      alt: ""
    }), React.createElement("div", {
      className: "kicker"
    }, meta.school), React.createElement("h1", null, "Teaching & Learning Playbook"), React.createElement("p", {
      className: "gate-lead text-pretty"
    }, "Tell us who you are and the playbook opens straight away \u2014 no account, no password, and you won\u2019t be asked again on this device."), React.createElement("form", {
      className: "gate-form",
      onSubmit: submit,
      noValidate: true
    }, React.createElement("div", {
      className: "gate-field"
    }, React.createElement("label", {
      htmlFor: "gate-name"
    }, "Name"), React.createElement("input", {
      id: "gate-name",
      type: "text",
      autoComplete: "name",
      required: true,
      "aria-required": "true",
      "aria-invalid": errField === "name" ? "true" : undefined,
      "aria-describedby": errField === "name" ? "gate-err" : undefined,
      value: name,
      autoFocus: true,
      placeholder: "Your name",
      onChange: e => setName(e.target.value)
    })), React.createElement("div", {
      className: "gate-field"
    }, React.createElement("label", {
      htmlFor: "gate-email"
    }, "Email"), React.createElement("input", {
      id: "gate-email",
      type: "email",
      autoComplete: "email",
      required: true,
      "aria-required": "true",
      "aria-invalid": errField === "email" ? "true" : undefined,
      "aria-describedby": errField === "email" ? "gate-err" : undefined,
      value: email,
      placeholder: "you@school.org.uk",
      onChange: e => setEmail(e.target.value)
    })), React.createElement("div", {
      className: "gate-field"
    }, React.createElement("label", {
      htmlFor: "gate-school"
    }, "School ", React.createElement("span", {
      className: "opt"
    }, "\u2014 optional")), React.createElement("input", {
      id: "gate-school",
      type: "text",
      autoComplete: "organization",
      value: school,
      placeholder: "Your school or trust",
      onChange: e => setSchool(e.target.value)
    })), React.createElement("div", {
      className: "gate-field"
    }, React.createElement("label", {
      htmlFor: "gate-role"
    }, "Role ", React.createElement("span", {
      className: "opt"
    }, "\u2014 optional")), React.createElement("select", {
      id: "gate-role",
      autoComplete: "organization-title",
      value: role,
      onChange: e => setRole(e.target.value)
    }, ["", "Teacher", "Senior leader", "Teaching assistant", "ECT / trainee", "Governor", "Other"].map(r => React.createElement("option", {
      key: r,
      value: r
    }, r === "" ? "Choose a role\u2026" : r)))), err && React.createElement("div", {
      id: "gate-err",
      className: "gate-err",
      role: "alert"
    }, err), React.createElement("button", {
      className: "gate-btn",
      type: "submit",
      disabled: busy
    }, busy ? "Opening\u2026" : "Open the playbook", !busy && React.createElement(Icon, {
      name: "arrow-right",
      size: 17
    }))), React.createElement("p", {
      className: "gate-note"
    }, "We use this to see who is using the playbook. It is never sold or used for marketing."), React.createElement("details", {
      className: "gate-privacy"
    }, React.createElement("summary", null, "How we use your details"), React.createElement("p", null, privacyText(meta))), React.createElement("div", {
      className: "gate-foot"
    }, React.createElement("span", null, meta.title || "Teaching & Learning Playbook"), React.createElement("span", null, "Version " + (meta.version || 1)))));
  }
  window.AccessGate = AccessGate;

  /* ---- enquiry form: for another school asking about the playbook or peer coaching.
          Open without the access gate. Sends to the Netlify form "playbook-enquiry". ---- */
  function EnquiryView({ meta }) {
    const [f, setF] = useState({ name: "", email: "", school: "", role: "", interest: "", message: "" });
    const [err, setErr] = useState("");
    const [errField, setErrField] = useState("");
    const [busy, setBusy] = useState(false);
    const [state, setState] = useState("");      /* "" | "sent" | "failed" */
    const set = k => e => setF(Object.assign({}, f, { [k]: e.target.value }));
    const fail = (field, msg) => {
      setErr(msg); setErrField(field);
      const el = document.getElementById("enq-" + field);
      if (el) el.focus();
    };
    const submit = async e => {
      e.preventDefault();
      if (busy) return;
      if (!f.name.trim()) return fail("name", "Please enter your name.");
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) return fail("email", "Please enter a valid email address.");
      if (!f.school.trim()) return fail("school", "Please enter your school or trust.");
      setErr(""); setErrField(""); setBusy(true);
      let ok = false;
      try {
        const r = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: new URLSearchParams({
            "form-name": "playbook-enquiry", "bot-field": "",
            name: f.name.trim(), email: f.email.trim(), school: f.school.trim(), role: f.role,
            interest: f.interest, message: f.message.trim(), ts: new Date().toISOString()
          }).toString()
        });
        ok = !!(r && r.ok);
      } catch (_e) {}
      setBusy(false);
      setState(ok ? "sent" : "failed");
    };
    const field = (id, label, input, optional) => React.createElement("div", { className: "gate-field" },
      React.createElement("label", { htmlFor: "enq-" + id }, label, optional && React.createElement("span", { className: "opt" }, " (optional)")), input);
    const attrs = (id, required) => ({
      id: "enq-" + id, value: f[id], onChange: set(id), required: required || undefined,
      "aria-required": required ? "true" : undefined,
      "aria-invalid": errField === id ? "true" : undefined,
      "aria-describedby": errField === id ? "enq-err" : undefined
    });
    const contact = meta.contact || "the school office";
    return React.createElement("main", { className: "gate enquiry", id: "main-content" }, React.createElement("div", { className: "gate-card" },
      React.createElement("img", { className: "gate-logo", src: !meta.logo || meta.logo === "icons/shield.png" ? "icons/shield-sm.png" : meta.logo, alt: "" }),
      React.createElement("div", { className: "kicker" }, meta.school),
      React.createElement("h1", null, "Ask about the playbook"),
      state === "sent" ? React.createElement("div", { className: "enq-done", role: "status" },
        React.createElement("p", { className: "gate-lead" }, "Thank you. Your enquiry has been sent to " + meta.school + ". We reply by email, usually within a school week."),
        React.createElement("a", { className: "gate-btn", href: "#/" }, "Open the playbook")) :
      React.createElement(React.Fragment, null,
        React.createElement("p", { className: "gate-lead text-pretty" }, "For schools that want to know more, arrange a 45-minute introduction or be sent our case studies when they are written."),
        React.createElement("form", { className: "gate-form", onSubmit: submit, noValidate: true },
          field("name", "Name", React.createElement("input", Object.assign({ type: "text", autoComplete: "name" }, attrs("name", true)))),
          field("email", "Email", React.createElement("input", Object.assign({ type: "email", autoComplete: "email" }, attrs("email", true)))),
          field("school", "School or trust", React.createElement("input", Object.assign({ type: "text", autoComplete: "organization" }, attrs("school", true)))),
          field("role", "Role", React.createElement("select", Object.assign({ autoComplete: "organization-title" }, attrs("role")),
            ["", "Headteacher", "Senior leader", "Teacher", "Governor or trustee", "Other"].map(r => React.createElement("option", { key: r, value: r }, r === "" ? "Choose a role" : r))), true),
          field("interest", "What would you like?", React.createElement("select", attrs("interest"),
            ["", "A 45-minute introduction", "The case studies when they are written", "To ask a question"].map(r => React.createElement("option", { key: r, value: r }, r === "" ? "Choose one" : r))), true),
          field("message", "Message", React.createElement("textarea", Object.assign({ rows: 4, maxLength: 2000 }, attrs("message"))), true),
          err && React.createElement("div", { id: "enq-err", className: "gate-err", role: "alert" }, err),
          state === "failed" && React.createElement("div", { className: "gate-err", role: "alert" }, "Your enquiry could not be sent. Please try again, or email " + contact + "."),
          React.createElement("button", { className: "gate-btn", type: "submit", disabled: busy }, busy ? "Sending\u2026" : "Send enquiry")),
        React.createElement("p", { className: "gate-note" }, "Your details go to " + meta.school + " so we can reply. They are held for us by our website host, Netlify, and are never sold or used for marketing. To see them or have them removed, email " + contact + "."),
        React.createElement("p", { className: "gate-note" }, React.createElement("a", { href: "#/" }, "Go to the playbook")))));
  }
  window.EnquiryView = EnquiryView;
  window.readAccess = readAccess;
  window.GATE_KEY = GATE_KEY;

  /* ---- review tab: quick staff feedback → Netlify form "playbook-review" ---- */
  function ReviewTab() {
    const [open, setOpen] = useState(false);
    const [stars, setStars] = useState(0);
    const [msg, setMsg] = useState("");
    const [sent, setSent] = useState(false);
    const [busy, setBusy] = useState(false);
    React.useEffect(() => {
      /* the footer's "Leave a review" link opens the same panel (the edge tab is hidden on a phone) */
      const on = () => setOpen(true);
      window.addEventListener("pb-open-review", on);
      return () => window.removeEventListener("pb-open-review", on);
    }, []);
    const send = async () => {
      if (!stars && !msg.trim()) return;
      setBusy(true);
      const who = readAccess() || {};
      try {
        await fetch("/", {
          method: "POST",
          headers: {
            "Content-Type": "application/x-www-form-urlencoded"
          },
          body: new URLSearchParams({
            "form-name": "playbook-review",
            "bot-field": "",
            stars: String(stars),
            message: msg.trim(),
            name: who.name || "",
            email: who.email || "",
            page: location.hash || "#/",
            ts: new Date().toISOString()
          }).toString()
        });
      } catch (_e) {}
      setBusy(false);
      setSent(true);
      setTimeout(() => {
        setOpen(false);
        setSent(false);
        setStars(0);
        setMsg("");
      }, 1600);
    };
    return React.createElement(React.Fragment, null, !open && React.createElement("button", {
      className: "review-tab no-print",
      onClick: () => setOpen(true),
      "aria-label": "Leave a review of the playbook"
    }, "Review"), open && React.createElement("div", {
      className: "review-panel no-print",
      role: "dialog",
      "aria-label": "Review the playbook",
      onKeyDown: e => {
        if (e.key === "Escape") setOpen(false);
      }
    }, React.createElement("button", {
      className: "rv-x",
      "aria-label": "Close",
      onClick: () => setOpen(false)
    }, React.createElement(Icon, {
      name: "close",
      size: 15
    })), sent ? React.createElement("p", {
      className: "rv-thanks"
    }, React.createElement(Icon, {
      name: "check-circle",
      size: 18
    }), "Thank you \u2014 received.") : React.createElement(React.Fragment, null, React.createElement("h4", null, "How is the playbook?"), React.createElement("div", {
      className: "rv-stars",
      role: "radiogroup",
      "aria-label": "Rating out of five"
    }, [1, 2, 3, 4, 5].map(n => React.createElement("button", {
      key: n,
      className: "rv-star" + (n <= stars ? " on" : ""),
      role: "radio",
      "aria-checked": n === stars,
      "aria-label": n + " star" + (n === 1 ? "" : "s"),
      onClick: () => setStars(n)
    }, React.createElement(Icon, {
      name: "praise",
      size: 22
    })))), React.createElement("textarea", {
      className: "rv-msg",
      rows: 3,
      "aria-label": "Your comments",
      value: msg,
      autoFocus: true,
      placeholder: "What\u2019s working? What\u2019s missing?",
      onChange: e => setMsg(e.target.value)
    }), React.createElement("button", {
      className: "gate-btn rv-send",
      disabled: busy || !stars && !msg.trim(),
      onClick: send
    }, busy ? "Sending\u2026" : "Send review"))));
  }
  window.ReviewTab = ReviewTab;
})();
})();
