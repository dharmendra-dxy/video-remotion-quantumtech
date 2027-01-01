import { TRANSITION_FRAMES } from "../../design";
import type { SceneToneMode } from "../shared/PharmacyCaptions";

export const PH9_VOICEOVER_FRAMES = 1444; // 48.12s
export const PH9_SCENE_DURATIONS = {
  hook: 278, // 0.00–8.88s
  missing: 429, // 8.88–22.79s
  spotlight: 397, // 22.79–35.60s
  adminEdit: 235, // 35.60–43.05s
  cta: 171, // 43.05–48.73s
} as const;
export const PH9_TOTAL_FRAMES =
  PH9_SCENE_DURATIONS.hook +
  PH9_SCENE_DURATIONS.missing +
  PH9_SCENE_DURATIONS.spotlight +
  PH9_SCENE_DURATIONS.adminEdit +
  PH9_SCENE_DURATIONS.cta -
  4 * TRANSITION_FRAMES;
export const PH9_SCENE_STARTS = {
  hook: 0,
  missing: 266, // 8.88s
  spotlight: 683, // 22.79s
  adminEdit: 1068, // 35.60s
  cta: 1291, // 43.05s
} as const;
export const PH9_SCENE_MODES: readonly SceneToneMode[] = [
  { startFrame: PH9_SCENE_STARTS.hook, isHeroDark: true },
  { startFrame: PH9_SCENE_STARTS.missing, isHeroDark: false },
  { startFrame: PH9_SCENE_STARTS.spotlight, isHeroDark: true },
  { startFrame: PH9_SCENE_STARTS.adminEdit, isHeroDark: false },
  { startFrame: PH9_SCENE_STARTS.cta, isHeroDark: false },
];
