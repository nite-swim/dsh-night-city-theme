window.__ModuleLoader__.load({
  id: 'dsh-night-city-theme',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useCallback, useEffect, useRef, useState } = React;

    const THEME_ID = 'night-city';
    const TRAUMA_THEME_ID = 'night-city-trauma';
    const isNightCityThemeId = (id) => id === THEME_ID || id === TRAUMA_THEME_ID;
    const NAMESPACE = 'night-city-theme';
    const STORAGE_KEY = 'dsh.night-city-theme.enabled';
    const PALETTE_STORAGE_KEY = 'dsh.night-city-theme.palette';
    const GLITCH_INTERVAL_STORAGE_KEY = 'dsh.night-city-theme.glitch-interval';
    const GLITCH_JITTER_STORAGE_KEY = 'dsh.night-city-theme.glitch-jitter';
    const DEFAULT_GLITCH_INTERVAL = 20;
    const GLITCH_MODE = 'horizontal';
    const GLITCH_PULSE_MS = 420;
    const GLITCH_BAND_MIN = 3;
    const GLITCH_BAND_MAX = 7;
    const DEFAULT_PALETTE = 'hazard';
    const BUILT_IN_PREFERENCES = ['light', 'dark', 'system'];
    const PALETTE_ORDER = ['hazard', 'streetkid', 'trauma', 'arasaka', 'militech', 'kangtao', 'corpo', 'nomad', 'afterlife', 'lizzies', 'netwatch', 'ncpd'];
    const PALETTES = {
  "hazard": {
    "id": "hazard",
    "swatch": [
      "#f3e600",
      "#2de2e6"
    ],
    "accent": "#f3e600",
    "accentRgb": "243, 230, 0",
    "accentDim": "#7a7300",
    "accentBright": "#fff15a",
    "accentDeep": "#d4c900",
    "info": "#2de2e6",
    "infoRgb": "45, 226, 230",
    "idle": "#2de2e6",
    "warn": "#f3e600",
    "warnHi": "#fff36b",
    "warnBg": "#3b3606",
    "infoFill": "#0e6f86",
    "infoHover": "#0d7890",
    "green": "#2be3a2",
    "red": "#ff4d6d",
    "ink": "#060a12",
    "clearance": "#ffbb4a"
  },
  "streetkid": {
    "id": "streetkid",
    "swatch": [
      "#ff2f87",
      "#38e8ff"
    ],
    "accent": "#ff2f87",
    "accentRgb": "255, 47, 135",
    "accentDim": "#7f1743",
    "accentBright": "#ff7ab2",
    "accentDeep": "#bf1f62",
    "info": "#38e8ff",
    "infoRgb": "56, 232, 255",
    "idle": "#38e8ff",
    "warn": "#ffd84a",
    "warnHi": "#ffe88a",
    "warnBg": "#3b3315",
    "infoFill": "#0c6278",
    "infoHover": "#0f7890",
    "green": "#2be3a2",
    "red": "#ff4d6d",
    "ink": "#060a12",
    "clearance": "#ffbb4a"
  },
  "trauma": {
    "id": "trauma",
    "swatch": [
      "#00ffa3",
      "#006e56"
    ],
    "accent": "#006e56",
    "accentRgb": "0, 110, 86",
    "accentDim": "#8fc4b2",
    "accentBright": "#5cffc0",
    "accentDeep": "#00c98c",
    "info": "#0a6c7c",
    "infoRgb": "10, 108, 124",
    "idle": "#0a6c7c",
    "warn": "#a9580f",
    "warnHi": "#d57a24",
    "warnBg": "#f9e8d5",
    "infoFill": "#0a6c7c",
    "infoHover": "#0e8395",
    "green": "#147a5b",
    "red": "#c22f4b",
    "ink": "#06241d",
    "clearance": "#a9580f"
  },
  "arasaka": {
    "id": "arasaka",
    "swatch": [
      "#ff3150",
      "#c9a45d"
    ],
    "accent": "#ff3150",
    "accentRgb": "255, 49, 80",
    "accentDim": "#7a1b2e",
    "accentBright": "#ff6a7d",
    "accentDeep": "#c7213e",
    "info": "#c9a45d",
    "infoRgb": "201, 164, 93",
    "idle": "#d8e2ef",
    "warn": "#ffb000",
    "warnHi": "#ffd463",
    "warnBg": "#3a2a0f",
    "infoFill": "#8a6736",
    "infoHover": "#a17d43",
    "green": "#2be3a2",
    "red": "#ff3150",
    "ink": "#09090d",
    "clearance": "#ff8a3d",
    "running": "#c9a45d",
    "runningDim": "#755126"
  },
  "militech": {
    "id": "militech",
    "swatch": [
      "#b7d94a",
      "#d7e2c4"
    ],
    "accent": "#b7d94a",
    "accentRgb": "183, 217, 74",
    "accentDim": "#596d29",
    "accentBright": "#e3f581",
    "accentDeep": "#8aad2f",
    "info": "#d7e2c4",
    "infoRgb": "215, 226, 196",
    "idle": "#83c5c9",
    "warn": "#ffb000",
    "warnHi": "#ffd463",
    "warnBg": "#35260a",
    "infoFill": "#526a4f",
    "infoHover": "#657f5c",
    "green": "#2be3a2",
    "red": "#ff4d6d",
    "ink": "#0b110a",
    "clearance": "#ffb000",
    "running": "#b7d94a",
    "runningDim": "#596d29"
  },
  "kangtao": {
    "id": "kangtao",
    "swatch": [
      "#18d6d2",
      "#e2483d"
    ],
    "accent": "#18d6d2",
    "accentRgb": "24, 214, 210",
    "accentDim": "#0e6f73",
    "accentBright": "#6beae4",
    "accentDeep": "#0b9498",
    "info": "#e2483d",
    "infoRgb": "226, 72, 61",
    "idle": "#f2e8d5",
    "warn": "#f0a04b",
    "warnHi": "#ffc77d",
    "warnBg": "#3b2a12",
    "infoFill": "#8c3b2f",
    "infoHover": "#a54436",
    "green": "#2be3a2",
    "red": "#ff4d6d",
    "ink": "#061016",
    "clearance": "#f0a04b",
    "running": "#18d6d2",
    "runningDim": "#0e6f73"
  },
  "corpo": {
    "id": "corpo",
    "swatch": [
      "#b7c6d9",
      "#d4af72"
    ],
    "accent": "#b7c6d9",
    "accentRgb": "183, 198, 217",
    "accentDim": "#5d6f83",
    "accentBright": "#d5e2f2",
    "accentDeep": "#8799ad",
    "info": "#d4af72",
    "infoRgb": "212, 175, 114",
    "idle": "#7f93a8",
    "warn": "#d4af72",
    "warnHi": "#e9d29c",
    "warnBg": "#332b1b",
    "infoFill": "#6b5838",
    "infoHover": "#816a43",
    "green": "#2be3a2",
    "red": "#ff4d6d",
    "ink": "#0a0d14",
    "clearance": "#d4af72",
    "running": "#7cc8ff",
    "runningDim": "#3f6f91"
  },
  "nomad": {
    "id": "nomad",
    "swatch": [
      "#ff914d",
      "#58d6ce"
    ],
    "accent": "#ff914d",
    "accentRgb": "255, 145, 77",
    "accentDim": "#8c4420",
    "accentBright": "#ffb27a",
    "accentDeep": "#d96b2f",
    "info": "#58d6ce",
    "infoRgb": "88, 214, 206",
    "idle": "#d9c39a",
    "warn": "#ffd166",
    "warnHi": "#ffe08a",
    "warnBg": "#3a2e14",
    "infoFill": "#2b6f6c",
    "infoHover": "#378984",
    "green": "#2be3a2",
    "red": "#ff4d6d",
    "ink": "#0d0b08",
    "clearance": "#ffd166",
    "running": "#ff914d",
    "runningDim": "#8c4420"
  },
  "afterlife": {
    "id": "afterlife",
    "swatch": [
      "#8e7bff",
      "#69d6ff"
    ],
    "accent": "#8e7bff",
    "accentRgb": "142, 123, 255",
    "accentDim": "#463c9e",
    "accentBright": "#b9a8ff",
    "accentDeep": "#6f5ce6",
    "info": "#69d6ff",
    "infoRgb": "105, 214, 255",
    "idle": "#9fb8ff",
    "warn": "#ff6ca8",
    "warnHi": "#ffa6c4",
    "warnBg": "#3a1630",
    "infoFill": "#2d6b8a",
    "infoHover": "#3b809f",
    "green": "#2be3a2",
    "red": "#ff4d6d",
    "ink": "#080c1a",
    "clearance": "#ff6ca8",
    "running": "#8e7bff",
    "runningDim": "#463c9e"
  },
  "lizzies": {
    "id": "lizzies",
    "swatch": [
      "#c8ff4d",
      "#ff3fa4"
    ],
    "accent": "#c8ff4d",
    "accentRgb": "200, 255, 77",
    "accentDim": "#5a7a1e",
    "accentBright": "#e1ff8f",
    "accentDeep": "#9edc2e",
    "info": "#ff3fa4",
    "infoRgb": "255, 63, 164",
    "idle": "#e9d8ff",
    "warn": "#ffc857",
    "warnHi": "#ffd980",
    "warnBg": "#3a2b12",
    "infoFill": "#9a2668",
    "infoHover": "#b3327e",
    "green": "#2be3a2",
    "red": "#ff4d6d",
    "ink": "#0b0614",
    "clearance": "#ffc857",
    "running": "#c8ff4d",
    "runningDim": "#5a7a1e"
  },
  "netwatch": {
    "id": "netwatch",
    "swatch": [
      "#5be7ff",
      "#6c8cff"
    ],
    "accent": "#5be7ff",
    "accentRgb": "91, 231, 255",
    "accentDim": "#1d6d85",
    "accentBright": "#9cf3ff",
    "accentDeep": "#2bb6d4",
    "info": "#6c8cff",
    "infoRgb": "108, 140, 255",
    "idle": "#9ccfff",
    "warn": "#ffd166",
    "warnHi": "#ffdf94",
    "warnBg": "#362b12",
    "infoFill": "#3f5488",
    "infoHover": "#4d67a5",
    "green": "#2be3a2",
    "red": "#ff4d6d",
    "ink": "#040b12",
    "clearance": "#ffd166",
    "running": "#5be7ff",
    "runningDim": "#1d6d85"
  },
  "ncpd": {
    "id": "ncpd",
    "swatch": [
      "#49a7ff",
      "#ffc04d"
    ],
    "accent": "#49a7ff",
    "accentRgb": "73, 167, 255",
    "accentDim": "#1d537f",
    "accentBright": "#8bc9ff",
    "accentDeep": "#2e80cc",
    "info": "#ffc04d",
    "infoRgb": "255, 192, 77",
    "idle": "#9bb0c4",
    "warn": "#ffc04d",
    "warnHi": "#ffdb8a",
    "warnBg": "#3a2d0f",
    "infoFill": "#8c6220",
    "infoHover": "#a4732b",
    "green": "#2be3a2",
    "red": "#ff405b",
    "ink": "#131114",
    "clearance": "#ffc04d",
    "running": "#49a7ff",
    "runningDim": "#1d537f"
  }
};

    const SURFACE_CSS_VARIABLES = {
  "streetkid": {
    "--nc-grid-rgb": "118, 86, 149",
    "--nc-boot-bg": "#06030b",
    "--nc-boot-glow-rgb": "88, 24, 70",
    "--nc-boot-panel-bg": "linear-gradient(135deg, rgba(27, 12, 40, 0.97), rgba(12, 5, 20, 0.97))",
    "--nc-status-bg": "linear-gradient(90deg, rgba(19, 8, 26, 0.94), rgba(36, 16, 52, 0.86))",
    "--nc-msg-bg": "linear-gradient(140deg, #2a1537 0%, #1b0d29 58%, #13091e 100%)",
    "--nc-trace-bg": "linear-gradient(90deg, rgba(32, 15, 45, 0.96), rgba(15, 8, 24, 0.72))",
    "--nc-step-bg": "linear-gradient(180deg, rgba(28, 14, 41, 0.98), rgba(13, 7, 22, 0.98))",
    "--nc-composer-bg": "linear-gradient(150deg, #1d102d 0%, #140b21 60%, #100a1a 100%)",
    "--nc-panel-bg": "linear-gradient(155deg, #231333 0%, #180d27 56%, #10081b 100%)",
    "--nc-panel-bg-soft": "linear-gradient(155deg, rgba(35, 19, 51, 0.97) 0%, rgba(24, 13, 39, 0.97) 56%, rgba(16, 8, 27, 0.97) 100%)",
    "--nc-hovercard-bg-soft": "linear-gradient(155deg, rgba(35, 19, 51, 0.98) 0%, rgba(24, 13, 39, 0.98) 56%, rgba(16, 8, 27, 0.98) 100%)",
    "--nc-settings-card-bg": "linear-gradient(180deg, rgba(30, 16, 44, 0.94), rgba(16, 9, 26, 0.92))",
    "--nc-tooltip-bg": "linear-gradient(155deg, #291838 0%, #190e28 68%, #12091a 100%)",
    "--nc-header-bg": "linear-gradient(180deg, rgba(25, 13, 36, 0.8), rgba(17, 9, 27, 0.3) 72%, transparent)",
    "--nc-edge-a": "#21142f",
    "--nc-edge-b": "#1a1024",
    "--nc-edge-c": "#2b193a",
    "--nc-edge-focus": "#442b5e",
    "--nc-menu-icon": "#8ee6ff",
    "--nc-primary-gradient": "linear-gradient(135deg, #ff7ab2 0%, #ff2f87 48%, #bf1f62 100%)"
  },
  "trauma": {
    "--nc-grid-rgb": "0, 110, 86",
    "--nc-boot-bg": "#f0f7f2",
    "--nc-boot-glow-rgb": "0, 150, 115",
    "--nc-boot-panel-bg": "linear-gradient(135deg, #ffffff, #f4fbf7)",
    "--nc-status-bg": "linear-gradient(90deg, #e8fbf3, #f8fffc)",
    "--nc-msg-bg": "linear-gradient(140deg, #ffffff 0%, #f5fbf8 58%, #eef8f3 100%)",
    "--nc-trace-bg": "linear-gradient(90deg, #effaf5, #f9fffc)",
    "--nc-step-bg": "linear-gradient(180deg, #ffffff, #f4faf7)",
    "--nc-composer-bg": "linear-gradient(150deg, #ffffff 0%, #f9fffc 60%, #eefaf4 100%)",
    "--nc-panel-bg": "linear-gradient(155deg, #ffffff 0%, #f8fdfa 56%, #eef8f3 100%)",
    "--nc-panel-bg-soft": "linear-gradient(155deg, rgba(255, 255, 255, 0.97) 0%, rgba(248, 253, 250, 0.97) 56%, rgba(238, 248, 243, 0.97) 100%)",
    "--nc-hovercard-bg-soft": "linear-gradient(155deg, rgba(255, 255, 255, 0.98) 0%, rgba(248, 253, 250, 0.98) 56%, rgba(238, 248, 243, 0.98) 100%)",
    "--nc-settings-card-bg": "linear-gradient(180deg, #ffffff, #f2faf6)",
    "--nc-tooltip-bg": "linear-gradient(155deg, #ffffff, #f6fcf9)",
    "--nc-header-bg": "linear-gradient(180deg, rgba(255, 255, 255, 0.84), rgba(244, 251, 247, 0.3) 72%, transparent)",
    "--nc-edge-a": "#d6ebe2",
    "--nc-edge-b": "#e4f2ec",
    "--nc-edge-c": "#f0f8f4",
    "--nc-edge-focus": "#bfe5d6",
    "--nc-menu-icon": "#006e56",
    "--nc-primary-gradient": "linear-gradient(135deg, #8dffdc 0%, #00ffa3 48%, #00c98c 100%)"
  },
  "arasaka": {
    "--nc-grid-rgb": "255, 49, 80",
    "--nc-boot-bg": "#0b060a",
    "--nc-boot-glow-rgb": "150, 30, 50",
    "--nc-boot-panel-bg": "linear-gradient(135deg, rgba(26, 13, 19, 0.97), rgba(11, 5, 9, 0.97))",
    "--nc-status-bg": "linear-gradient(90deg, rgba(20, 10, 15, 0.94), rgba(36, 15, 23, 0.86))",
    "--nc-msg-bg": "linear-gradient(140deg, #24141b 0%, #160b12 58%, #0e080d 100%)",
    "--nc-trace-bg": "linear-gradient(90deg, rgba(28, 14, 20, 0.96), rgba(13, 8, 12, 0.72))",
    "--nc-step-bg": "linear-gradient(180deg, rgba(26, 13, 19, 0.98), rgba(12, 7, 11, 0.98))",
    "--nc-composer-bg": "linear-gradient(150deg, #1b1017 0%, #120b12 60%, #0b080d 100%)",
    "--nc-panel-bg": "linear-gradient(155deg, #1a1017 0%, #120b11 56%, #0b080d 100%)",
    "--nc-panel-bg-soft": "linear-gradient(155deg, rgba(26, 16, 23, 0.97) 0%, rgba(18, 11, 17, 0.97) 56%, rgba(11, 8, 13, 0.97) 100%)",
    "--nc-hovercard-bg-soft": "linear-gradient(155deg, rgba(26, 16, 23, 0.98) 0%, rgba(18, 11, 17, 0.98) 56%, rgba(11, 8, 13, 0.98) 100%)",
    "--nc-settings-card-bg": "linear-gradient(180deg, rgba(27, 14, 21, 0.94), rgba(12, 7, 12, 0.92))",
    "--nc-tooltip-bg": "linear-gradient(155deg, #21131a 0%, #140c13 68%, #0d080d 100%)",
    "--nc-header-bg": "linear-gradient(180deg, rgba(22, 11, 17, 0.82), rgba(12, 7, 11, 0.32) 72%, transparent)",
    "--nc-edge-a": "#301824",
    "--nc-edge-b": "#22121a",
    "--nc-edge-c": "#3f1d2b",
    "--nc-edge-focus": "#6b2b3f",
    "--nc-menu-icon": "#f0c7d0",
    "--nc-primary-gradient": "linear-gradient(135deg, #ff6a7d 0%, #ff3150 48%, #c7213e 100%)"
  },
  "militech": {
    "--nc-grid-rgb": "183, 217, 74",
    "--nc-boot-bg": "#070b08",
    "--nc-boot-glow-rgb": "80, 105, 40",
    "--nc-boot-panel-bg": "linear-gradient(135deg, rgba(20, 29, 17, 0.97), rgba(9, 14, 10, 0.97))",
    "--nc-status-bg": "linear-gradient(90deg, rgba(16, 23, 17, 0.94), rgba(32, 44, 25, 0.86))",
    "--nc-msg-bg": "linear-gradient(140deg, #1c271a 0%, #131b13 58%, #0c120e 100%)",
    "--nc-trace-bg": "linear-gradient(90deg, rgba(24, 34, 23, 0.96), rgba(13, 19, 14, 0.72))",
    "--nc-step-bg": "linear-gradient(180deg, rgba(22, 31, 21, 0.98), rgba(11, 17, 13, 0.98))",
    "--nc-composer-bg": "linear-gradient(150deg, #172118 0%, #101810 60%, #0b120d 100%)",
    "--nc-panel-bg": "linear-gradient(155deg, #182117 0%, #101611 56%, #0a100c 100%)",
    "--nc-panel-bg-soft": "linear-gradient(155deg, rgba(24, 33, 23, 0.97) 0%, rgba(16, 22, 17, 0.97) 56%, rgba(10, 16, 12, 0.97) 100%)",
    "--nc-hovercard-bg-soft": "linear-gradient(155deg, rgba(24, 33, 23, 0.98) 0%, rgba(16, 22, 17, 0.98) 56%, rgba(10, 16, 12, 0.98) 100%)",
    "--nc-settings-card-bg": "linear-gradient(180deg, rgba(24, 34, 22, 0.94), rgba(11, 17, 13, 0.92))",
    "--nc-tooltip-bg": "linear-gradient(155deg, #1f2b1d 0%, #131b13 68%, #0c120e 100%)",
    "--nc-header-bg": "linear-gradient(180deg, rgba(16, 23, 17, 0.82), rgba(11, 16, 12, 0.32) 72%, transparent)",
    "--nc-edge-a": "#263522",
    "--nc-edge-b": "#1a261b",
    "--nc-edge-c": "#354a2a",
    "--nc-edge-focus": "#57713d",
    "--nc-menu-icon": "#d7e2c4",
    "--nc-primary-gradient": "linear-gradient(135deg, #e3f581 0%, #b7d94a 48%, #8aad2f 100%)"
  },
  "kangtao": {
    "--nc-grid-rgb": "24, 214, 210",
    "--nc-boot-bg": "#040b10",
    "--nc-boot-glow-rgb": "14, 105, 110",
    "--nc-boot-panel-bg": "linear-gradient(135deg, rgba(16, 40, 46, 0.97), rgba(5, 14, 18, 0.97))",
    "--nc-status-bg": "linear-gradient(90deg, rgba(9, 24, 29, 0.94), rgba(19, 46, 52, 0.86))",
    "--nc-msg-bg": "linear-gradient(140deg, #102a2e 0%, #0b1f25 58%, #08171c 100%)",
    "--nc-trace-bg": "linear-gradient(90deg, rgba(16, 42, 46, 0.96), rgba(7, 19, 23, 0.72))",
    "--nc-step-bg": "linear-gradient(180deg, rgba(15, 38, 42, 0.98), rgba(6, 16, 20, 0.98))",
    "--nc-composer-bg": "linear-gradient(150deg, #0f2529 0%, #0a1b21 60%, #07141a 100%)",
    "--nc-panel-bg": "linear-gradient(155deg, #0e2228 0%, #0a1a20 56%, #071016 100%)",
    "--nc-panel-bg-soft": "linear-gradient(155deg, rgba(14, 34, 40, 0.97) 0%, rgba(10, 26, 32, 0.97) 56%, rgba(7, 16, 22, 0.97) 100%)",
    "--nc-hovercard-bg-soft": "linear-gradient(155deg, rgba(14, 34, 40, 0.98) 0%, rgba(10, 26, 32, 0.98) 56%, rgba(7, 16, 22, 0.98) 100%)",
    "--nc-settings-card-bg": "linear-gradient(180deg, rgba(15, 37, 43, 0.94), rgba(7, 18, 23, 0.92))",
    "--nc-tooltip-bg": "linear-gradient(155deg, #102a2f 0%, #0b1d22 68%, #071319 100%)",
    "--nc-header-bg": "linear-gradient(180deg, rgba(11, 29, 34, 0.82), rgba(6, 17, 21, 0.32) 72%, transparent)",
    "--nc-edge-a": "#13363d",
    "--nc-edge-b": "#0f2b32",
    "--nc-edge-c": "#1b454d",
    "--nc-edge-focus": "#2c6f78",
    "--nc-menu-icon": "#8be6e0",
    "--nc-primary-gradient": "linear-gradient(135deg, #6beae4 0%, #18d6d2 48%, #0b9498 100%)"
  },
  "corpo": {
    "--nc-grid-rgb": "183, 198, 217",
    "--nc-boot-bg": "#070a10",
    "--nc-boot-glow-rgb": "75, 90, 115",
    "--nc-boot-panel-bg": "linear-gradient(135deg, rgba(24, 31, 45, 0.97), rgba(8, 12, 19, 0.97))",
    "--nc-status-bg": "linear-gradient(90deg, rgba(15, 21, 32, 0.94), rgba(34, 43, 57, 0.86))",
    "--nc-msg-bg": "linear-gradient(140deg, #1b2432 0%, #131b28 58%, #0d131d 100%)",
    "--nc-trace-bg": "linear-gradient(90deg, rgba(24, 33, 48, 0.96), rgba(11, 17, 26, 0.72))",
    "--nc-step-bg": "linear-gradient(180deg, rgba(21, 30, 43, 0.98), rgba(9, 14, 22, 0.98))",
    "--nc-composer-bg": "linear-gradient(150deg, #182231 0%, #101825 60%, #0b111b 100%)",
    "--nc-panel-bg": "linear-gradient(155deg, #161e2c 0%, #101723 56%, #0b111b 100%)",
    "--nc-panel-bg-soft": "linear-gradient(155deg, rgba(22, 30, 44, 0.97) 0%, rgba(16, 23, 35, 0.97) 56%, rgba(11, 17, 27, 0.97) 100%)",
    "--nc-hovercard-bg-soft": "linear-gradient(155deg, rgba(22, 30, 44, 0.98) 0%, rgba(16, 23, 35, 0.98) 56%, rgba(11, 17, 27, 0.98) 100%)",
    "--nc-settings-card-bg": "linear-gradient(180deg, rgba(23, 31, 46, 0.94), rgba(10, 16, 26, 0.92))",
    "--nc-tooltip-bg": "linear-gradient(155deg, #1a2333 0%, #111927 68%, #0b111b 100%)",
    "--nc-header-bg": "linear-gradient(180deg, rgba(15, 22, 34, 0.82), rgba(9, 14, 23, 0.32) 72%, transparent)",
    "--nc-edge-a": "#263247",
    "--nc-edge-b": "#1d2838",
    "--nc-edge-c": "#314057",
    "--nc-edge-focus": "#526b8b",
    "--nc-menu-icon": "#dbe5f2",
    "--nc-primary-gradient": "linear-gradient(135deg, #d5e2f2 0%, #b7c6d9 48%, #8b9db2 100%)"
  },
  "nomad": {
    "--nc-grid-rgb": "255, 145, 77",
    "--nc-boot-bg": "#0a0704",
    "--nc-boot-glow-rgb": "130, 63, 24",
    "--nc-boot-panel-bg": "linear-gradient(135deg, rgba(34, 23, 13, 0.97), rgba(13, 8, 4, 0.97))",
    "--nc-status-bg": "linear-gradient(90deg, rgba(24, 16, 9, 0.94), rgba(46, 32, 18, 0.86))",
    "--nc-msg-bg": "linear-gradient(140deg, #2a1c11 0%, #1c120b 58%, #130b06 100%)",
    "--nc-trace-bg": "linear-gradient(90deg, rgba(36, 24, 14, 0.96), rgba(15, 9, 5, 0.72))",
    "--nc-step-bg": "linear-gradient(180deg, rgba(32, 21, 12, 0.98), rgba(13, 8, 5, 0.98))",
    "--nc-composer-bg": "linear-gradient(150deg, #22160d 0%, #180f09 60%, #100a06 100%)",
    "--nc-panel-bg": "linear-gradient(155deg, #22160d 0%, #180f09 56%, #0e0905 100%)",
    "--nc-panel-bg-soft": "linear-gradient(155deg, rgba(34, 22, 13, 0.97) 0%, rgba(24, 15, 9, 0.97) 56%, rgba(14, 9, 5, 0.97) 100%)",
    "--nc-hovercard-bg-soft": "linear-gradient(155deg, rgba(34, 22, 13, 0.98) 0%, rgba(24, 15, 9, 0.98) 56%, rgba(14, 9, 5, 0.98) 100%)",
    "--nc-settings-card-bg": "linear-gradient(180deg, rgba(33, 21, 13, 0.94), rgba(15, 9, 5, 0.92))",
    "--nc-tooltip-bg": "linear-gradient(155deg, #2a1c11 0%, #1b110a 68%, #100905 100%)",
    "--nc-header-bg": "linear-gradient(180deg, rgba(27, 17, 10, 0.82), rgba(15, 9, 5, 0.32) 72%, transparent)",
    "--nc-edge-a": "#3b2413",
    "--nc-edge-b": "#2b1a0e",
    "--nc-edge-c": "#4d2d17",
    "--nc-edge-focus": "#7d4a26",
    "--nc-menu-icon": "#d6c8ad",
    "--nc-primary-gradient": "linear-gradient(135deg, #ffb27a 0%, #ff914d 48%, #d96b2f 100%)"
  },
  "afterlife": {
    "--nc-grid-rgb": "142, 123, 255",
    "--nc-boot-bg": "#060812",
    "--nc-boot-glow-rgb": "65, 52, 130",
    "--nc-boot-panel-bg": "linear-gradient(135deg, rgba(24, 29, 56, 0.97), rgba(7, 9, 20, 0.97))",
    "--nc-status-bg": "linear-gradient(90deg, rgba(12, 17, 34, 0.94), rgba(29, 38, 67, 0.86))",
    "--nc-msg-bg": "linear-gradient(140deg, #1a2244 0%, #111832 58%, #0b1022 100%)",
    "--nc-trace-bg": "linear-gradient(90deg, rgba(22, 29, 55, 0.96), rgba(9, 12, 26, 0.72))",
    "--nc-step-bg": "linear-gradient(180deg, rgba(20, 27, 52, 0.98), rgba(8, 11, 23, 0.98))",
    "--nc-composer-bg": "linear-gradient(150deg, #161d3a 0%, #10162e 60%, #0b0f20 100%)",
    "--nc-panel-bg": "linear-gradient(155deg, #141b37 0%, #0f152d 56%, #090d1d 100%)",
    "--nc-panel-bg-soft": "linear-gradient(155deg, rgba(20, 27, 55, 0.97) 0%, rgba(15, 21, 45, 0.97) 56%, rgba(9, 13, 29, 0.97) 100%)",
    "--nc-hovercard-bg-soft": "linear-gradient(155deg, rgba(20, 27, 55, 0.98) 0%, rgba(15, 21, 45, 0.98) 56%, rgba(9, 13, 29, 0.98) 100%)",
    "--nc-settings-card-bg": "linear-gradient(180deg, rgba(21, 28, 56, 0.94), rgba(9, 13, 27, 0.92))",
    "--nc-tooltip-bg": "linear-gradient(155deg, #182044 0%, #101735 68%, #0a0e20 100%)",
    "--nc-header-bg": "linear-gradient(180deg, rgba(14, 20, 42, 0.82), rgba(8, 11, 23, 0.32) 72%, transparent)",
    "--nc-edge-a": "#292a5a",
    "--nc-edge-b": "#1d2047",
    "--nc-edge-c": "#373b78",
    "--nc-edge-focus": "#545cb0",
    "--nc-menu-icon": "#cfd2ff",
    "--nc-primary-gradient": "linear-gradient(135deg, #b9a8ff 0%, #8e7bff 48%, #6f5ce6 100%)"
  },
  "lizzies": {
    "--nc-grid-rgb": "255, 63, 164",
    "--nc-boot-bg": "#080412",
    "--nc-boot-glow-rgb": "130, 35, 120",
    "--nc-boot-panel-bg": "linear-gradient(135deg, rgba(33, 17, 55, 0.97), rgba(12, 5, 20, 0.97))",
    "--nc-status-bg": "linear-gradient(90deg, rgba(16, 9, 26, 0.94), rgba(37, 18, 57, 0.86))",
    "--nc-msg-bg": "linear-gradient(140deg, #2a1641 0%, #1c0e2e 58%, #12091f 100%)",
    "--nc-trace-bg": "linear-gradient(90deg, rgba(30, 17, 47, 0.96), rgba(13, 7, 22, 0.72))",
    "--nc-step-bg": "linear-gradient(180deg, rgba(27, 15, 43, 0.98), rgba(11, 6, 19, 0.98))",
    "--nc-composer-bg": "linear-gradient(150deg, #21132f 0%, #170d23 60%, #10091a 100%)",
    "--nc-panel-bg": "linear-gradient(155deg, #1e112d 0%, #150c21 56%, #0e0818 100%)",
    "--nc-panel-bg-soft": "linear-gradient(155deg, rgba(30, 17, 45, 0.97) 0%, rgba(21, 12, 33, 0.97) 56%, rgba(14, 8, 24, 0.97) 100%)",
    "--nc-hovercard-bg-soft": "linear-gradient(155deg, rgba(30, 17, 45, 0.98) 0%, rgba(21, 12, 33, 0.98) 56%, rgba(14, 8, 24, 0.98) 100%)",
    "--nc-settings-card-bg": "linear-gradient(180deg, rgba(30, 17, 45, 0.94), rgba(14, 8, 23, 0.92))",
    "--nc-tooltip-bg": "linear-gradient(155deg, #251433 0%, #180e25 68%, #10091a 100%)",
    "--nc-header-bg": "linear-gradient(180deg, rgba(22, 13, 34, 0.82), rgba(13, 8, 21, 0.32) 72%, transparent)",
    "--nc-edge-a": "#3b2255",
    "--nc-edge-b": "#281638",
    "--nc-edge-c": "#4d2b6d",
    "--nc-edge-focus": "#74439e",
    "--nc-menu-icon": "#f4e9ff",
    "--nc-primary-gradient": "linear-gradient(135deg, #e1ff8f 0%, #c8ff4d 48%, #9edc2e 100%)"
  },
  "netwatch": {
    "--nc-grid-rgb": "91, 231, 255",
    "--nc-boot-bg": "#030a11",
    "--nc-boot-glow-rgb": "28, 95, 125",
    "--nc-boot-panel-bg": "linear-gradient(135deg, rgba(12, 27, 43, 0.97), rgba(3, 8, 14, 0.97))",
    "--nc-status-bg": "linear-gradient(90deg, rgba(5, 16, 26, 0.94), rgba(14, 42, 66, 0.86))",
    "--nc-msg-bg": "linear-gradient(140deg, #0d2638 0%, #091a29 58%, #06131e 100%)",
    "--nc-trace-bg": "linear-gradient(90deg, rgba(10, 34, 48, 0.96), rgba(4, 14, 22, 0.72))",
    "--nc-step-bg": "linear-gradient(180deg, rgba(9, 30, 44, 0.98), rgba(4, 12, 19, 0.98))",
    "--nc-composer-bg": "linear-gradient(150deg, #0c2234 0%, #081928 60%, #05111b 100%)",
    "--nc-panel-bg": "linear-gradient(155deg, #0a1d2c 0%, #071622 56%, #040e17 100%)",
    "--nc-panel-bg-soft": "linear-gradient(155deg, rgba(10, 29, 44, 0.97) 0%, rgba(7, 22, 34, 0.97) 56%, rgba(4, 14, 23, 0.97) 100%)",
    "--nc-hovercard-bg-soft": "linear-gradient(155deg, rgba(10, 29, 44, 0.98) 0%, rgba(7, 22, 34, 0.98) 56%, rgba(4, 14, 23, 0.98) 100%)",
    "--nc-settings-card-bg": "linear-gradient(180deg, rgba(10, 28, 43, 0.94), rgba(4, 12, 20, 0.92))",
    "--nc-tooltip-bg": "linear-gradient(155deg, #0d2638 0%, #081a29 68%, #04111a 100%)",
    "--nc-header-bg": "linear-gradient(180deg, rgba(6, 19, 31, 0.82), rgba(4, 11, 19, 0.32) 72%, transparent)",
    "--nc-edge-a": "#153549",
    "--nc-edge-b": "#0f2738",
    "--nc-edge-c": "#1c465e",
    "--nc-edge-focus": "#2f6a88",
    "--nc-menu-icon": "#b8edff",
    "--nc-primary-gradient": "linear-gradient(135deg, #9cf3ff 0%, #5be7ff 48%, #2bb6d4 100%)"
  },
  "ncpd": {
    "--nc-grid-rgb": "154, 170, 200",
    "--nc-boot-bg": "#0c0b0f",
    "--nc-boot-glow-rgb": "55, 111, 169",
    "--nc-boot-panel-bg": "linear-gradient(135deg, rgba(38, 40, 52, 0.97), rgba(14, 14, 19, 0.97))",
    "--nc-status-bg": "linear-gradient(90deg, rgba(25, 25, 32, 0.94), rgba(44, 47, 60, 0.86))",
    "--nc-msg-bg": "linear-gradient(140deg, #2e2f3b 0%, #21212a 58%, #17171e 100%)",
    "--nc-trace-bg": "linear-gradient(90deg, rgba(40, 42, 56, 0.96), rgba(19, 19, 26, 0.72))",
    "--nc-step-bg": "linear-gradient(180deg, rgba(35, 36, 48, 0.98), rgba(15, 15, 21, 0.98))",
    "--nc-composer-bg": "linear-gradient(150deg, #262630 0%, #1d1d26 60%, #15151c 100%)",
    "--nc-panel-bg": "linear-gradient(155deg, #23232d 0%, #1a1a23 56%, #121219 100%)",
    "--nc-panel-bg-soft": "linear-gradient(155deg, rgba(35, 35, 45, 0.97) 0%, rgba(26, 26, 35, 0.97) 56%, rgba(18, 18, 25, 0.97) 100%)",
    "--nc-hovercard-bg-soft": "linear-gradient(155deg, rgba(35, 35, 45, 0.98) 0%, rgba(26, 26, 35, 0.98) 56%, rgba(18, 18, 25, 0.98) 100%)",
    "--nc-settings-card-bg": "linear-gradient(180deg, rgba(35, 35, 46, 0.94), rgba(15, 15, 21, 0.92))",
    "--nc-tooltip-bg": "linear-gradient(155deg, #292a36 0%, #1e1e29 68%, #16161e 100%)",
    "--nc-header-bg": "linear-gradient(180deg, rgba(24, 24, 32, 0.82), rgba(17, 17, 24, 0.32) 72%, transparent)",
    "--nc-edge-a": "#333747",
    "--nc-edge-b": "#262938",
    "--nc-edge-c": "#414658",
    "--nc-edge-focus": "#5c6482",
    "--nc-menu-icon": "#e4e1ee",
    "--nc-primary-gradient": "linear-gradient(135deg, #8bc9ff 0%, #49a7ff 48%, #2e80cc 100%)"
  }
};

    const SURFACE_TOKEN_OVERRIDES = {
  "streetkid": {
    "--dsw-alias-bg-base": "#0b0712",
    "--dsw-alias-bg-layer-1": "#140d20",
    "--dsw-alias-bg-layer-2": "#1b1129",
    "--dsw-alias-bg-layer-3": "#26183a",
    "--dsw-alias-bg-overlay": "#211430",
    "--dsw-alias-bg-module-platform": "#100a1b",
    "--dsw-alias-border-l1": "rgba(157, 122, 194, 0.20)",
    "--dsw-alias-border-l2": "#38294e",
    "--dsw-alias-border-l3": "#4d3870",
    "--dsw-alias-border-l4": "#6a4b91",
    "--dsw-alias-border-l2-darkmode-thin": "#2b203d",
    "--dsw-alias-state-idle-primary": "#6d5a82",
    "--dsw-alias-card-fill": "#181026",
    "--dsw-alias-card-fill-hover": "#231732",
    "--dsw-alias-appearance-selected-fill": "#2c1a42",
    "--dsw-alias-interactive-bg-hover-solid": "#1b1229",
    "--dsw-alias-button-elevated-fill": "#1d122b",
    "--dsw-alias-button-floating-fill": "#181024",
    "--dsw-alias-button-floating-hover": "#251837",
    "--dsw-alias-button-ghost-active-fill": "#251739",
    "--dsw-alias-button-ghost-active-hover": "#322049",
    "--dsw-alias-menu-group-header-fill": "#150e22",
    "--dsw-menu-surface-fill": "#150e22",
    "--dsw-specific-menu": "#150e22",
    "--dsw-specific-sidebar-fill": "#0e0917",
    "--dsw-specific-sidebar-nav-item-active": "#241638",
    "--dsw-specific-sidebar-nav-item-active-accent": "#3a2551",
    "--dsw-specific-input-major": "#160f24",
    "--dsw-specific-selector": "#211631",
    "--dsw-specific-bubble": "#221433",
    "--dsw-specific-bubble-highlight": "#33204a",
    "--dsw-specific-tip": "#1a1029",
    "--dsw-alias-markdown-code-block": "#100b1b",
    "--dsw-alias-markdown-code-block-banner": "#190f26",
    "--dsw-alias-markdown-code-segment-selected": "#2d1c43",
    "--dsw-alias-markdown-code-segment-unselected": "#150e21",
    "--dsw-alias-markdown-inline-code": "#211531",
    "--dsw-alias-markdown-placeholder": "#1a1029",
    "--dsw-alias-markdown-tag": "#28193a",
    "--dsw-alias-markdown-citation": "#1f142d",
    "--dsw-alias-toast-bg": "#221535",
    "--dsw-alias-tooltip-key-bg": "#2d1c43",
    "--dsw-alias-hovercard-bg": "#150e22",
    "--dsw-alias-tooltip-bg": "#150f23",
    "--dsw-alias-scrollbar-bg-l1": "#3a294e",
    "--dsw-alias-scrollbar-bg-l2": "#4a3563",
    "--dsw-alias-scrollbar-hover-l1": "#5a4280",
    "--dsw-alias-scrollbar-hover-l2": "#6b4b91"
  },
  "trauma": {
    "--dsw-alias-bg-base": "#edf4f0",
    "--dsw-alias-bg-layer-1": "#fbfefd",
    "--dsw-alias-bg-layer-2": "#ffffff",
    "--dsw-alias-bg-layer-3": "#f1faf6",
    "--dsw-alias-bg-overlay": "#ffffff",
    "--dsw-alias-bg-module-platform": "#eaf5f0",
    "--dsw-alias-border-l1": "rgba(6, 80, 63, 0.14)",
    "--dsw-alias-border-l2": "#c8ddd4",
    "--dsw-alias-border-l3": "#9fc4b7",
    "--dsw-alias-border-l4": "#6ea491",
    "--dsw-alias-border-l2-darkmode-thin": "#d9eae2",
    "--dsw-alias-label-primary": "#08211b",
    "--dsw-alias-label-primary-bluish": "#0b4f43",
    "--dsw-alias-label-primary-dimmed": "#24423b",
    "--dsw-alias-label-primary-foreground": "#06241d",
    "--dsw-alias-label-primary-inverted": "#f8fffc",
    "--dsw-alias-label-secondary": "#3f5e56",
    "--dsw-alias-label-tertiary": "#56736a",
    "--dsw-alias-label-caption": "#69837a",
    "--dsw-alias-label-dimmed": "#9cb4ac",
    "--dsw-alias-label-on-color": "#f8fffc",
    "--dsw-alias-state-idle-primary": "#0a6c7c",
    "--dsw-alias-state-error-primary": "#c22f4b",
    "--dsw-alias-state-error-secondary": "#d9576d",
    "--dsw-alias-state-success-primary": "#147a5b",
    "--dsw-alias-state-success-secondary": "#2c9b7c",
    "--dsw-alias-state-success-tertiary": "#dcf2e8",
    "--dsw-alias-state-warn-primary": "#a9580f",
    "--dsw-alias-state-warn-secondary": "#d57a24",
    "--dsw-alias-state-warn-tertiary": "#f9e8d5",
    "--dsw-alias-state-warn-label": "#a9580f",
    "--dsw-alias-interactive-bg-hover-solid": "#e6f3ee",
    "--dsw-alias-interactive-bg-hover-danger": "rgba(194, 47, 75, 0.10)",
    "--dsw-alias-interactive-bg-active": "rgba(0, 229, 143, 0.18)",
    "--dsw-alias-interactive-bg-hover-accent": "rgba(10, 108, 124, 0.16)",
    "--dsw-alias-button-primary-fill": "#00e59b",
    "--dsw-alias-button-primary-hover": "#00ffa3",
    "--dsw-alias-button-primary-dimmed": "#a9f6d7",
    "--dsw-alias-button-info-fill": "#0a6c7c",
    "--dsw-alias-button-info-hover": "#0e8395",
    "--dsw-alias-button-ghost-active-border": "#0a6c7c",
    "--dsw-alias-button-ghost-active-fill": "#dff4eb",
    "--dsw-alias-button-ghost-active-hover": "#d1efe3",
    "--dsw-alias-button-elevated-fill": "#ffffff",
    "--dsw-alias-button-floating-fill": "#ffffff",
    "--dsw-alias-button-floating-hover": "#edf8f3",
    "--dsw-alias-card-fill": "#fbfefd",
    "--dsw-alias-card-fill-hover": "#f1faf5",
    "--dsw-alias-appearance-selected-fill": "#ddf4ea",
    "--dsw-alias-menu-group-header-fill": "#e8f4ee",
    "--dsw-menu-surface-fill": "#fbfefd",
    "--dsw-specific-menu": "#fbfefd",
    "--dsw-specific-sidebar-fill": "#e8f3ed",
    "--dsw-specific-sidebar-nav-item-active": "#d8f0e5",
    "--dsw-specific-sidebar-nav-item-active-accent": "#b8e2d1",
    "--dsw-specific-input-major": "#ffffff",
    "--dsw-specific-selector": "#e9f6f0",
    "--dsw-specific-bubble": "#e5f7ee",
    "--dsw-specific-bubble-highlight": "#cff0df",
    "--dsw-specific-tip": "#ffffff",
    "--dsw-alias-markdown-code-block": "#f4faf7",
    "--dsw-alias-markdown-code-block-banner": "#e9f4ef",
    "--dsw-alias-markdown-code-segment-selected": "#ffffff",
    "--dsw-alias-markdown-code-segment-unselected": "#edf6f1",
    "--dsw-alias-markdown-inline-code": "#ecf6f0",
    "--dsw-alias-markdown-placeholder": "#e4f1ea",
    "--dsw-alias-markdown-tag": "#deeee6",
    "--dsw-alias-markdown-citation": "#e4f2ec",
    "--dsw-alias-toast-bg": "#ffffff",
    "--dsw-alias-toast-label": "#08211b",
    "--dsw-alias-tooltip-bg": "#ffffff",
    "--dsw-alias-tooltip-label": "#08211b",
    "--dsw-alias-tooltip-key-bg": "#ddf2e8",
    "--dsw-alias-hovercard-bg": "#fbfefd",
    "--dsw-alias-hovercard-label-primary": "#08211b",
    "--dsw-alias-hovercard-label-secondary": "#3f5e56",
    "--dsw-alias-hovercard-label-tertiary": "#69837a",
    "--dsw-alias-switch-thumb": "#ffffff",
    "--dsw-alias-scrollbar-bg-l1": "#c7ddd5",
    "--dsw-alias-scrollbar-bg-l2": "#b4d2c7",
    "--dsw-alias-scrollbar-hover-l1": "#8ebead",
    "--dsw-alias-scrollbar-hover-l2": "#74a895"
  },
  "arasaka": {
    "--dsw-alias-bg-base": "#09090d",
    "--dsw-alias-bg-layer-1": "#100b11",
    "--dsw-alias-bg-layer-2": "#171017",
    "--dsw-alias-bg-layer-3": "#20141d",
    "--dsw-alias-bg-overlay": "#1a0f17",
    "--dsw-alias-bg-module-platform": "#0c090e",
    "--dsw-alias-border-l1": "rgba(255, 104, 125, 0.18)",
    "--dsw-alias-border-l2": "#3c1d29",
    "--dsw-alias-border-l3": "#572637",
    "--dsw-alias-border-l4": "#793247",
    "--dsw-alias-border-l2-darkmode-thin": "#2b151f",
    "--dsw-alias-label-primary": "#f5e8ec",
    "--dsw-alias-label-primary-bluish": "#f7edf1",
    "--dsw-alias-label-primary-dimmed": "#e2c6cf",
    "--dsw-alias-label-primary-foreground": "#09090d",
    "--dsw-alias-label-primary-inverted": "#1a090f",
    "--dsw-alias-label-secondary": "#c1aab2",
    "--dsw-alias-label-tertiary": "#b098a2",
    "--dsw-alias-label-caption": "#96747f",
    "--dsw-alias-label-dimmed": "#5a3f48",
    "--dsw-alias-label-on-color": "#fff2f5",
    "--dsw-alias-state-idle-primary": "#8c7f91",
    "--dsw-alias-state-error-primary": "#ff3150",
    "--dsw-alias-state-error-secondary": "#ff7a8a",
    "--dsw-alias-state-success-primary": "#2be3a2",
    "--dsw-alias-state-success-secondary": "#5cf2c0",
    "--dsw-alias-state-success-tertiary": "#0f3b31",
    "--dsw-alias-interactive-bg-hover-solid": "#1a0e16",
    "--dsw-alias-interactive-bg-hover-danger": "rgba(255, 49, 80, 0.16)",
    "--dsw-alias-button-elevated-fill": "#1c0f18",
    "--dsw-alias-button-floating-fill": "#160d14",
    "--dsw-alias-button-floating-hover": "#24131c",
    "--dsw-alias-button-ghost-active-fill": "#2b101b",
    "--dsw-alias-button-ghost-active-hover": "#3a1522",
    "--dsw-alias-button-contrast-fill": "#d8e2ef",
    "--dsw-alias-card-fill": "#140d14",
    "--dsw-alias-card-fill-hover": "#21121b",
    "--dsw-alias-appearance-selected-fill": "#2a111b",
    "--dsw-alias-menu-group-header-fill": "#110a10",
    "--dsw-menu-surface-fill": "#110a10",
    "--dsw-specific-menu": "#110a10",
    "--dsw-specific-sidebar-fill": "#0c070c",
    "--dsw-specific-sidebar-nav-item-active": "#271019",
    "--dsw-specific-sidebar-nav-item-active-accent": "#461827",
    "--dsw-specific-input-major": "#120b12",
    "--dsw-specific-selector": "#1e1018",
    "--dsw-specific-bubble": "#1a0c13",
    "--dsw-specific-bubble-highlight": "#2a131c",
    "--dsw-specific-tip": "#150d14",
    "--dsw-alias-markdown-code-block": "#0c080d",
    "--dsw-alias-markdown-code-block-banner": "#160c13",
    "--dsw-alias-markdown-code-segment-selected": "#2a121c",
    "--dsw-alias-markdown-code-segment-unselected": "#120b11",
    "--dsw-alias-markdown-inline-code": "#1a0e15",
    "--dsw-alias-markdown-placeholder": "#130b12",
    "--dsw-alias-markdown-tag": "#24101a",
    "--dsw-alias-markdown-citation": "#1c0e15",
    "--dsw-alias-toast-bg": "#210f18",
    "--dsw-alias-toast-label": "#f5e8ec",
    "--dsw-alias-tooltip-bg": "#120b12",
    "--dsw-alias-tooltip-label": "#f5e8ec",
    "--dsw-alias-tooltip-key-bg": "#2e1520",
    "--dsw-alias-hovercard-bg": "#110a10",
    "--dsw-alias-hovercard-label-primary": "#f5e8ec",
    "--dsw-alias-hovercard-label-secondary": "#c1aab2",
    "--dsw-alias-hovercard-label-tertiary": "#96747f",
    "--dsw-alias-hovercard-state-error": "#ff3150",
    "--dsw-alias-scrollbar-bg-l1": "#3a1e2a",
    "--dsw-alias-scrollbar-bg-l2": "#4d2535",
    "--dsw-alias-scrollbar-hover-l1": "#623146",
    "--dsw-alias-scrollbar-hover-l2": "#7d3a54"
  },
  "militech": {
    "--dsw-alias-bg-base": "#090e0b",
    "--dsw-alias-bg-layer-1": "#101611",
    "--dsw-alias-bg-layer-2": "#161f17",
    "--dsw-alias-bg-layer-3": "#1f2c1e",
    "--dsw-alias-bg-overlay": "#182318",
    "--dsw-alias-bg-module-platform": "#0c120e",
    "--dsw-alias-border-l1": "rgba(183, 217, 74, 0.16)",
    "--dsw-alias-border-l2": "#324129",
    "--dsw-alias-border-l3": "#485d37",
    "--dsw-alias-border-l4": "#607c48",
    "--dsw-alias-border-l2-darkmode-thin": "#253222",
    "--dsw-alias-label-primary": "#edf1dc",
    "--dsw-alias-label-primary-bluish": "#eef5e1",
    "--dsw-alias-label-primary-dimmed": "#cdd8b7",
    "--dsw-alias-label-primary-foreground": "#0b110a",
    "--dsw-alias-label-primary-inverted": "#1a2416",
    "--dsw-alias-label-secondary": "#b7c3a2",
    "--dsw-alias-label-tertiary": "#a3b091",
    "--dsw-alias-label-caption": "#8e9b83",
    "--dsw-alias-label-dimmed": "#4e5d4b",
    "--dsw-alias-label-on-color": "#f5ffe9",
    "--dsw-alias-state-idle-primary": "#7d9085",
    "--dsw-alias-state-error-primary": "#ff4d6d",
    "--dsw-alias-state-error-secondary": "#ff8296",
    "--dsw-alias-state-success-primary": "#2be3a2",
    "--dsw-alias-state-success-secondary": "#5cf2c0",
    "--dsw-alias-state-success-tertiary": "#0f3b31",
    "--dsw-alias-interactive-bg-hover-solid": "#171f17",
    "--dsw-alias-interactive-bg-hover-danger": "rgba(255, 77, 109, 0.15)",
    "--dsw-alias-button-elevated-fill": "#182218",
    "--dsw-alias-button-floating-fill": "#121911",
    "--dsw-alias-button-floating-hover": "#202c1e",
    "--dsw-alias-button-ghost-active-fill": "#222f1c",
    "--dsw-alias-button-ghost-active-hover": "#2f3f24",
    "--dsw-alias-button-contrast-fill": "#d7e2c4",
    "--dsw-alias-card-fill": "#131a14",
    "--dsw-alias-card-fill-hover": "#1d291c",
    "--dsw-alias-appearance-selected-fill": "#25331b",
    "--dsw-alias-menu-group-header-fill": "#0f160f",
    "--dsw-menu-surface-fill": "#101710",
    "--dsw-specific-menu": "#101710",
    "--dsw-specific-sidebar-fill": "#0d130e",
    "--dsw-specific-sidebar-nav-item-active": "#1d2a18",
    "--dsw-specific-sidebar-nav-item-active-accent": "#2f4222",
    "--dsw-specific-input-major": "#111811",
    "--dsw-specific-selector": "#1a2419",
    "--dsw-specific-bubble": "#1a2416",
    "--dsw-specific-bubble-highlight": "#2a3a20",
    "--dsw-specific-tip": "#141c14",
    "--dsw-alias-markdown-code-block": "#0d130e",
    "--dsw-alias-markdown-code-block-banner": "#131b12",
    "--dsw-alias-markdown-code-segment-selected": "#24331c",
    "--dsw-alias-markdown-code-segment-unselected": "#101710",
    "--dsw-alias-markdown-inline-code": "#1a2419",
    "--dsw-alias-markdown-placeholder": "#141b13",
    "--dsw-alias-markdown-tag": "#22301a",
    "--dsw-alias-markdown-citation": "#1b2618",
    "--dsw-alias-toast-bg": "#1d2918",
    "--dsw-alias-toast-label": "#edf1dc",
    "--dsw-alias-tooltip-bg": "#111811",
    "--dsw-alias-tooltip-label": "#edf1dc",
    "--dsw-alias-tooltip-key-bg": "#2a3b21",
    "--dsw-alias-hovercard-bg": "#101710",
    "--dsw-alias-hovercard-label-primary": "#edf1dc",
    "--dsw-alias-hovercard-label-secondary": "#b7c3a2",
    "--dsw-alias-hovercard-label-tertiary": "#8e9b83",
    "--dsw-alias-hovercard-state-error": "#ff4d6d",
    "--dsw-alias-scrollbar-bg-l1": "#33452d",
    "--dsw-alias-scrollbar-bg-l2": "#425a36",
    "--dsw-alias-scrollbar-hover-l1": "#566f48",
    "--dsw-alias-scrollbar-hover-l2": "#6b8555"
  },
  "kangtao": {
    "--dsw-alias-bg-base": "#061016",
    "--dsw-alias-bg-layer-1": "#0a181e",
    "--dsw-alias-bg-layer-2": "#10252b",
    "--dsw-alias-bg-layer-3": "#173238",
    "--dsw-alias-bg-overlay": "#0f2228",
    "--dsw-alias-bg-module-platform": "#08161b",
    "--dsw-alias-border-l1": "rgba(102, 207, 200, 0.18)",
    "--dsw-alias-border-l2": "#1d4149",
    "--dsw-alias-border-l3": "#2b5b64",
    "--dsw-alias-border-l4": "#3d7a82",
    "--dsw-alias-border-l2-darkmode-thin": "#17343b",
    "--dsw-alias-label-primary": "#f2e8d5",
    "--dsw-alias-label-primary-bluish": "#edf6eb",
    "--dsw-alias-label-primary-dimmed": "#d7ddcd",
    "--dsw-alias-label-primary-foreground": "#061016",
    "--dsw-alias-label-primary-inverted": "#06131a",
    "--dsw-alias-label-secondary": "#b3cbc9",
    "--dsw-alias-label-tertiary": "#9eb8b7",
    "--dsw-alias-label-caption": "#7fa5a4",
    "--dsw-alias-label-dimmed": "#416065",
    "--dsw-alias-label-on-color": "#f5fff9",
    "--dsw-alias-state-idle-primary": "#8b9f9a",
    "--dsw-alias-state-error-primary": "#ff4d6d",
    "--dsw-alias-state-error-secondary": "#ff8098",
    "--dsw-alias-state-success-primary": "#2be3a2",
    "--dsw-alias-state-success-secondary": "#5cf2c0",
    "--dsw-alias-state-success-tertiary": "#0f3b31",
    "--dsw-alias-interactive-bg-hover-solid": "#0f262c",
    "--dsw-alias-interactive-bg-hover-danger": "rgba(255, 77, 109, 0.14)",
    "--dsw-alias-button-elevated-fill": "#10262c",
    "--dsw-alias-button-floating-fill": "#0c2026",
    "--dsw-alias-button-floating-hover": "#143039",
    "--dsw-alias-button-ghost-active-fill": "#123039",
    "--dsw-alias-button-ghost-active-hover": "#1a414b",
    "--dsw-alias-button-contrast-fill": "#f2e8d5",
    "--dsw-alias-card-fill": "#0c1e24",
    "--dsw-alias-card-fill-hover": "#132b31",
    "--dsw-alias-appearance-selected-fill": "#153239",
    "--dsw-alias-menu-group-header-fill": "#0b1b21",
    "--dsw-menu-surface-fill": "#0b1b21",
    "--dsw-specific-menu": "#0b1b21",
    "--dsw-specific-sidebar-fill": "#071318",
    "--dsw-specific-sidebar-nav-item-active": "#103139",
    "--dsw-specific-sidebar-nav-item-active-accent": "#1d4e56",
    "--dsw-specific-input-major": "#0d2127",
    "--dsw-specific-selector": "#142d34",
    "--dsw-specific-bubble": "#123038",
    "--dsw-specific-bubble-highlight": "#1b424b",
    "--dsw-specific-tip": "#0f252c",
    "--dsw-alias-markdown-code-block": "#08161b",
    "--dsw-alias-markdown-code-block-banner": "#10262c",
    "--dsw-alias-markdown-code-segment-selected": "#18363d",
    "--dsw-alias-markdown-code-segment-unselected": "#0c1d22",
    "--dsw-alias-markdown-inline-code": "#123038",
    "--dsw-alias-markdown-placeholder": "#0e2228",
    "--dsw-alias-markdown-tag": "#16333b",
    "--dsw-alias-markdown-citation": "#112c33",
    "--dsw-alias-toast-bg": "#11323a",
    "--dsw-alias-toast-label": "#f2e8d5",
    "--dsw-alias-tooltip-bg": "#0c1e24",
    "--dsw-alias-tooltip-label": "#f2e8d5",
    "--dsw-alias-tooltip-key-bg": "#1a3f47",
    "--dsw-alias-hovercard-bg": "#0b1b21",
    "--dsw-alias-hovercard-label-primary": "#f2e8d5",
    "--dsw-alias-hovercard-label-secondary": "#b3cbc9",
    "--dsw-alias-hovercard-label-tertiary": "#7fa5a4",
    "--dsw-alias-hovercard-state-error": "#ff4d6d",
    "--dsw-alias-scrollbar-bg-l1": "#1d444b",
    "--dsw-alias-scrollbar-bg-l2": "#29575f",
    "--dsw-alias-scrollbar-hover-l1": "#38747c",
    "--dsw-alias-scrollbar-hover-l2": "#4a8a91"
  },
  "corpo": {
    "--dsw-alias-bg-base": "#0a0d14",
    "--dsw-alias-bg-layer-1": "#101620",
    "--dsw-alias-bg-layer-2": "#171f2d",
    "--dsw-alias-bg-layer-3": "#202b3b",
    "--dsw-alias-bg-overlay": "#182230",
    "--dsw-alias-bg-module-platform": "#0c121b",
    "--dsw-alias-border-l1": "rgba(183, 198, 217, 0.16)",
    "--dsw-alias-border-l2": "#304057",
    "--dsw-alias-border-l3": "#455a76",
    "--dsw-alias-border-l4": "#5d7797",
    "--dsw-alias-border-l2-darkmode-thin": "#263447",
    "--dsw-alias-label-primary": "#e8eef6",
    "--dsw-alias-label-primary-bluish": "#e8f1fb",
    "--dsw-alias-label-primary-dimmed": "#c6d3e3",
    "--dsw-alias-label-primary-foreground": "#0a0d14",
    "--dsw-alias-label-primary-inverted": "#0c121b",
    "--dsw-alias-label-secondary": "#aebccb",
    "--dsw-alias-label-tertiary": "#9aadc2",
    "--dsw-alias-label-caption": "#7d8fa3",
    "--dsw-alias-label-dimmed": "#46596d",
    "--dsw-alias-label-on-color": "#f5faff",
    "--dsw-alias-state-idle-primary": "#7f93a8",
    "--dsw-alias-state-error-primary": "#ff4d6d",
    "--dsw-alias-state-error-secondary": "#ff8296",
    "--dsw-alias-state-success-primary": "#2be3a2",
    "--dsw-alias-state-success-secondary": "#5cf2c0",
    "--dsw-alias-state-success-tertiary": "#0f3b31",
    "--dsw-alias-interactive-bg-hover-solid": "#161e2b",
    "--dsw-alias-interactive-bg-hover-danger": "rgba(255, 77, 109, 0.14)",
    "--dsw-alias-button-elevated-fill": "#171f2d",
    "--dsw-alias-button-floating-fill": "#121924",
    "--dsw-alias-button-floating-hover": "#202b3b",
    "--dsw-alias-button-ghost-active-fill": "#1d293a",
    "--dsw-alias-button-ghost-active-hover": "#28384e",
    "--dsw-alias-button-contrast-fill": "#e8eef6",
    "--dsw-alias-card-fill": "#131a26",
    "--dsw-alias-card-fill-hover": "#1e293a",
    "--dsw-alias-appearance-selected-fill": "#202d40",
    "--dsw-alias-menu-group-header-fill": "#101823",
    "--dsw-menu-surface-fill": "#101823",
    "--dsw-specific-menu": "#101823",
    "--dsw-specific-sidebar-fill": "#0b1019",
    "--dsw-specific-sidebar-nav-item-active": "#182536",
    "--dsw-specific-sidebar-nav-item-active-accent": "#2a3f59",
    "--dsw-specific-input-major": "#111925",
    "--dsw-specific-selector": "#1a2433",
    "--dsw-specific-bubble": "#1a2535",
    "--dsw-specific-bubble-highlight": "#27354a",
    "--dsw-specific-tip": "#141c29",
    "--dsw-alias-markdown-code-block": "#0b111a",
    "--dsw-alias-markdown-code-block-banner": "#131b29",
    "--dsw-alias-markdown-code-segment-selected": "#233046",
    "--dsw-alias-markdown-code-segment-unselected": "#101722",
    "--dsw-alias-markdown-inline-code": "#182230",
    "--dsw-alias-markdown-placeholder": "#121a26",
    "--dsw-alias-markdown-tag": "#1d2b3d",
    "--dsw-alias-markdown-citation": "#182535",
    "--dsw-alias-toast-bg": "#1b2637",
    "--dsw-alias-toast-label": "#e8eef6",
    "--dsw-alias-tooltip-bg": "#111925",
    "--dsw-alias-tooltip-label": "#e8eef6",
    "--dsw-alias-tooltip-key-bg": "#24344b",
    "--dsw-alias-hovercard-bg": "#101823",
    "--dsw-alias-hovercard-label-primary": "#e8eef6",
    "--dsw-alias-hovercard-label-secondary": "#aebccb",
    "--dsw-alias-hovercard-label-tertiary": "#7d8fa3",
    "--dsw-alias-hovercard-state-error": "#ff4d6d",
    "--dsw-alias-scrollbar-bg-l1": "#2b394c",
    "--dsw-alias-scrollbar-bg-l2": "#3a4b62",
    "--dsw-alias-scrollbar-hover-l1": "#4d607a",
    "--dsw-alias-scrollbar-hover-l2": "#627895"
  },
  "nomad": {
    "--dsw-alias-bg-base": "#0d0b08",
    "--dsw-alias-bg-layer-1": "#17100a",
    "--dsw-alias-bg-layer-2": "#21160d",
    "--dsw-alias-bg-layer-3": "#2e1d11",
    "--dsw-alias-bg-overlay": "#24170f",
    "--dsw-alias-bg-module-platform": "#100b07",
    "--dsw-alias-border-l1": "rgba(255, 179, 125, 0.17)",
    "--dsw-alias-border-l2": "#5a3520",
    "--dsw-alias-border-l3": "#7a4829",
    "--dsw-alias-border-l4": "#9b5d35",
    "--dsw-alias-border-l2-darkmode-thin": "#402717",
    "--dsw-alias-label-primary": "#f4e8d3",
    "--dsw-alias-label-primary-bluish": "#f9eedb",
    "--dsw-alias-label-primary-dimmed": "#e2d0b3",
    "--dsw-alias-label-primary-foreground": "#0d0b08",
    "--dsw-alias-label-primary-inverted": "#1a0f08",
    "--dsw-alias-label-secondary": "#c7b598",
    "--dsw-alias-label-tertiary": "#b49f81",
    "--dsw-alias-label-caption": "#99846b",
    "--dsw-alias-label-dimmed": "#5e4d3d",
    "--dsw-alias-label-on-color": "#fff7e8",
    "--dsw-alias-state-idle-primary": "#b29c7b",
    "--dsw-alias-state-error-primary": "#ff4d6d",
    "--dsw-alias-state-error-secondary": "#ff8296",
    "--dsw-alias-state-success-primary": "#2be3a2",
    "--dsw-alias-state-success-secondary": "#5cf2c0",
    "--dsw-alias-state-success-tertiary": "#0f3b31",
    "--dsw-alias-interactive-bg-hover-solid": "#1f150d",
    "--dsw-alias-interactive-bg-hover-danger": "rgba(255, 77, 109, 0.14)",
    "--dsw-alias-button-elevated-fill": "#23170e",
    "--dsw-alias-button-floating-fill": "#1a110a",
    "--dsw-alias-button-floating-hover": "#2a1b10",
    "--dsw-alias-button-ghost-active-fill": "#2b1c11",
    "--dsw-alias-button-ghost-active-hover": "#3b2617",
    "--dsw-alias-button-contrast-fill": "#d9c39a",
    "--dsw-alias-card-fill": "#1a120b",
    "--dsw-alias-card-fill-hover": "#26190f",
    "--dsw-alias-appearance-selected-fill": "#311e11",
    "--dsw-alias-menu-group-header-fill": "#150f09",
    "--dsw-menu-surface-fill": "#150f09",
    "--dsw-specific-menu": "#150f09",
    "--dsw-specific-sidebar-fill": "#0f0a06",
    "--dsw-specific-sidebar-nav-item-active": "#2b1c11",
    "--dsw-specific-sidebar-nav-item-active-accent": "#4b2e1a",
    "--dsw-specific-input-major": "#1b120b",
    "--dsw-specific-selector": "#281b10",
    "--dsw-specific-bubble": "#24170e",
    "--dsw-specific-bubble-highlight": "#352216",
    "--dsw-specific-tip": "#1d130c",
    "--dsw-alias-markdown-code-block": "#130d08",
    "--dsw-alias-markdown-code-block-banner": "#1d140c",
    "--dsw-alias-markdown-code-segment-selected": "#301f12",
    "--dsw-alias-markdown-code-segment-unselected": "#1a120b",
    "--dsw-alias-markdown-inline-code": "#21160d",
    "--dsw-alias-markdown-placeholder": "#1d140d",
    "--dsw-alias-markdown-tag": "#2b1b11",
    "--dsw-alias-markdown-citation": "#23170f",
    "--dsw-alias-toast-bg": "#2b1b11",
    "--dsw-alias-toast-label": "#f4e8d3",
    "--dsw-alias-tooltip-bg": "#1d130c",
    "--dsw-alias-tooltip-label": "#f4e8d3",
    "--dsw-alias-tooltip-key-bg": "#352215",
    "--dsw-alias-hovercard-bg": "#150f09",
    "--dsw-alias-hovercard-label-primary": "#f4e8d3",
    "--dsw-alias-hovercard-label-secondary": "#c7b598",
    "--dsw-alias-hovercard-label-tertiary": "#99846b",
    "--dsw-alias-hovercard-state-error": "#ff4d6d",
    "--dsw-alias-scrollbar-bg-l1": "#4a2f1c",
    "--dsw-alias-scrollbar-bg-l2": "#604026",
    "--dsw-alias-scrollbar-hover-l1": "#7c5332",
    "--dsw-alias-scrollbar-hover-l2": "#97643d"
  },
  "afterlife": {
    "--dsw-alias-bg-base": "#080c1a",
    "--dsw-alias-bg-layer-1": "#10172c",
    "--dsw-alias-bg-layer-2": "#172142",
    "--dsw-alias-bg-layer-3": "#202d5b",
    "--dsw-alias-bg-overlay": "#182244",
    "--dsw-alias-bg-module-platform": "#0b1022",
    "--dsw-alias-border-l1": "rgba(147, 136, 255, 0.18)",
    "--dsw-alias-border-l2": "#36346b",
    "--dsw-alias-border-l3": "#4b4a8c",
    "--dsw-alias-border-l4": "#6463b7",
    "--dsw-alias-border-l2-darkmode-thin": "#272552",
    "--dsw-alias-label-primary": "#ece9ff",
    "--dsw-alias-label-primary-bluish": "#eef2ff",
    "--dsw-alias-label-primary-dimmed": "#cbc7f0",
    "--dsw-alias-label-primary-foreground": "#080c1a",
    "--dsw-alias-label-primary-inverted": "#0c0a1c",
    "--dsw-alias-label-secondary": "#b0b6db",
    "--dsw-alias-label-tertiary": "#9c9fd0",
    "--dsw-alias-label-caption": "#8289b5",
    "--dsw-alias-label-dimmed": "#4e5180",
    "--dsw-alias-label-on-color": "#f4f2ff",
    "--dsw-alias-state-idle-primary": "#9fb8ff",
    "--dsw-alias-state-error-primary": "#ff4d6d",
    "--dsw-alias-state-error-secondary": "#ff8296",
    "--dsw-alias-state-success-primary": "#2be3a2",
    "--dsw-alias-state-success-secondary": "#5cf2c0",
    "--dsw-alias-state-success-tertiary": "#0f3b31",
    "--dsw-alias-interactive-bg-hover-solid": "#141d3b",
    "--dsw-alias-interactive-bg-hover-danger": "rgba(255, 77, 109, 0.15)",
    "--dsw-alias-button-elevated-fill": "#1b2649",
    "--dsw-alias-button-floating-fill": "#141c39",
    "--dsw-alias-button-floating-hover": "#222e59",
    "--dsw-alias-button-ghost-active-fill": "#202c58",
    "--dsw-alias-button-ghost-active-hover": "#2b3b72",
    "--dsw-alias-button-contrast-fill": "#e8ecff",
    "--dsw-alias-card-fill": "#141c39",
    "--dsw-alias-card-fill-hover": "#1c2850",
    "--dsw-alias-appearance-selected-fill": "#272a65",
    "--dsw-alias-menu-group-header-fill": "#111832",
    "--dsw-menu-surface-fill": "#111832",
    "--dsw-specific-menu": "#111832",
    "--dsw-specific-sidebar-fill": "#090d20",
    "--dsw-specific-sidebar-nav-item-active": "#1b2654",
    "--dsw-specific-sidebar-nav-item-active-accent": "#333d82",
    "--dsw-specific-input-major": "#131b3a",
    "--dsw-specific-selector": "#1b254d",
    "--dsw-specific-bubble": "#1b234a",
    "--dsw-specific-bubble-highlight": "#28336b",
    "--dsw-specific-tip": "#161f40",
    "--dsw-alias-markdown-code-block": "#0d142d",
    "--dsw-alias-markdown-code-block-banner": "#18214b",
    "--dsw-alias-markdown-code-segment-selected": "#263267",
    "--dsw-alias-markdown-code-segment-unselected": "#111a39",
    "--dsw-alias-markdown-inline-code": "#1a2450",
    "--dsw-alias-markdown-placeholder": "#151d3d",
    "--dsw-alias-markdown-tag": "#222d5c",
    "--dsw-alias-markdown-citation": "#1a2450",
    "--dsw-alias-toast-bg": "#1a2753",
    "--dsw-alias-toast-label": "#ece9ff",
    "--dsw-alias-tooltip-bg": "#131b3a",
    "--dsw-alias-tooltip-label": "#ece9ff",
    "--dsw-alias-tooltip-key-bg": "#28336b",
    "--dsw-alias-hovercard-bg": "#111832",
    "--dsw-alias-hovercard-label-primary": "#ece9ff",
    "--dsw-alias-hovercard-label-secondary": "#b0b6db",
    "--dsw-alias-hovercard-label-tertiary": "#8289b5",
    "--dsw-alias-hovercard-state-error": "#ff4d6d",
    "--dsw-alias-scrollbar-bg-l1": "#333b74",
    "--dsw-alias-scrollbar-bg-l2": "#444e92",
    "--dsw-alias-scrollbar-hover-l1": "#5a65ae",
    "--dsw-alias-scrollbar-hover-l2": "#707cc9"
  },
  "lizzies": {
    "--dsw-alias-bg-base": "#0b0614",
    "--dsw-alias-bg-layer-1": "#150c22",
    "--dsw-alias-bg-layer-2": "#1d1130",
    "--dsw-alias-bg-layer-3": "#2a1742",
    "--dsw-alias-bg-overlay": "#201232",
    "--dsw-alias-bg-module-platform": "#0e0818",
    "--dsw-alias-border-l1": "rgba(200, 255, 77, 0.15)",
    "--dsw-alias-border-l2": "#45206a",
    "--dsw-alias-border-l3": "#5b2c86",
    "--dsw-alias-border-l4": "#7a42ac",
    "--dsw-alias-border-l2-darkmode-thin": "#2d1840",
    "--dsw-alias-label-primary": "#f6edff",
    "--dsw-alias-label-primary-bluish": "#f1ebff",
    "--dsw-alias-label-primary-dimmed": "#dfd1eb",
    "--dsw-alias-label-primary-foreground": "#0b0614",
    "--dsw-alias-label-primary-inverted": "#1a0e27",
    "--dsw-alias-label-secondary": "#cbb8dc",
    "--dsw-alias-label-tertiary": "#b6a1ca",
    "--dsw-alias-label-caption": "#9a84b2",
    "--dsw-alias-label-dimmed": "#5b4774",
    "--dsw-alias-label-on-color": "#fbfff5",
    "--dsw-alias-state-idle-primary": "#c4b0de",
    "--dsw-alias-state-error-primary": "#ff4d6d",
    "--dsw-alias-state-error-secondary": "#ff8296",
    "--dsw-alias-state-success-primary": "#2be3a2",
    "--dsw-alias-state-success-secondary": "#5cf2c0",
    "--dsw-alias-state-success-tertiary": "#0f3b31",
    "--dsw-alias-interactive-bg-hover-solid": "#21132f",
    "--dsw-alias-interactive-bg-hover-danger": "rgba(255, 77, 109, 0.14)",
    "--dsw-alias-button-elevated-fill": "#1f122f",
    "--dsw-alias-button-floating-fill": "#1a0d29",
    "--dsw-alias-button-floating-hover": "#281a3c",
    "--dsw-alias-button-ghost-active-fill": "#2a1742",
    "--dsw-alias-button-ghost-active-hover": "#3a2159",
    "--dsw-alias-button-contrast-fill": "#f6edff",
    "--dsw-alias-card-fill": "#180e26",
    "--dsw-alias-card-fill-hover": "#241437",
    "--dsw-alias-appearance-selected-fill": "#2a1742",
    "--dsw-alias-menu-group-header-fill": "#120b1d",
    "--dsw-menu-surface-fill": "#120b1d",
    "--dsw-specific-menu": "#120b1d",
    "--dsw-specific-sidebar-fill": "#0e0818",
    "--dsw-specific-sidebar-nav-item-active": "#25143a",
    "--dsw-specific-sidebar-nav-item-active-accent": "#40225d",
    "--dsw-specific-input-major": "#1a0e2a",
    "--dsw-specific-selector": "#26173a",
    "--dsw-specific-bubble": "#25143a",
    "--dsw-specific-bubble-highlight": "#372155",
    "--dsw-specific-tip": "#1e1130",
    "--dsw-alias-markdown-code-block": "#10091a",
    "--dsw-alias-markdown-code-block-banner": "#1a1029",
    "--dsw-alias-markdown-code-segment-selected": "#2e1c49",
    "--dsw-alias-markdown-code-segment-unselected": "#170d26",
    "--dsw-alias-markdown-inline-code": "#1f1332",
    "--dsw-alias-markdown-placeholder": "#180f27",
    "--dsw-alias-markdown-tag": "#2a193f",
    "--dsw-alias-markdown-citation": "#231432",
    "--dsw-alias-toast-bg": "#2a163f",
    "--dsw-alias-toast-label": "#f6edff",
    "--dsw-alias-tooltip-bg": "#1b102b",
    "--dsw-alias-tooltip-label": "#f6edff",
    "--dsw-alias-tooltip-key-bg": "#33204d",
    "--dsw-alias-hovercard-bg": "#120b1d",
    "--dsw-alias-hovercard-label-primary": "#f6edff",
    "--dsw-alias-hovercard-label-secondary": "#cbb8dc",
    "--dsw-alias-hovercard-label-tertiary": "#9a84b2",
    "--dsw-alias-hovercard-state-error": "#ff4d6d",
    "--dsw-alias-scrollbar-bg-l1": "#3c2359",
    "--dsw-alias-scrollbar-bg-l2": "#543175",
    "--dsw-alias-scrollbar-hover-l1": "#70439b",
    "--dsw-alias-scrollbar-hover-l2": "#8a56b8"
  },
  "netwatch": {
    "--dsw-alias-bg-base": "#040b12",
    "--dsw-alias-bg-layer-1": "#081521",
    "--dsw-alias-bg-layer-2": "#0b1d30",
    "--dsw-alias-bg-layer-3": "#102c44",
    "--dsw-alias-bg-overlay": "#0e273b",
    "--dsw-alias-bg-module-platform": "#06101a",
    "--dsw-alias-border-l1": "rgba(91, 231, 255, 0.16)",
    "--dsw-alias-border-l2": "#1e4258",
    "--dsw-alias-border-l3": "#2c607b",
    "--dsw-alias-border-l4": "#3e84a3",
    "--dsw-alias-border-l2-darkmode-thin": "#153346",
    "--dsw-alias-label-primary": "#e6fbff",
    "--dsw-alias-label-primary-bluish": "#ecf9ff",
    "--dsw-alias-label-primary-dimmed": "#bfdbe7",
    "--dsw-alias-label-primary-foreground": "#040b12",
    "--dsw-alias-label-primary-inverted": "#081824",
    "--dsw-alias-label-secondary": "#a6c8d9",
    "--dsw-alias-label-tertiary": "#92b5c8",
    "--dsw-alias-label-caption": "#7a9fb3",
    "--dsw-alias-label-dimmed": "#48677c",
    "--dsw-alias-label-on-color": "#f4fdff",
    "--dsw-alias-state-idle-primary": "#9ccfff",
    "--dsw-alias-state-error-primary": "#ff4d6d",
    "--dsw-alias-state-error-secondary": "#ff8296",
    "--dsw-alias-state-success-primary": "#2be3a2",
    "--dsw-alias-state-success-secondary": "#5cf2c0",
    "--dsw-alias-state-success-tertiary": "#0f3b31",
    "--dsw-alias-interactive-bg-hover-solid": "#0c2234",
    "--dsw-alias-interactive-bg-hover-danger": "rgba(255, 77, 109, 0.14)",
    "--dsw-alias-button-elevated-fill": "#0e2639",
    "--dsw-alias-button-floating-fill": "#0a1c2c",
    "--dsw-alias-button-floating-hover": "#123149",
    "--dsw-alias-button-ghost-active-fill": "#0e2d42",
    "--dsw-alias-button-ghost-active-hover": "#15415c",
    "--dsw-alias-button-contrast-fill": "#e6fbff",
    "--dsw-alias-card-fill": "#0b1e30",
    "--dsw-alias-card-fill-hover": "#102c42",
    "--dsw-alias-appearance-selected-fill": "#12334b",
    "--dsw-alias-menu-group-header-fill": "#071522",
    "--dsw-menu-surface-fill": "#071522",
    "--dsw-specific-menu": "#071522",
    "--dsw-specific-sidebar-fill": "#050e17",
    "--dsw-specific-sidebar-nav-item-active": "#0f2b40",
    "--dsw-specific-sidebar-nav-item-active-accent": "#184762",
    "--dsw-specific-input-major": "#0b2032",
    "--dsw-specific-selector": "#112d43",
    "--dsw-specific-bubble": "#0e283d",
    "--dsw-specific-bubble-highlight": "#164360",
    "--dsw-specific-tip": "#0b2033",
    "--dsw-alias-markdown-code-block": "#06121d",
    "--dsw-alias-markdown-code-block-banner": "#0b2234",
    "--dsw-alias-markdown-code-segment-selected": "#12364f",
    "--dsw-alias-markdown-code-segment-unselected": "#0a1d2e",
    "--dsw-alias-markdown-inline-code": "#0e293e",
    "--dsw-alias-markdown-placeholder": "#0b1e30",
    "--dsw-alias-markdown-tag": "#12354a",
    "--dsw-alias-markdown-citation": "#0e2c41",
    "--dsw-alias-toast-bg": "#0e2d44",
    "--dsw-alias-toast-label": "#e6fbff",
    "--dsw-alias-tooltip-bg": "#0c2235",
    "--dsw-alias-tooltip-label": "#e6fbff",
    "--dsw-alias-tooltip-key-bg": "#17415d",
    "--dsw-alias-hovercard-bg": "#071522",
    "--dsw-alias-hovercard-label-primary": "#e6fbff",
    "--dsw-alias-hovercard-label-secondary": "#a6c8d9",
    "--dsw-alias-hovercard-label-tertiary": "#7a9fb3",
    "--dsw-alias-hovercard-state-error": "#ff4d6d",
    "--dsw-alias-scrollbar-bg-l1": "#254c62",
    "--dsw-alias-scrollbar-bg-l2": "#33657f",
    "--dsw-alias-scrollbar-hover-l1": "#4883a1",
    "--dsw-alias-scrollbar-hover-l2": "#5fa2c4"
  },
  "ncpd": {
    "--dsw-alias-bg-base": "#131114",
    "--dsw-alias-bg-layer-1": "#1d1c22",
    "--dsw-alias-bg-layer-2": "#272630",
    "--dsw-alias-bg-layer-3": "#333445",
    "--dsw-alias-bg-overlay": "#2a2b38",
    "--dsw-alias-bg-module-platform": "#17171d",
    "--dsw-alias-border-l1": "rgba(170, 185, 210, 0.18)",
    "--dsw-alias-border-l2": "#414457",
    "--dsw-alias-border-l3": "#596075",
    "--dsw-alias-border-l4": "#747c95",
    "--dsw-alias-border-l2-darkmode-thin": "#333443",
    "--dsw-alias-label-primary": "#f0eef5",
    "--dsw-alias-label-primary-bluish": "#f1f3fa",
    "--dsw-alias-label-primary-dimmed": "#d5d1e1",
    "--dsw-alias-label-primary-foreground": "#131114",
    "--dsw-alias-label-primary-inverted": "#1a1820",
    "--dsw-alias-label-secondary": "#b9b7c7",
    "--dsw-alias-label-tertiary": "#a5a3b6",
    "--dsw-alias-label-caption": "#8e8b9f",
    "--dsw-alias-label-dimmed": "#626072",
    "--dsw-alias-label-on-color": "#f8f9ff",
    "--dsw-alias-state-idle-primary": "#9bb0c4",
    "--dsw-alias-state-error-primary": "#ff405b",
    "--dsw-alias-state-error-secondary": "#ff7c8e",
    "--dsw-alias-state-success-primary": "#2be3a2",
    "--dsw-alias-state-success-secondary": "#5cf2c0",
    "--dsw-alias-state-success-tertiary": "#0f3b31",
    "--dsw-alias-interactive-bg-hover-solid": "#282938",
    "--dsw-alias-interactive-bg-hover-danger": "rgba(255, 64, 91, 0.15)",
    "--dsw-alias-button-elevated-fill": "#282a39",
    "--dsw-alias-button-floating-fill": "#1f202c",
    "--dsw-alias-button-floating-hover": "#303243",
    "--dsw-alias-button-ghost-active-fill": "#2d3042",
    "--dsw-alias-button-ghost-active-hover": "#3b3f55",
    "--dsw-alias-button-contrast-fill": "#f0eef5",
    "--dsw-alias-card-fill": "#20202b",
    "--dsw-alias-card-fill-hover": "#2b2c3a",
    "--dsw-alias-appearance-selected-fill": "#303247",
    "--dsw-alias-menu-group-header-fill": "#1a1a23",
    "--dsw-menu-surface-fill": "#1a1a23",
    "--dsw-specific-menu": "#1a1a23",
    "--dsw-specific-sidebar-fill": "#15151c",
    "--dsw-specific-sidebar-nav-item-active": "#2c2e3f",
    "--dsw-specific-sidebar-nav-item-active-accent": "#444960",
    "--dsw-specific-input-major": "#1f1f2a",
    "--dsw-specific-selector": "#2a2b3a",
    "--dsw-specific-bubble": "#272838",
    "--dsw-specific-bubble-highlight": "#36384c",
    "--dsw-specific-tip": "#21222e",
    "--dsw-alias-markdown-code-block": "#191a22",
    "--dsw-alias-markdown-code-block-banner": "#232533",
    "--dsw-alias-markdown-code-segment-selected": "#303348",
    "--dsw-alias-markdown-code-segment-unselected": "#1d1e29",
    "--dsw-alias-markdown-inline-code": "#252635",
    "--dsw-alias-markdown-placeholder": "#20212c",
    "--dsw-alias-markdown-tag": "#2d2f41",
    "--dsw-alias-markdown-citation": "#252635",
    "--dsw-alias-toast-bg": "#2b2d3e",
    "--dsw-alias-toast-label": "#f0eef5",
    "--dsw-alias-tooltip-bg": "#1d1e28",
    "--dsw-alias-tooltip-label": "#f0eef5",
    "--dsw-alias-tooltip-key-bg": "#35374c",
    "--dsw-alias-hovercard-bg": "#1a1a23",
    "--dsw-alias-hovercard-label-primary": "#f0eef5",
    "--dsw-alias-hovercard-label-secondary": "#b9b7c7",
    "--dsw-alias-hovercard-label-tertiary": "#8e8b9f",
    "--dsw-alias-hovercard-state-error": "#ff405b",
    "--dsw-alias-scrollbar-bg-l1": "#45465e",
    "--dsw-alias-scrollbar-bg-l2": "#585a75",
    "--dsw-alias-scrollbar-hover-l1": "#6a6d8c",
    "--dsw-alias-scrollbar-hover-l2": "#8083a6"
  }
};

    let bootConsumed = false;

    function paletteTokenOverrides(palette) {
      const values = {
        '--dsw-alias-bg-skeleton': `rgba(${palette.infoRgb}, 0.08)`,
        '--dsw-alias-border-selected': palette.accent,
        '--dsw-alias-brand-primary': palette.accent,
        '--dsw-alias-brand-primary-new-colorprimary-new-color': palette.info,
        '--dsw-alias-brand-text': palette.accent,
        '--dsw-alias-state-business-primary': palette.info,
        '--dsw-alias-state-business-tertiary': `rgba(${palette.infoRgb}, 0.18)`,
        '--dsw-alias-state-warn-primary': palette.warn,
        '--dsw-alias-state-warn-secondary': palette.warnHi,
        '--dsw-alias-state-warn-tertiary': palette.warnBg,
        '--dsw-alias-state-warn-label': palette.warn,
        '--dsw-alias-state-done-primary': palette.info,
        '--dsw-alias-link': palette.info,
        '--dsw-alias-interactive-bg-hover': `rgba(${palette.infoRgb}, 0.07)`,
        '--dsw-alias-interactive-bg-active': `rgba(${palette.accentRgb}, 0.12)`,
        '--dsw-alias-interactive-bg-hover-accent': `rgba(${palette.infoRgb}, 0.14)`,
        '--dsw-alias-button-primary-fill': palette.accent,
        '--dsw-alias-button-primary-hover': palette.accentBright,
        '--dsw-alias-button-primary-dimmed': palette.accentDim,
        '--dsw-alias-button-info-fill': palette.infoFill,
        '--dsw-alias-button-info-hover': palette.infoHover,
        '--dsw-alias-button-ghost-active-border': palette.info,
        '--dsw-alias-card-tile-fill': `rgba(${palette.infoRgb}, 0.035)`,
        '--dsw-alias-appearance-selected-border': palette.accent,
        '--dsw-alias-toast-action': palette.accent,
        '--dsw-alias-hovercard-state-done': palette.info,
        '--dsw-alias-chart-messages': palette.info,
        '--dsw-alias-chart-tools': palette.accent,
        '--dsw-alias-trajectory-accent': palette.info,
      };
      Object.assign(values, SURFACE_TOKEN_OVERRIDES[palette.id] || {});
      const modes = {};
      for (const [name, value] of Object.entries(values)) modes[name] = { light: value, dark: value };
      return modes;
    }

    const NIGHT_CITY_THEME = {
      id: THEME_ID,
      colorScheme: 'dark',
      tokens: {
        '--dsw-alias-bg-base': '#060A12',
        '--dsw-alias-bg-layer-1': '#0B1320',
        '--dsw-alias-bg-layer-2': '#101B2C',
        '--dsw-alias-bg-layer-3': '#15243A',
        '--dsw-alias-bg-overlay': '#122238',
        '--dsw-alias-bg-module-platform': '#0A1422',
        '--dsw-alias-bg-skeleton': 'rgba(45, 226, 230, 0.08)',
        '--dsw-alias-border-l1': 'rgba(98, 145, 170, 0.20)',
        '--dsw-alias-border-l2': '#1C3A50',
        '--dsw-alias-border-l3': '#29546D',
        '--dsw-alias-border-l4': '#3C7390',
        '--dsw-alias-border-l2-darkmode-thin': '#163247',
        '--dsw-alias-border-selected': '#F3E600',
        '--dsw-alias-brand-primary': '#F3E600',
        '--dsw-alias-brand-primary-new-colorprimary-new-color': '#2DE2E6',
        '--dsw-alias-brand-text': '#F3E600',
        '--dsw-alias-brand-primary-invert': '#060A12',
        '--dsw-alias-label-primary': '#E7F1FA',
        '--dsw-alias-label-primary-bluish': '#D7F7FF',
        '--dsw-alias-label-primary-dimmed': '#C1D2E0',
        '--dsw-alias-label-primary-foreground': '#041018',
        '--dsw-alias-label-primary-inverted': '#06101A',
        '--dsw-alias-label-secondary': '#9BB0C3',
        '--dsw-alias-label-tertiary': '#8AA2B8',
        '--dsw-alias-label-caption': '#7E97AC',
        '--dsw-alias-label-dimmed': '#344B5E',
        '--dsw-alias-label-on-color': '#EAF6FF',
        '--dsw-alias-state-business-primary': '#2DE2E6',
        '--dsw-alias-state-business-tertiary': '#113846',
        '--dsw-alias-state-error-primary': '#FF4D6D',
        '--dsw-alias-state-error-secondary': '#FF8098',
        '--dsw-alias-state-idle-primary': '#425B6F',
        '--dsw-alias-state-success-primary': '#2BE3A2',
        '--dsw-alias-state-success-secondary': '#5CF2C0',
        '--dsw-alias-state-success-tertiary': '#0F3B31',
        '--dsw-alias-state-warn-primary': '#F3E600',
        '--dsw-alias-state-warn-secondary': '#FFF36B',
        '--dsw-alias-state-warn-tertiary': '#3B3606',
        '--dsw-alias-state-warn-label': '#F3E600',
        '--dsw-alias-state-done-primary': '#2DE2E6',
        '--dsw-alias-link': '#2DE2E6',
        '--dsw-alias-interactive-bg-hover': 'rgba(45, 226, 230, 0.07)',
        '--dsw-alias-interactive-bg-active': 'rgba(243, 230, 0, 0.12)',
        '--dsw-alias-interactive-bg-hover-accent': 'rgba(45, 226, 230, 0.14)',
        '--dsw-alias-interactive-bg-hover-solid': '#13263A',
        '--dsw-alias-interactive-bg-hover-danger': 'rgba(255, 77, 109, 0.14)',
        '--dsw-alias-button-primary-fill': '#F3E600',
        '--dsw-alias-button-primary-hover': '#FFF56B',
        '--dsw-alias-button-primary-dimmed': '#5A5615',
        '--dsw-alias-button-info-fill': '#0E6F86',
        '--dsw-alias-button-info-hover': '#0D7890',
        '--dsw-alias-button-contrast-fill': '#D8E6F0',
        '--dsw-alias-button-elevated-fill': '#112236',
        '--dsw-alias-button-floating-fill': '#0F1D2E',
        '--dsw-alias-button-floating-hover': '#152B42',
        '--dsw-alias-button-ghost-active-fill': '#163149',
        '--dsw-alias-button-ghost-active-hover': '#1C3D5B',
        '--dsw-alias-button-ghost-active-border': '#2DE2E6',
        '--dsw-alias-card-fill': '#0D1929',
        '--dsw-alias-card-fill-hover': '#13243A',
        '--dsw-alias-card-tile-fill': 'rgba(45, 226, 230, 0.035)',
        '--dsw-alias-appearance-selected-fill': '#142B40',
        '--dsw-alias-appearance-selected-border': '#F3E600',
        '--dsw-alias-menu-icon': '#C5D7E5',
        '--dsw-alias-menu-group-header-fill': '#0C1828',
        '--dsw-menu-surface-fill': '#0D1A2B',
        '--dsw-specific-menu': '#0D1A2B',
        '--dsw-specific-sidebar-fill': '#08101C',
        '--dsw-specific-sidebar-nav-item-active': '#13243A',
        '--dsw-specific-sidebar-nav-item-active-accent': '#163A4A',
        '--dsw-specific-input-major': '#0A1524',
        '--dsw-specific-selector': '#122238',
        '--dsw-specific-bubble': '#10263A',
        '--dsw-specific-bubble-highlight': '#1A3A52',
        '--dsw-specific-tip': '#102235',
        '--dsw-alias-markdown-code-block': '#07111D',
        '--dsw-alias-markdown-code-block-banner': '#0C1928',
        '--dsw-alias-markdown-code-segment-selected': '#17324A',
        '--dsw-alias-markdown-code-segment-unselected': '#0A1522',
        '--dsw-alias-markdown-inline-code': '#112033',
        '--dsw-alias-markdown-placeholder': '#0D1B2C',
        '--dsw-alias-markdown-tag': '#13283D',
        '--dsw-alias-markdown-citation': '#0F2235',
        '--dsw-alias-scrollbar-bg-l1': '#193247',
        '--dsw-alias-scrollbar-bg-l2': '#22455F',
        '--dsw-alias-scrollbar-hover-l1': '#2A6C89',
        '--dsw-alias-scrollbar-hover-l2': '#2F7C98',
        '--dsw-alias-switch-thumb': '#DDEBF5',
        '--dsw-alias-toast-bg': '#10263A',
        '--dsw-alias-toast-label': '#F0F8FF',
        '--dsw-alias-toast-action': '#F3E600',
        '--dsw-alias-tooltip-bg': '#0D1B2B',
        '--dsw-alias-tooltip-label': '#F3F8FF',
        '--dsw-alias-tooltip-key-bg': '#1B3349',
        '--dsw-alias-hovercard-bg': '#0D1B2B',
        '--dsw-alias-hovercard-label-primary': '#EAF5FF',
        '--dsw-alias-hovercard-label-secondary': '#B9C9D8',
        '--dsw-alias-hovercard-label-tertiary': '#849CB1',
        '--dsw-alias-hovercard-state-done': '#2DE2E6',
        '--dsw-alias-hovercard-state-error': '#FF4D6D',
        '--dsw-alias-chart-messages': '#2DE2E6',
        '--dsw-alias-chart-system': '#8FA7BB',
        '--dsw-alias-chart-tools': '#F3E600',
        '--dsw-alias-trajectory-accent': '#2DE2E6',
      },
    };

    const TRAUMA_THEME = {
      id: TRAUMA_THEME_ID,
      colorScheme: 'light',
      tokens: Object.fromEntries(Object.entries(paletteTokenOverrides(PALETTES.trauma)).map(([name, modes]) => [name, modes.dark])),
    };

    const COPY = {
      en: {
        'settings.title': 'Night City terminal',
        'settings.description': 'A cyberpunk terminal skin with a breach-style startup sequence and a live status band at the top of the conversation. The copy is decorative, not a real security status. While enabled, Night City owns the appearance; turn this switch off before using the built-in appearance cards.',
        'palette.title': 'Color preset',
        'palette.description': 'Switch the full terminal preset — base, cards, borders, accent, information and warning colors. Trauma Team uses the bright branch.',
        'glitch.title': 'Signal instability',
        'glitch.interval': 'Glitch interval',
        'glitch.unit': 'sec',
        'glitch.intervalHint': '5–300 seconds; 0 turns it off',
        'glitch.jitter': 'Random interval jitter (±15%)',
        'glitch.jitterHint': 'On: trigger within ±15% of the interval; off: strict interval.',
        'glitch.preview': 'Preview once',
        'palette.shortcut.cycle': 'Night City theme: switch to the next color preset',
        'palette.hazard': 'Night City · Hazard',
        'palette.streetkid': 'Streetkid · Street Graffiti',
        'palette.trauma': 'Trauma Team · Platinum Rescue',
        'palette.arasaka': 'Arasaka · Crimson Court',
        'palette.militech': 'Militech · Tactical Olive',
        'palette.kangtao': 'Kang Tao · Celadon Cinnabar',
        'palette.corpo': 'Corpo · Glass Curtain',
        'palette.nomad': 'Nomad · Wasteland Sunset',
        'palette.afterlife': 'Afterlife · Ember Bar',
        'palette.lizzies': "Lizzie's Bar · Psychedelic Neon",
        'palette.netwatch': 'Netwatch · Icewall',
        'palette.ncpd': 'NCPD · Night Patrol',
        'settings.disable': 'Disable Night City terminal',
        'settings.enable': 'Enable Night City terminal',
        'boot.region': 'Night City terminal boot sequence',
        'boot.kicker': 'BREACH PROTOCOL INITIATED',
        'boot.intrusion': 'INFILTRATING LOCAL NODE',
        'boot.granted': 'ACCESS GRANTED',
        'boot.skip': 'SKIP',
        'boot.progress': 'BREACH PROGRESS',
        'boot.successKicker': 'BREACH PROTOCOL // COMPLETE',
        'boot.success': 'INTRUSION SUCCESSFUL',
        'boot.successWelcome': 'WELCOME BACK, V',
        'boot.ice': 'ICE HANDSHAKE',
        'boot.daemon': 'DAEMON DEPLOY',
        'boot.trace': 'TRACE ROUTE',
        'boot.pass': 'PASS',
        'status.idle': 'Awaiting instructions',
        'status.ready': 'New session link ready',
        'status.running': 'Executing instruction',
        'status.clearance': 'Awaiting operator response',
        'status.complete': 'Run ended',
        'status.error': 'Execution error — check the error above',
        'status.region': 'Session link status',
        'status.disclaimer': 'Decorative terminal narrative; it reflects DSH session state, not a security event.',
        'quote.region': 'Night City theme quote',
        'quote.kicker': 'NIGHT CITY // 2077',
      },
      zh: {
        'settings.title': '夜之城终端',
        'settings.description': '赛博朋克终端皮肤：入侵式启动提示 + 会话顶部状态条。终端文案仅作氛围装饰，不代表真实安全状态。开启期间由夜之城接管外观；先关闭此开关，再切换内置外观。',
        'palette.title': '配色方案',
        'palette.description': '切换整套终端底色、卡片、边框、主强调、信息与警告色；创伤小组使用 bright 浅色分支。',
        'glitch.title': '信号不稳',
        'glitch.interval': '间隔',
        'glitch.unit': '秒',
        'glitch.intervalHint': '5–300 秒，填 0 关闭',
        'glitch.jitter': '随机抖动（±15%）',
        'glitch.jitterHint': '开：间隔在 ±15% 内随机；关：严格按设定秒数触发。',
        'glitch.preview': '试一次',
        'palette.shortcut.cycle': '夜之城主题：切换到下一套配色',
        'palette.hazard': '夜之城 · 警戒信号',
        'palette.streetkid': '街头小子 · 街区涂鸦',
        'palette.trauma': '创伤小组 · 白金急救',
        'palette.arasaka': '荒坂 · 赤御礼',
        'palette.militech': '军用科技 · 战术橄榄',
        'palette.kangtao': '康陶 · 青瓷朱砂',
        'palette.corpo': '公司 · 玻璃幕墙',
        'palette.nomad': '游民 · 恶土日落',
        'palette.afterlife': 'Afterlife · 余烬酒吧',
        'palette.lizzies': 'Lizzie\'s Bar · 迷幻霓虹',
        'palette.netwatch': 'Netwatch · 冰墙',
        'palette.ncpd': 'NCPD · 夜巡',
        'settings.disable': '关闭夜之城终端主题',
        'settings.enable': '启用夜之城终端主题',
        'boot.region': '夜之城终端启动提示',
        'boot.kicker': 'BREACH PROTOCOL INITIATED',
        'boot.intrusion': '正在入侵本地节点',
        'boot.granted': 'ACCESS GRANTED',
        'boot.skip': '跳过',
        'boot.progress': '入侵进度',
        'boot.successKicker': 'BREACH PROTOCOL // COMPLETE',
        'boot.success': '入侵成功',
        'boot.successWelcome': '欢迎回来，V',
        'boot.ice': 'ICE 握手',
        'boot.daemon': '程序部署',
        'boot.trace': '追踪路径',
        'boot.pass': '通过',
        'status.idle': '等待指令',
        'status.ready': '新会话链路就绪',
        'status.running': '正在执行指令',
        'status.clearance': '等待操作员响应',
        'status.complete': '运行已结束',
        'status.error': '执行出错 — 请查看上方错误信息',
        'status.region': '会话链路状态',
        'status.disclaimer': '终端叙事仅作氛围装饰，只映射 DSH 会话状态，不代表真实安全事件。',
        'quote.region': '夜之城台词',
        'quote.kicker': 'NIGHT CITY // 2077',
      },
    };

    // Original geometric sigils used by the session-header faction signature.
    const FACTIONS = {
  "hazard": {
    "en": "NIGHT CITY",
    "zh": "夜之城",
    "shapes": [
      [
        "path",
        {
          "d": "M3 19h18M7 19a5 5 0 0 1 10 0"
        }
      ],
      [
        "path",
        {
          "d": "M12 3v3M5.2 7.2l2.1 2.1M18.8 7.2l-2.1 2.1"
        }
      ]
    ],
    "quote": {
      "lineA": "无名小卒，还是",
      "lineB": "名扬天下？",
      "sub": "NOBODY OR LEGEND?"
    }
  },
  "streetkid": {
    "en": "STREETKID",
    "zh": "街头小子",
    "shapes": [
      [
        "path",
        {
          "d": "M8 20V9h7v11zM10 6h5v3M11 3h3"
        }
      ],
      [
        "circle",
        {
          "cx": 18,
          "cy": 5,
          "r": 0.9,
          "fill": "currentColor",
          "stroke": "none"
        }
      ],
      [
        "circle",
        {
          "cx": 20,
          "cy": 8,
          "r": 0.9,
          "fill": "currentColor",
          "stroke": "none"
        }
      ],
      [
        "circle",
        {
          "cx": 18,
          "cy": 11,
          "r": 0.9,
          "fill": "currentColor",
          "stroke": "none"
        }
      ],
      [
        "circle",
        {
          "cx": 20,
          "cy": 14,
          "r": 0.9,
          "fill": "currentColor",
          "stroke": "none"
        }
      ]
    ],
    "quote": {
      "lineA": "从街头来，",
      "lineB": "向传奇去。",
      "sub": "STREET TO LEGEND."
    }
  },
  "trauma": {
    "en": "TRAUMA TEAM",
    "zh": "创伤小组",
    "shapes": [
      [
        "path",
        {
          "d": "M4 7l3-3h10l3 3v10l-3 3H7l-3-3z"
        }
      ],
      [
        "path",
        {
          "d": "M12 8v8M8 12h8"
        }
      ]
    ],
    "quote": {
      "lineA": "生死之间，",
      "lineB": "我们到场。",
      "sub": "WE ANSWER THE CALL."
    }
  },
  "arasaka": {
    "en": "ARASAKA",
    "zh": "荒坂",
    "shapes": [
      [
        "path",
        {
          "d": "M12 2.5l7.5 4.5v10L12 21.5 4.5 17V7z"
        }
      ],
      [
        "path",
        {
          "d": "M9 8.5v7M12 7v10M15 8.5v7"
        }
      ]
    ],
    "quote": {
      "lineA": "秩序之上，",
      "lineB": "荒坂长存。",
      "sub": "ORDER ABOVE ALL."
    }
  },
  "militech": {
    "en": "MILITECH",
    "zh": "军用科技",
    "shapes": [
      [
        "path",
        {
          "d": "M5 7l7 3.5L19 7M5 11.8l7 3.5 7-3.5M5 16.6l7 3.4 7-3.4"
        }
      ]
    ],
    "quote": {
      "lineA": "钢铁守夜，",
      "lineB": "火力开路。",
      "sub": "STEEL NEVER SLEEPS."
    }
  },
  "kangtao": {
    "en": "KANG TAO",
    "zh": "康陶",
    "shapes": [
      [
        "path",
        {
          "d": "M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"
        }
      ],
      [
        "circle",
        {
          "cx": 12,
          "cy": 12,
          "r": 5
        }
      ],
      [
        "circle",
        {
          "cx": 12,
          "cy": 12,
          "r": 1.5,
          "fill": "currentColor",
          "stroke": "none"
        }
      ]
    ],
    "quote": {
      "lineA": "青瓷易碎，",
      "lineB": "野心不碎。",
      "sub": "PORCELAIN AND POWER."
    }
  },
  "corpo": {
    "en": "CORPO",
    "zh": "公司",
    "shapes": [
      [
        "path",
        {
          "d": "M5 20V8l7-4 7 4v12M9 20V10h6v10M4 20h16"
        }
      ],
      [
        "path",
        {
          "d": "M12 4v3"
        }
      ]
    ],
    "quote": {
      "lineA": "玻璃幕墙后，",
      "lineB": "人人有价。",
      "sub": "EVERYONE HAS A PRICE."
    }
  },
  "nomad": {
    "en": "NOMAD",
    "zh": "游民",
    "shapes": [
      [
        "path",
        {
          "d": "M12 2.5l7.5 7.5h-4.5v11.5h-6V10H4.5z"
        }
      ],
      [
        "path",
        {
          "d": "M9.5 14h5"
        }
      ]
    ],
    "quote": {
      "lineA": "风沙再大，",
      "lineB": "家在前方。",
      "sub": "HOME IS AHEAD."
    }
  },
  "afterlife": {
    "en": "AFTERLIFE",
    "zh": "余烬酒吧",
    "shapes": [
      [
        "path",
        {
          "d": "M12 2.5l2.6 5.4 3.4 3-1.1 6-3.9 4.6L9 17.9l-1.1-6 3.4-3z"
        }
      ],
      [
        "path",
        {
          "d": "M12 10l2 3-1.3 4-1.7 1.6-1.5-2 .1-3.2z",
          "fill": "currentColor",
          "stroke": "none"
        }
      ]
    ],
    "quote": {
      "lineA": "没有明天，",
      "lineB": "只有下一杯。",
      "sub": "NO TOMORROW. ONE MORE."
    }
  },
  "lizzies": {
    "en": "LIZZIE'S BAR",
    "zh": "丽姿酒吧",
    "shapes": [
      [
        "path",
        {
          "d": "M12 2.5l2.1 7.4 7.4 2.1-7.4 2.1L12 21.5l-2.1-7.4L2.5 12l7.4-2.1z"
        }
      ],
      [
        "circle",
        {
          "cx": 12,
          "cy": 12,
          "r": 1.4,
          "fill": "currentColor",
          "stroke": "none"
        }
      ]
    ],
    "quote": {
      "lineA": "别问名字，",
      "lineB": "只问心跳。",
      "sub": "NO NAMES. JUST BEATS."
    }
  },
  "netwatch": {
    "en": "NETWATCH",
    "zh": "网络监察",
    "shapes": [
      [
        "path",
        {
          "d": "M2.5 12c2.8-4.4 5.9-6.5 9.5-6.5s6.7 2.1 9.5 6.5c-2.8 4.4-5.9 6.5-9.5 6.5s-6.7-2.1-9.5-6.5z"
        }
      ],
      [
        "circle",
        {
          "cx": 12,
          "cy": 12,
          "r": 3.2
        }
      ],
      [
        "circle",
        {
          "cx": 12,
          "cy": 12,
          "r": 1.1,
          "fill": "currentColor",
          "stroke": "none"
        }
      ]
    ],
    "quote": {
      "lineA": "信号之下，",
      "lineB": "无处可藏。",
      "sub": "NOWHERE LEFT TO HIDE."
    }
  },
  "ncpd": {
    "en": "NCPD",
    "zh": "夜城警局",
    "shapes": [
      [
        "path",
        {
          "d": "M12 3l7.5 2.7V12c0 4.3-3.3 7-7.5 9-4.2-2-7.5-4.7-7.5-9V5.7z"
        }
      ],
      [
        "path",
        {
          "d": "M12 7l1.6 3.4 3.7.5-2.7 2.6.6 3.8L12 15.6l-3.2 1.7.6-3.8-2.7-2.6 3.7-.5z",
          "fill": "currentColor",
          "stroke": "none"
        }
      ]
    ],
    "quote": {
      "lineA": "巡行黑夜，",
      "lineB": "警灯长明。",
      "sub": "WE WALK THE NIGHT."
    }
  }
};

    const STYLE = `
/* Night City Terminal: token-level theme plus a small, self-owned HUD layer. */
/* Display faces bundled for the Night City quote only. Both are SIL OFL 1.1. */
@font-face {
  font-family: "NC Orbitron";
  font-style: normal;
  font-weight: 400 900;
  font-display: swap;
  src: url(data:font/woff2;base64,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) format("woff2");
  unicode-range: U+0000-00FF, U+2000-206F;
}
@font-face {
  font-family: "NC Maoken Glitch";
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url(data:font/woff2;base64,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) format("woff2");
}
@property --nc-state-color {
  syntax: '<color>';
  inherits: true;
  initial-value: #2de2e6;
}
@property --nc-state-border {
  syntax: '<color>';
  inherits: true;
  initial-value: #2de2e6;
}
@property --nc-composer-state {
  syntax: '<color>';
  inherits: false;
  initial-value: #2de2e6;
}
body[data-night-city-theme] {
  --nc-yellow: #f3e600;
  --nc-yellow-rgb: 243, 230, 0;
  --nc-yellow-dim: #7a7300;
  --nc-yellow-bright: #fff15a;
  --nc-yellow-deep: #d4c900;
  --nc-cyan: #2de2e6;
  --nc-cyan-rgb: 45, 226, 230;
  --nc-idle: var(--nc-cyan);
  --nc-clearance: #ffbb4a;
  --nc-running: var(--nc-yellow);
  --nc-running-dim: var(--nc-yellow-dim);
  --nc-primary-gradient: linear-gradient(135deg, #fff15a 0%, #f3e600 48%, #d4c900 100%);
  --nc-grid-rgb: 76, 122, 149;
  --nc-boot-bg: #02060b;
  --nc-boot-glow-rgb: 18, 57, 72;
  --nc-boot-panel-bg: linear-gradient(135deg, rgba(9, 21, 36, 0.97), rgba(5, 12, 22, 0.97));
  --nc-status-bg: linear-gradient(90deg, rgba(7, 17, 30, 0.94), rgba(15, 32, 50, 0.82));
  --nc-msg-bg: linear-gradient(140deg, #12283e 0%, #0b1a2b 58%, #0a1727 100%);
  --nc-trace-bg: linear-gradient(90deg, rgba(12, 30, 45, 0.96), rgba(8, 20, 32, 0.72));
  --nc-step-bg: linear-gradient(180deg, rgba(10, 28, 44, 0.98), rgba(6, 16, 28, 0.98));
  --nc-composer-bg: linear-gradient(150deg, #0d1b2c 0%, #091522 60%, #0a1827 100%);
  --nc-panel-bg: linear-gradient(155deg, #0e2033 0%, #0a1728 56%, #08131f 100%);
  --nc-panel-bg-soft: linear-gradient(155deg, rgba(14, 32, 51, 0.97) 0%, rgba(10, 23, 40, 0.97) 56%, rgba(8, 19, 31, 0.97) 100%);
  --nc-hovercard-bg-soft: linear-gradient(155deg, rgba(14, 32, 51, 0.98) 0%, rgba(10, 23, 40, 0.98) 56%, rgba(8, 19, 31, 0.98) 100%);
  --nc-settings-card-bg: linear-gradient(180deg, rgba(13, 31, 49, 0.94), rgba(8, 20, 34, 0.92));
  --nc-tooltip-bg: linear-gradient(155deg, #102537 0%, #0a1829 68%, #081421 100%);
  --nc-header-bg: linear-gradient(180deg, rgba(8, 20, 33, 0.78), rgba(8, 17, 29, 0.28) 72%, transparent);
  --nc-edge-a: #0b1a28;
  --nc-edge-b: #0a1623;
  --nc-edge-c: #102536;
  --nc-edge-focus: #16384f;
  --nc-menu-icon: #8ddff2;
  --nc-red: #ff4d6d;
  --nc-green: #2be3a2;
  --nc-ink: #060a12;
  --nc-display: "Bahnschrift", "Segoe UI", "Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", sans-serif;
  --nc-mono: "Cascadia Mono", "JetBrains Mono", "Consolas", "Microsoft YaHei", "PingFang SC", monospace;
  --nc-cyber-latin: "NC Orbitron", "Bahnschrift", "Segoe UI", sans-serif;
  --nc-cyber-cn: "NC Maoken Glitch", "NC Orbitron", "Microsoft YaHei UI", "Microsoft YaHei", sans-serif;
  --dsw-radius-xs: 2px;
  --dsw-radius-sm: 4px;
  --dsw-radius-md: 5px;
  --dsw-radius-lg: 7px;
  --dsw-radius-xl: 9px;
  --dsw-radius-panel: 10px;
  --dsh-font-family-text-default: "Bahnschrift", "Segoe UI", "Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", "Helvetica Neue", Arial, sans-serif;
  --dsh-font-family-code-default: "Cascadia Mono", "JetBrains Mono", "Consolas", "Microsoft YaHei", "PingFang SC", monospace;
  --dsw-focus-ring-color: var(--nc-yellow);
  background-color: var(--dsw-alias-bg-base);
  background-image:
    radial-gradient(ellipse 70% 50% at 15% -10%, rgba(var(--nc-cyan-rgb), 0.08), transparent 70%),
    radial-gradient(ellipse 60% 45% at 100% 0%, rgba(var(--nc-yellow-rgb), 0.055), transparent 72%),
    linear-gradient(rgba(var(--nc-grid-rgb), 0.045) 1px, transparent 1px),
    linear-gradient(90deg, rgba(var(--nc-grid-rgb), 0.045) 1px, transparent 1px);
  background-size: auto, auto, 44px 44px, 44px 44px;
  background-attachment: fixed;
}

body[data-night-city-theme] ::selection {
  background: rgba(var(--nc-yellow-rgb), 0.28);
  color: #f7fcff;
}

/* Always-on texture and exit signs, drawn only by this plugin. */
.nc-atmosphere {
  position: fixed;
  inset: 0;
  z-index: 30;
  overflow: hidden;
  pointer-events: none;
}
.nc-atmosphere::before {
  content: "";
  position: absolute;
  inset: 0;
  opacity: 0.55;
  background: repeating-linear-gradient(to bottom, rgba(1, 6, 12, 0.09) 0, rgba(1, 6, 12, 0.09) 1px, transparent 1px, transparent 4px);
}
.nc-atmosphere::after {
  content: "";
  position: absolute;
  inset: 0;
  background: radial-gradient(ellipse at center, transparent 55%, rgba(1, 4, 10, 0.24) 100%);
}
/* File previews paint light document surfaces inside the right sidebar;
   don't put the 4px CRT scanline layer over them. */
body[data-night-city-theme]:has([data-sidebar-right-open]) .nc-atmosphere::before {
  display: none;
}
.nc-atmosphere__corner {
  position: absolute;
  width: 18px;
  height: 18px;
  border-color: rgba(var(--nc-yellow-rgb), 0.52);
  border-style: solid;
  border-width: 0;
}
.nc-atmosphere__corner--tl { top: 10px; left: 10px; border-top-width: 1px; border-left-width: 1px; }
.nc-atmosphere__corner--tr { top: 10px; right: 10px; border-top-width: 1px; border-right-width: 1px; }
.nc-atmosphere__corner--bl { bottom: 10px; left: 10px; border-bottom-width: 1px; border-left-width: 1px; }
.nc-atmosphere__corner--br { bottom: 10px; right: 10px; border-bottom-width: 1px; border-right-width: 1px; }

/* Signal instability: short, low-frequency full-window tears. The scheduler
   toggles data-night-city-glitch-pulse; all motion remains CSS-only. */
.nc-glitch {
  position: fixed;
  inset: 0;
  z-index: 2147482000;
  overflow: hidden;
  visibility: hidden;
  pointer-events: none;
}
body[data-night-city-theme][data-night-city-glitch-pulse] .nc-glitch { visibility: visible; }
.nc-glitch__filters { position: absolute; width: 0; height: 0; overflow: hidden; }
.nc-glitch__tears { position: absolute; inset: 0; }
.nc-glitch__tear {
  position: absolute;
  left: -4%;
  right: -4%;
  opacity: 0;
  background: linear-gradient(90deg, transparent 0%, rgba(var(--nc-yellow-rgb), 0.12) 18%, rgba(var(--nc-cyan-rgb), 0.17) 54%, transparent 100%);
  -webkit-backdrop-filter: blur(0.2px) brightness(1.35) contrast(1.12) saturate(1.5);
  backdrop-filter: blur(0.2px) brightness(1.35) contrast(1.12) saturate(1.5);
  box-shadow: 0 -1px 0 rgba(var(--nc-cyan-rgb), 0.6), 0 1px 0 rgba(var(--nc-yellow-rgb), 0.5);
  will-change: transform, opacity;
}
.nc-glitch__tear:nth-child(1) { top: var(--nc-tear-top-1, 12%); height: var(--nc-tear-height-1, 4.2%); --nc-tear-x: var(--nc-tear-x-1, -16px); }
.nc-glitch__tear:nth-child(2) { top: var(--nc-tear-top-2, 27%); height: var(--nc-tear-height-2, 1.4%); --nc-tear-x: var(--nc-tear-x-2, 13px); }
.nc-glitch__tear:nth-child(3) { top: var(--nc-tear-top-3, 43%); height: var(--nc-tear-height-3, 6.8%); --nc-tear-x: var(--nc-tear-x-3, -20px); }
.nc-glitch__tear:nth-child(4) { top: var(--nc-tear-top-4, 65%); height: var(--nc-tear-height-4, 2.2%); --nc-tear-x: var(--nc-tear-x-4, 18px); }
.nc-glitch__tear:nth-child(5) { top: var(--nc-tear-top-5, 82%); height: var(--nc-tear-height-5, 1.4%); --nc-tear-x: var(--nc-tear-x-5, -11px); }
.nc-glitch__tear:nth-child(6) { top: var(--nc-tear-top-6, 56%); height: var(--nc-tear-height-6, 2.7%); --nc-tear-x: var(--nc-tear-x-6, 14px); }
.nc-glitch__tear:nth-child(7) { top: var(--nc-tear-top-7, 72%); height: var(--nc-tear-height-7, 1.9%); --nc-tear-x: var(--nc-tear-x-7, -13px); }
body[data-night-city-theme][data-night-city-glitch-bands="3"] .nc-glitch__tear:nth-child(n+4),
body[data-night-city-theme][data-night-city-glitch-bands="4"] .nc-glitch__tear:nth-child(n+5),
body[data-night-city-theme][data-night-city-glitch-bands="5"] .nc-glitch__tear:nth-child(n+6),
body[data-night-city-theme][data-night-city-glitch-bands="6"] .nc-glitch__tear:nth-child(n+7) {
  display: none;
}
body[data-night-city-theme][data-night-city-glitch-pulse] .nc-glitch__tear {
  animation: nc-glitch-tear 420ms steps(1, end) both;
}
body[data-night-city-theme][data-night-city-glitch="horizontal"][data-night-city-glitch-pulse] #root {
  animation: nc-glitch-root-h 420ms steps(1, end) both;
}
body[data-night-city-theme]:has([data-sidebar-right-open]) #root { animation: none !important; filter: none !important; }
body[data-night-city-theme]:has([data-sidebar-right-open]) .nc-glitch { visibility: hidden !important; }
@keyframes nc-glitch-tear {
  0%, 3%, 31%, 42%, 67%, 100% { opacity: 0; transform: translateX(0); }
  4% { opacity: 1; transform: translateX(var(--nc-tear-x)); }
  13% { opacity: 0.86; transform: translateX(calc(var(--nc-tear-x) * -0.6)); }
  22% { opacity: 1; transform: translateX(calc(var(--nc-tear-x) * 0.42)); }
  43% { opacity: 0.9; transform: translateX(calc(var(--nc-tear-x) * -0.8)); }
  51% { opacity: 1; transform: translateX(calc(var(--nc-tear-x) * 0.55)); }
}
@keyframes nc-glitch-root-h {
  0%, 3%, 31%, 42%, 67%, 100% { transform: translate3d(0, 0, 0); filter: none; }
  4% { transform: translate3d(-4px, 0, 0); filter: url(#nc-glitch-warp-h) saturate(1.22) contrast(1.04); }
  13% { transform: translate3d(3px, 0, 0); filter: url(#nc-glitch-warp-h) saturate(1.1); }
  22% { transform: translate3d(-2px, 0, 0); filter: url(#nc-glitch-warp-h) saturate(1.18); }
  43% { transform: translate3d(4px, 0, 0); filter: url(#nc-glitch-warp-h) saturate(1.26) contrast(1.06); }
  51% { transform: translate3d(-2px, 0, 0); filter: url(#nc-glitch-warp-h) saturate(1.15); }
}
body[data-night-city-theme][data-night-city-palette="trauma"] .nc-glitch__tear {
  -webkit-backdrop-filter: brightness(1.12) contrast(1.06) saturate(1.15);
  backdrop-filter: brightness(1.12) contrast(1.06) saturate(1.15);
  background: linear-gradient(90deg, transparent 0%, rgba(var(--nc-yellow-rgb), 0.08) 18%, rgba(var(--nc-cyan-rgb), 0.09) 54%, transparent 100%);
  box-shadow: 0 -1px 0 rgba(var(--nc-yellow-rgb), 0.4), 0 1px 0 rgba(var(--nc-cyan-rgb), 0.34);
}

/* Startup breach sequence. It is a skippable narrative layer, never a gate. */
.nc-boot {
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  pointer-events: auto;
  display: grid;
  place-items: center;
  box-sizing: border-box;
  padding: 24px;
  overflow: hidden;
  cursor: pointer;
  color: #e7f1fa;
  font-family: var(--nc-display);
  isolation: isolate;
}
.nc-boot--leaving {
  opacity: 0;
  pointer-events: none;
  transition: opacity 260ms ease-out;
}
.nc-boot__backdrop {
  position: absolute;
  inset: 0;
  background:
    radial-gradient(ellipse at 50% 46%, rgba(var(--nc-boot-glow-rgb), 0.58), transparent 64%),
    repeating-linear-gradient(to bottom, rgba(var(--nc-cyan-rgb), 0.035) 0, rgba(var(--nc-cyan-rgb), 0.035) 1px, transparent 1px, transparent 4px),
    var(--nc-boot-bg);
}
.nc-boot__backdrop::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(110deg, transparent 15%, rgba(var(--nc-cyan-rgb), 0.045) 46%, transparent 74%);
}
.nc-boot--success .nc-boot__backdrop {
  background:
    radial-gradient(ellipse at 50% 46%, rgba(var(--nc-cyan-rgb), 0.20), transparent 64%),
    repeating-linear-gradient(to bottom, rgba(var(--nc-cyan-rgb), 0.035) 0, rgba(var(--nc-cyan-rgb), 0.035) 1px, transparent 1px, transparent 4px),
    var(--nc-boot-bg);
}
.nc-boot__panel {
  --nc-cut-tr: clamp(42px, 9vw, 64px);
  --nc-cut-bl: clamp(30px, 6.5vw, 42px);
  position: relative;
  display: flex;
  flex-direction: column;
  box-sizing: border-box;
  width: min(780px, 92vw);
  min-height: min(530px, 74vh);
  padding: 28px clamp(42px, 8vw, 52px) 24px 32px;
  border: 1px solid rgba(var(--nc-cyan-rgb), 0.36);
  background: var(--nc-boot-panel-bg);
  clip-path: polygon(0 0, calc(100% - var(--nc-cut-tr)) 0, 100% var(--nc-cut-tr), 100% 100%, var(--nc-cut-bl) 100%, 0 calc(100% - var(--nc-cut-bl)));
  box-shadow: 0 0 70px rgba(var(--nc-cyan-rgb), 0.10);
}
.nc-boot__panel::before {
  content: "";
  position: absolute;
  top: -1px;
  left: -1px;
  width: 112px;
  height: 4px;
  background: var(--nc-yellow);
}
.nc-boot__meta {
  display: flex;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 15px;
  border-bottom: 1px solid rgba(78, 131, 156, 0.24);
  color: rgba(155, 184, 203, 0.78);
  font: 500 12px/1.4 var(--nc-mono);
  letter-spacing: 0.1em;
}
.nc-boot__kicker {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 34px;
  color: var(--nc-yellow);
  font: 600 15px/1.4 var(--nc-mono);
  letter-spacing: 0.16em;
  opacity: 0;
  animation: nc-rise 350ms ease-out 150ms forwards;
}
.nc-boot__kicker::before {
  content: "";
  flex: none;
  width: 22px;
  height: 2px;
  background: var(--nc-yellow);
}
.nc-boot__title {
  margin-top: 12px;
  color: #eef8ff;
  font: 400 clamp(32px, 5vw, 48px)/1.25 var(--nc-cyber-cn);
  letter-spacing: 0.03em;
  opacity: 0;
  animation: nc-rise 450ms ease-out 350ms forwards;
}
.nc-boot__cursor {
  display: inline-block;
  margin-left: 8px;
  color: var(--nc-yellow);
  animation: nc-blink 800ms steps(1) infinite;
}
.nc-boot__lines {
  display: grid;
  gap: 10px;
  margin-top: 30px;
  color: #a9bed0;
  font: 500 15px/1.5 var(--nc-mono);
  letter-spacing: 0.08em;
}
.nc-boot__line {
  display: grid;
  grid-template-columns: auto 1fr auto;
  align-items: baseline;
  gap: 10px;
  opacity: 0;
  animation: nc-rise 300ms ease-out forwards;
}
.nc-boot__dots {
  min-width: 20px;
  border-bottom: 1px dotted rgba(140, 178, 201, 0.35);
  transform: translateY(-3px);
}
.nc-boot__ok {
  color: var(--nc-cyan);
  font-weight: 600;
}
.nc-boot__progress {
  margin-top: 28px;
  opacity: 0;
  animation: nc-rise 300ms ease-out 350ms forwards;
}
.nc-boot__progress-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 9px;
  color: rgba(155, 184, 203, 0.78);
  font: 500 12px/1.4 var(--nc-mono);
  letter-spacing: 0.12em;
}
.nc-boot__progress-value {
  color: var(--nc-cyan);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  letter-spacing: 0.04em;
}
.nc-boot__progress-track {
  position: relative;
  height: 10px;
  overflow: hidden;
  border: 1px solid rgba(var(--nc-cyan-rgb), 0.32);
  background: rgba(1, 8, 14, 0.62);
}
.nc-boot__progress-track::after {
  content: "";
  position: absolute;
  inset: 0;
  background: repeating-linear-gradient(90deg, transparent 0 14px, rgba(2, 10, 16, 0.65) 14px 16px);
  pointer-events: none;
}
.nc-boot__progress-fill {
  height: 100%;
  background: linear-gradient(90deg, rgba(var(--nc-cyan-rgb), 0.74), var(--nc-yellow));
  box-shadow: 0 0 12px rgba(var(--nc-yellow-rgb), 0.24);
}
.nc-boot__success-kicker {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 34px;
  color: var(--nc-cyan);
  font: 600 15px/1.4 var(--nc-mono);
  letter-spacing: 0.16em;
  opacity: 0;
  animation: nc-rise 300ms ease-out 60ms forwards;
}
.nc-boot__success-kicker::before {
  content: "";
  flex: none;
  width: 22px;
  height: 2px;
  background: var(--nc-cyan);
}
.nc-boot__success-title {
  margin-top: 14px;
  color: var(--nc-yellow);
  font: 400 clamp(54px, 8.8vw, 88px)/1.1 var(--nc-cyber-cn);
  letter-spacing: 0.06em;
  text-shadow: 0 0 28px rgba(var(--nc-yellow-rgb), 0.24);
  opacity: 0;
  animation: nc-rise 420ms ease-out 110ms forwards;
}
.nc-boot__granted {
  margin-top: 20px;
  color: var(--nc-cyan);
  font: 600 clamp(22px, 3.8vw, 32px)/1.25 var(--nc-mono);
  letter-spacing: 0.12em;
  text-shadow: 0 0 16px rgba(var(--nc-cyan-rgb), 0.24);
  opacity: 0;
  animation: nc-rise 350ms ease-out 250ms forwards;
}
.nc-boot__success-welcome {
  margin-top: 10px;
  color: #9bb0c3;
  font: 500 15px/1.5 var(--nc-mono);
  letter-spacing: 0.1em;
  opacity: 0;
  animation: nc-rise 300ms ease-out 310ms forwards;
}
.nc-boot__success-rule {
  height: 1px;
  margin-top: 32px;
  background: linear-gradient(90deg, rgba(var(--nc-cyan-rgb), 0.5), rgba(var(--nc-cyan-rgb), 0.08));
  opacity: 0;
  animation: nc-rise 300ms ease-out 360ms forwards;
}
.nc-boot__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-top: auto;
  color: rgba(126, 151, 172, 0.72);
  font: 500 11px/1.5 var(--nc-mono);
  letter-spacing: 0.08em;
}
.nc-boot__skip {
  flex: none;
  appearance: none;
  min-height: 38px;
  padding: 10px 15px;
  border: 1px solid rgba(var(--nc-cyan-rgb), 0.35);
  border-radius: 0;
  background: rgba(var(--nc-cyan-rgb), 0.06);
  color: #c7f8fb;
  font: 500 13px/1 var(--nc-mono);
  letter-spacing: 0.12em;
  cursor: pointer;
}
.nc-boot__skip:hover,
.nc-boot__skip:focus,
.nc-boot__skip:focus-visible {
  border-color: var(--nc-yellow);
  background: rgba(var(--nc-yellow-rgb), 0.12);
  color: var(--nc-yellow);
  outline: none;
}

@keyframes nc-rise {
  from { opacity: 0; transform: translateY(5px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes nc-blink {
  0%, 48% { opacity: 1; }
  49%, 100% { opacity: 0; }
}

/* Settings row for turning this theme on or off. Uses host tokens when the theme is inactive too. */
.nc-settings {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 18px;
  min-width: 0;
  padding: 16px 0;
  border-bottom: 0.5px solid var(--dsw-alias-border-l2);
  color: var(--dsw-alias-label-primary);
  font-family: var(--dsw-font-family);
}
.nc-settings__copy {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}
.nc-settings__title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 500;
  line-height: 22px;
}
.nc-settings__badge {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 24px;
  height: 18px;
  background: var(--dsw-alias-brand-primary);
  color: var(--dsw-alias-label-primary-foreground);
  font: 700 9px/1 var(--nc-mono, monospace);
  letter-spacing: 0.08em;
  clip-path: polygon(0 0, calc(100% - 5px) 0, 100% 5px, 100% 100%, 0 100%);
}
.nc-settings__description {
  max-width: 64ch;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}
.nc-palette-picker {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 10px;
}
.nc-palette-picker__label {
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  letter-spacing: 0.04em;
}
.nc-palette-picker__choices {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.nc-palette-option {
  position: relative;
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  min-height: 28px;
  padding: 4px 9px 4px 7px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 2px;
  background: rgba(5, 12, 20, 0.34);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
  cursor: pointer;
  transition: border-color 120ms ease, color 120ms ease, background-color 120ms ease;
}
.nc-palette-option:hover {
  border-color: var(--dsw-alias-border-l4);
  color: var(--dsw-alias-label-primary);
}
.nc-palette-option input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  opacity: 0;
  cursor: pointer;
}
.nc-palette-option:has(input:checked) {
  border-color: var(--dsw-alias-brand-primary);
  color: #e8fbff;
  background: rgba(var(--nc-yellow-rgb), 0.08);
  box-shadow: inset 0 0 0 1px rgba(var(--nc-yellow-rgb), 0.16);
}
.nc-palette-option__dot {
  flex: none;
  width: 10px;
  height: 10px;
  border-radius: 2px;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.18);
}
.nc-palette-option__name {
  white-space: nowrap;
}
.nc-palette-option input:focus-visible + .nc-palette-option__dot {
  outline: 2px solid var(--nc-cyan);
  outline-offset: 2px;
}
/* Signal-instability controls, kept inside the same settings card. */
.nc-glitch-picker {
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-top: 11px;
  padding-top: 10px;
  border-top: 1px solid var(--dsw-alias-border-l2);
}
.nc-glitch-picker__head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.nc-glitch-picker__label {
  color: var(--dsw-alias-label-primary);
  font-size: 12px;
  font-weight: 600;
  line-height: 16px;
  letter-spacing: 0.04em;
}
.nc-glitch-picker__row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
}
.nc-glitch-picker__row > .nc-glitch-picker__label { flex: none; }
.nc-glitch-preview {
  appearance: none;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 2px;
  background: transparent;
  color: var(--dsw-alias-label-secondary);
  padding: 3px 8px;
  font: inherit;
  font-size: 11px;
  line-height: 16px;
  cursor: pointer;
}
.nc-glitch-preview:hover,
.nc-glitch-preview:focus-visible {
  border-color: var(--dsw-alias-border-l4);
  color: var(--dsw-alias-label-primary);
  outline: none;
}
.nc-glitch-preview:focus-visible { outline: 2px solid var(--nc-cyan); outline-offset: 1px; }
.nc-glitch-interval {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
}
.nc-glitch-interval input {
  box-sizing: border-box;
  width: 64px;
  padding: 3px 6px;
  border: 1px solid var(--dsw-alias-border-l2);
  border-radius: 2px;
  background: rgba(5, 12, 20, 0.34);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 12px;
  line-height: 18px;
  font-variant-numeric: tabular-nums;
}
.nc-glitch-interval input:focus-visible { outline: 2px solid var(--nc-cyan); outline-offset: 1px; }
.nc-glitch-jitter {
  display: inline-flex;
  align-items: center;
  align-self: flex-start;
  gap: 7px;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 18px;
  cursor: pointer;
}
.nc-glitch-jitter:hover { color: var(--dsw-alias-label-primary); }
.nc-glitch-jitter input {
  width: 14px;
  height: 14px;
  margin: 0;
  accent-color: var(--dsw-alias-brand-primary);
  cursor: pointer;
}
.nc-glitch-jitter:has(input:focus-visible) { outline: 2px solid var(--nc-cyan); outline-offset: 2px; }
.nc-glitch-picker__hint {
  color: var(--dsw-alias-label-secondary);
  font-size: 11px;
  line-height: 16px;
}
.nc-switch {
  box-sizing: border-box;
  position: relative;
  display: block;
  flex: none;
  width: 36px;
  height: 20px;
  margin-top: 1px;
  padding: 2px;
  border: 0;
  border-radius: 999px;
  corner-shape: round;
  background: var(--dsw-alias-border-l3);
  cursor: pointer;
  transition: background-color 160ms ease;
}
.nc-switch:focus-visible {
  outline: 2px solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary));
  outline-offset: 2px;
}
.nc-switch[aria-checked="true"] {
  background: var(--dsw-alias-brand-primary);
}
.nc-switch__thumb {
  display: block;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  corner-shape: round;
  background: var(--dsw-alias-switch-thumb);
  transition: transform 160ms ease, background-color 160ms ease;
}
.nc-switch[aria-checked="true"] .nc-switch__thumb {
  transform: translateX(16px);
  background: var(--dsw-alias-label-primary-foreground);
}

/* Wide, compact HUD sharing the official composer dock row with the stats pills.
   The shared dock is widened to the composer card so the left status accent and
   the rightmost context meter line up with the composer's two edges. */
body[data-night-city-theme] [data-composer-dock]:has(.nc-statusband) {
  --dsh-chat-content-width: inherit;
  --dsh-composer-card-max-width: inherit;
  width: min(100%, var(--dsh-composer-card-max-width, 760px));
  justify-content: space-between;
}
.nc-statusband {
  --nc-state-color: var(--nc-idle);
  --nc-state-border: var(--nc-state-color);
  position: relative;
  display: inline-flex;
  align-items: center;
  flex: 1 1 auto;
  gap: 7px;
  box-sizing: border-box;
  width: auto;
  height: 28px;
  min-width: 0;
  padding: 0 10px 0 8px;
  overflow: hidden;
  container-type: inline-size;
  border: 1px solid transparent;
  border-image: linear-gradient(90deg,
    var(--nc-state-border) 0%,
    color-mix(in srgb, var(--nc-state-border) 58%, var(--nc-edge-b)) 45%,
    color-mix(in srgb, var(--nc-state-border) 20%, var(--nc-edge-c)) 100%) 1;
  background: var(--nc-status-bg);
  box-shadow: inset 0 1px 0 rgba(194, 243, 255, 0.03);
  color: var(--dsw-alias-label-primary);
  font-family: var(--nc-mono);
  white-space: nowrap;
  user-select: none;
}
.nc-statusband[data-phase="running"] {
  --nc-state-color: var(--nc-running);
  box-shadow: 0 0 18px color-mix(in srgb, var(--nc-state-border) 16%, transparent), inset 0 1px 0 rgba(194, 243, 255, 0.03);
  animation: nc-state-pulse 1.2s ease-in-out infinite alternate;
}
.nc-statusband[data-phase="clearance"] { --nc-state-color: var(--nc-clearance); }
.nc-statusband[data-phase="complete"] { --nc-state-color: var(--nc-green); }
.nc-statusband[data-phase="error"] { --nc-state-color: var(--nc-red); }
@keyframes nc-state-pulse {
  from { --nc-state-border: var(--nc-running); --nc-composer-state: var(--nc-running); }
  to { --nc-state-border: var(--nc-running-dim); --nc-composer-state: var(--nc-running-dim); }
}
.nc-statusband::before {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 3px;
  background: var(--nc-state-border);
  pointer-events: none;
}
.nc-statusband__badge {
  display: inline-grid;
  place-items: center;
  flex: none;
  width: 24px;
  height: 18px;
  background: var(--nc-state-color);
  color: var(--nc-ink);
  font: 800 9px/1 var(--nc-mono);
  letter-spacing: 0.06em;
  clip-path: polygon(0 0, calc(100% - 5px) 0, 100% 5px, 100% 100%, 0 100%);
}
.nc-statusband__code {
  flex: none;
  color: var(--nc-state-color);
  font: 600 13px/1.2 var(--nc-mono);
  letter-spacing: 0.06em;
  text-shadow: 0 0 12px color-mix(in srgb, var(--nc-state-color) 28%, transparent);
}
.nc-statusband__sep {
  flex: none;
  color: rgba(126, 151, 172, 0.52);
  font: 500 11px/1 var(--nc-mono);
}
.nc-statusband__cn {
  min-width: 0;
  overflow: hidden;
  color: #d5e4f0;
  font-family: var(--nc-display);
  font-size: 12px;
  line-height: 1.3;
  letter-spacing: 0.01em;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.nc-statusband__spacer {
  flex: 1 1 auto;
  min-width: 8px;
}
.nc-statusband__bars {
  display: inline-flex;
  align-items: flex-end;
  flex: none;
  gap: 2px;
  height: 14px;
  color: var(--nc-state-color);
}
.nc-statusband__bar {
  display: block;
  width: 2px;
  height: 100%;
  background: currentColor;
  opacity: 0.45;
  transform-origin: bottom;
}
.nc-statusband__bar:nth-child(2) { height: 48%; }
.nc-statusband__bar:nth-child(3) { height: 70%; }
.nc-statusband__bar:nth-child(4) { height: 58%; }
.nc-statusband__bar:nth-child(5) { height: 84%; }
.nc-statusband[data-phase="running"] .nc-statusband__bar {
  animation: nc-meter 700ms ease-in-out infinite alternate;
}
.nc-statusband[data-phase="running"] .nc-statusband__bar:nth-child(2) { animation-delay: 90ms; }
.nc-statusband[data-phase="running"] .nc-statusband__bar:nth-child(3) { animation-delay: 180ms; }
.nc-statusband[data-phase="running"] .nc-statusband__bar:nth-child(4) { animation-delay: 270ms; }
.nc-statusband[data-phase="running"] .nc-statusband__bar:nth-child(5) { animation-delay: 360ms; }

@container (max-width: 400px) {
  .nc-statusband__badge { display: none; }
}
@container (max-width: 340px) {
  .nc-statusband__bars { display: none; }
}
@container (max-width: 270px) {
  .nc-statusband__code, .nc-statusband__sep { display: none; }
}

@keyframes nc-meter {
  from { transform: scaleY(0.45); opacity: 0.4; }
  to { transform: scaleY(1); opacity: 1; }
}

/* Main conversation: squared-off HUD cards for operator transmissions and
   folded process traces. These target DSH's semantic data attributes rather
   than hashed CSS-module class names. All rules are theme-scoped; disabling
   Night City leaves the built-in surfaces untouched. */
body[data-night-city-theme] [data-message-bubble] {
  position: relative;
  box-sizing: border-box;
  min-width: 244px;
  padding: 34px 20px 15px 18px;
  border: 1px solid rgba(94, 153, 179, 0.55);
  border-right-color: rgba(var(--nc-yellow-rgb), 0.62);
  border-radius: 2px;
  background:
    linear-gradient(90deg, rgba(var(--nc-yellow-rgb), 0.58), rgba(var(--nc-cyan-rgb), 0.22) 58%, rgba(var(--nc-cyan-rgb), 0.04)) 0 27px / 100% 1px no-repeat,
    linear-gradient(90deg, rgba(var(--nc-yellow-rgb), 0.09), rgba(var(--nc-cyan-rgb), 0.025) 70%, transparent) 0 0 / 100% 28px no-repeat,
    var(--nc-msg-bg);
  box-shadow:
    inset -3px 0 0 rgba(var(--nc-yellow-rgb), 0.78),
    inset 0 1px 0 rgba(210, 247, 255, 0.05);
  clip-path: polygon(0 0, calc(100% - 9px) 0, 100% 9px, 100% 100%, 0 100%);
}
body[data-night-city-theme] [data-message-bubble]::before {
  content: "OPERATOR // TRANSMISSION" / "";
  position: absolute;
  top: 7px;
  left: 17px;
  color: var(--nc-yellow);
  font: 700 9px/12px var(--nc-mono);
  letter-spacing: 0.15em;
  white-space: nowrap;
  opacity: 0.86;
  pointer-events: none;
  user-select: none;
}
body[data-night-city-theme] [data-message-bubble]::after {
  content: "";
  position: absolute;
  top: 9px;
  right: 17px;
  width: 34px;
  height: 7px;
  background: repeating-linear-gradient(90deg,
    rgba(var(--nc-yellow-rgb), 0.78) 0 1px,
    transparent 1px 3px,
    rgba(var(--nc-cyan-rgb), 0.48) 3px 4px,
    transparent 4px 6px);
  opacity: 0.85;
  pointer-events: none;
}

/* A completed turn's duration becomes a compact HUD meta strip above the
   trace card. Collapsing and hover behavior still belong to DSH. */
body[data-night-city-theme] button[data-turn-process] {
  box-sizing: border-box;
  width: fit-content;
  max-width: 100%;
  height: auto;
  min-height: 29px;
  padding: 4px 10px 4px 9px;
  border: 1px solid rgba(82, 133, 158, 0.45);
  border-left: 3px solid rgba(var(--nc-cyan-rgb), 0.78);
  border-radius: 2px;
  background: var(--nc-trace-bg);
  box-shadow: inset 0 1px 0 rgba(178, 241, 255, 0.04);
  color: #9fb8ca;
  font-family: var(--nc-mono);
  font-size: 11px;
  letter-spacing: 0.035em;
}
body[data-night-city-theme] button[data-turn-process]:hover:not(:disabled) {
  border-color: rgba(95, 169, 194, 0.58);
  border-left-color: var(--nc-yellow);
  color: #d5ecf8;
}

body[data-night-city-theme] [data-step-process] {
  position: relative;
  box-sizing: border-box;
  border: 1px solid rgba(67, 125, 151, 0.52);
  border-top-color: rgba(var(--nc-cyan-rgb), 0.4);
  border-radius: 2px;
  background: var(--nc-step-bg);
  box-shadow:
    inset 3px 0 0 rgba(var(--nc-cyan-rgb), 0.32),
    inset 0 1px 0 rgba(179, 240, 255, 0.04);
}
body[data-night-city-theme] [data-step-process]::before {
  content: "TRACE // PROCESS" / "";
  position: absolute;
  top: 7px;
  left: 14px;
  z-index: 1;
  color: rgba(var(--nc-cyan-rgb), 0.76);
  font: 700 9px/12px var(--nc-mono);
  letter-spacing: 0.14em;
  white-space: nowrap;
  pointer-events: none;
  user-select: none;
}
body[data-night-city-theme] [data-step-process]::after {
  content: "";
  position: absolute;
  right: -1px;
  bottom: -1px;
  width: 13px;
  height: 13px;
  border-right: 2px solid rgba(var(--nc-yellow-rgb), 0.68);
  border-bottom: 2px solid rgba(var(--nc-yellow-rgb), 0.68);
  pointer-events: none;
}
body[data-night-city-theme] [data-step-process] [data-process-activity] {
  box-sizing: border-box;
  width: 100%;
  padding: 24px 12px 7px;
  border: none;
  border-bottom: 1px solid rgba(72, 128, 154, 0.3);
  border-radius: 0;
  background: linear-gradient(90deg, rgba(var(--nc-cyan-rgb), 0.085), rgba(var(--nc-cyan-rgb), 0.012) 66%, transparent);
  color: #a6c1d2;
  font-family: var(--nc-mono);
  font-size: 12px;
  letter-spacing: 0.01em;
  text-align: left;
}
body[data-night-city-theme] [data-step-process] [data-process-activity]:hover {
  color: #d9eff9;
}
body[data-night-city-theme] [data-step-process-body] {
  padding: 8px 12px 10px;
  background: linear-gradient(180deg, rgba(8, 20, 33, 0.28), rgba(4, 12, 22, 0.32));
}
body[data-night-city-theme] [data-step-process-content] > [data-chat-flow-key]:not([hidden]) + [data-chat-flow-key]:not([hidden]) {
  padding-top: 4px;
  border-top: 1px solid rgba(81, 130, 154, 0.16);
}

/* The assistant reply stays open prose rather than another boxed panel. A
   fading cyan rail and terminal Markdown landmarks separate it from the
   trace above without enclosing long answers. */
body[data-night-city-theme] [data-chat-flow-kind="assistant-step"]:not([data-chat-group-part="reasoning"]) {
  position: relative;
  padding-left: 16px;
}
body[data-night-city-theme] [data-chat-flow-kind="assistant-step"]:not([data-chat-group-part="reasoning"])::before {
  content: "";
  position: absolute;
  top: 2px;
  bottom: 2px;
  left: 0;
  width: 2px;
  background: linear-gradient(180deg, rgba(var(--nc-cyan-rgb), 0.8) 0%, rgba(var(--nc-cyan-rgb), 0.26) 50%, rgba(var(--nc-cyan-rgb), 0.05) 100%);
  pointer-events: none;
}
body[data-night-city-theme] [data-chat-flow-kind="assistant-step"] :is(h1, h2, h3) {
  position: relative;
  padding-left: 14px;
  color: #eef8ff;
  letter-spacing: 0.015em;
}
body[data-night-city-theme] [data-chat-flow-kind="assistant-step"] :is(h1, h2, h3)::before {
  content: "";
  position: absolute;
  top: 0.32em;
  bottom: 0.28em;
  left: 0;
  width: 3px;
  background: linear-gradient(180deg, var(--nc-yellow), rgba(var(--nc-yellow-rgb), 0.36));
  box-shadow: 0 0 10px rgba(var(--nc-yellow-rgb), 0.15);
  pointer-events: none;
}
body[data-night-city-theme] [data-chat-flow-kind="assistant-step"] hr {
  height: 1px;
  background: linear-gradient(90deg, var(--nc-yellow) 0%, rgba(var(--nc-yellow-rgb), 0.42) 6%, rgba(var(--nc-cyan-rgb), 0.45) 35%, rgba(var(--nc-cyan-rgb), 0.08) 80%, transparent 100%);
}
body[data-night-city-theme] [data-chat-flow-kind="assistant-step"] blockquote {
  margin: 16px 0;
  padding: 9px 14px;
  border-left: 2px solid var(--nc-cyan);
  background: linear-gradient(90deg, rgba(var(--nc-cyan-rgb), 0.075), rgba(var(--nc-cyan-rgb), 0.018) 55%, transparent);
  color: #cbdfec;
}
body[data-night-city-theme] [data-chat-flow-kind="assistant-step"] :not(pre) > code {
  border-color: rgba(81, 181, 204, 0.28);
  background-color: rgba(16, 39, 57, 0.96);
  color: #c6f6ff;
}
body[data-night-city-theme] [data-chat-flow-kind="assistant-step"] table {
  background: rgba(7, 18, 30, 0.55);
}
body[data-night-city-theme] [data-chat-flow-kind="assistant-step"] th {
  background: rgba(var(--nc-cyan-rgb), 0.065);
  color: #dff6ff;
  font-family: var(--nc-mono);
  letter-spacing: 0.01em;
}
body[data-night-city-theme] [data-chat-flow-kind="assistant-step"] td {
  border-bottom-color: rgba(84, 135, 160, 0.22);
}
body[data-night-city-theme] [data-chat-flow-kind="assistant-step"] .md-code-block {
  --dsl-code-block-border-radius: 2px;
  border: 1px solid rgba(81, 151, 178, 0.38);
  border-left-color: rgba(var(--nc-cyan-rgb), 0.58);
  background: var(--dsw-alias-markdown-code-block);
}

/* Hero quote: a typographic HUD plate above the native New Session headline.
   Rendered only on the standalone hero while Night City is active. */
body[data-night-city-theme] .nc-hero-quote {
  position: relative;
  flex: none;
  align-self: center;
  box-sizing: border-box;
  width: min(calc(100% - 48px), var(--dsh-composer-card-max-width, 780px));
  margin: clamp(28px, 22vh, 230px) auto 0;
  padding: 22px 28px 15px;
  border-top: 1px solid rgba(var(--nc-cyan-rgb), 0.24);
  border-bottom: 1px solid rgba(var(--nc-yellow-rgb), 0.18);
  background: linear-gradient(90deg,
    rgba(var(--nc-cyan-rgb), 0.045),
    rgba(var(--nc-yellow-rgb), 0.025) 46%,
    rgba(var(--nc-cyan-rgb), 0.045));
  color: #eef8ff;
  text-align: center;
}
body[data-night-city-theme] .nc-hero-quote::before {
  content: "";
  position: absolute;
  top: -1px;
  left: -1px;
  width: 16px;
  height: 16px;
  border-top: 2px solid var(--nc-yellow);
  border-left: 2px solid var(--nc-yellow);
  pointer-events: none;
}
body[data-night-city-theme] .nc-hero-quote::after {
  content: "";
  position: absolute;
  right: -1px;
  bottom: -1px;
  width: 16px;
  height: 16px;
  border-right: 2px solid var(--nc-cyan);
  border-bottom: 2px solid var(--nc-cyan);
  pointer-events: none;
}
.nc-hero-quote__kicker {
  margin: 0;
  color: var(--nc-cyan);
  font: 600 10px/1.4 var(--nc-cyber-latin);
  letter-spacing: 0.28em;
  text-transform: uppercase;
  text-shadow: 0 0 16px rgba(var(--nc-cyan-rgb), 0.18);
}
.nc-hero-quote__saying {
  margin: 10px 0 0;
  color: #f3f9ff;
  font-family: var(--nc-cyber-cn);
  font-size: clamp(32px, 4.1vw, 52px);
  font-weight: 400;
  font-style: normal;
  line-height: 1.18;
  letter-spacing: 0.03em;
  text-wrap: balance;
  text-shadow: 0 0 26px rgba(var(--nc-cyan-rgb), 0.10);
}
.nc-hero-quote__line-b {
  color: var(--nc-yellow);
  text-shadow: 0 0 26px rgba(var(--nc-yellow-rgb), 0.14);
}
.nc-hero-quote__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 8px 18px;
  margin-top: 12px;
}
.nc-hero-quote__sub {
  color: #9deffc;
  font: 600 10px/1.4 var(--nc-cyber-latin);
  letter-spacing: 0.25em;
}
/* Sidebar session-action HOC: keep the original New-session control and add
   a terminal CTA plus the compact, persistent quote underneath it. */
body[data-night-city-theme] .nc-sidebar-action {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-width: 0;
  gap: 9px;
}
body[data-night-city-theme] .nc-sidebar-action__control {
  display: flex;
  min-width: 0;
}
body[data-night-city-theme] .nc-sidebar-action__control > * {
  flex: 1 1 auto;
  min-width: 0;
}
body[data-night-city-theme] .nc-sidebar-action button {
  height: 40px;
  padding: 9px 13px;
  border: 1px solid var(--nc-yellow);
  border-radius: 2px;
  background:
    repeating-linear-gradient(135deg, transparent 0 7px, rgba(6, 16, 26, 0.06) 7px 8px),
    var(--nc-primary-gradient);
  color: var(--nc-ink);
  font-weight: 600;
  letter-spacing: 0.05em;
  clip-path: polygon(0 0, calc(100% - 9px) 0, 100% 9px, 100% 100%, 0 100%);
}
body[data-night-city-theme] .nc-sidebar-action button:hover:not(:disabled) {
  filter: brightness(1.06);
}
body[data-night-city-theme] .nc-sidebar-action button:focus-visible {
  outline: 2px solid var(--nc-cyan);
  outline-offset: -3px;
}
body[data-night-city-theme] .nc-sidebar-quote {
  display: none;
  position: relative;
  box-sizing: border-box;
  padding: 8px 10px 8px 12px;
  border: 1px solid rgba(72, 126, 150, 0.36);
  border-left: 2px solid var(--nc-yellow);
  border-radius: 2px;
  background: linear-gradient(90deg, rgba(var(--nc-yellow-rgb), 0.07), rgba(var(--nc-cyan-rgb), 0.025) 55%, rgba(7, 17, 30, 0.42));
  box-shadow: inset 0 1px 0 rgba(200, 245, 255, 0.04);
  color: #edf7ff;
}
body[data-night-city-theme]:has([data-conversation-content][data-content-phase="active"]) .nc-sidebar-quote {
  display: flex;
  flex-direction: column;
  gap: 4px;
  animation: nc-quote-enter 380ms cubic-bezier(0.2, 0.7, 0.2, 1) 180ms both;
}
.nc-sidebar-quote__saying {
  margin: 0;
  color: #eef8ff;
  font: 400 17px/1.35 var(--nc-cyber-cn);
  letter-spacing: 0.015em;
  text-wrap: balance;
}
.nc-sidebar-quote__line-b { color: var(--nc-yellow); }
.nc-sidebar-quote__translation {
  color: #8feef9;
  font: 500 8px/1.4 var(--nc-cyber-latin);
  font-style: normal;
  letter-spacing: 0.12em;
}
@keyframes nc-quote-enter {
  from { opacity: 0; transform: translateY(-6px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Sidebar navigation chrome. Only applies to the expanded sidebar. */
body[data-night-city-theme]:has([data-sidebar-scrollport]) [data-sidebar-workspace-header] {
  border-radius: 2px;
  background: linear-gradient(90deg, rgba(var(--nc-cyan-rgb), 0.065), rgba(var(--nc-cyan-rgb), 0.015) 55%, transparent);
  box-shadow: inset 0 -1px 0 rgba(var(--nc-cyan-rgb), 0.18);
  color: #88a9bd;
}
body[data-night-city-theme]:has([data-sidebar-scrollport]) [data-sidebar-workspace-header] > span:first-child {
  color: var(--nc-cyan);
  font-family: var(--nc-mono);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.16em;
}
body[data-night-city-theme]:has([data-sidebar-scrollport]) [data-sidebar-workspace-header] > span:first-child::before {
  content: "//" / "";
  margin-right: 5px;
  color: rgba(var(--nc-yellow-rgb), 0.78);
  font-family: var(--nc-cyber-latin);
  letter-spacing: 0.04em;
}
body[data-night-city-theme]:has([data-sidebar-scrollport]) [data-sidebar-scrollport] [data-row-key^="workspace:"] {
  border-radius: 2px;
  color: #a8c3d5;
  font-family: var(--nc-mono);
  font-size: 12px;
  letter-spacing: 0.02em;
}
body[data-night-city-theme]:has([data-sidebar-scrollport]) [data-sidebar-scrollport] [data-row-key^="workspace:"][aria-expanded="true"] {
  color: #d2eaf6;
}
body[data-night-city-theme]:has([data-sidebar-scrollport]) [data-sidebar-scrollport] [data-row-key^="session:"] {
  border-radius: 2px;
}
@media (hover: hover) {
  body[data-night-city-theme]:has([data-sidebar-scrollport]) [data-sidebar-scrollport] [data-row-key^="session:"]:not([aria-selected="true"]):hover {
    border-inline-start-color: rgba(var(--nc-cyan-rgb), 0.55);
    background-color: rgba(var(--nc-cyan-rgb), 0.055);
    background-image: linear-gradient(90deg, rgba(var(--nc-cyan-rgb), 0.075), rgba(8, 20, 32, 0.35));
  }
}
body[data-night-city-theme]:has([data-sidebar-scrollport]) [data-sidebar-scrollport] [data-row-key^="session:"][aria-selected="true"] {
  border-inline-start-color: var(--nc-yellow);
  border-inline-end-color: rgba(var(--nc-cyan-rgb), 0.16);
  border-radius: 2px;
  background-color: transparent;
  background-image: linear-gradient(90deg, rgba(var(--nc-yellow-rgb), 0.12), rgba(var(--nc-cyan-rgb), 0.045) 45%, rgba(10, 24, 38, 0.6));
  box-shadow: inset 0 1px 0 rgba(196, 243, 255, 0.05), inset 0 -1px 0 rgba(var(--nc-cyan-rgb), 0.16);
  color: #eff9ff;
}
body[data-night-city-theme]:has([data-sidebar-scrollport]) [data-window-drag]:has(> [data-sidebar-toggle]) {
  position: relative;
  border-bottom: 1px solid rgba(var(--nc-cyan-rgb), 0.12);
}
body[data-night-city-theme]:has([data-sidebar-scrollport]) [data-window-drag]:has(> [data-sidebar-toggle])::after {
  content: "";
  position: absolute;
  right: 44px;
  bottom: -1px;
  left: 16px;
  height: 1px;
  background: linear-gradient(90deg, var(--nc-yellow), rgba(var(--nc-cyan-rgb), 0.55) 26%, transparent 86%);
  pointer-events: none;
}
body[data-night-city-theme]:has([data-sidebar-scrollport]) [data-window-drag]:has(> [data-sidebar-toggle])::before {
  content: "";
  position: absolute;
  bottom: 5px;
  left: 17px;
  width: 32px;
  height: 4px;
  background: repeating-linear-gradient(90deg,
    rgba(var(--nc-yellow-rgb), 0.68) 0 1px,
    transparent 1px 3px,
    rgba(var(--nc-cyan-rgb), 0.42) 3px 4px,
    transparent 4px 6px);
  opacity: 0.75;
  pointer-events: none;
}

/* Composer: a squared UPLINK card. Keep the card's overflow visible so menus,
   attachment previews and overlays keep painting outside the frame. */
body[data-night-city-theme] [data-composer-card] {
  --nc-composer-state: var(--nc-idle);
  position: relative;
  padding-top: 31px;
  border: 1px solid transparent;
  border-image: linear-gradient(90deg,
    var(--nc-composer-state) 0%,
    color-mix(in srgb, var(--nc-composer-state) 58%, var(--nc-edge-b)) 45%,
    color-mix(in srgb, var(--nc-composer-state) 20%, var(--nc-edge-c)) 100%) 1;
  border-radius: 2px;
  background:
    linear-gradient(90deg, rgba(var(--nc-yellow-rgb), 0.055), transparent 24%, transparent 72%, rgba(var(--nc-cyan-rgb), 0.055)),
    repeating-linear-gradient(180deg, rgba(2, 10, 17, 0.16) 0 1px, transparent 1px 4px),
    var(--nc-composer-bg);
  box-shadow:
    inset 3px 0 0 var(--nc-composer-state),
    inset 0 1px 0 rgba(192, 243, 255, 0.05),
    0 0 22px color-mix(in srgb, var(--nc-composer-state) 12%, transparent),
    0 8px 20px rgba(0, 0, 0, 0.14);
  transition: box-shadow 140ms ease;
}
body[data-night-city-theme] [data-composer-seat]:has(.nc-statusband[data-phase="running"]) [data-composer-card] {
  --nc-composer-state: var(--nc-running);
  animation: nc-state-pulse 1.2s ease-in-out infinite alternate;
}
body[data-night-city-theme] [data-composer-seat]:has(.nc-statusband[data-phase="clearance"]) [data-composer-card] { --nc-composer-state: var(--nc-clearance); }
body[data-night-city-theme] [data-composer-seat]:has(.nc-statusband[data-phase="complete"]) [data-composer-card] { --nc-composer-state: var(--nc-green); }
body[data-night-city-theme] [data-composer-seat]:has(.nc-statusband[data-phase="error"]) [data-composer-card] { --nc-composer-state: var(--nc-red); }
body[data-night-city-theme] [data-composer-card]::before {
  content: "UPLINK // INPUT" / "";
  position: absolute;
  top: 9px;
  left: 16px;
  z-index: 3;
  color: var(--nc-yellow);
  font: 700 9px/12px var(--nc-cyber-latin);
  letter-spacing: 0.14em;
  white-space: nowrap;
  opacity: 0.84;
  pointer-events: none;
  user-select: none;
}
body[data-night-city-theme] [data-composer-card]:focus-within {
  border-image: linear-gradient(90deg,
    var(--nc-composer-state) 0%,
    color-mix(in srgb, var(--nc-composer-state) 58%, var(--nc-edge-b)) 45%,
    color-mix(in srgb, var(--nc-composer-state) 26%, var(--nc-edge-focus)) 100%) 1;
  box-shadow:
    inset 3px 0 0 var(--nc-composer-state),
    inset 0 1px 0 rgba(192, 243, 255, 0.07),
    0 0 0 1px color-mix(in srgb, var(--nc-composer-state) 24%, transparent),
    0 0 24px color-mix(in srgb, var(--nc-composer-state) 18%, transparent);
}
body[data-night-city-theme] [data-composer-card] > div:last-child {
  border-top: 1px solid rgba(var(--nc-cyan-rgb), 0.14);
  padding-top: 7px;
  background: linear-gradient(90deg, rgba(var(--nc-cyan-rgb), 0.025), transparent 46%, rgba(var(--nc-yellow-rgb), 0.018));
}
body[data-night-city-theme] [data-composer-card] > div:last-child button {
  border-radius: 2px;
}
body[data-night-city-theme] [data-composer-card] > div:last-child button[aria-haspopup="listbox"] {
  box-sizing: border-box;
  background: rgba(var(--nc-cyan-rgb), 0.07);
  color: #a8eef7;
  box-shadow: inset 0 0 0 1px rgba(var(--nc-cyan-rgb), 0.34);
  transition: background-color 120ms ease, color 120ms ease, box-shadow 120ms ease;
}
body[data-night-city-theme] [data-composer-card] > div:last-child button[aria-haspopup="listbox"]:hover:not(:disabled) {
  background: rgba(var(--nc-cyan-rgb), 0.15);
  color: #e7fcff;
  box-shadow: inset 0 0 0 1px rgba(var(--nc-cyan-rgb), 0.62);
}
body[data-night-city-theme] [data-composer-card] > div:last-child button[aria-busy]:not([aria-haspopup]) {
  border-radius: 2px;
  background: var(--nc-primary-gradient);
  color: var(--nc-ink);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.16);
  transition: filter 120ms ease, box-shadow 120ms ease;
}
body[data-night-city-theme] [data-composer-card] > div:last-child button[aria-busy]:not([aria-haspopup]):hover:not(:disabled) {
  filter: brightness(1.06);
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.3);
}

/* Session header: a quiet command bar above the HUD. It keeps the DSH grid,
   title/menu behavior, tab hit geometry and overflow rules untouched. */
body[data-night-city-theme] header[data-window-drag]:has([data-conversation-header-leading]) {
  position: relative;
  background: var(--nc-header-bg);
  border-bottom-color: rgba(56, 103, 127, 0.34);
}
body[data-night-city-theme] header[data-window-drag]:has([data-conversation-header-leading]):has([data-conversation-tabs])::after {
  content: "";
  position: absolute;
  right: 28px;
  bottom: -1px;
  left: 20px;
  height: 1px;
  background: linear-gradient(90deg,
    var(--nc-yellow),
    rgba(var(--nc-cyan-rgb), 0.48) 24%,
    rgba(61, 102, 124, 0.24) 68%,
    transparent);
  pointer-events: none;
}
body[data-night-city-theme] header[data-window-drag]:has([data-conversation-header-leading]) nav[aria-label]::before {
  content: "//" / "";
  flex: none;
  margin-right: 1px;
  color: var(--nc-yellow);
  font: 700 11px/1.4 var(--nc-cyber-latin);
  letter-spacing: 0.04em;
  opacity: 0.9;
  pointer-events: none;
  user-select: none;
}
body[data-night-city-theme] header[data-window-drag]:has([data-conversation-header-leading]) [role="tab"] {
  color: #87a6b9;
  font-family: var(--nc-mono);
  font-size: 12px;
  letter-spacing: 0.04em;
  transition: color 120ms ease, background-color 120ms ease;
}
body[data-night-city-theme] header[data-window-drag]:has([data-conversation-header-leading]) [role="tab"]:hover {
  color: #d9f7ff;
}
body[data-night-city-theme] header[data-window-drag]:has([data-conversation-header-leading]) [role="tab"][aria-selected="true"] {
  color: var(--nc-yellow);
  background: linear-gradient(180deg, rgba(var(--nc-yellow-rgb), 0.1), rgba(var(--nc-yellow-rgb), 0.015));
  border-radius: 2px;
  box-shadow: inset 0 0 0 1px rgba(var(--nc-yellow-rgb), 0.16);
}
body[data-night-city-theme] header[data-window-drag]:has([data-conversation-header-leading]) [role="tab"]::after {
  content: none;
}
body[data-night-city-theme] header[data-window-drag]:has([data-conversation-header-leading]) :where(button, [role="button"], [role="tab"]) {
  border-radius: 2px;
}
body[data-night-city-theme] header[data-window-drag]:has([data-conversation-header-leading]) :where(button, [role="button"], [role="tab"]):focus-visible {
  outline-color: var(--nc-cyan);
  outline-offset: 1px;
}

/* Session-header faction signature: a quiet identity plate beside the title. */
body[data-night-city-theme] .nc-faction {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 5px;
  height: 22px;
  padding: 0 8px 0 5px;
  border: 1px solid rgba(var(--nc-yellow-rgb), 0.34);
  border-radius: 2px;
  color: var(--dsw-alias-label-primary, #e8fbff);
  background: linear-gradient(180deg, rgba(var(--nc-yellow-rgb), 0.09), rgba(var(--nc-cyan-rgb), 0.035));
  box-shadow: inset 0 0 0 1px rgba(var(--nc-cyan-rgb), 0.06);
  font-family: var(--nc-mono);
  font-size: 10px;
  line-height: 1;
  letter-spacing: 0.04em;
  white-space: nowrap;
  pointer-events: none;
  user-select: none;
}
body[data-night-city-theme] .nc-faction__icon {
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
}
body[data-night-city-theme] .nc-faction__mark {
  display: block;
  width: 16px;
  height: 16px;
  color: var(--nc-yellow);
}
body[data-night-city-theme] .nc-faction__en {
  color: var(--nc-yellow);
  font-family: var(--nc-cyber-latin);
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.09em;
}
body[data-night-city-theme] .nc-faction__sep {
  color: var(--nc-cyan);
  font-family: var(--nc-mono);
  font-size: 10px;
  letter-spacing: -0.12em;
  opacity: 0.9;
}
body[data-night-city-theme] .nc-faction__zh {
  color: var(--dsw-alias-label-primary, #e8fbff);
  font-family: var(--nc-mono);
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.03em;
}
@container (max-width: 680px) {
  body[data-night-city-theme] .nc-faction__sep,
  body[data-night-city-theme] .nc-faction__zh { display: none; }
}
@container (max-width: 460px) {
  body[data-night-city-theme] .nc-faction__en { display: none; }
  body[data-night-city-theme] .nc-faction { padding: 0 5px; }
}

/* Settings: a floating system panel. The host grid, focus trap, scrolling,
   and control behavior stay intact; only the modal shell, rail and the
   general-settings cards are repainted. */
body[data-night-city-theme] [data-shortcut-modal="settings"] {
  border: 1px solid rgba(var(--nc-cyan-rgb), 0.28);
  border-radius: 2px;
  background:
    repeating-linear-gradient(180deg, rgba(2, 10, 17, 0.12) 0 1px, transparent 1px 4px),
    radial-gradient(120% 85% at 0% 0%, rgba(var(--nc-yellow-rgb), 0.065), transparent 48%),
    var(--nc-panel-bg);
  box-shadow:
    0 0 0 1px rgba(var(--nc-yellow-rgb), 0.07),
    0 28px 78px rgba(0, 0, 0, 0.58),
    inset 0 1px 0 rgba(192, 243, 255, 0.08);
}
body[data-night-city-theme] [data-shortcut-modal="settings"]::after {
  content: "";
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  height: 2px;
  background: linear-gradient(90deg,
    var(--nc-yellow),
    rgba(var(--nc-cyan-rgb), 0.6) 34%,
    rgba(var(--nc-cyan-rgb), 0.06) 78%,
    transparent);
  pointer-events: none;
}
body[data-night-city-theme] [data-shortcut-modal="settings"] > div:has(+ nav) {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #e6f9ff;
  font-family: var(--nc-display);
  letter-spacing: 0.02em;
}
body[data-night-city-theme] [data-shortcut-modal="settings"] > div:has(+ nav)::before {
  content: "//" / "";
  flex: none;
  color: var(--nc-yellow);
  font: 700 12px/1 var(--nc-cyber-latin);
  letter-spacing: 0.04em;
  pointer-events: none;
  user-select: none;
}
body[data-night-city-theme] [data-shortcut-modal="settings"] > nav button {
  border-radius: 2px;
  color: #88a8bd;
  transition: background-color 120ms ease, color 120ms ease, box-shadow 120ms ease;
}
body[data-night-city-theme] [data-shortcut-modal="settings"] > nav button:hover:not(:disabled) {
  background-color: rgba(var(--nc-cyan-rgb), 0.075);
  color: #e4fbff;
}
body[data-night-city-theme] [data-shortcut-modal="settings"] > nav button[aria-current="true"] {
  color: var(--nc-yellow);
  background: linear-gradient(90deg, rgba(var(--nc-yellow-rgb), 0.13), rgba(var(--nc-cyan-rgb), 0.04) 72%, transparent);
  box-shadow: inset 2px 0 0 var(--nc-yellow), inset 0 0 0 1px rgba(var(--nc-yellow-rgb), 0.13);
  font-weight: 600;
}
body[data-night-city-theme] [data-shortcut-modal="settings"] > nav button:focus-visible {
  outline: 1px solid var(--nc-cyan);
  outline-offset: -1px;
}
body[data-night-city-theme] [data-shortcut-modal="settings"] h2 {
  color: #e8fbff;
  font-family: var(--nc-display);
  letter-spacing: 0.015em;
}
body[data-night-city-theme] [data-shortcut-modal="settings"] section[aria-labelledby] > h3 {
  color: #7edff3;
  font-family: var(--nc-mono);
  font-size: 12px;
  letter-spacing: 0.045em;
}
body[data-night-city-theme] [data-shortcut-modal="settings"] div:has(> [data-slot="settings.general.group"]) {
  border: 1px solid rgba(var(--nc-cyan-rgb), 0.22);
  border-left-color: rgba(var(--nc-yellow-rgb), 0.36);
  border-radius: 2px;
  background: var(--nc-settings-card-bg);
  box-shadow: inset 0 1px 0 rgba(192, 243, 255, 0.055);
}
body[data-night-city-theme] [data-shortcut-modal="settings"] .nc-settings {
  border-bottom-color: rgba(var(--nc-cyan-rgb), 0.13);
}
body[data-night-city-theme] [data-shortcut-modal="settings"] .nc-settings__title {
  color: #e7fcff;
}
body[data-night-city-theme] [data-shortcut-modal="settings"] .nc-settings__description {
  color: #8aa9bc;
}

/* Menus: every shared MenuSurface (dropdown, picker, context menu and
   submenu) gets the same terminal card. DSH keeps ownership of positioning,
   portals, scrolling, focus and keyboard navigation. */
body[data-night-city-theme] [data-menu-material] {
  --dsw-menu-surface-fill:
    linear-gradient(90deg, var(--nc-yellow), rgba(var(--nc-cyan-rgb), 0.6) 36%, rgba(var(--nc-cyan-rgb), 0.04) 82%) left top / 100% 2px no-repeat,
    repeating-linear-gradient(180deg, rgba(2, 10, 17, 0.11) 0 1px, transparent 1px 4px),
    var(--nc-panel-bg-soft);
  --dsw-alias-interactive-bg-hover: rgba(var(--nc-cyan-rgb), 0.11);
  --dsw-alias-menu-icon: var(--nc-menu-icon);
  border: 1px solid rgba(var(--nc-cyan-rgb), 0.26);
  border-radius: 2px;
  box-shadow:
    0 0 0 1px rgba(var(--nc-yellow-rgb), 0.065),
    0 18px 48px rgba(0, 0, 0, 0.5),
    inset 0 1px 0 rgba(192, 243, 255, 0.06);
}
body[data-night-city-theme] [data-menu-backing] {
  border-radius: 2px;
}
body[data-night-city-theme] [data-menu-material] :is([role="menuitem"], [role="menuitemradio"], [role="option"]) {
  border-radius: 2px;
}
body[data-night-city-theme] [data-menu-material] :is(
  [role="menuitemradio"][aria-checked="true"],
  [role="option"][aria-selected="true"],
  [role="menuitem"][aria-current="page"],
  [role="menuitem"][aria-current="true"]
) {
  box-shadow: inset 2px 0 0 var(--nc-yellow);
}
body[data-night-city-theme] [data-menu-material] [data-menu-group-heading] {
  color: #7edff3;
  font-family: var(--nc-mono);
  font-size: 10px;
  font-weight: 600;
  letter-spacing: 0.07em;
}
body[data-night-city-theme] [data-menu-material] [role="separator"] {
  background: linear-gradient(90deg, rgba(var(--nc-cyan-rgb), 0.35), rgba(var(--nc-cyan-rgb), 0.06));
}

/* Tooltip: a small terminal readout. DSH keeps the positioning, trigger
   timing, max sizing and pointer behavior. */
body[data-night-city-theme] [role="tooltip"] {
  border: 1px solid rgba(var(--nc-cyan-rgb), 0.32);
  border-radius: 2px;
  background: var(--nc-tooltip-bg);
  box-shadow:
    0 0 0 1px rgba(var(--nc-yellow-rgb), 0.055),
    0 10px 28px rgba(0, 0, 0, 0.46),
    inset 0 1px 0 rgba(192, 243, 255, 0.08);
  letter-spacing: 0.01em;
}

/* HoverCard: the card always carries DSH's preview-fade custom property in its
   inline style. Its anchored positioning, bridge, timers and copy action stay
   owned by the primitive. */
body[data-night-city-theme] [style*="--dsh-hover-preview-fade"] {
  border: 1px solid rgba(var(--nc-cyan-rgb), 0.26);
  border-radius: 2px;
  background:
    linear-gradient(90deg, var(--nc-yellow), rgba(var(--nc-cyan-rgb), 0.6) 36%, rgba(var(--nc-cyan-rgb), 0.04) 82%) left top / 100% 2px no-repeat,
    repeating-linear-gradient(180deg, rgba(2, 10, 17, 0.1) 0 1px, transparent 1px 4px),
    var(--nc-hovercard-bg-soft);
  box-shadow:
    0 0 0 1px rgba(var(--nc-yellow-rgb), 0.06),
    0 16px 40px rgba(0, 0, 0, 0.48),
    inset 0 1px 0 rgba(192, 243, 255, 0.06);
}

/* Standalone dialogs (the settings panel has its own HUD treatment). */
body[data-night-city-theme] [role="dialog"][aria-modal="true"]:not([data-shortcut-modal="settings"]) {
  border: 1px solid rgba(var(--nc-cyan-rgb), 0.28);
  border-radius: 2px;
  background:
    linear-gradient(90deg, var(--nc-yellow), rgba(var(--nc-cyan-rgb), 0.6) 38%, rgba(var(--nc-cyan-rgb), 0.04) 82%) left top / 100% 2px no-repeat,
    repeating-linear-gradient(180deg, rgba(2, 10, 17, 0.12) 0 1px, transparent 1px 4px),
    radial-gradient(120% 85% at 0% 0%, rgba(var(--nc-yellow-rgb), 0.055), transparent 48%),
    var(--nc-panel-bg);
  box-shadow:
    0 0 0 1px rgba(var(--nc-yellow-rgb), 0.065),
    0 24px 64px rgba(0, 0, 0, 0.56),
    inset 0 1px 0 rgba(192, 243, 255, 0.07);
}
body[data-night-city-theme] [role="dialog"][aria-modal="true"]:not([data-shortcut-modal="settings"]) h2 {
  color: #e8fbff;
  font-family: var(--nc-display);
  letter-spacing: 0.015em;
}
body[data-night-city-theme] [role="dialog"][aria-modal="true"]:not([data-shortcut-modal="settings"]) button:not([role="switch"]):not([role="checkbox"]):not([role="radio"]):not([role="tab"]) {
  border-radius: 2px;
}
body[data-night-city-theme] [role="dialog"][aria-modal="true"]:not([data-shortcut-modal="settings"]) :where(button, [role="button"], [role="tab"]):focus-visible {
  outline-color: var(--nc-cyan);
  outline-offset: 1px;
}

/* Trauma Team bright branch: porcelain surfaces use ink text. The electric
   green stays in fills, lights and gradients; text accents use deep green. */
body[data-night-city-theme][data-night-city-palette="trauma"] {
  color-scheme: light;
  color: var(--dsw-alias-label-primary);
  background-color: var(--dsw-alias-bg-base);
  background-image:
    radial-gradient(ellipse 70% 50% at 15% -10%, rgba(var(--nc-cyan-rgb), 0.045), transparent 70%),
    radial-gradient(ellipse 60% 45% at 100% 0%, rgba(var(--nc-yellow-rgb), 0.035), transparent 72%);
  background-size: auto, auto;
}
body[data-night-city-theme][data-night-city-palette="trauma"] ::selection {
  color: #08211b;
  background: rgba(0, 229, 143, 0.3);
}
body[data-night-city-theme][data-night-city-palette="trauma"] :is(
  .nc-boot, .nc-boot__title, .nc-palette-option:has(input:checked), .nc-statusband__cn,
  .nc-hero-quote, .nc-hero-quote__saying, .nc-sidebar-quote, .nc-sidebar-quote__saying,
  button[data-turn-process]:hover:not(:disabled), [data-step-process] [data-process-activity]:hover,
  [data-chat-flow-kind="assistant-step"] :is(h1, h2, h3), [data-chat-flow-kind="assistant-step"] th,
  [data-composer-card] > div:last-child button[aria-haspopup="listbox"]:hover:not(:disabled),
  header[data-window-drag]:has([data-conversation-header-leading]) [role="tab"]:hover,
  [data-shortcut-modal="settings"] > div:has(+ nav),
  [data-shortcut-modal="settings"] > nav button:hover:not(:disabled),
  [data-shortcut-modal="settings"] h2, [data-shortcut-modal="settings"] .nc-settings__title,
  [role="dialog"][aria-modal="true"]:not([data-shortcut-modal="settings"]) h2,
  :has([data-sidebar-scrollport]) [data-sidebar-scrollport] [data-row-key^="workspace:"][aria-expanded="true"],
  :has([data-sidebar-scrollport]) [data-sidebar-scrollport] [data-row-key^="session:"][aria-selected="true"]
) { color: var(--dsw-alias-label-primary); }
body[data-night-city-theme][data-night-city-palette="trauma"] :is(
  .nc-boot__lines, .nc-boot__success-welcome, button[data-turn-process],
  [data-step-process] [data-process-activity],
  :has([data-sidebar-scrollport]) [data-sidebar-workspace-header],
  :has([data-sidebar-scrollport]) [data-sidebar-scrollport] [data-row-key^="workspace:"],
  header[data-window-drag]:has([data-conversation-header-leading]) [role="tab"],
  [data-shortcut-modal="settings"] > nav button,
  [data-shortcut-modal="settings"] .nc-settings__description
) { color: var(--dsw-alias-label-secondary); }
body[data-night-city-theme][data-night-city-palette="trauma"] :is(
  .nc-boot__skip, .nc-hero-quote__sub, .nc-sidebar-quote__translation,
  [data-chat-flow-kind="assistant-step"] :not(pre) > code,
  [data-composer-card] > div:last-child button[aria-haspopup="listbox"],
  [data-shortcut-modal="settings"] section[aria-labelledby] > h3,
  [data-menu-material] [data-menu-group-heading]
) { color: var(--nc-cyan); }
body[data-night-city-theme][data-night-city-palette="trauma"] .nc-statusband__badge {
  color: var(--dsw-alias-label-on-color);
}
body[data-night-city-theme][data-night-city-palette="trauma"] .nc-settings__badge {
  background: var(--nc-yellow-bright);
  color: var(--nc-ink);
}
body[data-night-city-theme][data-night-city-palette="trauma"] .nc-switch[aria-checked="true"] .nc-switch__thumb {
  background: var(--dsw-alias-switch-thumb);
}
body[data-night-city-theme][data-night-city-palette="trauma"] [data-composer-card] {
  background: var(--nc-composer-bg);
}
body[data-night-city-theme][data-night-city-palette="trauma"] [data-shortcut-modal="settings"] {
  background:
    linear-gradient(90deg, var(--nc-yellow-bright), rgba(0, 217, 255, 0.48) 36%, rgba(0, 217, 255, 0.04) 82%) left top / 100% 2px no-repeat,
    radial-gradient(120% 85% at 0% 0%, rgba(0, 229, 143, 0.08), transparent 48%),
    var(--nc-panel-bg);
  box-shadow:
    0 0 0 1px rgba(0, 110, 86, 0.1),
    0 24px 60px rgba(10, 55, 45, 0.18),
    inset 0 1px 0 rgba(255, 255, 255, 0.8);
}
body[data-night-city-theme][data-night-city-palette="trauma"] [data-menu-material] {
  --dsw-menu-surface-fill:
    linear-gradient(90deg, var(--nc-yellow-bright), rgba(0, 217, 255, 0.5) 36%, rgba(0, 217, 255, 0.04) 82%) left top / 100% 2px no-repeat,
    var(--nc-panel-bg-soft);
  box-shadow:
    0 0 0 1px rgba(0, 110, 86, 0.09),
    0 18px 44px rgba(10, 55, 45, 0.16),
    inset 0 1px 0 rgba(255, 255, 255, 0.7);
}
body[data-night-city-theme][data-night-city-palette="trauma"] [style*="--dsh-hover-preview-fade"] {
  background:
    linear-gradient(90deg, var(--nc-yellow-bright), rgba(0, 217, 255, 0.5) 36%, rgba(0, 217, 255, 0.04) 82%) left top / 100% 2px no-repeat,
    var(--nc-hovercard-bg-soft);
  box-shadow:
    0 0 0 1px rgba(0, 110, 86, 0.09),
    0 16px 36px rgba(10, 55, 45, 0.15),
    inset 0 1px 0 rgba(255, 255, 255, 0.7);
}
body[data-night-city-theme][data-night-city-palette="trauma"] [role="dialog"][aria-modal="true"]:not([data-shortcut-modal="settings"]) {
  background:
    linear-gradient(90deg, var(--nc-yellow-bright), rgba(0, 217, 255, 0.5) 38%, rgba(0, 217, 255, 0.04) 82%) left top / 100% 2px no-repeat,
    radial-gradient(120% 85% at 0% 0%, rgba(0, 229, 143, 0.08), transparent 48%),
    var(--nc-panel-bg);
  box-shadow:
    0 0 0 1px rgba(0, 110, 86, 0.1),
    0 24px 60px rgba(10, 55, 45, 0.18),
    inset 0 1px 0 rgba(255, 255, 255, 0.8);
}
body[data-night-city-theme][data-night-city-palette="trauma"] .nc-palette-option {
  background: rgba(255, 255, 255, 0.5);
}
body[data-night-city-theme][data-night-city-palette="trauma"] .nc-atmosphere::before,
body[data-night-city-theme][data-night-city-palette="trauma"] .nc-atmosphere::after {
  display: none;
}
body[data-night-city-theme][data-night-city-palette="trauma"] .nc-boot__backdrop {
  background:
    radial-gradient(ellipse at 50% 46%, rgba(var(--nc-boot-glow-rgb), 0.3), transparent 64%),
    var(--nc-boot-bg);
}
body[data-night-city-theme][data-night-city-palette="trauma"] .nc-boot--success .nc-boot__backdrop {
  background:
    radial-gradient(ellipse at 50% 46%, rgba(var(--nc-cyan-rgb), 0.12), transparent 64%),
    var(--nc-boot-bg);
}
body[data-night-city-theme][data-night-city-palette="trauma"] .nc-boot__backdrop::after,
body[data-night-city-theme][data-night-city-palette="trauma"] .nc-boot__progress-track::after {
  background: none;
}
body[data-night-city-theme][data-night-city-palette="trauma"] .nc-boot__progress-track {
  border-color: rgba(0, 110, 86, 0.28);
  background: rgba(0, 110, 86, 0.1);
}
body[data-night-city-theme][data-night-city-palette="trauma"] .nc-boot__progress-fill {
  background: linear-gradient(90deg, #006e56 0%, #00c98c 32%, #00ffa3 68%, #5cffc0 100%);
  box-shadow: 0 0 14px rgba(0, 255, 163, 0.5), 0 0 28px rgba(0, 255, 163, 0.18);
}
body[data-night-city-theme][data-night-city-palette="trauma"] .nc-sidebar-quote {
  border-color: rgba(0, 110, 86, 0.26);
  background: linear-gradient(90deg, rgba(0, 229, 143, 0.14), rgba(255, 255, 255, 0.7) 55%, rgba(0, 229, 143, 0.06));
  box-shadow: 0 4px 14px rgba(10, 55, 45, 0.08), inset 0 1px 0 rgba(255, 255, 255, 0.8);
}
body[data-night-city-theme][data-night-city-palette="trauma"] .nc-sidebar-action button {
  background: var(--nc-primary-gradient);
}
body[data-night-city-theme][data-night-city-palette="trauma"]:has([data-sidebar-scrollport]) [data-sidebar-scrollport] [data-row-key^="session:"]:not([aria-selected="true"]):hover {
  background-image: linear-gradient(90deg, rgba(var(--nc-cyan-rgb), 0.1), rgba(255, 255, 255, 0.58));
}
body[data-night-city-theme][data-night-city-palette="trauma"]:has([data-sidebar-scrollport]) [data-sidebar-scrollport] [data-row-key^="session:"][aria-selected="true"] {
  background-image: linear-gradient(90deg, rgba(0, 229, 143, 0.22), rgba(255, 255, 255, 0.8) 52%, rgba(224, 247, 238, 0.92));
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.65), inset 0 -1px 0 rgba(0, 110, 86, 0.16);
}
body[data-night-city-theme][data-night-city-palette="trauma"] [data-step-process-body] {
  background: linear-gradient(180deg, rgba(255, 255, 255, 0.75), rgba(232, 247, 240, 0.8));
}
body[data-night-city-theme][data-night-city-palette="trauma"] [data-chat-flow-kind="assistant-step"] :not(pre) > code {
  border-color: rgba(0, 110, 86, 0.24);
  background-color: #e8f4ee;
  color: var(--nc-cyan);
}
body[data-night-city-theme][data-night-city-palette="trauma"] [data-chat-flow-kind="assistant-step"] table {
  background: rgba(255, 255, 255, 0.72);
}

@media (max-width: 700px) {
  body[data-night-city-theme] .nc-hero-quote {
    width: calc(100% - 28px);
    margin-top: clamp(18px, 9vh, 56px);
    padding: 14px 12px 12px;
  }
  .nc-hero-quote__kicker { font-size: 8px; letter-spacing: 0.2em; }
  .nc-hero-quote__saying {
    margin-top: 8px;
    font-size: clamp(24px, 6.8vw, 34px);
    letter-spacing: 0.02em;
  }
  .nc-hero-quote__meta { gap: 4px 10px; margin-top: 9px; }
  .nc-hero-quote__sub { font-size: 8px; letter-spacing: 0.18em; }
  body[data-night-city-theme] [data-composer-card] { padding-top: 29px; }
  body[data-night-city-theme] [data-composer-card]::before {
    top: 8px;
    left: 13px;
    font-size: 8px;
    letter-spacing: 0.12em;
  }
}
@media (max-height: 620px) {
  body[data-night-city-theme] .nc-hero-quote {
    margin-top: clamp(12px, 6vh, 36px);
    padding: 12px 20px 10px;
  }
  .nc-hero-quote__saying {
    margin-top: 6px;
    font-size: clamp(26px, 3.4vw, 38px);
  }
}

@media (max-width: 600px) {
  .nc-settings { flex-direction: column; gap: 10px; }
  .nc-boot__panel { padding: 18px clamp(30px, 7vw, 38px) 14px 18px; }
  .nc-boot__fineprint { display: none; }
}
@media (max-width: 700px) {
  body[data-night-city-theme] [data-message-bubble] {
    min-width: 0;
    padding: 13px 16px 11px;
    clip-path: none;
  }
  body[data-night-city-theme] [data-message-bubble]::before,
  body[data-night-city-theme] [data-message-bubble]::after {
    display: none;
  }
  body[data-night-city-theme] [data-step-process]::before {
    display: none;
  }
  body[data-night-city-theme] [data-step-process] [data-process-activity] {
    padding: 7px 10px;
    font-size: 11px;
  }
  body[data-night-city-theme] [data-step-process-body] {
    padding: 6px 9px 8px;
  }
  body[data-night-city-theme] [data-chat-flow-kind="assistant-step"]:not([data-chat-group-part="reasoning"]) {
    padding-left: 12px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .nc-boot *, .nc-boot *::before, .nc-boot *::after {
    animation: none !important;
    opacity: 1 !important;
    transform: none !important;
  }
  .nc-boot--leaving { transition-duration: 120ms; }
  .nc-statusband[data-phase="running"] .nc-statusband__bar { animation: none !important; opacity: 0.6 !important; }
  .nc-statusband[data-phase="running"],
  body[data-night-city-theme] [data-composer-seat]:has(.nc-statusband[data-phase="running"]) [data-composer-card] { animation: none !important; }
  .nc-switch, .nc-switch__thumb { transition: none; }
  .nc-sidebar-quote { animation: none !important; }
  body[data-night-city-theme] [data-composer-card],
  body[data-night-city-theme] [data-composer-card] > div:last-child button { transition: none; }
  body[data-night-city-theme] [data-shortcut-modal="settings"] > nav button { transition: none; }
  .nc-palette-option { transition: none; }
  body[data-night-city-theme] #root { animation: none !important; filter: none !important; }
  .nc-glitch { display: none !important; }
}
`;

    function useActivePalette(useTheme) {
      return useTheme((snapshot) => (
        isNightCityThemeId(snapshot.active.id)
          ? (document.body.getAttribute('data-night-city-palette') || DEFAULT_PALETTE)
          : null
      ));
    }

    function HeroQuoteFrame(props) {
      const activePalette = useActivePalette(props.useTheme);
      if (!activePalette || !props.hero) return props.children;
      const quote = (FACTIONS[activePalette] || FACTIONS[DEFAULT_PALETTE]).quote;
      return h(React.Fragment, null,
        h('section', { className: 'nc-hero-quote', role: 'note', 'aria-label': props.t('quote.region') },
          h('p', { className: 'nc-hero-quote__kicker', lang: 'en' }, props.t('quote.kicker')),
          h('blockquote', { className: 'nc-hero-quote__saying', lang: 'zh-CN' },
            quote.lineA,
            h('span', { className: 'nc-hero-quote__line-b' }, quote.lineB)),
          h('div', { className: 'nc-hero-quote__meta' },
            h('span', { className: 'nc-hero-quote__sub', lang: 'en' }, quote.sub))),
        props.children);
    }

    function SidebarSessionAction(props) {
      const activePalette = useActivePalette(props.useTheme);
      if (!activePalette || !props.wide) return props.children;
      const quote = (FACTIONS[activePalette] || FACTIONS[DEFAULT_PALETTE]).quote;
      return h('div', { className: 'nc-sidebar-action' },
        h('div', { className: 'nc-sidebar-action__control' }, props.children),
        h('aside', { className: 'nc-sidebar-quote', 'aria-label': props.t('quote.region') },
          h('blockquote', { className: 'nc-sidebar-quote__saying', lang: 'zh-CN' },
            quote.lineA,
            h('span', { className: 'nc-sidebar-quote__line-b' }, quote.lineB)),
          h('span', { className: 'nc-sidebar-quote__translation', lang: 'en' }, quote.sub)));
    }

    function FactionBadge(props) {
      const activePalette = useActivePalette(props.useTheme);
      if (!activePalette) return null;
      const id = Object.prototype.hasOwnProperty.call(FACTIONS, activePalette) ? activePalette : DEFAULT_PALETTE;
      const faction = FACTIONS[id];
      const label = faction.en + ' // ' + faction.zh;
      return h('div', {
        className: 'nc-faction',
        'data-faction': id,
        role: 'note',
        'aria-label': label,
        title: label,
      },
        h('span', { className: 'nc-faction__icon', 'aria-hidden': 'true' },
          h('svg', {
            className: 'nc-faction__mark',
            viewBox: '0 0 24 24',
            fill: 'none',
            stroke: 'currentColor',
            strokeWidth: 1.7,
            strokeLinecap: 'round',
            strokeLinejoin: 'round',
            focusable: 'false',
          }, faction.shapes.map((shape, index) => h(shape[0], { key: index, ...shape[1] })))),
        h('span', { className: 'nc-faction__en', lang: 'en' }, faction.en),
        h('span', { className: 'nc-faction__sep', 'aria-hidden': 'true' }, '//'),
        h('span', { className: 'nc-faction__zh', lang: 'zh-CN' }, faction.zh));
    }

    function readEnabled() {
      try {
        return window.localStorage.getItem(STORAGE_KEY) !== '0';
      } catch {
        return true;
      }
    }

    function writeEnabled(enabled) {
      try {
        window.localStorage.setItem(STORAGE_KEY, enabled ? '1' : '0');
      } catch {
        // The theme remains usable for this page when storage is unavailable.
      }
    }

    function readPalette() {
      try {
        const stored = window.localStorage.getItem(PALETTE_STORAGE_KEY);
        return Object.prototype.hasOwnProperty.call(PALETTES, stored) ? stored : DEFAULT_PALETTE;
      } catch {
        return DEFAULT_PALETTE;
      }
    }

    function writePalette(palette) {
      try {
        window.localStorage.setItem(PALETTE_STORAGE_KEY, palette);
      } catch {
        // The selected palette still applies for this page when storage is unavailable.
      }
    }

    function parseGlitchInterval(value) {
      if (typeof value !== 'string' && typeof value !== 'number') return null;
      const text = String(value).trim();
      if (!/^\d{1,3}$/.test(text)) return null;
      const seconds = Number(text);
      return seconds === 0 || (seconds >= 5 && seconds <= 300) ? seconds : null;
    }

    function readGlitchInterval() {
      try {
        const parsed = parseGlitchInterval(window.localStorage.getItem(GLITCH_INTERVAL_STORAGE_KEY));
        return parsed === null ? DEFAULT_GLITCH_INTERVAL : parsed;
      } catch {
        return DEFAULT_GLITCH_INTERVAL;
      }
    }

    function writeGlitchInterval(seconds) {
      try {
        window.localStorage.setItem(GLITCH_INTERVAL_STORAGE_KEY, String(seconds));
      } catch {
        // The selected interval still applies for this page when storage is unavailable.
      }
    }

    function readGlitchJitter() {
      try {
        return window.localStorage.getItem(GLITCH_JITTER_STORAGE_KEY) !== '0';
      } catch {
        return true;
      }
    }

    function writeGlitchJitter(enabled) {
      try {
        window.localStorage.setItem(GLITCH_JITTER_STORAGE_KEY, enabled ? '1' : '0');
      } catch {
        // The selected jitter preference still applies for this page when storage is unavailable.
      }
    }

    function isBuiltInPreference(value) {
      return BUILT_IN_PREFERENCES.indexOf(value) !== -1;
    }

    function renderBootLine(label, result, index) {
      return h('div', {
        key: label,
        className: 'nc-boot__line',
        style: { animationDelay: (850 + index * 330) + 'ms' },
      },
      h('span', null, label),
      h('span', { className: 'nc-boot__dots', 'aria-hidden': 'true' }),
      h('span', { className: 'nc-boot__ok' }, result));
    }

    function BootOverlay(props) {
      const active = props.useTheme((snapshot) => isNightCityThemeId(snapshot.active.id));
      const reducedMotion = props.useMediaQuery('(prefers-reduced-motion: reduce)');
      const [visible, setVisible] = useState(() => !bootConsumed);
      const [leaving, setLeaving] = useState(false);
      const [stage, setStage] = useState('breach');
      const [progress, setProgress] = useState(0);

      useEffect(() => {
        if (!active || !visible || leaving) return undefined;
        bootConsumed = true;
        const onKeyDown = (event) => {
          if (event.repeat) return;
          event.preventDefault();
          event.stopPropagation();
          setLeaving(true);
        };
        window.addEventListener('keydown', onKeyDown, true);
        return () => {
          window.removeEventListener('keydown', onKeyDown, true);
        };
      }, [active, visible, leaving]);

      useEffect(() => {
        if (!active || !visible || leaving) return undefined;
        if (stage === 'breach') {
          const duration = reducedMotion ? 700 : 3200;
          let frame;
          let started;
          const tick = (now) => {
            if (started === undefined) started = now;
            const ratio = Math.min(1, (now - started) / duration);
            setProgress(ratio * 100);
            if (ratio >= 1) {
              setProgress(100);
              setStage('success');
              return;
            }
            frame = window.requestAnimationFrame(tick);
          };
          frame = window.requestAnimationFrame(tick);
          return () => { window.cancelAnimationFrame(frame); };
        }
        const holdTimer = window.setTimeout(() => { setLeaving(true); }, reducedMotion ? 600 : 1800);
        return () => { window.clearTimeout(holdTimer); };
      }, [active, visible, leaving, stage, reducedMotion]);

      useEffect(() => {
        if (!leaving) return undefined;
        const removeTimer = window.setTimeout(() => { setVisible(false); }, 280);
        return () => { window.clearTimeout(removeTimer); };
      }, [leaving]);

      const skip = useCallback((event) => {
        if (event !== undefined) {
          event.stopPropagation();
          if (typeof event.preventDefault === 'function') event.preventDefault();
        }
        setLeaving(true);
      }, []);

      if (!active || !visible) return null;
      const t = props.t;
      const isSuccess = stage === 'success';
      const percent = Math.round(progress);
      return h('div', {
        className: 'nc-boot'
          + (isSuccess ? ' nc-boot--success' : '')
          + (leaving ? ' nc-boot--leaving' : ''),
        role: 'dialog',
        'aria-modal': true,
        'aria-label': t('boot.region'),
        onClick: skip,
      },
      h('div', { className: 'nc-boot__backdrop', 'aria-hidden': 'true' }),
      h('div', { className: 'nc-boot__panel' + (isSuccess ? ' nc-boot__panel--success' : '') },
        h('div', { className: 'nc-boot__meta' },
          h('span', null, 'NETRUNNER LINK // LOCAL NODE 01'),
          h('span', null, 'NIGHT CITY GRID')),
        isSuccess
          ? h(React.Fragment, null,
            h('div', { className: 'nc-boot__success-kicker' }, t('boot.successKicker')),
            h('div', { className: 'nc-boot__success-title' }, t('boot.success')),
            h('div', { className: 'nc-boot__granted' }, t('boot.granted')),
            h('div', { className: 'nc-boot__success-welcome' }, t('boot.successWelcome')),
            h('div', { className: 'nc-boot__success-rule', 'aria-hidden': 'true' }))
          : h(React.Fragment, null,
            h('div', { className: 'nc-boot__kicker' }, t('boot.kicker')),
            h('div', { className: 'nc-boot__title' },
              t('boot.intrusion'),
              h('span', { className: 'nc-boot__cursor', 'aria-hidden': 'true' }, '_')),
            h('div', { className: 'nc-boot__lines' },
              renderBootLine(t('boot.ice'), t('boot.pass'), 0),
              renderBootLine(t('boot.daemon'), t('boot.pass'), 1),
              renderBootLine(t('boot.trace'), t('boot.pass'), 2)),
            h('div', { className: 'nc-boot__progress' },
              h('div', { className: 'nc-boot__progress-head' },
                h('span', null, t('boot.progress')),
                h('span', { className: 'nc-boot__progress-value' }, percent + '%')),
              h('div', {
                className: 'nc-boot__progress-track',
                role: 'progressbar',
                'aria-label': t('boot.progress'),
                'aria-valuemin': 0,
                'aria-valuemax': 100,
                'aria-valuenow': percent,
              }, h('div', {
                className: 'nc-boot__progress-fill',
                style: { width: progress.toFixed(1) + '%' },
              })))),
        h('div', { className: 'nc-boot__footer' },
          h('span', { className: 'nc-boot__fineprint' }, 'NARRATIVE SKIN // NOT A SECURITY STATUS'),
          h('button', {
            type: 'button',
            className: 'nc-boot__skip',
            autoFocus: true,
            onClick: skip,
          }, t('boot.skip')))));
    }

    function Atmosphere(props) {
      const active = props.useTheme((snapshot) => isNightCityThemeId(snapshot.active.id));
      if (!active) return null;
      return h('div', { className: 'nc-atmosphere', 'aria-hidden': 'true' },
        h('span', { className: 'nc-atmosphere__corner nc-atmosphere__corner--tl' }),
        h('span', { className: 'nc-atmosphere__corner nc-atmosphere__corner--tr' }),
        h('span', { className: 'nc-atmosphere__corner nc-atmosphere__corner--bl' }),
        h('span', { className: 'nc-atmosphere__corner nc-atmosphere__corner--br' }));
    }

    function SignalGlitch(props) {
      const active = props.useTheme((snapshot) => isNightCityThemeId(snapshot.active.id));
      if (!active) return null;
      const warp = (id, seed, scale) => h('filter', {
        id, x: '-4%', y: '-4%', width: '108%', height: '108%', colorInterpolationFilters: 'sRGB',
      },
      h('feTurbulence', {
        type: 'fractalNoise', baseFrequency: '0.003 0.08', numOctaves: 1, seed, result: 'noise',
      }),
      h('feDisplacementMap', {
        in: 'SourceGraphic', in2: 'noise', scale, xChannelSelector: 'R', yChannelSelector: 'G',
      }));
      return h('div', { className: 'nc-glitch', 'aria-hidden': 'true' },
        h('svg', { className: 'nc-glitch__filters', width: 0, height: 0, focusable: 'false', 'aria-hidden': 'true' },
          h('defs', null,
            warp('nc-glitch-warp-h', 7, 18))),
        h('div', { className: 'nc-glitch__tears' },
          Array.from({ length: GLITCH_BAND_MAX }, (_, index) => h('span', { key: index, className: 'nc-glitch__tear' }))));
    }

    const STATUS_CODE = {
      idle: 'LINK STANDBY',
      ready: 'NEW LINK READY',
      running: 'DAEMON RUNNING',
      clearance: 'AWAITING RESPONSE',
      complete: 'RUN ENDED',
      error: 'EXECUTION ERROR',
    };

    function StatusBand(props) {
      const active = props.useTheme((snapshot) => isNightCityThemeId(snapshot.active.id));
      const status = props.useSessionStatus((byId) => byId.get(props.sessionId));
      const running = props.useSession((session) => Boolean(session && session.running));
      const hasError = props.useSession((session) => Boolean(session && (session.lastAgentError || session.promptError)));
      const [justFinished, setJustFinished] = useState(false);
      const transitionRef = useRef({ sessionId: props.sessionId, running: false });

      useEffect(() => {
        const previous = transitionRef.current;
        transitionRef.current = { sessionId: props.sessionId, running };
        const sameSession = previous.sessionId === props.sessionId;
        if (sameSession && previous.running && !running) {
          setJustFinished(true);
          const timer = window.setTimeout(() => { setJustFinished(false); }, 2600);
          return () => { window.clearTimeout(timer); };
        }
        if (!sameSession || running) setJustFinished(false);
        return undefined;
      }, [props.sessionId, running]);

      if (!active) return null;

      const pending = status !== undefined && status.pendingInteraction !== undefined;
      let phase = 'idle';
      if (pending) phase = 'clearance';
      else if (running) phase = 'running';
      else if (hasError) phase = 'error';
      else if (justFinished) phase = 'complete';

      const t = props.t;
      return h('div', {
        className: 'nc-statusband',
        'data-phase': phase,
        role: 'status',
        'aria-label': t('status.region') + ': ' + STATUS_CODE[phase] + ' // ' + t('status.' + phase),
        title: t('status.disclaimer'),
      },
      h('span', { className: 'nc-statusband__badge', 'aria-hidden': 'true' }, 'NC'),
      h('span', { className: 'nc-statusband__code' }, STATUS_CODE[phase]),
      h('span', { className: 'nc-statusband__sep', 'aria-hidden': 'true' }, '//'),
      h('span', { className: 'nc-statusband__cn' }, t('status.' + phase)),
      h('span', { className: 'nc-statusband__spacer', 'aria-hidden': 'true' }),
      h('span', { className: 'nc-statusband__bars', 'aria-hidden': 'true' },
        h('span', { className: 'nc-statusband__bar' }),
        h('span', { className: 'nc-statusband__bar' }),
        h('span', { className: 'nc-statusband__bar' }),
        h('span', { className: 'nc-statusband__bar' }),
        h('span', { className: 'nc-statusband__bar' })));
    }

    function SettingsSwitch(props) {
      const active = props.useTheme((snapshot) => isNightCityThemeId(snapshot.active.id));
      const t = props.t;
      const [paletteId, setPaletteId] = useState(() => props.getPalette());
      const [glitchIntervalText, setGlitchIntervalText] = useState(() => String(props.getGlitchInterval()));
      const [glitchJitter, setGlitchJitter] = useState(() => props.getGlitchJitter());
      const labelId = 'night-city-settings-label';
      const descriptionId = 'night-city-settings-description';
      const paletteLabelId = 'night-city-palette-label';
      const glitchLabelId = 'night-city-glitch-label';
      const glitchIntervalId = 'night-city-glitch-interval';
      const glitchHintId = 'night-city-glitch-hint';
      const glitchJitterId = 'night-city-glitch-jitter';
      const selectPalette = (next) => {
        setPaletteId(next);
        props.onPaletteChange(next);
      };
      const commitGlitchInterval = () => {
        const parsed = parseGlitchInterval(glitchIntervalText);
        if (parsed === null) {
          setGlitchIntervalText(String(props.getGlitchInterval()));
          return;
        }
        setGlitchIntervalText(String(parsed));
        props.onGlitchIntervalChange(parsed);
      };
      const toggleGlitchJitter = (next) => {
        setGlitchJitter(next);
        props.onGlitchJitterChange(next);
      };
      return h('div', { className: 'nc-settings' },
        h('div', { className: 'nc-settings__copy' },
          h('div', { className: 'nc-settings__title' },
            h('span', { className: 'nc-settings__badge', 'aria-hidden': 'true' }, 'NC'),
            h('span', { id: labelId }, t('settings.title'))),
          h('div', { id: descriptionId, className: 'nc-settings__description' }, t('settings.description')),
          active ? h(React.Fragment, null,
            h('div', { className: 'nc-palette-picker' },
              h('div', { id: paletteLabelId, className: 'nc-palette-picker__label' }, t('palette.title')),
              h('div', {
                className: 'nc-palette-picker__choices',
                role: 'radiogroup',
                'aria-labelledby': paletteLabelId,
              },
              PALETTE_ORDER.map((id) => {
                const palette = PALETTES[id];
                return h('label', { key: id, className: 'nc-palette-option' },
                  h('input', {
                    type: 'radio',
                    name: 'night-city-palette',
                    value: id,
                    checked: paletteId === id,
                    onChange: () => { selectPalette(id); },
                  }),
                  h('span', {
                    className: 'nc-palette-option__dot',
                    'aria-hidden': 'true',
                    style: { background: `linear-gradient(135deg, ${palette.swatch[0]} 0 52%, ${palette.swatch[1]} 52% 100%)` },
                  }),
                  h('span', { className: 'nc-palette-option__name' }, t('palette.' + id)));
              }))),
            h('div', { className: 'nc-glitch-picker', role: 'group', 'aria-labelledby': glitchLabelId },
              h('div', { className: 'nc-glitch-picker__head' },
                h('div', { id: glitchLabelId, className: 'nc-glitch-picker__label' }, t('glitch.title')),
                h('button', {
                  type: 'button',
                  className: 'nc-glitch-preview',
                  onClick: () => { props.onGlitchPreview(); },
                }, t('glitch.preview'))),
              h('div', { className: 'nc-glitch-picker__row' },
                h('label', { className: 'nc-glitch-picker__label', htmlFor: glitchIntervalId }, t('glitch.interval')),
                h('span', { className: 'nc-glitch-interval' },
                  h('input', {
                    id: glitchIntervalId,
                    type: 'number',
                    min: 0,
                    max: 300,
                    step: 1,
                    inputMode: 'numeric',
                    value: glitchIntervalText,
                    'aria-describedby': glitchHintId,
                    onChange: (event) => { setGlitchIntervalText(event.target.value); },
                    onBlur: commitGlitchInterval,
                    onKeyDown: (event) => {
                      if (event.key !== 'Enter') return;
                      event.preventDefault();
                      if (event.currentTarget && typeof event.currentTarget.blur === 'function') event.currentTarget.blur();
                      else commitGlitchInterval();
                    },
                  }),
                  h('span', null, t('glitch.unit')))),
              h('label', { className: 'nc-glitch-jitter', htmlFor: glitchJitterId },
                h('input', {
                  id: glitchJitterId,
                  name: 'night-city-glitch-jitter',
                  type: 'checkbox',
                  checked: glitchJitter,
                  onChange: (event) => { toggleGlitchJitter(event.target.checked); },
                }),
                h('span', null, t('glitch.jitter'))),
              h('div', { id: glitchHintId, className: 'nc-glitch-picker__hint' }, t('glitch.intervalHint')),
              h('div', { className: 'nc-glitch-picker__hint' }, t('glitch.jitterHint')))) : null),
        h('button', {
          type: 'button',
          role: 'switch',
          'aria-checked': active,
          'aria-labelledby': labelId,
          'aria-describedby': descriptionId,
          title: active ? t('settings.disable') : t('settings.enable'),
          className: 'nc-switch',
          onClick: () => { props.onToggle(!active); },
        }, h('span', { className: 'nc-switch__thumb', 'aria-hidden': 'true' })));
    }

    return {
      inject: ['slots', 'theme', 'locale', 'uiSession.sessionStatus'],
      apply(ctx) {
        ctx.effect(() => {
          const disposeEn = ctx.locale.register(NAMESPACE, 'en', COPY.en);
          const disposeZh = ctx.locale.register(NAMESPACE, 'zh', COPY.zh);
          return () => {
            disposeEn();
            disposeZh();
          };
        });

        ctx.effect(() => {
          const style = document.createElement('style');
          style.dataset.nightCityTheme = 'style';
          style.textContent = STYLE;
          document.head.append(style);
          return () => { style.remove(); };
        });

        let enabled = readEnabled();
        let palette = readPalette();
        let disposed = false;
        let lastBasePreference = 'system';
        let disposeTheme;
        let disposeTraumaTheme;
        let stopThemeListener;
        let toggling = false;
        let paletteOverrideDispose = null;
        let paletteOverrideFor = null;
        let glitchInterval = readGlitchInterval();
        let glitchJitter = readGlitchJitter();
        let glitchTimer = null;
        let glitchPulseTimer = null;

        const paletteVariables = ['--nc-yellow', '--nc-yellow-rgb', '--nc-yellow-dim', '--nc-yellow-bright', '--nc-yellow-deep', '--nc-cyan', '--nc-cyan-rgb', '--nc-idle', '--nc-green', '--nc-red', '--nc-ink', '--nc-clearance', '--nc-running', '--nc-running-dim'];
        const paletteSurfaceVariables = [...new Set(Object.values(SURFACE_CSS_VARIABLES).flatMap((values) => Object.keys(values)))];
        const targetThemeId = () => (palette === 'trauma' ? TRAUMA_THEME_ID : THEME_ID);

        const applyPaletteStyle = (id) => {
          const p = PALETTES[id] || PALETTES[DEFAULT_PALETTE];
          const style = document.body.style;
          if (!style) return;
          style.setProperty('--nc-yellow', p.accent);
          style.setProperty('--nc-yellow-rgb', p.accentRgb);
          style.setProperty('--nc-yellow-dim', p.accentDim);
          style.setProperty('--nc-yellow-bright', p.accentBright);
          style.setProperty('--nc-yellow-deep', p.accentDeep);
          style.setProperty('--nc-cyan', p.info);
          style.setProperty('--nc-cyan-rgb', p.infoRgb);
          style.setProperty('--nc-idle', p.idle);
          style.setProperty('--nc-green', p.green);
          style.setProperty('--nc-red', p.red);
          style.setProperty('--nc-ink', p.ink);
          style.setProperty('--nc-clearance', p.clearance);
          style.setProperty('--nc-running', p.running || p.accent);
          style.setProperty('--nc-running-dim', p.runningDim || p.accentDim);
          for (const name of paletteSurfaceVariables) style.removeProperty(name);
          for (const [name, value] of Object.entries(SURFACE_CSS_VARIABLES[id] || {})) style.setProperty(name, value);
        };

        const clearPaletteStyle = () => {
          const style = document.body.style;
          if (!style) return;
          for (const name of paletteVariables) style.removeProperty(name);
          for (const name of paletteSurfaceVariables) style.removeProperty(name);
        };

        const clearGlitchBands = () => {
          const style = document.body.style;
          if (style && typeof style.removeProperty === 'function') {
            for (let index = 1; index <= GLITCH_BAND_MAX; index += 1) {
              style.removeProperty(`--nc-tear-top-${index}`);
              style.removeProperty(`--nc-tear-height-${index}`);
              style.removeProperty(`--nc-tear-x-${index}`);
            }
          }
          document.body.removeAttribute('data-night-city-glitch-bands');
        };

        const rollGlitchBands = () => {
          const count = GLITCH_BAND_MIN + Math.floor(Math.random() * (GLITCH_BAND_MAX - GLITCH_BAND_MIN + 1));
          const style = document.body.style;
          const slot = 96 / count;
          for (let index = 0; index < count; index += 1) {
            const top = 2 + index * slot + Math.random() * (slot * 0.5);
            const height = 1 + Math.random() * 4.2;
            const shift = (Math.random() < 0.5 ? -1 : 1) * (9 + Math.random() * 16);
            style.setProperty(`--nc-tear-top-${index + 1}`, `${Math.min(94 - height, top).toFixed(2)}%`);
            style.setProperty(`--nc-tear-height-${index + 1}`, `${height.toFixed(2)}%`);
            style.setProperty(`--nc-tear-x-${index + 1}`, `${Math.round(shift)}px`);
          }
          document.body.setAttribute('data-night-city-glitch-bands', String(count));
        };

        const syncGlitchBody = () => {
          const active = !disposed
            && enabled
            && glitchInterval > 0
            && isNightCityThemeId(ctx.theme.getTheme().active.id);
          if (active) {
            document.body.setAttribute('data-night-city-glitch', GLITCH_MODE);
          } else {
            document.body.removeAttribute('data-night-city-glitch');
            document.body.removeAttribute('data-night-city-glitch-pulse');
            clearGlitchBands();
          }
        };

        const clearGlitchPulse = () => {
          if (glitchPulseTimer !== null) window.clearTimeout(glitchPulseTimer);
          glitchPulseTimer = null;
          document.body.removeAttribute('data-night-city-glitch-pulse');
        };

        const glitchBlocked = () => {
          if (document.hidden === true) return true;
          if (typeof window.matchMedia === 'function'
            && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true;
          if (typeof document.querySelector === 'function') {
            if (document.querySelector('[data-sidebar-right-open]') || document.querySelector('.nc-boot')) return true;
          }
          return false;
        };

        const fireGlitchPulse = () => {
          glitchTimer = null;
          if (disposed || !enabled || glitchInterval <= 0) return;
          if (glitchBlocked() || !isNightCityThemeId(ctx.theme.getTheme().active.id)) {
            scheduleGlitchPulse();
            return;
          }
          clearGlitchPulse();
          rollGlitchBands();
          document.body.setAttribute('data-night-city-glitch-pulse', '1');
          glitchPulseTimer = window.setTimeout(() => {
            glitchPulseTimer = null;
            document.body.removeAttribute('data-night-city-glitch-pulse');
            scheduleGlitchPulse();
          }, GLITCH_PULSE_MS);
        };

        function scheduleGlitchPulse() {
          if (glitchTimer !== null) window.clearTimeout(glitchTimer);
          glitchTimer = null;
          clearGlitchPulse();
          if (disposed || !enabled || glitchInterval <= 0) return;
          const jitter = glitchJitter ? 0.85 + Math.random() * 0.3 : 1;
          glitchTimer = window.setTimeout(fireGlitchPulse, Math.max(1000, Math.round(glitchInterval * 1000 * jitter)));
        }

        const previewGlitchNow = () => {
          if (disposed || !enabled || glitchInterval <= 0) return;
          if (glitchTimer !== null) window.clearTimeout(glitchTimer);
          glitchTimer = null;
          clearGlitchPulse();
          const launch = () => {
            if (disposed || !enabled || glitchInterval <= 0) return;
            rollGlitchBands();
            document.body.setAttribute('data-night-city-glitch-pulse', '1');
            glitchPulseTimer = window.setTimeout(() => {
              glitchPulseTimer = null;
              document.body.removeAttribute('data-night-city-glitch-pulse');
              scheduleGlitchPulse();
            }, GLITCH_PULSE_MS);
          };
          if (typeof window.requestAnimationFrame === 'function') window.requestAnimationFrame(launch);
          else launch();
        };

        const disposePaletteOverride = () => {
          if (typeof paletteOverrideDispose === 'function') {
            const dispose = paletteOverrideDispose;
            paletteOverrideDispose = null;
            paletteOverrideFor = null;
            dispose();
          } else {
            paletteOverrideFor = null;
          }
        };

        const applyPaletteOverride = () => {
          if (disposed || !enabled) return;
          if (palette === DEFAULT_PALETTE || palette === 'trauma') {
            if (paletteOverrideDispose) disposePaletteOverride();
            return;
          }
          if (ctx.theme.getTheme().active.id !== THEME_ID) return;
          if (paletteOverrideDispose && paletteOverrideFor === palette) return;
          if (paletteOverrideDispose) disposePaletteOverride();
          paletteOverrideFor = palette;
          paletteOverrideDispose = ctx.theme.overrideTokens('night-city-theme:palette', paletteTokenOverrides(PALETTES[palette]));
        };

        const setDocumentMarker = (snapshot) => {
          if (isNightCityThemeId(snapshot.active.id)) {
            document.body.setAttribute('data-night-city-theme', '');
            document.body.setAttribute('data-night-city-palette', palette);
            applyPaletteStyle(palette);
          } else {
            document.body.removeAttribute('data-night-city-theme');
            document.body.removeAttribute('data-night-city-palette');
            clearPaletteStyle();
          }
          syncGlitchBody();
        };

        const rememberBase = (snapshot) => {
          if (isBuiltInPreference(snapshot.preference)) lastBasePreference = snapshot.preference;
        };

        const enforceTheme = () => {
          if (disposed || toggling || !enabled) return;
          if (ctx.theme.getTheme().active.id !== targetThemeId()) ctx.theme.setTheme(targetThemeId());
        };

        const onThemeChange = (snapshot) => {
          setDocumentMarker(snapshot);
          rememberBase(snapshot);
          if (enabled && snapshot.active.id !== targetThemeId()) enforceTheme();
        };

        const setEnabledByUser = (next) => {
          if (disposed) return;
          toggling = true;
          try {
            if (next) {
              enabled = true;
              writeEnabled(true);
              rememberBase(ctx.theme.getTheme());
              ctx.theme.setTheme(targetThemeId());
              applyPaletteOverride();
            } else {
              enabled = false;
              writeEnabled(false);
              disposePaletteOverride();
              ctx.theme.setTheme(lastBasePreference);
            }
          } finally {
            toggling = false;
          }
          setDocumentMarker(ctx.theme.getTheme());
          scheduleGlitchPulse();
        };

        const setPaletteByUser = (next) => {
          if (disposed || typeof next !== 'string' || !Object.prototype.hasOwnProperty.call(PALETTES, next)) return;
          if (palette === next) return;
          palette = next;
          writePalette(next);
          if (enabled && ctx.theme.getTheme().active.id !== targetThemeId()) ctx.theme.setTheme(targetThemeId());
          setDocumentMarker(ctx.theme.getTheme());
          applyPaletteOverride();
        };

        const cyclePaletteByUser = () => {
          if (disposed || !enabled) return;
          const current = PALETTE_ORDER.indexOf(palette);
          setPaletteByUser(PALETTE_ORDER[(current + 1) % PALETTE_ORDER.length]);
        };

        const setGlitchIntervalByUser = (next) => {
          if (disposed) return;
          const seconds = parseGlitchInterval(next);
          if (seconds === null || glitchInterval === seconds) return;
          glitchInterval = seconds;
          writeGlitchInterval(seconds);
          syncGlitchBody();
          scheduleGlitchPulse();
        };

        const setGlitchJitterByUser = (next) => {
          if (disposed) return;
          const value = Boolean(next);
          if (glitchJitter === value) return;
          glitchJitter = value;
          writeGlitchJitter(value);
          scheduleGlitchPulse();
        };

        ctx.inject(['shortcuts'], (scope) => {
          const tShortcut = ctx.locale.bind(NAMESPACE);
          scope.effect(() => scope.shortcuts.register({
            id: 'night-city-theme.cycle-palette',
            label: () => tShortcut('palette.shortcut.cycle'),
            aliases: ['night city', 'theme', 'palette', '配色', '主题'],
            defaults: {
              'desktop:windows': { code: 'KeyT', modifiers: ['primary', 'alt'] },
              'desktop:macos': { code: 'KeyT', modifiers: ['primary', 'alt'] },
              'desktop:linux': { code: 'KeyT', modifiers: ['primary', 'alt'] },
            },
            regions: ['page', 'editable', 'terminal'],
            modals: ['settings'],
            resolve: () => (disposed || !enabled ? { status: 'pass' } : { status: 'handled', run: cyclePaletteByUser }),
          }));
        });

        ctx.effect(() => {
          disposeTheme = ctx.theme.register(NIGHT_CITY_THEME);
          disposeTraumaTheme = ctx.theme.register(TRAUMA_THEME);
          const initial = ctx.theme.getTheme();
          rememberBase(initial);
          stopThemeListener = ctx.on('theme/change', onThemeChange);
          if (enabled) ctx.theme.setTheme(targetThemeId());
          setDocumentMarker(ctx.theme.getTheme());
          applyPaletteOverride();
          scheduleGlitchPulse();
          return () => {
            disposed = true;
            if (glitchTimer !== null) window.clearTimeout(glitchTimer);
            glitchTimer = null;
            clearGlitchPulse();
            if (typeof stopThemeListener === 'function') stopThemeListener();
            disposePaletteOverride();
            if (isNightCityThemeId(ctx.theme.getTheme().active.id)) ctx.theme.setTheme(lastBasePreference);
            if (typeof disposeTheme === 'function') disposeTheme();
            if (typeof disposeTraumaTheme === 'function') disposeTraumaTheme();
            document.body.removeAttribute('data-night-city-theme');
            document.body.removeAttribute('data-night-city-palette');
            document.body.removeAttribute('data-night-city-glitch');
            clearGlitchBands();
            clearPaletteStyle();
          };
        });

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'night-city-atmosphere',
          order: 2,
        }, Atmosphere));

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'night-city-glitch',
          order: 4,
        }, SignalGlitch));

        ctx.slots.inject('shell.overlay', () => ctx.slots.register({
          name: 'shell.overlay',
          id: 'night-city-boot',
          order: 3,
          locale: NAMESPACE,
        }, BootOverlay));

        ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
          name: 'conversation.composer.dock',
          id: 'night-city-status',
          order: -1,
          locale: NAMESPACE,
        }, StatusBand));

        ctx.slots.inject('conversation.hero.frame', () => ctx.slots.register({
          name: 'conversation.hero.frame',
          id: 'night-city-hero-quote',
          order: -100,
          locale: NAMESPACE,
        }, HeroQuoteFrame));

        ctx.slots.inject('sidebar.session.action', () => ctx.slots.register({
          name: 'sidebar.session.action',
          id: 'night-city-sidebar-action',
          order: 10,
          locale: NAMESPACE,
        }, SidebarSessionAction));

        ctx.slots.inject('conversation.session.header.actions', () => ctx.slots.register({
          name: 'conversation.session.header.actions',
          id: 'night-city-faction-badge',
          order: 100,
          locale: NAMESPACE,
        }, FactionBadge));

        ctx.slots.inject('settings.general.item', () => ctx.slots.register({
          name: 'settings.general.item',
          id: 'night-city-settings',
          order: 9,
          locale: NAMESPACE,
        }, (props) => h(SettingsSwitch, {
          ...props,
          onToggle: setEnabledByUser,
          getPalette: () => palette,
          onPaletteChange: setPaletteByUser,
          getGlitchInterval: () => glitchInterval,
          onGlitchIntervalChange: setGlitchIntervalByUser,
          getGlitchJitter: () => glitchJitter,
          onGlitchJitterChange: setGlitchJitterByUser,
          onGlitchPreview: previewGlitchNow,
        })));
      },
    };
  },
});
