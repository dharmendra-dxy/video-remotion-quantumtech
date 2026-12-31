import { TRANSITION_FRAMES } from "../../design";
import type { SceneToneMode } from "../shared/PharmacyCaptions";

/**
 * Pharmacy PH4 Reel — Script 4 ("Marg ERP / Billing Software Double Entry")
 * Audio: `public/audio/medical-shop/pharmacy/ph4.mp3` (45.24s = 1357f @ 30fps)
 * Overlap: 4 × 12 = 48 frames -> Total: 1375f = 45.83s
 */
export const PH4_VOICEOVER_FRAMES = 1357;

export const PH4_SCENE_DURATIONS = {
  hook: 290, // 0.00–9.25s
  problem: 320, // 9.25–19.52s
  integration: 435, // 19.52–33.61s
  synced: 151, // 33.61–38.23s
  cta: 227, // 38.23–45.83s
} as const;

export const PH4_TOTAL_FRAMES =
  PH4_SCENE_DURATIONS.hook +
  PH4_SCENE_DURATIONS.problem +
  PH4_SCENE_DURATIONS.integration +
  PH4_SCENE_DURATIONS.synced +
  PH4_SCENE_DURATIONS.cta -
  4 * TRANSITION_FRAMES;

export const PH4_SCENE_STARTS = {
  hook: 0,
  problem: 278, // 9.25s (gap 9.06–9.45s)
  integration: 586, // 19.52s (gap 19.29–19.74s)
  synced: 1009, // 33.61s (gap 33.49–33.72s)
  cta: 1148, // 38.23s (gap 38.05–38.41s)
} as const;

export const PH4_SCENE_MODES: readonly SceneToneMode[] = [
  { startFrame: PH4_SCENE_STARTS.hook, isHeroDark: true },
  { startFrame: PH4_SCENE_STARTS.problem, isHeroDark: false },
  { startFrame: PH4_SCENE_STARTS.integration, isHeroDark: true },
  { startFrame: PH4_SCENE_STARTS.synced, isHeroDark: false },
  { startFrame: PH4_SCENE_STARTS.cta, isHeroDark: false },
];
