import { TRANSITION_FRAMES } from "../design";

/**
 * 12-scene Hinglish Reel synced precisely to `public/audio/medical-shop/ms1.mp3`
 * Audio length: 96.76s = 2903 frames @ 30fps
 * Overlap math: 11 transitions × 12 frames = 132 frames
 * Total: 3048 - 132 = 2916 frames = 97.20s (smooth 0.44s end tail!)
 */
export const MED_SCENE_DURATIONS = {
  hook: 354, // S1   0.00–11.40s: "Lucknow mein 9 hospital pharmacies suspended..."
  rule: 354, // S2  11.40–22.80s: "1 Nov se UP mein naya niyam..." (UP Map!)
  license: 180, // S3  22.80–28.40s: "1. Pharmacy naam, license no., holder & address"
  pharmacist: 144, // S4  28.40–32.80s: "2. Pharmacist naam, reg no. & photo"
  stock: 132, // S5  32.80–36.80s: "3. Dawaon ka stock, har hafte update"
  qr: 168, // S6  36.80–42.00s: "4. Billing counter par website link & QR Code"
  hospitalRule: 282, // S7  42.00–51.00s: "Hospital pharmacy extra rule: company, brand/generic, rates"
  indiaMap: 192, // S8  51.00–57.00s: "Aaj UP hai, kal aapka state bhi ho sakta hai!" (India Map!)
  guptaJi: 156, // S9  57.00–61.80s: "Ab Gupta Ji: dukaan sambhalein ya website update karein?"
  website: 420, // S10 61.80–75.40s: "QuantumTech Digital + existing software integration!"
  counterQr: 336, // S11 75.40–86.20s: "Aapki apni website + full digital setup"
  cta: 330, // S12 86.20–97.20s: "Comment PHARMACY · QuantumTech Digital"
} as const;

export const MED_TOTAL_FRAMES =
  MED_SCENE_DURATIONS.hook +
  MED_SCENE_DURATIONS.rule +
  MED_SCENE_DURATIONS.license +
  MED_SCENE_DURATIONS.pharmacist +
  MED_SCENE_DURATIONS.stock +
  MED_SCENE_DURATIONS.qr +
  MED_SCENE_DURATIONS.hospitalRule +
  MED_SCENE_DURATIONS.indiaMap +
  MED_SCENE_DURATIONS.guptaJi +
  MED_SCENE_DURATIONS.website +
  MED_SCENE_DURATIONS.counterQr +
  MED_SCENE_DURATIONS.cta -
  11 * TRANSITION_FRAMES;

/** Global start frames for audio & SFX sync (exact 12-frame overlaps) */
export const MED_SCENE_STARTS = {
  hook: 0,
  rule: 342, // 11.40s
  license: 684, // 22.80s
  pharmacist: 852, // 28.40s
  stock: 984, // 32.80s
  qr: 1104, // 36.80s
  hospitalRule: 1260, // 42.00s
  indiaMap: 1530, // 51.00s
  guptaJi: 1710, // 57.00s
  website: 1854, // 61.80s
  counterQr: 2262, // 75.40s
  cta: 2586, // 86.20s
} as const;
