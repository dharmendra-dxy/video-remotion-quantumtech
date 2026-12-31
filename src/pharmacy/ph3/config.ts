import { TRANSITION_FRAMES } from "../../design";
import type { SceneToneMode } from "../shared/PharmacyCaptions";

/**
 * Pharmacy PH3 Reel — Script 3 ("Weekly Stock Update Exhaustion")
 * Audio: `public/audio/medical-shop/pharmacy/ph3.mp3` (50.05s = 1502f @ 30fps)
 * Overlap: 4 × 12 = 48 frames -> Total: 1520f = 50.67s
 */
export const PH3_VOICEOVER_FRAMES = 1502;

export const PH3_SCENE_DURATIONS = {
  hook: 323, // 0.00–10.37s
  problem: 364, // 10.37–22.09s
  bulkCsv: 379, // 22.09–34.33s
  overview: 279, // 34.33–43.24s
  cta: 223, // 43.24–50.67s
} as const;

export const PH3_TOTAL_FRAMES =
  PH3_SCENE_DURATIONS.hook +
  PH3_SCENE_DURATIONS.problem +
  PH3_SCENE_DURATIONS.bulkCsv +
  PH3_SCENE_DURATIONS.overview +
  PH3_SCENE_DURATIONS.cta -
  4 * TRANSITION_FRAMES;

export const PH3_SCENE_STARTS = {
  hook: 0,
  problem: 311, // 10.37s (gap 10.01–10.73s)
  bulkCsv: 663, // 22.09s (gap 21.77–22.41s)
  overview: 1030, // 34.33s (gap 34.23–34.42s)
  cta: 1297, // 43.24s (gap 43.02–43.45s)
} as const;

export const PH3_SCENE_MODES: readonly SceneToneMode[] = [
  { startFrame: PH3_SCENE_STARTS.hook, isHeroDark: true },
  { startFrame: PH3_SCENE_STARTS.problem, isHeroDark: false },
  { startFrame: PH3_SCENE_STARTS.bulkCsv, isHeroDark: true },
  { startFrame: PH3_SCENE_STARTS.overview, isHeroDark: false },
  { startFrame: PH3_SCENE_STARTS.cta, isHeroDark: false },
];
