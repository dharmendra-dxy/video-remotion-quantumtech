# QuantumTech Digital — Registered Blue Theme Reel Guide

Reusable blueprint for producing **9:16 vertical motion-graphics reels (`1080×1920`, `30 fps`, `30–40s`)** in the QuantumTech Digital visual system.

> **Quick usage:** Next time you ask for a video, just mention the registered theme name — **`Blue-500`**, **`skyAiry`**, **`IceCobalt`**, or **`PharmaEmerald`** — and follow that exact preset below.

---

## 1. Registered Themes (Quick Lookup)

| Registered Name | Alias | Variant Key | Composition ID | Mood & Best Use |
|---|---|---|---|---|
| **`Blue-500`** | `v1` | `"blue500"` | `SchoolReel-Blue500` | Vibrant Tailwind `blue-500` SaaS, energetic & bold |
| **`skyAiry`** | `v2` | `"skyAiry"` | `SchoolReel-SkyAiry` | Airy all-light sky blue & white, clean Apple/EdTech feel |
| **`IceCobalt`** | `v3` | `"iceCobalt"` | `SchoolReel-IceCobalt` | Editorial ice-blue wash + royal cobalt, sharp & authoritative |
| **`PharmaEmerald`** | `v4` | `"pharmaEmerald"` | `PharmacyPH1-Emerald` | Light-to-dark green + yellow + white + black; built for pharmacy, healthcare & UP FSDA compliance reels |

All four themes are registered in code inside `src/theme.tsx` via `THEME_REGISTRY` and `resolveThemeVariant(name)`.

### Exact Palette Specifications

#### `Blue-500` (`v1` — `themeVariant: "blue500"`)
- **Primary/Hero scenes (`S1`, `S2`, `S3`, `S6`):**
  - Background: `radial-gradient(ellipse 100% 80% at gx gy, #60a5fa 0%, #3b82f6 52%, #2563eb 100%)`
  - Ambient glow: `rgba(255, 255, 255, 0.28)` · Dot grid: `rgba(255, 255, 255, 0.20)` · Waves: `rgba(255, 255, 255, 0.14)`
  - Headline text: `#ffffff` · Subtext: `rgba(239, 246, 255, 0.92)` · Accent: `#e0f2fe` · Underline/Thread: `#ffffff` / `#e0f2fe`
  - Marker highlight: bg `#ffffff`, text `#1d4ed8`
  - Top badge: bg `rgba(255,255,255,0.20)`, border `rgba(255,255,255,0.48)`, text/dot `#ffffff`
  - Highlighted benefit card (`S6`): bg `#0f172a` (`slate-900`), text `#ffffff`, icon bg `#3b82f6`, icon `#ffffff`
  - **3D hero image framing:** **Framed rounded card** (`borderRadius: 44`, `3px solid rgba(255,255,255,0.45)`, shadow) so `#e0f2fe` light-blue 3D renders pop crisply on `blue-500`.
- **Light scenes (`S4`, `S5`, `S7`):**
  - Background: `radial-gradient(ellipse 100% 70% at gx gy, #dbeafe 0%, #eff6ff 55%, #ffffff 100%)`
  - Text: `#0f172a` · Subtext: `#475569` · Accent: `#2563eb` · Underline/Thread: `#3b82f6`
  - Sidebar & logo pill: `#1e3a8a` (`blue-900`) · Active nav item: `#3b82f6` (white text) · Peak chart bar: `#38bdf8` · Default bars: `#1e40af`
  - CTA pill button: bg `#3b82f6`, text `#ffffff` · Brand accent word: `#7dd3fc`
  - Reference output: `out/reel-v1-blue500-vibrant.mp4`

#### `skyAiry` (`v2` — `themeVariant: "skyAiry"`)
- **Primary/Hero scenes (`S1`, `S2`, `S3`, `S6`):**
  - Background: `radial-gradient(ellipse 100% 80% at gx gy, #f0f9ff 0%, #e0f2fe 48%, #bae6fd 100%)`
  - Ambient glow: `rgba(14, 165, 233, 0.24)` · Dot grid: `rgba(2, 132, 199, 0.14)` · Waves: `rgba(2, 132, 199, 0.10)`
  - Headline text: `#0f172a` · Subtext: `#334155` · Accent: `#0284c7` · Underline/Thread: `#0ea5e9`
  - Marker highlight: bg `#0ea5e9`, text `#ffffff`
  - Top badge: bg `rgba(255,255,255,0.82)`, border `#7dd3fc`, text `#0369a1`, dot `#0ea5e9`
  - Highlighted benefit card (`S6`): bg `#0f172a` (`slate-900`), text `#ffffff`, icon bg `#38bdf8`, icon `#0f172a`
  - **3D hero image framing:** **Seamless feathered edge** (`maskImage` `transparent 0% -> black 10% -> black 96% -> transparent 100%`) directly onto the `#e0f2fe` canvas.
