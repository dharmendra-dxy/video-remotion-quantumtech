import { TRANSITION_FRAMES } from "../../design";
import type { SceneToneMode } from "../shared/PharmacyCaptions";

export const PH7_VOICEOVER_FRAMES = 1595; // 53.16s
export const PH7_SCENE_DURATIONS = {
  hook: 257, // 0.00–8.16s
  problem: 532, // 8.16–25.50s
  standee: 401, // 25.50–38.46s
  liveScan: 313, // 38.46–48.51s
  cta: 158, // 48.51–53.77s
} as const;
export const PH7_TOTAL_FRAMES =
  PH7_SCENE_DURATIONS.hook +
  PH7_SCENE_DURATIONS.problem +
  PH7_SCENE_DURATIONS.standee +
  PH7_SCENE_DURATIONS.liveScan +
  PH7_SCENE_DURATIONS.cta -
  4 * TRANSITION_FRAMES;
export const PH7_SCENE_STARTS = {
  hook: 0,
  problem: 245, // 8.16s
  standee: 765, // 25.50s
  liveScan: 1154, // 38.46s
  cta: 1455, // 48.51s
} as const;
export const PH7_SCENE_MODES: readonly SceneToneMode[] = [
  { startFrame: PH7_SCENE_STARTS.hook, isHeroDark: true },
  { startFrame: PH7_SCENE_STARTS.problem, isHeroDark: false },
  { startFrame: PH7_SCENE_STARTS.standee, isHeroDark: true },
  { startFrame: PH7_SCENE_STARTS.liveScan, isHeroDark: false },
  { startFrame: PH7_SCENE_STARTS.cta, isHeroDark: false },
];
