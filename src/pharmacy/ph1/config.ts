import { TRANSITION_FRAMES } from "../../design";

/**
 * Pharmacy PH1 Reel — Script 1 ("Lucknow Pharmacy Shutdown Redesign")
 * Theme: PharmaEmerald (light-to-dark green + yellow + white + black)
 * Audio: `public/audio/medical-shop/pharmacy/ph1.mp3` (49.01s = 1470 frames @ 30fps)
 *
 * Every transition lands squarely inside a real silencedetect (-40dB) pause.
 * Overlap math: 7 transitions × 12 frames = 84 frames
 * Total: (266 + 148 + 229 + 190 + 210 + 167 + 155 + 207) - 84 = 1488 frames = 49.60s
 */
export const PH1_VOICEOVER_FRAMES = 1470; // 49.01s @ 30fps

export const PH1_SCENE_DURATIONS = {
  /** S1 · 0.00–8.47s: Lucknow 9 hospital pharmacies suspended — UP FSDA rules */
  hook: 266,
  /** S2 · 8.47–13.00s: "Agar main aapki website design karta, toh aise banata" */
  tease: 148,
  /** S3 · 13.00–20.23s: Homepage Drug License, address & license holder */
  license: 229,
  /** S4 · 20.23–26.17s: Registered Pharmacist photo, UPPC reg no. & timing */
  pharmacist: 190,
  /** S5 · 26.17–32.77s: Live medicine inventory, brand/generic, stock & Last Updated */
  inventory: 210,
  /** S6 · 32.77–37.93s: Ready Counter QR Code standee + PNG download & print */
  qr: 167,
  /** S7 · 37.93–42.70s: Simple Admin Dashboard + 1-click stock update */
  admin: 155,
  /** S8 · 42.70–49.60s: QuantumTech Digital CTA — Comment DESIGN */
  cta: 207,
} as const;

export const PH1_TOTAL_FRAMES =
  PH1_SCENE_DURATIONS.hook +
  PH1_SCENE_DURATIONS.tease +
  PH1_SCENE_DURATIONS.license +
  PH1_SCENE_DURATIONS.pharmacist +
  PH1_SCENE_DURATIONS.inventory +
  PH1_SCENE_DURATIONS.qr +
  PH1_SCENE_DURATIONS.admin +
  PH1_SCENE_DURATIONS.cta -
  7 * TRANSITION_FRAMES;

export const PH1_SCENE_STARTS = {
  hook: 0,
  tease: 254, // 8.47s — midpoint of pause 8.24–8.71s
  license: 390, // 13.00s — midpoint of pause 12.77–13.22s
  pharmacist: 607, // 20.23s — midpoint of pause 20.02–20.45s
  inventory: 785, // 26.17s — midpoint of pause 25.90–26.43s
  qr: 983, // 32.77s — midpoint of pause 32.56–32.97s
  admin: 1138, // 37.93s — midpoint of pause 37.72–38.18s
  cta: 1281, // 42.70s — midpoint of pause 42.42–42.97s
} as const;

/** Scene mode lookup so captions automatically style cleanly on dark green vs light mint scenes */
export const PH1_SCENE_MODES: readonly {
  readonly startFrame: number;
  readonly isHeroDark: boolean;
}[] = [
  { startFrame: PH1_SCENE_STARTS.hook, isHeroDark: true },
  { startFrame: PH1_SCENE_STARTS.tease, isHeroDark: false },
  { startFrame: PH1_SCENE_STARTS.license, isHeroDark: true },
  { startFrame: PH1_SCENE_STARTS.pharmacist, isHeroDark: false },
  { startFrame: PH1_SCENE_STARTS.inventory, isHeroDark: true },
  { startFrame: PH1_SCENE_STARTS.qr, isHeroDark: false },
  { startFrame: PH1_SCENE_STARTS.admin, isHeroDark: true },
  { startFrame: PH1_SCENE_STARTS.cta, isHeroDark: false },
];

export const DEVANAGARI_FONT = "'Noto Sans Devanagari', 'Plus Jakarta Sans', sans-serif";
