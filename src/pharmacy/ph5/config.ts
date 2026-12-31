import { TRANSITION_FRAMES } from "../../design";
import type { SceneToneMode } from "../shared/PharmacyCaptions";

/**
 * Pharmacy PH5 Reel — Script 5 ("Hospital Pharmacy vs Retail PTR/PTC Trap")
 * Audio: `public/audio/medical-shop/pharmacy/ph5.mp3` (47.07s = 1412f @ 30fps)
 * Overlap: 4 × 12 = 48 frames -> Total: 1430f = 47.67s
 */
export const PH5_VOICEOVER_FRAMES = 1412;

export const PH5_SCENE_DURATIONS = {
  hook: 258, // 0.00–8.21s
  trap: 533, // 8.21–25.59s
  table: 281, // 25.59–34.57s
  toggle: 272, // 34.57–43.22s
  cta: 134, // 43.22–47.67s
} as const;

export const PH5_TOTAL_FRAMES =
  PH5_SCENE_DURATIONS.hook +
  PH5_SCENE_DURATIONS.trap +
  PH5_SCENE_DURATIONS.table +
  PH5_SCENE_DURATIONS.toggle +
  PH5_SCENE_DURATIONS.cta -
  4 * TRANSITION_FRAMES;

export const PH5_SCENE_STARTS = {
  hook: 0,
  trap: 246, // 8.21s (gap 7.98–8.44s)
  table: 767, // 25.59s (gap 25.36–25.82s)
  toggle: 1036, // 34.57s (gap 34.39–34.76s)
  cta: 1296, // 43.22s (gap 43.05–43.40s)
} as const;

export const PH5_SCENE_MODES: readonly SceneToneMode[] = [
  { startFrame: PH5_SCENE_STARTS.hook, isHeroDark: true },
  { startFrame: PH5_SCENE_STARTS.trap, isHeroDark: false },
  { startFrame: PH5_SCENE_STARTS.table, isHeroDark: true },
  { startFrame: PH5_SCENE_STARTS.toggle, isHeroDark: false },
  { startFrame: PH5_SCENE_STARTS.cta, isHeroDark: false },
];
