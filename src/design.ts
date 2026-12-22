import { Easing } from "remotion";

export const COLORS = {
  // Dark Navy Blue theme (harmonized with QuantumTech Digital logo)
  darkBg: "#091a45",
  darkBgDeep: "#040d26",
  darkBgMid: "#113075",
  darkText: "#ffffff",
  darkSubtext: "rgba(214, 234, 255, 0.84)",
  darkGridDot: "rgba(96, 200, 255, 0.16)",
  darkWave: "rgba(96, 200, 255, 0.09)",

  // Light Sky-Blue & White theme
  lightBg: "#f2f8ff",
  lightBgGlow: "#d8eeff",
  lightText: "#0a1938",
  lightSubtext: "#435c82",
  lightGridDot: "rgba(15, 62, 148, 0.09)",
  lightWave: "rgba(15, 62, 148, 0.06)",

  // Signature Blue accents (Light Blue · Sky Blue · Dark Blue)
  sky: "#38bdf8",
  skyBright: "#7dd3fc",
  skySoft: "rgba(56, 189, 248, 0.22)",
  blue: "#1d4ed8",
  blueMid: "#2563eb",
  blueDark: "#0c2461",
  blueDeep: "#061336",
  iceBg: "#e0f2fe",

  // Surfaces & borders
  cardWhite: "#ffffff",
  cardBorderLight: "rgba(12, 36, 97, 0.09)",
  surfaceMuted: "#f4f9ff",

  // Semantic accents (clean & restrained)
  amber: "#d97706",
  amberBg: "#fff4d6",
  red: "#dc3545",
  redBg: "#fde8ea",
  teal: "#0284c7",
  tealBg: "#e0f2fe",
  royalBg: "#e8eeff",
} as const;

export const FONT_FAMILY = "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif";

export const SPRING_POP = Easing.spring({
  damping: 14,
  stiffness: 180,
  mass: 0.85,
});

export const SPRING_SMOOTH = Easing.spring({
  damping: 20,
  stiffness: 130,
  mass: 1,
});

export const EASE_OUT = Easing.bezier(0.16, 1, 0.3, 1);

export const SHADOW = {
  card: "0 24px 64px rgba(8, 28, 78, 0.14), 0 4px 16px rgba(8, 28, 78, 0.06)",
  cardDark: "0 24px 64px rgba(0, 0, 0, 0.42), 0 4px 16px rgba(0, 0, 0, 0.25)",
  pill: "0 14px 36px rgba(8, 28, 78, 0.18), 0 2px 8px rgba(8, 28, 78, 0.08)",
  pillDark: "0 16px 40px rgba(0, 0, 0, 0.35), 0 2px 10px rgba(0, 0, 0, 0.20)",
  glowSky: "0 0 34px rgba(56, 189, 248, 0.50)",
} as const;

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

// Hard safe-zone limit: NO text below 70% height (bottom 30% reserved for UI chrome / visuals)
export const SAFE_TEXT_MAX_Y = 1344; // 70% of 1920px

export const TRANSITION_FRAMES = 12;

export const SCENE_DURATIONS = {
  hook: 147, // ~4.9s
  chaos: 192, // ~6.4s
  pain: 162, // ~5.4s
  dashboard: 177, // ~5.9s
  search: 192, // ~6.4s
  benefits: 117, // ~3.9s
  cta: 135, // ~4.5s
} as const;

// 6 transitions × 12 frames = 72 frames overlap -> 1122 - 72 = 1050 frames = 35.0s
export const TOTAL_DURATION_FRAMES =
  SCENE_DURATIONS.hook +
  SCENE_DURATIONS.chaos +
  SCENE_DURATIONS.pain +
  SCENE_DURATIONS.dashboard +
  SCENE_DURATIONS.search +
  SCENE_DURATIONS.benefits +
  SCENE_DURATIONS.cta -
  6 * TRANSITION_FRAMES;
