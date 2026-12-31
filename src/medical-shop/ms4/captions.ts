/**
 * Word-level Hinglish captions following the Remotion `Caption` JSON shape
 * (`{ text, startMs, endMs, timestampMs, confidence, pageBreakAfter? }`).
 *
 * Timestamps are mapped strictly to `silencedetect` clause boundaries (-42dB)
 * from `public/audio/medical-shop/ms4.mp3` (29.57s).
 */
export type HinglishCaption = {
  readonly text: string;
  readonly startMs: number;
  readonly endMs: number;
  readonly timestampMs: number | null;
  readonly confidence: number | null;
  readonly pageBreakAfter?: boolean;
};

type PhraseSpec = {
  readonly startMs: number;
  readonly endMs: number;
  readonly words: readonly string[];
};

const buildPhrase = ({ startMs, endMs, words }: PhraseSpec): HinglishCaption[] => {
  const weights = words.map((w) => Math.max(2.2, w.replace(/[.,…!?]/g, "").length + 0.8));
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  const duration = endMs - startMs;

  let cursor = startMs;
  return words.map((word, idx) => {
    const isLast = idx === words.length - 1;
    const slice = (weights[idx] / totalWeight) * duration;
    const wStart = Math.round(cursor);
    const wEnd = isLast ? Math.round(endMs) : Math.round(cursor + slice);
    cursor += slice;

    return {
      text: idx === 0 ? word : ` ${word}`,
      startMs: wStart,
      endMs: wEnd,
      timestampMs: Math.round((wStart + wEnd) / 2),
      confidence: 1,
      ...(isLast ? { pageBreakAfter: true } : {}),
    };
  });
};

const PHRASES: readonly PhraseSpec[] = [
  // Clause 1: 119–1507 ms
  { startMs: 119, endMs: 1507, words: ["Raat", "ke", "11", "baje", "hain…"] },
  // Clause 2: 1883–3814 ms
  { startMs: 1883, endMs: 2820, words: ["aur", "maa", "ki", "dawa"] },
  { startMs: 2820, endMs: 3814, words: ["khatam", "ho", "gayi", "hai."] },
  // Clause 3: 4320–6266 ms
  { startMs: 4320, endMs: 5400, words: ["Beta", "aapki", "dukaan", "ko"] },
  { startMs: 5400, endMs: 6266, words: ["phone", "karta", "hai,"] },
  // Clause 4: 6455–7772 ms
  { startMs: 6455, endMs: 7772, words: ["par", "koi", "nahi", "uthaata."] },
  // Clause 5: 7925–10301 ms
  { startMs: 7925, endMs: 9020, words: ["Use", "pata", "hi", "nahi"] },
  { startMs: 9020, endMs: 10301, words: ["ki", "dawa", "milegi", "ya", "nahi,"] },
  // Clause 6: 10481–11833 ms
  { startMs: 10481, endMs: 11140, words: ["toh", "woh", "kahin", "aur"] },
  { startMs: 11140, endMs: 11833, words: ["chala", "jaata", "hai."] },
  // Clause 7: 12257–13000 ms
  { startMs: 12257, endMs: 13000, words: ["Ab", "sochiye,"] },
  // Clause 8: 13181–14773 ms
  { startMs: 13181, endMs: 14773, words: ["aapki", "apni", "website", "ho."] },
  // Clause 9: 15169–16089 ms
  { startMs: 15169, endMs: 16089, words: ["Wahaan", "dawa", "khojein,"] },
  // Clause 10: 16401–17301 ms
  { startMs: 16401, endMs: 17301, words: ["parcha", "upload", "karein,"] },
  // Clause 11: 17535–18729 ms
  { startMs: 17535, endMs: 18729, words: ["aur", "apni", "request", "chhod", "dein."] },
  // Clause 12: 18948–20669 ms
  { startMs: 18948, endMs: 20669, words: ["Subah", "pharmacist", "parcha", "jaanche,"] },
  // Clause 13: 20751–21881 ms
  { startMs: 20751, endMs: 21881, words: ["order", "pakka", "kare,"] },
  // Clause 14: 22132–23503 ms
  { startMs: 22132, endMs: 23503, words: ["aur", "delivery", "ka", "samay", "bataaye."] },
  // Clause 15: 23741–25114 ms
  { startMs: 23741, endMs: 25114, words: ["Dukaan", "band", "rahe,"] },
  // Clause 16: 25211–26744 ms
  { startMs: 25211, endMs: 26744, words: ["par", "grahak", "aapse", "juda", "rahe."] },
  // Clause 17: 27053–29364 ms
  { startMs: 27053, endMs: 27980, words: ["Ye", "video", "apne"] },
  { startMs: 27980, endMs: 29364, words: ["pharmacy", "wale", "dost", "ko", "bhejiye."] },
];

export const MS4_CAPTIONS: readonly HinglishCaption[] = PHRASES.flatMap(buildPhrase);

export type CaptionPage = {
  readonly startMs: number;
  readonly endMs: number;
  readonly tokens: readonly HinglishCaption[];
};

export const MS4_CAPTION_PAGES: readonly CaptionPage[] = PHRASES.map((phrase) => {
  const tokens = buildPhrase(phrase);
  return {
    startMs: tokens[0].startMs,
    endMs: tokens[tokens.length - 1].endMs,
    tokens,
  };
});
