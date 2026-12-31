import React, { createContext, useContext } from "react";

export type ThemeVariantId = "blue500" | "skyAiry" | "iceCobalt" | "pharmaEmerald";

export type ThemePalette = {
  readonly id: ThemeVariantId;
  readonly label: string;

  // Primary scenes (S1, S2, S3, S6) — replaces the old dark navy!
  readonly heroBg: (glowX: string, glowY: string) => string;
  readonly heroGlow: string;
  readonly heroGridDot: string;
  readonly heroWave: string;
  readonly heroText: string;
  readonly heroSubtext: string;
  readonly heroAccentText: string;
  readonly heroUnderline: string;
  readonly heroThread: string;
  readonly heroHighlightBg: string;
  readonly heroHighlightText: string;
  readonly heroBadgeBg: string;
  readonly heroBadgeBorder: string;
  readonly heroBadgeText: string;
  readonly heroBadgeDot: string;
  readonly heroCardDarkBg: string;
  readonly heroCardHighlightBg: string;
  readonly heroCardHighlightText: string;
  readonly heroCardHighlightIconBg: string;
  readonly heroCardHighlightIconColor: string;
  readonly heroCardBorder: string;
  readonly heroImageSurface: "seamless-light" | "framed-card";
  readonly heroStampBg: string;
  readonly heroStampBorder: string;
  readonly heroStampText: string;
  readonly heroStampAccent: string;
  readonly heroIsDarkText: boolean;

  // Light scenes (S4, S5, S7)
  readonly lightBg: (glowX: string, glowY: string) => string;
  readonly lightGlow: string;
  readonly lightGridDot: string;
  readonly lightWave: string;
  readonly lightText: string;
  readonly lightSubtext: string;
  readonly lightAccentText: string;
  readonly lightUnderline: string;
  readonly lightThread: string;
  readonly lightHighlightBg: string;
  readonly lightHighlightText: string;
  readonly lightBadgeBg: string;
  readonly lightBadgeBorder: string;
  readonly lightBadgeText: string;
  readonly lightBadgeDot: string;
  readonly sidebarBg: string;
  readonly sidebarActiveBg: string;
  readonly sidebarActiveText: string;
  readonly chartBarDefault: string;
  readonly chartBarPeak: string;
  readonly ctaPillBg: string;
  readonly ctaPillText: string;
  readonly ctaPillShadow: string;
  readonly brandPillBg: string;
  readonly brandPillAccent: string;
  readonly searchRingColor: string;
  readonly searchBorderActive: string;
  readonly searchBtnBg: string;
  readonly searchBtnText: string;
  readonly searchIconBg: string;
  readonly searchIconColor: string;
  readonly speedBadgeDark: boolean;
};

