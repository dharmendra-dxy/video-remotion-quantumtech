# QuantumTech Digital — Blue & White Reel Generation Guide

Reusable blueprint for producing **9:16 vertical motion-graphics reels (`1080×1920`, `30 fps`, `30–40s`)** in the QuantumTech Digital **Blue & White** visual system.

---

## 1. Core Specs & Hard Safe-Zone Rules

| Property | Value |
|---|---|
| Resolution | `1080 × 1920` (9:16 vertical) |
| Frame Rate | `30 fps` |
| Duration Target | `30–40 s` (`900–1200 frames`; reference reel is `1050 frames` = `35.0 s`) |
| Font | `Plus Jakarta Sans` (weights `500`, `600`, `700`, `800`) via `@remotion/google-fonts/PlusJakartaSans` |
| Brand Logo | `public/logo/quantumtechdigital_logo.jpeg` (rendered via `<BrandLogo />` in `src/components/Icons.tsx`) |
| Horizontal Margin | `52–72 px` left and right |
| Top Safe Start | `106–118 px` from top |
| **Bottom No-Text Zone (STRICT)** | **Bottom 30% (`y = 1344 px` to `1920 px`) — ZERO text, pills, badges, buttons, labels, or comment boxes!** Keep all readable text & UI above **`y = 1320 px`** (24px buffer). Reserve `y = 1344–1920` strictly for illustrations, background waves, dot grid, and glow blooms. |

---

## 2. Theme Variants (`src/theme.tsx`) & Color System

This repo ships **3 ready-to-use light-blue theme variations** driven by `ThemeProvider` / `useTheme()` — zero duplicated scenes!

| Composition ID | Variant Key | Primary / Hero Scenes (S1, S2, S3, S6) | Light Scenes (S4, S5, S7) | Mood |
|---|---|---|---|---|
| `SchoolReel-Blue500` | `"blue500"` | Tailwind **`blue-500` → `blue-600`** (`#3b82f6` → `#2563eb`) + white text & framed 3D cards | Crisp White & **`blue-50`** (`#eff6ff`) | Vibrant modern SaaS |
| `SchoolReel-SkyAiry` | `"skyAiry"` | Soft **`sky-100` → `sky-200`** (`#f0f9ff` → `#bae6fd`) + dark `slate-900` text & seamless 3D art | Pure White & **`sky-50`** (`#f0f9ff`) | Airy, Apple-clean EdTech |
| `SchoolReel-IceCobalt` | `"iceCobalt"` | Editorial **`blue-50` → `blue-200`** wash (`#eff6ff` → `#bfdbfe`) + royal cobalt (`#1d4ed8`) accents | Pure White & faint `blue-50` grid | Authoritative, editorial |

Render any preset by passing its composition ID:
```bash
npx remotion render SchoolReel-Blue500 out/reel-v1-blue500-vibrant.mp4 \
  --chrome-mode=chrome-for-testing --gl=angle --concurrency=2
```

### Base Color System (`src/design.ts`)

Alternating **Dark Navy Blue** (problem / tension / emphasis) and **Light Ice-Sky White** (solution / UI / search / CTA) creates high scroll-stopping contrast.

### Dark Navy Blue Theme
- Background mid glow: `#113075`
- Background base: `#091a45`
- Background deep vignette: `#040d26`
- Dot-grid matrix: `rgba(96, 200, 255, 0.16)`
- Contour wave lines: `rgba(96, 200, 255, 0.09)`
- Primary text: `#ffffff`
- Secondary text: `rgba(214, 234, 255, 0.84)`
- Headline highlight: Electric Sky Blue `#38bdf8` (or marker highlight `#38bdf8` with text `#061336`)

### Light Sky-Blue & White Theme
- Background glow: `#d8eeff`
- Background base: `#f2f8ff` blending to `#ffffff`
- Dot-grid matrix: `rgba(15, 62, 148, 0.09)`
- Contour wave lines: `rgba(15, 62, 148, 0.06)`
- Primary text: `#0a1938`
- Secondary text: `#435c82`
- Headline highlight: Royal Blue `#1d4ed8` + wavy underline in Sky Blue `#38bdf8`

