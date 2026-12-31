import { TRANSITION_FRAMES } from "../../design";
import type { SceneToneMode } from "../shared/PharmacyCaptions";

/**
 * Pharmacy PH2 Reel — Script 2 ("Drug Inspector Surprise Inspection Panic")
 * Theme: PharmaEmerald (light-to-dark green + yellow + white + black)
 * Audio: `public/audio/medical-shop/pharmacy/ph2.mp3` (46.60s = 1398 frames @ 30fps)
 *
 * Transitions land inside silencedetect (-40dB) pause gaps.
 * Overlap math: 5 transitions × 12 frames = 60 frames
 * Total: (254 + 401 + 143 + 303 + 149 + 226) - 60 = 1416 frames = 47.20s
 */
export const PH2_VOICEOVER_FRAMES = 1398;

export const PH2_SCENE_DURATIONS = {
  /** S1 · 0.00–8.07s: Drug Inspector walks in unexpectedly */
  hook: 254,
  /** S2 · 8.07–21.03s: Panic, 7-day notice & license suspension risk (3D stressed chemist) */
  panic: 401,
  /** S3 · 21.03–25.40s: Ready pharmacy portal reveal (Desktop + Mobile dual view) */
  solution: 143,
  /** S4 · 25.40–35.10s: Realistic Mobile QR Scan → License → Pharmacist → Live Stock */
  mobileScan: 303,
  /** S5 · 35.10–39.67s: Counter matte-laminated QR standee, zero inspection fear */
  standee: 149,
  /** S6 · 39.67–47.20s: QuantumTech Digital CTA — Comment SAFE (3D happy team) */
  cta: 226,
} as const;

export const PH2_TOTAL_FRAMES =
  PH2_SCENE_DURATIONS.hook +
  PH2_SCENE_DURATIONS.panic +
  PH2_SCENE_DURATIONS.solution +
  PH2_SCENE_DURATIONS.mobileScan +
  PH2_SCENE_DURATIONS.standee +
  PH2_SCENE_DURATIONS.cta -
  5 * TRANSITION_FRAMES;

export const PH2_SCENE_STARTS = {
  hook: 0,
  panic: 242, // 8.07s — midpoint of pause 7.80–8.32s
  solution: 631, // 21.03s — midpoint of pause 20.76–21.34s
  mobileScan: 762, // 25.40s — midpoint of pause 25.25–25.54s
  standee: 1053, // 35.10s — midpoint of pause 34.99–35.21s
  cta: 1190, // 39.67s — midpoint of pause 39.57–39.76s
} as const;

export const PH2_SCENE_MODES: readonly SceneToneMode[] = [
  { startFrame: PH2_SCENE_STARTS.hook, isHeroDark: true },
  { startFrame: PH2_SCENE_STARTS.panic, isHeroDark: false },
  { startFrame: PH2_SCENE_STARTS.solution, isHeroDark: true },
  { startFrame: PH2_SCENE_STARTS.mobileScan, isHeroDark: false },
  { startFrame: PH2_SCENE_STARTS.standee, isHeroDark: true },
  { startFrame: PH2_SCENE_STARTS.cta, isHeroDark: false },
];

export const DEVANAGARI_FONT = "'Noto Sans Devanagari', 'Plus Jakarta Sans', sans-serif";