export const THEME_PALETTES: Record<ThemeVariantId, ThemePalette> = {
  // REGISTERED THEME: "Blue-500" (v1) — Vibrant Tailwind blue-500 (#3b82f6) SaaS + crisp white
  blue500: {
    id: "blue500",
    label: "Blue-500",

    heroBg: (gx, gy) =>
      `radial-gradient(ellipse 100% 80% at ${gx} ${gy}, #60a5fa 0%, #3b82f6 52%, #2563eb 100%)`,
    heroGlow: "rgba(255, 255, 255, 0.28)",
    heroGridDot: "rgba(255, 255, 255, 0.20)",
    heroWave: "rgba(255, 255, 255, 0.14)",
    heroText: "#ffffff",
    heroSubtext: "rgba(239, 246, 255, 0.92)",
    heroAccentText: "#e0f2fe",
    heroUnderline: "#ffffff",
    heroThread: "#e0f2fe",
    heroHighlightBg: "#ffffff",
    heroHighlightText: "#1d4ed8",
    heroBadgeBg: "rgba(255, 255, 255, 0.20)",
    heroBadgeBorder: "rgba(255, 255, 255, 0.48)",
    heroBadgeText: "#ffffff",
    heroBadgeDot: "#ffffff",
    heroCardDarkBg: "#1e3a8a",
    heroCardHighlightBg: "#0f172a",
    heroCardHighlightText: "#ffffff",
    heroCardHighlightIconBg: "#3b82f6",
    heroCardHighlightIconColor: "#ffffff",
    heroCardBorder: "rgba(255,255,255,0.28)",
    heroImageSurface: "framed-card",
    heroStampBg: "rgba(15, 23, 42, 0.88)",
    heroStampBorder: "rgba(147, 197, 253, 0.55)",
    heroStampText: "#ffffff",
    heroStampAccent: "#7dd3fc",
    heroIsDarkText: false,

    lightBg: (gx, gy) =>
      `radial-gradient(ellipse 100% 70% at ${gx} ${gy}, #dbeafe 0%, #eff6ff 55%, #ffffff 100%)`,
    lightGlow: "rgba(59, 130, 246, 0.24)",
    lightGridDot: "rgba(37, 99, 235, 0.11)",
    lightWave: "rgba(37, 99, 235, 0.08)",
    lightText: "#0f172a",
    lightSubtext: "#475569",
    lightAccentText: "#2563eb",
    lightUnderline: "#3b82f6",
    lightThread: "#3b82f6",
    lightHighlightBg: "#3b82f6",
    lightHighlightText: "#ffffff",
    lightBadgeBg: "#dbeafe",
    lightBadgeBorder: "#93c5fd",
    lightBadgeText: "#1d4ed8",
    lightBadgeDot: "#3b82f6",
    sidebarBg: "#1e3a8a",
    sidebarActiveBg: "#3b82f6",
    sidebarActiveText: "#ffffff",
    chartBarDefault: "#1e40af",
    chartBarPeak: "#38bdf8",
    ctaPillBg: "#3b82f6",
    ctaPillText: "#ffffff",
    ctaPillShadow: "0 20px 52px rgba(59, 130, 246, 0.48), 0 4px 14px rgba(15,23,42,0.12)",
    brandPillBg: "#1e3a8a",
    brandPillAccent: "#7dd3fc",
    searchRingColor: "rgba(59, 130, 246, 0.24)",
    searchBorderActive: "#3b82f6",
    searchBtnBg: "#3b82f6",
    searchBtnText: "#ffffff",
    searchIconBg: "#1e3a8a",
    searchIconColor: "#7dd3fc",
    speedBadgeDark: true,
  },

  // REGISTERED THEME: "skyAiry" (v2) — Airy All-Light Sky Blue (sky-100 / blue-100 / white) + dark accents
  skyAiry: {
    id: "skyAiry",
    label: "skyAiry",

    heroBg: (gx, gy) =>
      `radial-gradient(ellipse 100% 80% at ${gx} ${gy}, #f0f9ff 0%, #e0f2fe 48%, #bae6fd 100%)`,
    heroGlow: "rgba(14, 165, 233, 0.24)",
    heroGridDot: "rgba(2, 132, 199, 0.14)",
    heroWave: "rgba(2, 132, 199, 0.10)",
    heroText: "#0f172a",
    heroSubtext: "#334155",
    heroAccentText: "#0284c7",
    heroUnderline: "#0ea5e9",
    heroThread: "#0ea5e9",
    heroHighlightBg: "#0ea5e9",
    heroHighlightText: "#ffffff",
    heroBadgeBg: "rgba(255, 255, 255, 0.82)",
    heroBadgeBorder: "#7dd3fc",
    heroBadgeText: "#0369a1",
    heroBadgeDot: "#0ea5e9",
    heroCardDarkBg: "#0c4a6e",
    heroCardHighlightBg: "#0f172a",
    heroCardHighlightText: "#ffffff",
    heroCardHighlightIconBg: "#38bdf8",
    heroCardHighlightIconColor: "#0f172a",
    heroCardBorder: "rgba(2, 132, 199, 0.14)",
    heroImageSurface: "seamless-light",
    heroStampBg: "#0f172a",
    heroStampBorder: "rgba(56, 189, 248, 0.55)",
    heroStampText: "#ffffff",
    heroStampAccent: "#38bdf8",
    heroIsDarkText: true,

    lightBg: (gx, gy) =>
      `radial-gradient(ellipse 100% 70% at ${gx} ${gy}, #e0f2fe 0%, #f0f9ff 58%, #ffffff 100%)`,
    lightGlow: "rgba(56, 189, 248, 0.26)",
    lightGridDot: "rgba(2, 132, 199, 0.10)",
    lightWave: "rgba(2, 132, 199, 0.07)",
    lightText: "#0f172a",
    lightSubtext: "#475569",
    lightAccentText: "#0284c7",
    lightUnderline: "#38bdf8",
    lightThread: "#0ea5e9",
    lightHighlightBg: "#38bdf8",
    lightHighlightText: "#0c192e",
    lightBadgeBg: "#e0f2fe",
    lightBadgeBorder: "#7dd3fc",
    lightBadgeText: "#0369a1",
    lightBadgeDot: "#0ea5e9",
    sidebarBg: "#0f172a",
    sidebarActiveBg: "#38bdf8",
    sidebarActiveText: "#0f172a",
    chartBarDefault: "#0369a1",
    chartBarPeak: "#38bdf8",
    ctaPillBg: "#0ea5e9",
    ctaPillText: "#ffffff",
    ctaPillShadow: "0 20px 52px rgba(14, 165, 233, 0.44), 0 4px 14px rgba(15,23,42,0.10)",
    brandPillBg: "#0f172a",
    brandPillAccent: "#38bdf8",
    searchRingColor: "rgba(14, 165, 233, 0.24)",
    searchBorderActive: "#0ea5e9",
    searchBtnBg: "#0ea5e9",
    searchBtnText: "#ffffff",
    searchIconBg: "#0f172a",
    searchIconColor: "#38bdf8",
    speedBadgeDark: true,
  },

  // REGISTERED THEME: "IceCobalt" (v3) — Crisp Editorial White + Soft Ice Blue Wash + Royal Cobalt / Dark Contrast
  iceCobalt: {
    id: "iceCobalt",
    label: "IceCobalt",

    heroBg: () =>
      `linear-gradient(155deg, #eff6ff 0%, #dbeafe 42%, #bfdbfe 100%)`,
    heroGlow: "rgba(59, 130, 246, 0.22)",
    heroGridDot: "rgba(30, 64, 175, 0.12)",
    heroWave: "rgba(30, 64, 175, 0.08)",
    heroText: "#1e293b",
    heroSubtext: "#334155",
    heroAccentText: "#1d4ed8",
    heroUnderline: "#3b82f6",
    heroThread: "#2563eb",
    heroHighlightBg: "#1d4ed8",
    heroHighlightText: "#ffffff",
    heroBadgeBg: "#1e3a8a",
    heroBadgeBorder: "#3b82f6",
    heroBadgeText: "#ffffff",
    heroBadgeDot: "#60a5fa",
    heroCardDarkBg: "#1e3a8a",
    heroCardHighlightBg: "#2563eb",
    heroCardHighlightText: "#ffffff",
    heroCardHighlightIconBg: "#ffffff",
    heroCardHighlightIconColor: "#1d4ed8",
    heroCardBorder: "rgba(30, 64, 175, 0.16)",
    heroImageSurface: "seamless-light",
    heroStampBg: "#1e3a8a",
    heroStampBorder: "rgba(96, 165, 250, 0.6)",
    heroStampText: "#ffffff",
    heroStampAccent: "#93c5fd",
    heroIsDarkText: true,

    lightBg: (gx, gy) =>
      `radial-gradient(ellipse 95% 65% at ${gx} ${gy}, #eff6ff 0%, #f8fbff 50%, #ffffff 100%)`,
    lightGlow: "rgba(37, 99, 235, 0.16)",
    lightGridDot: "rgba(30, 64, 175, 0.09)",
    lightWave: "rgba(30, 64, 175, 0.06)",
    lightText: "#0f172a",
    lightSubtext: "#475569",
    lightAccentText: "#1d4ed8",
    lightUnderline: "#2563eb",
    lightThread: "#2563eb",
    lightHighlightBg: "#1e3a8a",
    lightHighlightText: "#ffffff",
    lightBadgeBg: "#eff6ff",
    lightBadgeBorder: "#93c5fd",
    lightBadgeText: "#1e3a8a",
    lightBadgeDot: "#2563eb",
    sidebarBg: "#1e293b",
    sidebarActiveBg: "#3b82f6",
    sidebarActiveText: "#ffffff",
    chartBarDefault: "#334155",
    chartBarPeak: "#3b82f6",
    ctaPillBg: "#1d4ed8",
    ctaPillText: "#ffffff",
    ctaPillShadow: "0 20px 52px rgba(29, 78, 216, 0.42), 0 4px 14px rgba(15,23,42,0.12)",
    brandPillBg: "#1e293b",
    brandPillAccent: "#60a5fa",
    searchRingColor: "rgba(37, 99, 235, 0.20)",
    searchBorderActive: "#2563eb",
    searchBtnBg: "#1e3a8a",
    searchBtnText: "#ffffff",
    searchIconBg: "#1e293b",
    searchIconColor: "#60a5fa",
    speedBadgeDark: true,
  },

  // REGISTERED THEME: "PharmaEmerald" (v4) — Light-to-Dark Green + Yellow + White + Black (Pharmacy / Healthcare)
  pharmaEmerald: {
    id: "pharmaEmerald",
    label: "PharmaEmerald",

    heroBg: (gx, gy) =>
      `radial-gradient(ellipse 100% 80% at ${gx} ${gy}, #16a34a 0%, #0d7a46 48%, #053e25 100%)`,
    heroGlow: "rgba(250, 204, 21, 0.24)",
    heroGridDot: "rgba(255, 255, 255, 0.16)",
    heroWave: "rgba(255, 255, 255, 0.11)",
    heroText: "#ffffff",
    heroSubtext: "rgba(236, 253, 245, 0.92)",
    heroAccentText: "#facc15",
    heroUnderline: "#facc15",
    heroThread: "#fde047",
    heroHighlightBg: "#facc15",
    heroHighlightText: "#0a0f0d",
    heroBadgeBg: "rgba(10, 15, 13, 0.62)",
    heroBadgeBorder: "rgba(250, 204, 21, 0.72)",
    heroBadgeText: "#ffffff",
    heroBadgeDot: "#facc15",
    heroCardDarkBg: "#0a0f0d",
    heroCardHighlightBg: "#0a0f0d",
    heroCardHighlightText: "#ffffff",
    heroCardHighlightIconBg: "#facc15",
    heroCardHighlightIconColor: "#0a0f0d",
    heroCardBorder: "rgba(250, 204, 21, 0.34)",
    heroImageSurface: "framed-card",
    heroStampBg: "rgba(10, 15, 13, 0.92)",
    heroStampBorder: "rgba(250, 204, 21, 0.70)",
    heroStampText: "#ffffff",
    heroStampAccent: "#facc15",
    heroIsDarkText: false,

    lightBg: (gx, gy) =>
      `radial-gradient(ellipse 100% 70% at ${gx} ${gy}, #dcfce7 0%, #f4fbf7 52%, #ffffff 100%)`,
    lightGlow: "rgba(22, 163, 74, 0.18)",
    lightGridDot: "rgba(8, 116, 67, 0.11)",
    lightWave: "rgba(8, 116, 67, 0.08)",
    lightText: "#0a0f0d",
    lightSubtext: "#334155",
    lightAccentText: "#087443",
    lightUnderline: "#16a34a",
    lightThread: "#087443",
    lightHighlightBg: "#facc15",
    lightHighlightText: "#0a0f0d",
    lightBadgeBg: "#0a0f0d",
    lightBadgeBorder: "#087443",
    lightBadgeText: "#ffffff",
    lightBadgeDot: "#facc15",
    sidebarBg: "#052e1b",
    sidebarActiveBg: "#facc15",
    sidebarActiveText: "#0a0f0d",
    chartBarDefault: "#087443",
    chartBarPeak: "#facc15",
    ctaPillBg: "#facc15",
    ctaPillText: "#0a0f0d",
    ctaPillShadow: "0 20px 52px rgba(250, 204, 21, 0.44), 0 4px 14px rgba(10, 15, 13, 0.18)",
    brandPillBg: "#0a0f0d",
    brandPillAccent: "#facc15",
    searchRingColor: "rgba(22, 163, 74, 0.24)",
    searchBorderActive: "#087443",
    searchBtnBg: "#087443",
    searchBtnText: "#ffffff",
    searchIconBg: "#0a0f0d",
    searchIconColor: "#facc15",
    speedBadgeDark: true,
  },
};