- **Light scenes (`S4`, `S5`, `S7`):**
  - Background: `radial-gradient(ellipse 100% 70% at gx gy, #e0f2fe 0%, #f0f9ff 58%, #ffffff 100%)`
  - Text: `#0f172a` · Subtext: `#475569` · Accent: `#0284c7` · Underline: `#38bdf8` · Thread: `#0ea5e9`
  - Sidebar & logo pill: `#0f172a` (`slate-900`) · Active nav item: `#38bdf8` (dark `#0f172a` text) · Peak chart bar: `#38bdf8` · Default bars: `#0369a1`
  - CTA pill button: bg `#0ea5e9`, text `#ffffff` · Brand accent word: `#38bdf8`
  - Reference output: `out/reel-v2-sky-airy.mp4`

#### `IceCobalt` (`v3` — `themeVariant: "iceCobalt"`)
- **Primary/Hero scenes (`S1`, `S2`, `S3`, `S6`):**
  - Background: `linear-gradient(155deg, #eff6ff 0%, #dbeafe 42%, #bfdbfe 100%)`
  - Ambient glow: `rgba(59, 130, 246, 0.22)` · Dot grid: `rgba(30, 64, 175, 0.12)` · Waves: `rgba(30, 64, 175, 0.08)`
  - Headline text: `#1e293b` · Subtext: `#334155` · Accent: `#1d4ed8` · Underline: `#3b82f6` · Thread: `#2563eb`
  - Marker highlight: bg `#1d4ed8`, text `#ffffff`
  - Top badge: bg `#1e3a8a`, border `#3b82f6`, text `#ffffff`, dot `#60a5fa`
  - Highlighted benefit card (`S6`): bg `#2563eb` (cobalt), text `#ffffff`, icon bg `#ffffff`, icon `#1d4ed8`
  - **3D hero image framing:** **Seamless feathered edge** directly onto the soft blue wash.
- **Light scenes (`S4`, `S5`, `S7`):**
  - Background: `radial-gradient(ellipse 95% 65% at gx gy, #eff6ff 0%, #f8fbff 50%, #ffffff 100%)`
  - Text: `#0f172a` · Subtext: `#475569` · Accent: `#1d4ed8` · Underline/Thread: `#2563eb`
  - Sidebar & logo pill: `#1e293b` (`slate-800`) · Active nav item: `#3b82f6` (white text) · Peak chart bar: `#3b82f6` · Default bars: `#334155`
  - CTA pill button: bg `#1d4ed8`, text `#ffffff` · Brand accent word: `#60a5fa`
  - Reference output: `out/reel-v3-ice-cobalt.mp4`

#### `PharmaEmerald` (`v4` — `themeVariant: "pharmaEmerald"`) *(Pharmacy & Healthcare)*
- **Primary/Hero scenes (dark-emerald gradient):**
  - Background: `radial-gradient(ellipse 100% 80% at gx gy, #16a34a 0%, #0d7a46 48%, #053e25 100%)` *(light green center fading into deep dark green)*
  - Ambient glow: `rgba(250, 204, 21, 0.24)` *(warm yellow bloom)* · Dot grid: `rgba(255, 255, 255, 0.16)` · Waves: `rgba(255, 255, 255, 0.11)`
  - Headline text: `#ffffff` · Subtext: `rgba(236, 253, 245, 0.92)` · Accent / Underline: `#facc15` (**yellow**) · Thread: `#fde047`
  - Marker highlight: bg `#facc15` (yellow), text `#0a0f0d` (black)
  - Top badge: bg `rgba(10, 15, 13, 0.62)` (black translucent), border `rgba(250, 204, 21, 0.72)`, text `#ffffff`, dot `#facc15`
  - Highlighted card: bg `#0a0f0d` (black), text `#ffffff`, icon bg `#facc15` (yellow), icon `#0a0f0d` (black)
  - Stamp pill: bg `rgba(10, 15, 13, 0.92)`, border `rgba(250, 204, 21, 0.70)`, text `#ffffff`, accent `#facc15`
  - **Screenshot / visual framing:** **Framed rounded browser/device card** (`borderRadius: 28–36`, crisp white or dark `#0a0f0d` bezel with subtle yellow rim highlight) so light pharmacy website screenshots pop sharply off the green canvas.