### Shared Brand & Semantic Accents
- **Electric Sky Blue:** `#38bdf8` (primary CTA pill fill, glowing ribbon threads, active sidebar item, peak chart bar, wavy underlines)
- **Light Sky Glow:** `#7dd3fc`
- **Royal Brand Blue:** `#1d4ed8` / `#2563eb`
- **Dark Navy:** `#0c2461` (dashboard sidebar, logo pill, chart bars, buttons)
- **Deep Navy Text (on sky-blue fill):** `#061336`
- **Ice Sky Chip Bg:** `#e0f2fe`
- **Semantic chips:** Alert Red `#dc3545` / `#fde8ea`, Warning Amber `#d97706` / `#fff4d6`, Royal Chip `#1d4ed8` / `#e8eeff`

---

## 3. Signature Reusable Components (`src/components/`)

1. **`Backdrop.tsx`** — Alternating `theme="dark" | "light"` canvas with dot-grid matrix, drifting wave contour lines, and a pulsing radial **background highlight** bloom (`glowX`, `glowY`, `glowColor`, `glowIntensity`).
2. **`LimeThread.tsx`** — Glowing animated SVG bezier ribbon line (`color={COLORS.sky}` on dark, `color={COLORS.blueMid}` on light) with optional pulsing leading node (`dotEnd`).
3. **`Popups.tsx`**:
   - `<PillPopup />` — Tilted floating white (or dark navy) pill with circular icon badge, bold title, optional subtext, spring pop-in, and subtle hover float.
   - `<WavyUnderline />` — Hand-drawn animated SVG underline sweeping left-to-right under highlighted headline words.
   - `<MarkerHighlight />` — Animated solid highlight sweep behind a key word.
   - `<TopBadge />` — Small rounded scene-label pill with glowing indicator dot.
4. **`Icons.tsx`** — Crisp Lucide-style stroke icons + `<BrandLogo />` displaying `public/logo/quantumtechdigital_logo.jpeg`.

---

## 4. Standard 7-Scene Reel Blueprint (`35.0 s`)

| Scene | Duration | Theme | Role |
|---|---|---|---|
| **S1 Hook** | `147 f` (~4.9 s) | Dark Navy | Bold question/hook + red marker contrast + 3D hero visual emerging from bottom + 2 floating pill popups |
| **S2 Problem / Chaos** | `192 f` (~6.4 s) | Dark Navy | Tangled sky-blue chaos scribble + 3 stacked/tilted cards slamming in + 3 white pill popups |
| **S3 Pain Moment** | `162 f` (~5.4 s) | Dark Navy | 3D stressed character + chat bubble popup + animated counter pill + clock/alert popup (red radial glow) |
| **S4 Solution Dashboard** | `177 f` (~5.9 s) | Light Sky-White | QuantumTech Digital sidebar dashboard mockup + live count-up KPIs + weekly bar chart (sky-blue peak bar) + 3 floating pills |
| **S5 Hero Feature Demo** | `192 f` (~6.4 s) | Light Sky-White | Interactive demo (e.g., typewriter search bar + pulsing sky-blue ring + spring-open profile/result card + speed badge) |
| **S6 Benefits Trio** | `117 f` (~3.9 s) | Dark Navy | 3 stacked high-contrast cards (2 white + 1 highlighted Electric Sky Blue `#38bdf8`) + short tagline above `y = 1220` |
| **S7 CTA Closer** | `135 f` (~4.5 s) | Light Sky-White | Real logo pill (`QuantumTech Digital`) + stacked headline + pulsing sky-blue CTA button + animated comment input + smiling 3D hero duo anchored in bottom half |

Transitions: `12 frames` (`0.4 s`) alternating `slide({ direction: "from-right" })`, `fade()`, and `slide({ direction: "from-bottom" })`.
Overlap math: `sum(sceneDurations) - 6 * 12 = 1050 frames = 35.0 s`.

---

## 5. Audio & Sound Effects Library (`public/audio/`)

All SFX are imported from `ws-truetym/remotion-video/public/audio/` and wired with `<Audio>` from `@remotion/media` in `src/SchoolReel.tsx`.

