import { TRANSITION_FRAMES } from "../../design";
import type { SceneToneMode } from "../shared/PharmacyCaptions";

export const PH10_VOICEOVER_FRAMES = 1581; // 52.69s
export const PH10_SCENE_DURATIONS = {
  hook: 268, // 0.00–8.55s
  whatsappEasy: 261, // 8.55–16.86s
  overviewAdd: 463, // 16.86–31.89s
  rapidTour: 382, // 31.89–44.21s
  cta: 273, // 44.21–53.30s
} as const;
export const PH10_TOTAL_FRAMES =
  PH10_SCENE_DURATIONS.hook +
  PH10_SCENE_DURATIONS.whatsappEasy +
  PH10_SCENE_DURATIONS.overviewAdd +
  PH10_SCENE_DURATIONS.rapidTour +
  PH10_SCENE_DURATIONS.cta -
  4 * TRANSITION_FRAMES;
export const PH10_SCENE_STARTS = {
  hook: 0,
  whatsappEasy: 256, // 8.55s
  overviewAdd: 505, // 16.86s
  rapidTour: 956, // 31.89s
  cta: 1326, // 44.21s
} as const;
export const PH10_SCENE_MODES: readonly SceneToneMode[] = [
  { startFrame: PH10_SCENE_STARTS.hook, isHeroDark: true },
  { startFrame: PH10_SCENE_STARTS.whatsappEasy, isHeroDark: false },
  { startFrame: PH10_SCENE_STARTS.overviewAdd, isHeroDark: true },
  { startFrame: PH10_SCENE_STARTS.rapidTour, isHeroDark: false },
  { startFrame: PH10_SCENE_STARTS.cta, isHeroDark: false },
];