- **Light scenes (white + soft mint-green wash):**
  - Background: `radial-gradient(ellipse 100% 70% at gx gy, #dcfce7 0%, #f4fbf7 52%, #ffffff 100%)`
  - Ambient glow: `rgba(22, 163, 74, 0.18)` · Dot grid: `rgba(8, 116, 67, 0.11)` · Waves: `rgba(8, 116, 67, 0.08)`
  - Headline text: `#0a0f0d` (black) · Subtext: `#334155` · Accent: `#087443` *(matches `open-pharmacy` brand emerald)* · Underline: `#16a34a` · Thread: `#087443`
  - Marker highlight: bg `#facc15`, text `#0a0f0d`
  - Top badge: bg `#0a0f0d` (black), border `#087443`, text `#ffffff`, dot `#facc15` (yellow)
  - Sidebar & logo pill: `#052e1b` / `#0a0f0d` · Active nav item: `#facc15` (black text `#0a0f0d`) · Peak chart bar: `#facc15` · Default bars: `#087443`
  - CTA pill button: bg `#facc15`, text `#0a0f0d` · Brand accent word: `#facc15`
  - Reference output: `out/PharmacyPH1-Emerald.mp4`

### Prompt Template for Future Videos
> *"Create a 9:16 QuantumTech Digital reel using the **`[Blue-500 | skyAiry | IceCobalt | PharmaEmerald]`** theme following `docs/BLUE_THEME_REEL_GUIDE.md`. Script: [paste script]. Keep bottom 30% text-free."*

---

## 2. Core Specs & Hard Safe-Zone Rules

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

### Shared Semantic Accent Colors (`src/design.ts`)
- Alert Red: `#dc3545` / chip bg `#fde8ea`
- Warning Amber: `#d97706` / chip bg `#fff4d6`
- Royal Chip: `#1d4ed8` / chip bg `#e8eeff`
- Ice Sky Chip: `#0284c7` / chip bg `#e0f2fe`

---

## 3. Signature Reusable Components (`src/components/`)

1. **`Backdrop.tsx`** — Theme-aware `theme="dark" | "light"` canvas (hero vs light scenes) with dot-grid matrix, drifting wave contour lines, and pulsing radial **background highlight** bloom.
2. **`LimeThread.tsx`** — Glowing animated SVG bezier ribbon line (`color={palette.heroThread}` or `palette.lightThread`) with optional pulsing leading node (`dotEnd`).
3. **`Popups.tsx`**:
   - `<PillPopup />` — Tilted floating white (or dark brand-pill) popup with circular icon badge, bold title, optional subtext, spring pop-in, and subtle hover float.
   - `<WavyUnderline />` — Hand-drawn animated SVG underline sweeping left-to-right under highlighted headline words.
   - `<MarkerHighlight />` — Animated solid highlight sweep behind a key word.
   - `<TopBadge />` — Small rounded scene-label pill with indicator dot.
4. **`Icons.tsx`** — Crisp Lucide-style stroke icons + `<BrandLogo />` displaying `public/logo/quantumtechdigital_logo.jpeg`.

---

## 4. Standard 7-Scene Reel Blueprint (`35.0 s`)

| Scene | Duration | Role |
|---|---|---|
| **S1 Hook** | `147 f` (~4.9 s) | Bold hook + red marker contrast + 3D hero visual + 2 floating pill popups + stamp pill above `y = 1230` |
| **S2 Problem / Chaos** | `192 f` (~6.4 s) | Tangled scribble loop + 3 stacked/tilted cards slamming in + 3 white pill popups above `y = 1275` |
| **S3 Pain Moment** | `162 f` (~5.4 s) | 3D stressed character + chat bubble popup + animated counter pill + clock/alert popup above `y = 1250` |
| **S4 Solution Dashboard** | `177 f` (~5.9 s) | QuantumTech Digital sidebar dashboard mockup + live count-up KPIs + weekly bar chart + 3 floating pills above `y = 1275` |
| **S5 Hero Feature Demo** | `192 f` (~6.4 s) | Typewriter search bar + pulsing ring + spring-open profile/result card + speed badge above `y = 1265` |
| **S6 Benefits Trio** | `117 f` (~3.9 s) | 3 stacked cards (2 white + 1 theme-highlighted) + short tagline above `y = 1210` |
| **S7 CTA Closer** | `135 f` (~4.5 s) | Real logo pill (`QuantumTech Digital`) + headline + pulsing CTA button + animated comment input + smiling 3D hero duo anchored in bottom half |

Transitions: `12 frames` (`0.4 s`) alternating `slide({ direction: "from-right" })`, `fade()`, and `slide({ direction: "from-bottom" })`.
Overlap math: `sum(sceneDurations) - 6 * 12 = 1050 frames = 35.0 s`.

