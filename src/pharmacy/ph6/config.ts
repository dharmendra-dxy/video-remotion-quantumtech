import { TRANSITION_FRAMES } from "../../design";
import type { SceneToneMode } from "../shared/PharmacyCaptions";

export const PH6_VOICEOVER_FRAMES = 1636; // 54.52s
export const PH6_SCENE_DURATIONS = {
  hook: 250, // 0.00–7.92s
  problem: 260, // 7.92–16.19s
  classic: 404, // 16.19–29.26s
  bento: 478, // 29.26–44.78s
  cta: 310, // 44.78–55.13s
} as const;
export const PH6_TOTAL_FRAMES =
  PH6_SCENE_DURATIONS.hook +
  PH6_SCENE_DURATIONS.problem +
  PH6_SCENE_DURATIONS.classic +
  PH6_SCENE_DURATIONS.bento +
  PH6_SCENE_DURATIONS.cta -
  4 * TRANSITION_FRAMES;
export const PH6_SCENE_STARTS = {
  hook: 0,
  problem: 238, // 7.92s
  classic: 486, // 16.19s
  bento: 878, // 29.26s
  cta: 1344, // 44.78s
} as const;
export const PH6_SCENE_MODES: readonly SceneToneMode[] = [
  { startFrame: PH6_SCENE_STARTS.hook, isHeroDark: true },
  { startFrame: PH6_SCENE_STARTS.problem, isHeroDark: false },
  { startFrame: PH6_SCENE_STARTS.classic, isHeroDark: true },
  { startFrame: PH6_SCENE_STARTS.bento, isHeroDark: false },
  { startFrame: PH6_SCENE_STARTS.cta, isHeroDark: false },
];
