import { TRANSITION_FRAMES } from "../../design";
import type { SceneToneMode } from "../shared/PharmacyCaptions";

export const PH8_VOICEOVER_FRAMES = 1333; // 44.43s
export const PH8_SCENE_DURATIONS = {
  hook: 309, // 0.00–9.89s
  lostPatient: 294, // 9.89–19.29s
  search: 270, // 19.29–27.88s
  contact: 398, // 27.88–40.74s
  cta: 128, // 40.74–45.03s
} as const;
export const PH8_TOTAL_FRAMES =
  PH8_SCENE_DURATIONS.hook +
  PH8_SCENE_DURATIONS.lostPatient +
  PH8_SCENE_DURATIONS.search +
  PH8_SCENE_DURATIONS.contact +
  PH8_SCENE_DURATIONS.cta -
  4 * TRANSITION_FRAMES;
export const PH8_SCENE_STARTS = {
  hook: 0,
  lostPatient: 297, // 9.89s
  search: 579, // 19.29s
  contact: 837, // 27.88s
  cta: 1223, // 40.74s
} as const;
export const PH8_SCENE_MODES: readonly SceneToneMode[] = [
  { startFrame: PH8_SCENE_STARTS.hook, isHeroDark: true },
  { startFrame: PH8_SCENE_STARTS.lostPatient, isHeroDark: false },
  { startFrame: PH8_SCENE_STARTS.search, isHeroDark: true },
  { startFrame: PH8_SCENE_STARTS.contact, isHeroDark: false },
  { startFrame: PH8_SCENE_STARTS.cta, isHeroDark: false },
];