| File | Use | Typical Volume |
|---|---|---|
| `bg-music.wav` | Full-length background bed (52 s source), faded in over 30 f and out over 60 f so future voiceovers sit cleanly above it | `0.14` |
| `whoosh.wav` | Major scene slides & dark→light reveals | `0.34–0.40` |
| `whip.wav` | Fast sharp scene cuts | `0.28–0.30` |
| `ding.wav` | Dashboard reveal, profile card open, CTA chime | `0.28–0.32` |
| `ping.wav` | Floating popup pills & notification bubbles | `0.22–0.30` |
| `switch.wav` | Dashboard chips, detail tiles, benefit card snaps | `0.24–0.28` |
| `ob-paper-thud.wav` | Physical register/document slams | `0.48` |
| `page-turn.wav` | Flipping pages / calendar transitions | `0.36–0.38` |
| `clock-tick.wav` | Waiting / wasted time beat | `0.24` |
| `fd-error-beep.wav` | Subtle error/delay cue | `0.18` |
| `fd-keyboard-clatter.wav` | Typewriter search & comment typing | `0.24` |
| `click.wav` | Button tap / Send click | `0.42` |
| `oe-button-thunk.wav` | Highlight card punch & primary CTA pop | `0.42–0.44` |

> **Tip when adding a voiceover later:** Add `<Audio src={staticFile("audio/vo.mp3")} volume={1} />` at frame `0`, lower `bg-music.wav` to `0.08–0.10`, and adjust scene durations in `src/design.ts` to match each sentence's timestamps.

---

## 6. 3D Illustration Style Prompt Template

Always keep **NO text, NO letters, NO numbers, NO watermarks, NO green tints**, and match the exact solid studio background so `maskImage` edge-feathering blends invisibly:

- **Dark Navy Scene Hero:**
  `Pixar-style 3D rendered illustration... [subject with cobalt/royal/sky-blue accents]... SOLID deep dark midnight navy blue (#08173d) seamless studio background with soft vignette. NO green tints, NO text, NO letters, NO numbers, NO watermarks. Portrait 3:4 framing.`
- **Light Sky-White CTA Hero:**
  `Pixar-style 3D waist-up portrait... [friendly Indian professionals in white, sky-blue & deep navy attire]... SOLID very light soft ice-sky blue white (#eef7ff) seamless studio background. NO green anywhere, NO text, NO letters, NO logos, NO watermarks. Portrait 3:4 framing.`
- **Avatar Headshot:**
  `Pixar-style 3D shoulders-up square portrait... [uniform/attire in dark navy blue & white with sky-blue accent]... clean solid pale sky-blue (#dff1ff) background. NO green, NO text, NO watermarks. 1:1 framing.`

---

## 7. Lint, Verify & Render Commands

```bash
# Type-check & ESLint
npm run lint

# Render full 9:16 MP4 (use chrome-for-testing + angle GL on macOS ARM64)
npx remotion render SchoolReel out/school-register-vs-software-reel.mp4 \
  --chrome-mode=chrome-for-testing --gl=angle --concurrency=2

# Quick single-frame visual check
npx remotion still SchoolReel out/check.png --frame=575 \
  --chrome-mode=chrome-for-testing --gl=angle
```

> **Note:** On macOS ARM64 with Remotion `4.0.551`, default `chrome-headless-shell` fails with `icudtl.dat not found in bundle` and missing `--gl=angle` can cause tiled PNG capture corruption. Always include `--chrome-mode=chrome-for-testing --gl=angle`.

---

## 8. Quick Checklist for Creating the Next Reel

1. Duplicate scene files under `src/scenes/` (or update text/props directly).
2. Confirm **every text element, pill, button, label, and input ends above `y = 1320 px`** (never enter the bottom 30%).
3. Keep `BrandLogo` pointing to `public/logo/quantumtechdigital_logo.jpeg`.
4. Generate any new 3D scenes with `#08173d` (dark) or `#eef7ff` (light) seamless backgrounds — no green!
5. Re-time SFX cues in `src/SchoolReel.tsx` to match each scene's global start frame.
6. Run `npm run lint`, extract verification frames from the final MP4, and inspect visually before shipping.
