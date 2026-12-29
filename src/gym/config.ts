/**
 * QuantumTech Digital — GYM Website Reel Configuration
 * Theme: skyAiry (v2) — synced precisely to `public/audio/gym/g1.mp3`
 *
 * Measured audio length: 23.562s = 707 frames @ 30fps
 * Measured sentence boundaries (ffmpeg silencedetect):
 *  S1 (0.00–1.68s):   "Aapka gym Google par kahan hai?"                   (pause 1.68–2.53s -> cut 2.10s / f63)
 *  S2 (2.53–7.06s):   "Koi paas mein gym dhoondhta hai, toh use photo,
 *                      timing, aur fees kahan dikhti hai?"               (pause 7.06–7.81s -> cut 7.43s / f223)
 *  S3 (7.81–10.80s):  "Agar kuch nahi milta, toh woh agle gym par
 *                      chala jaata hai."                                 (pause 10.80–11.56s -> cut 11.20s / f336)
 *  S4 (11.56–16.56s): "Hum aapke gym ki website banate hain, aapke naam,
 *                      photo aur plans ke saath."                        (pause 16.56–17.16s -> cut 16.86s / f506)
 *  S5 (17.16–20.18s): "Template website chaar hazaar nau sau ninyanve
 *                      rupaye se shuru."                                 (pause 20.18–20.72s -> cut 20.45s / f614)
 *  S6 (20.72–21.52s): "Pehle demo dekhiye."                              (pause 21.52–22.03s -> cut 21.93s / f658)
 *  S7 (22.03–23.24s): "Comment mein GYM likhiye."                        (tail hold to 25.40s / f762)
 *
 * Snappy reel transitions: 8 frames (0.27s)
 * Overlap math: 6 transitions × 8 frames = 48 frames
 * Total: 810 - 48 = 762 frames = 25.40s @ 30fps (1.84s clean CTA tail after voiceover)
 */
export const GYM_TRANSITION_FRAMES = 8;
export const GYM_VOICEOVER_FRAMES = 707; // 23.562s

export const GYM_SCENE_DURATIONS = {
  hook: 71, // S1   0.00–2.10s (+8f overlap)
  phoneSearch: 168, // S2   2.10–7.43s (+8f overlap)
  lostLead: 121, // S3   7.43–11.20s (+8f overlap)
  websiteDemo: 178, // S4  11.20–16.86s (+8f overlap)
  pricing: 116, // S5  16.86–20.45s (+8f overlap)
  demoFirst: 52, // S6  20.45–21.93s (+8f overlap)
  cta: 104, // S7  21.93–25.40s
} as const;

export const GYM_TOTAL_FRAMES =
  GYM_SCENE_DURATIONS.hook +
  GYM_SCENE_DURATIONS.phoneSearch +
  GYM_SCENE_DURATIONS.lostLead +
  GYM_SCENE_DURATIONS.websiteDemo +
  GYM_SCENE_DURATIONS.pricing +
  GYM_SCENE_DURATIONS.demoFirst +
  GYM_SCENE_DURATIONS.cta -
  6 * GYM_TRANSITION_FRAMES;

/** Global start frames for audio & SFX sync (exact 8-frame overlaps) */
export const GYM_SCENE_STARTS = {
  hook: 0, // 0.00s
  phoneSearch: 63, // 2.10s
  lostLead: 223, // 7.43s
  websiteDemo: 336, // 11.20s
  pricing: 506, // 16.86s
  demoFirst: 614, // 20.45s
  cta: 658, // 21.93s
} as const;

/** Hard safe-zone limit (bottom 30% strictly text-free per docs/BLUE_THEME_REEL_GUIDE.md) */
export const GYM_SAFE_MAX_Y = 1320;
