import { buildCaptionPages } from "../shared/PharmacyCaptions";

/**
 * Word-synced captions mapped strictly to `silencedetect` (-40dB) pauses of
 * `public/audio/medical-shop/pharmacy/ph2.mp3` (46.60s).
 */
export const PH2_CAPTION_PAGES = buildCaptionPages([
  // S1 Hook: 0.00–7.80s
  { startMs: 40, endMs: 1026, words: ["Sochiye…"] },
  { startMs: 1587, endMs: 4776, words: ["Dopahar", "ki", "bheed", "mein", "Drug", "Inspector", "bolen—"] },
  { startMs: 5225, endMs: 7798, words: ['"Website', "link", "aur", "QR", "code", 'dikhaiye!"'] },

  // S2 Panic: 8.32–20.76s
  { startMs: 8319, endMs: 9305, words: ["Dil", "baith", "jaata", "hai", "na?"] },
  { startMs: 9700, endMs: 10895, words: ["Website", "nahi", "hui…"] },
  { startMs: 11232, endMs: 13850, words: ["pharmacist", "photo", "ya", "stock", "gayab", "mila…"] },
  { startMs: 14146, endMs: 17172, words: ["toh", "notice", "aur", "license", "suspension", "ka", "khatra!"] },
  { startMs: 18334, endMs: 20759, words: ["Us", "waqt", "bhaag-daud", "se", "sirf", "nuksaan!"] },

  // S3 Solution Reveal: 21.34–25.25s
  { startMs: 21336, endMs: 22337, words: ["Ab", "iska", "seedha", "hal—"] },
  { startMs: 22797, endMs: 25247, words: ["QuantumTech", "Digital", "ka", "ready", "portal!"] },

  // S4 Mobile QR Scan: 25.54–34.99s
  { startMs: 25541, endMs: 26883, words: ["Bas", "ek", "QR", "scan…"] },
  { startMs: 27130, endMs: 30135, words: ["phone", "par", "Drug", "License,", "holder", "details,"] },
  { startMs: 30369, endMs: 31165, words: ["pharmacist", "photo,"] },
  { startMs: 31434, endMs: 33455, words: ["registration", "no.,", "aur", "poora", "stock—"] },
  { startMs: 33691, endMs: 34987, words: ["Last", "Updated", "date", "ke", "saath!"] },

  // S5 Counter Matte Standee: 35.21–39.57s
  { startMs: 35206, endMs: 36767, words: ["Matte", "lamination", "print", "lagaiye…"] },
  { startMs: 37137, endMs: 39565, words: ["bina", "dar", "ke", "inspection", "ka", "saamna", "kijiye!"] },

  // S6 CTA: 39.76–46.38s
  { startMs: 39759, endMs: 42371, words: ["Apne", "medical", "store", "ko", "SAFE", "rakhne", "ke", "liye…"] },
  { startMs: 42765, endMs: 46384, words: ["Comment", "mein", "SAFE", "likhiye!"] },
]);
