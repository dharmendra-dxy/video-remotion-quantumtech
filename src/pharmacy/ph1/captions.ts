/**
 * Word-level captions mapped strictly to `silencedetect` (-40dB) pause boundaries
 * of `public/audio/medical-shop/pharmacy/ph1.mp3` (49.01s).
 */
export type Ph1CaptionToken = {
  readonly text: string;
  readonly startMs: number;
  readonly endMs: number;
};

export type Ph1CaptionPage = {
  readonly startMs: number;
  readonly endMs: number;
  readonly tokens: readonly Ph1CaptionToken[];
};

type PhraseSpec = {
  readonly startMs: number;
  readonly endMs: number;
  readonly words: readonly string[];
};

const buildPage = ({ startMs, endMs, words }: PhraseSpec): Ph1CaptionPage => {
  const weights = words.map((w) => Math.max(2.2, w.replace(/[.,…!?—]/g, "").length + 0.8));
  const totalWeight = weights.reduce((a, b) => a + b, 0);
  const duration = endMs - startMs;

  let cursor = startMs;
  const tokens = words.map((word, idx) => {
    const isLast = idx === words.length - 1;
    const slice = (weights[idx] / totalWeight) * duration;
    const wStart = Math.round(cursor);
    const wEnd = isLast ? Math.round(endMs) : Math.round(cursor + slice);
    cursor += slice;
    return { text: word, startMs: wStart, endMs: wEnd };
  });

  return { startMs, endMs, tokens };
};

const PHRASES: readonly PhraseSpec[] = [
  // S1 Hook: 0.00–8.24s
  { startMs: 40, endMs: 1850, words: ["Lucknow", "mein", "haal", "hi", "mein"] },
  { startMs: 1850, endMs: 3684, words: ["9", "hospital", "pharmacy", "suspended!"] },
  { startMs: 3975, endMs: 4877, words: ["Sirf", "isliye…"] },
  { startMs: 5162, endMs: 6700, words: ["kyunki", "UP", "FSDA", "ke"] },
  { startMs: 6700, endMs: 8241, words: ["naye", "digital", "niyam", "poore", "nahi", "the."] },

  // S2 Tease: 8.71–12.77s
  { startMs: 8707, endMs: 10300, words: ["Toh", "agar", "main", "aaj", "aapki"] },
  { startMs: 10300, endMs: 11612, words: ["medical", "store", "website", "design", "karta…"] },
  { startMs: 11900, endMs: 12772, words: ["toh", "aise", "banata!"] },

  // S3 License & Homepage: 13.22–20.02s
  { startMs: 13223, endMs: 13875, words: ["Sabse", "pehle—"] },
  { startMs: 14180, endMs: 16073, words: ["Homepage", "par", "Drug", "License", "number,"] },
  { startMs: 16380, endMs: 16720, words: ["pata,"] },
  { startMs: 16935, endMs: 18203, words: ["aur", "license", "holder", "ka", "naam."] },
  { startMs: 18637, endMs: 20023, words: ["Ek", "nazar", "mein", "sab", "saaf!"] },

  // S4 Pharmacist: 20.45–25.90s
  { startMs: 20450, endMs: 21278, words: ["Doosre", "section", "mein—"] },
  { startMs: 21577, endMs: 23074, words: ["Registered", "Pharmacist", "ki", "photo,"] },
  { startMs: 23399, endMs: 24871, words: ["UPPC", "registration", "number,"] },
  { startMs: 25081, endMs: 25905, words: ["aur", "duty", "timing."] },

  // S5 Live Inventory: 26.43–32.56s
  { startMs: 26429, endMs: 26926, words: ["Teesre", "mein—"] },
  { startMs: 27171, endMs: 28319, words: ["Live", "dawai", "inventory,"] },
  { startMs: 28640, endMs: 30859, words: ["jisme", "brand,", "generic,", "stock", "status,"] },
  { startMs: 31078, endMs: 32557, words: ["aur", "Last", "Updated", "date", "dikhe."] },

  // S6 Counter QR: 32.97–37.72s
  { startMs: 32967, endMs: 35274, words: ["Aur", "counter", "ke", "liye", "ready", "QR", "standee—"] },
  { startMs: 35615, endMs: 37721, words: ["yahin", "se", "PNG", "download", "karke", "print", "karaiye!"] },

  // S7 Admin Dashboard: 38.18–42.42s
  { startMs: 38177, endMs: 39784, words: ["Peeche", "simple", "Admin", "Dashboard", "bhi,"] },
  { startMs: 40102, endMs: 42416, words: ["jahan", "1-click", "mein", "poora", "stock", "update", "ho."] },

  // S8 QuantumTech CTA: 42.97–48.72s
  { startMs: 42975, endMs: 44450, words: ["QuantumTech", "Digital", "ye"] },
  { startMs: 44450, endMs: 46045, words: ["aapke", "store", "ke", "naam", "se", "bana", "sakta", "hai!"] },
  { startMs: 46434, endMs: 47219, words: ["Live", "demo", "chahiye?"] },
  { startMs: 47537, endMs: 48724, words: ["Comment", "mein", "DESIGN", "likhiye!"] },
];

export const PH1_CAPTION_PAGES: readonly Ph1CaptionPage[] = PHRASES.map(buildPage);
