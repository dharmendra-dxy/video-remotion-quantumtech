import { TRANSITION_FRAMES } from "../../design";

/**
 * MS4 Reel — 11 PM Night Shutter → Website Flow (Blue-500 theme)
 * Synced strictly to `public/audio/medical-shop/ms4.mp3` (29.57s = 887 frames)
 * Silence-detected clause cuts at -42dB (all transitions land inside natural pauses).
 *
 * Overlap math: 6 transitions × 12 frames = 72 frames
 * Total: (134 + 127 + 136 + 215 + 156 + 111 + 123) - 72 = 930 frames = 31.00s @ 30fps
 * (1.64s calm breathing tail after speech ends at 29.36s)
 */
export const MS4_VOICEOVER_FRAMES = 887; // 29.570s @ 30fps

export const MS4_SCENE_DURATIONS = {
  /** S1 · 0.00–4.07s (+12f overlap): "Raat ke gyaarah baje hain… aur maa ki dawa khatam ho gayi hai." */
  shutterHook: 134,
  /** S2 · 4.07–7.90s (+12f overlap): "Beta aapki dukaan ko phone karta hai, par koi nahi uthaata." */
  missedCall: 127,
  /** S3 · 7.90–12.03s (+12f overlap): "Use pata hi nahi ki dawa milegi ya nahi, toh woh kahin aur chala jaata hai." */
  lostCustomer: 136,
  /** S4 · 12.03–18.80s (+12f overlap): "Ab sochiye, aapki apni website ho. Wahaan dawa khojein, parcha upload karein, aur apni request chhod dein." */
  phoneFlow: 215,
  /** S5 · 18.80–23.60s (+12f overlap): "Subah pharmacist parcha jaanche, order pakka kare, aur delivery ka samay bataaye." */
  pharmacistMorning: 156,
  /** S6 · 23.60–26.90s (+12f overlap): "Dukaan band rahe, par grahak aapse juda rahe." */
  connectedPromise: 111,
  /** S7 · 26.90–31.00s: "Ye video apne pharmacy wale dost ko bhejiye." */
  shareCta: 123,
} as const;

export const MS4_TOTAL_FRAMES =
  MS4_SCENE_DURATIONS.shutterHook +
  MS4_SCENE_DURATIONS.missedCall +
  MS4_SCENE_DURATIONS.lostCustomer +
  MS4_SCENE_DURATIONS.phoneFlow +
  MS4_SCENE_DURATIONS.pharmacistMorning +
  MS4_SCENE_DURATIONS.connectedPromise +
  MS4_SCENE_DURATIONS.shareCta -
  6 * TRANSITION_FRAMES;

export const MS4_SCENE_STARTS = {
  shutterHook: 0,
  missedCall: 122, // 4.07s — midpoint of pause 3.81–4.32s
  lostCustomer: 237, // 7.90s — inside pause 7.77–7.93s
  phoneFlow: 361, // 12.03s — midpoint of pause 11.83–12.26s
  pharmacistMorning: 564, // 18.80s — midpoint of pause 18.73–18.95s
  connectedPromise: 708, // 23.60s — midpoint of pause 23.50–23.74s
  shareCta: 807, // 26.90s — midpoint of pause 26.74–27.05s
} as const;

/** Scene tone lookup so captions automatically adapt contrast on hero vs light scenes */
export const MS4_SCENE_MODES: readonly {
  readonly startFrame: number;
  readonly isHeroDark: boolean;
}[] = [
  { startFrame: MS4_SCENE_STARTS.shutterHook, isHeroDark: true },
  { startFrame: MS4_SCENE_STARTS.missedCall, isHeroDark: true },
  { startFrame: MS4_SCENE_STARTS.lostCustomer, isHeroDark: true },
  { startFrame: MS4_SCENE_STARTS.phoneFlow, isHeroDark: false },
  { startFrame: MS4_SCENE_STARTS.pharmacistMorning, isHeroDark: false },
  { startFrame: MS4_SCENE_STARTS.connectedPromise, isHeroDark: true },
  { startFrame: MS4_SCENE_STARTS.shareCta, isHeroDark: false },
];

export const DEVANAGARI_FONT = "'Noto Sans Devanagari', 'Plus Jakarta Sans', sans-serif";
