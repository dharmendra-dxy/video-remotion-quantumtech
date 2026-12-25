import { TRANSITION_FRAMES } from "../../design";

/**
 * MS3 Reel — 10 scenes synced to `public/audio/medical-shop/ms3.mp3` (88.69s = 2661 frames)
 * Overlap math: 9 transitions × 12 frames = 108 frames
 * Total: 2784 - 108 = 2676 frames = 89.20s @ 30fps (0.51s end tail)
 */
export const MS3_SCENE_DURATIONS = {
  hook: 384, // S1  0.00–12.40s: "Gupta Ji, stock toh roz check karte hain... website banwayi?"
  rule: 312, // S2 12.40–22.40s: "UP mein 1 Nov se laagu..." (UP District Map!)
  licensePharm: 246, // S3 22.40–30.20s: "Dukaan naam, license no., holder & pharmacist info"
  stock: 138, // S4 30.20–34.40s: "Dawaon ka stock, har hafte update"
  qr: 126, // S5 34.40–38.20s: "Billing counter link & QR Code"
  hospitalPrice: 174, // S6 38.20–43.60s: "Hospital pharmacy khareed & bikri keemat"
  guptaPanic: 330, // S7 43.60–54.20s: "Dukaan chalani hai ya IT company kholni hai?"
  solutionBrand: 264, // S8 54.20–62.60s: "QuantumTech Digital — apni branding ke saath website"
  platformSetup: 396, // S9 62.60–75.40s: "Ek platform · aap business dekhein, tech setup hum"
  cta: 414, // S10 75.40–89.20s: "Comment MEDICAL STORE · Business ka digital saathi!"
} as const;

export const MS3_TOTAL_FRAMES =
  MS3_SCENE_DURATIONS.hook +
  MS3_SCENE_DURATIONS.rule +
  MS3_SCENE_DURATIONS.licensePharm +
  MS3_SCENE_DURATIONS.stock +
  MS3_SCENE_DURATIONS.qr +
  MS3_SCENE_DURATIONS.hospitalPrice +
  MS3_SCENE_DURATIONS.guptaPanic +
  MS3_SCENE_DURATIONS.solutionBrand +
  MS3_SCENE_DURATIONS.platformSetup +
  MS3_SCENE_DURATIONS.cta -
  9 * TRANSITION_FRAMES;

export const MS3_SCENE_STARTS = {
  hook: 0,
  rule: 372,
  licensePharm: 672,
  stock: 906,
  qr: 1032,
  hospitalPrice: 1146,
  guptaPanic: 1308,
  solutionBrand: 1626,
  platformSetup: 1878,
  cta: 2262,
} as const;