/**
 * Named theme registry for reusable prompts & compositions.
 * - "Blue-500"      (v1) -> blue500
 * - "skyAiry"       (v2) -> skyAiry
 * - "IceCobalt"     (v3) -> iceCobalt
 * - "PharmaEmerald" (v4) -> pharmaEmerald
 */
export const THEME_REGISTRY = {
  "Blue-500": THEME_PALETTES.blue500,
  skyAiry: THEME_PALETTES.skyAiry,
  IceCobalt: THEME_PALETTES.iceCobalt,
  PharmaEmerald: THEME_PALETTES.pharmaEmerald,
} as const;

export type RegisteredThemeName = keyof typeof THEME_REGISTRY;

export const resolveThemeVariant = (name?: string): ThemeVariantId => {
  const key = (name ?? "").trim().toLowerCase().replace(/[\s_]+/g, "-");
  if (key === "v2" || key === "skyairy" || key === "sky-airy") return "skyAiry";
  if (key === "v3" || key === "icecobalt" || key === "ice-cobalt") return "iceCobalt";
  if (
    key === "v4" ||
    key === "pharmaemerald" ||
    key === "pharma-emerald" ||
    key === "pharmacy" ||
    key === "green"
  ) {
    return "pharmaEmerald";
  }
  return "blue500";
};

const ThemeContext = createContext<ThemePalette>(THEME_PALETTES.blue500);

export const ThemeProvider: React.FC<{
  readonly variant: ThemeVariantId;
  readonly children: React.ReactNode;
}> = ({ variant, children }) => (
  <ThemeContext.Provider value={THEME_PALETTES[variant]}>
    {children}
  </ThemeContext.Provider>
);

export const useTheme = (): ThemePalette => useContext(ThemeContext);
