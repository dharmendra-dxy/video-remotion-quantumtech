import { TRANSITION_FRAMES } from "../../design";

/**
 * MS2 Reel — 10 scenes synced to `public/audio/medical-shop/ms2.mp3` (83.07s = 2492 frames)
 * Overlap math: 9 transitions × 12 frames = 108 frames
 * Total: 2616 - 108 = 2508 frames = 83.60s @ 30fps (0.53s end tail)
 */
export const MS2_SCENE_DURATIONS = {
  hook: 330, // S1  0.00–10.60s
  rule: 336, // S2 10.60–21.40s
  license: 180, // S3 21.40–27.00s
  pharmacist: 156, // S4 27.00–31.80s
  stock: 186, // S5 31.80–37.60s
  qr: 192, // S6 37.60–43.60s
  sharmaJi: 264, // S7 43.60–52.00s
  website: 264, // S8 52.00–60.40s
  counterQr: 306, // S9 60.40–70.20s
  cta: 402, // S10 70.20–83.60s
} as const;

export const MS2_TOTAL_FRAMES =
  MS2_SCENE_DURATIONS.hook +
  MS2_SCENE_DURATIONS.rule +
  MS2_SCENE_DURATIONS.license +
  MS2_SCENE_DURATIONS.pharmacist +
  MS2_SCENE_DURATIONS.stock +
  MS2_SCENE_DURATIONS.qr +
  MS2_SCENE_DURATIONS.sharmaJi +
  MS2_SCENE_DURATIONS.website +
  MS2_SCENE_DURATIONS.counterQr +
  MS2_SCENE_DURATIONS.cta -
  9 * TRANSITION_FRAMES;

export const MS2_SCENE_STARTS = {
  hook: 0,
  rule: 318,
  license: 642,
  pharmacist: 810,
  stock: 954,
  qr: 1128,
  sharmaJi: 1308,
  website: 1560,
  counterQr: 1812,
  cta: 2106,
} as const;
