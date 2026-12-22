import { Easing } from "remotion";

export const COLORS = {
  // Dark forest theme
  darkBg: "#102f1b",
  darkBgDeep: "#091f11",
  darkBgMid: "#163d24",
  darkText: "#ffffff",
  darkSubtext: "rgba(222, 238, 226, 0.78)",
  darkGridDot: "rgba(150, 242, 61, 0.14)",
  darkWave: "rgba(150, 242, 61, 0.08)",

  // Light mint theme
  lightBg: "#f1f9ee",
  lightBgGlow: "#e2f5da",
  lightText: "#101a13",
  lightSubtext: "#495d50",
  lightGridDot: "rgba(16, 47, 27, 0.09)",
  lightWave: "rgba(16, 47, 27, 0.055)",

  // Signature brand accents
  lime: "#96f23d",
  limeBright: "#abff54",
  limeSoft: "rgba(150, 242, 61, 0.18)",
  green: "#18881e",
  greenDark: "#1a4228",
  greenDeep: "#12321d",

  // Surfaces & borders
  cardWhite: "#ffffff",
  cardBorderLight: "rgba(16, 47, 27, 0.07)",
  surfaceMuted: "#f3f6f3",

  // Semantic accents
  amber: "#d98a00",
  amberBg: "#fff4d6",
  red: "#dc3545",
  redBg: "#fde8ea",
  blue: "#2563eb",
  blueBg: "#e6f0ff",
  greenBg: "#e6f9e4",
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
  card: "0 24px 64px rgba(10, 35, 18, 0.14), 0 4px 16px rgba(10, 35, 18, 0.06)",
  cardDark: "0 24px 64px rgba(0, 0, 0, 0.38), 0 4px 16px rgba(0, 0, 0, 0.24)",
  pill: "0 14px 36px rgba(10, 35, 18, 0.18), 0 2px 8px rgba(10, 35, 18, 0.08)",
  pillDark: "0 16px 40px rgba(0, 0, 0, 0.32), 0 2px 10px rgba(0, 0, 0, 0.18)",
  glowLime: "0 0 32px rgba(150, 242, 61, 0.45)",
} as const;

export const VIDEO_FPS = 30;
export const VIDEO_WIDTH = 1080;
export const VIDEO_HEIGHT = 1920;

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