---

## 5. Audio & Sound Effects Library (`public/audio/`)

All SFX are imported from `ws-truetym/remotion-video/public/audio/` and wired with `<Audio>` from `@remotion/media` in `src/SchoolReel.tsx`.

| File | Use | Typical Volume |
|---|---|---|
| `bg-music.wav` | Full-length background bed (52 s source), faded in over 30 f and out over 60 f | `0.14` |
| `whoosh.wav` | Major scene slides & transitions | `0.34–0.40` |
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

> **When adding a voiceover later:** Add `<Audio src={staticFile("audio/vo.mp3")} volume={1} />` at frame `0`, lower `bg-music.wav` to `0.08–0.10`, and adjust scene durations in `src/design.ts` to match each sentence's timestamps.

---

## 6. 3D Illustration Style Prompt Template

Always specify **NO text, NO letters, NO numbers, NO watermarks, NO green tints**, and use light sky-blue `#e0f2fe` / `#eef7ff` seamless studio backgrounds so assets work cleanly across **all 3 registered themes** (`Blue-500`, `skyAiry`, `IceCobalt`):

- **Hero Scene Object / Character:**
  `Pixar-style 3D rendered illustration... [subject with royal blue-500 (#3b82f6) accents]... Bright, clean daylight studio lighting. SOLID soft bright light sky-blue (#e0f2fe) seamless studio background — airy, clean, light, NO dark navy, NO green tints, NO text, NO letters, NO numbers, NO watermarks. Portrait 3:4 framing.`
- **CTA Hero Duo:**
  `Pixar-style 3D waist-up portrait... [friendly Indian professionals in white, sky-blue & deep navy attire]... SOLID very light soft ice-sky blue white (#eef7ff) seamless studio background. NO green anywhere, NO text, NO letters, NO logos, NO watermarks. Portrait 3:4 framing.`
- **Avatar Headshot:**
  `Pixar-style 3D shoulders-up square portrait... [attire in dark navy blue & white with sky-blue accent]... clean solid pale sky-blue (#dff1ff) background. NO green, NO text, NO watermarks. 1:1 framing.`

---

## 7. Lint, Verify & Render Commands

```bash
# Type-check & ESLint
npm run lint

# Render by registered theme name:
# Blue-500 (v1)
npx remotion render SchoolReel-Blue500 out/reel-v1-blue500-vibrant.mp4 \
  --chrome-mode=chrome-for-testing --gl=angle --concurrency=2

# skyAiry (v2)
npx remotion render SchoolReel-SkyAiry out/reel-v2-sky-airy.mp4 \
  --chrome-mode=chrome-for-testing --gl=angle --concurrency=2

# IceCobalt (v3)
npx remotion render SchoolReel-IceCobalt out/reel-v3-ice-cobalt.mp4 \
  --chrome-mode=chrome-for-testing --gl=angle --concurrency=2

# PharmaEmerald (v4 — Pharmacy Script 1)
npx remotion render PharmacyPH1-Emerald out/PharmacyPH1-Emerald.mp4 \
  --chrome-mode=chrome-for-testing --gl=angle --concurrency=2

# Quick single-frame visual check
npx remotion still SchoolReel-Blue500 out/check.png --frame=95 \
  --chrome-mode=chrome-for-testing --gl=angle
```

> **Note:** On macOS ARM64 with Remotion `4.0.551`, default `chrome-headless-shell` crashes (`icudtl.dat not found in bundle`) and omitting `--gl=angle` can cause tiled PNG capture corruption. Always include `--chrome-mode=chrome-for-testing --gl=angle`.

---

## 8. Quick Checklist for Creating a New Video

1. Pick the registered theme: **`Blue-500`**, **`skyAiry`**, **`IceCobalt`**, or **`PharmaEmerald`** (use `resolveThemeVariant(name)` in code).
2. Update or duplicate scenes under `src/scenes/`.
3. Confirm **every text element, pill, button, label, and input ends above `y = 1320 px`** (bottom 30% strictly text-free).
4. Keep `BrandLogo` pointing to `public/logo/quantumtechdigital_logo.jpeg`.
5. Use `#e0f2fe` / `#eef7ff` seamless backgrounds for any new 3D renders so they work cleanly across all 3 themes.
6. Re-time SFX cues in `src/SchoolReel.tsx` to match each scene's global start frame.
7. Run `npm run lint`, render with `--chrome-mode=chrome-for-testing --gl=angle`, and visually inspect extracted frames from the final MP4.
