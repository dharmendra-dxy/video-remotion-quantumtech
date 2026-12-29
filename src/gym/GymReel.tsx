import React from "react";
import { Audio } from "@remotion/media";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { AbsoluteFill, interpolate, staticFile } from "remotion";
import { ThemeProvider, type ThemeVariantId } from "../theme";
import {
  GYM_SCENE_DURATIONS,
  GYM_SCENE_STARTS,
  GYM_TOTAL_FRAMES,
  GYM_TRANSITION_FRAMES,
  GYM_VOICEOVER_FRAMES,
} from "./config";
import { GymScene1Hook } from "./scenes/GymScene1Hook";
import { GymScene2PhoneSearch } from "./scenes/GymScene2PhoneSearch";
import { GymScene3LostLead } from "./scenes/GymScene3LostLead";
import { GymScene4WebsiteDemo } from "./scenes/GymScene4WebsiteDemo";
import { GymScene5Pricing } from "./scenes/GymScene5Pricing";
import { GymScene6DemoFirst } from "./scenes/GymScene6DemoFirst";
import { GymScene7CTA } from "./scenes/GymScene7CTA";

loadFont("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

export type GymReelProps = {
  readonly themeVariant?: ThemeVariantId;
};

/**
 * QuantumTech Digital — GYM Website Reel
 * Synced precisely to `public/audio/gym/g1.mp3` (23.56s = 707 frames)
 * Composition duration: 762 frames = 25.40s @ 30fps (1.84s clean CTA tail)
 * Primary Theme: skyAiry (v2)
 */
export const GymReel: React.FC<GymReelProps> = ({ themeVariant = "skyAiry" }) => {
  const S = GYM_SCENE_STARTS;

  return (
    <ThemeProvider variant={themeVariant}>
      <AbsoluteFill>
        {/* Primary Voiceover (g1.mp3: 23.562s = 707 frames) */}
        <Audio
          name="Voiceover (gym/g1.mp3)"
          src={staticFile("audio/gym/g1.mp3")}
          durationInFrames={GYM_VOICEOVER_FRAMES}
          volume={1}
        />

        {/* Ducked background music bed so narration stays crisp */}
        <Audio
          name="Background music"
          src={staticFile("audio/bg-music.wav")}
          durationInFrames={GYM_TOTAL_FRAMES}
          volume={(f) =>
            interpolate(
              f,
              [0, 18, GYM_TOTAL_FRAMES - 44, GYM_TOTAL_FRAMES],
              [0, 0.07, 0.07, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            )
          }
        />

        {/* Subtle scene transition SFX synced to pause-cut frames */}
        <Audio name="S1->S2 whoosh" src={staticFile("audio/whoosh.wav")} from={S.phoneSearch} durationInFrames={20} volume={0.22} />
        <Audio name="S2->S3 whip" src={staticFile("audio/whip.wav")} from={S.lostLead} durationInFrames={18} volume={0.18} />
        <Audio name="S3->S4 whoosh" src={staticFile("audio/whoosh.wav")} from={S.websiteDemo} durationInFrames={22} volume={0.24} />
        <Audio name="S4->S5 whip" src={staticFile("audio/whip.wav")} from={S.pricing} durationInFrames={18} volume={0.18} />
        <Audio name="S5->S6 whoosh" src={staticFile("audio/whoosh.wav")} from={S.demoFirst} durationInFrames={18} volume={0.20} />
        <Audio name="S6->S7 whoosh" src={staticFile("audio/whoosh.wav")} from={S.cta} durationInFrames={20} volume={0.22} />

        {/* S1 Hook cues (0..63) */}
        <Audio name="S1 From ₹4999 badge" src={staticFile("audio/ping.wav")} from={S.hook + 8} durationInFrames={16} volume={0.14} />
        <Audio name="S1 kahan hai marker" src={staticFile("audio/ob-paper-thud.wav")} from={S.hook + 14} durationInFrames={12} volume={0.20} />
        <Audio name="S1 Missing popup" src={staticFile("audio/ping.wav")} from={S.hook + 24} durationInFrames={16} volume={0.15} />
        <Audio name="S1 Not found chip" src={staticFile("audio/fd-error-beep.wav")} from={S.hook + 44} durationInFrames={14} volume={0.12} />

        {/* S2 Phone Search cues (63..223) */}
        <Audio name="S2 Typing gym near me" src={staticFile("audio/fd-keyboard-clatter.wav")} from={S.phoneSearch + 14} durationInFrames={34} volume={0.14} />
        <Audio name="S2 Map results pop" src={staticFile("audio/ding.wav")} from={S.phoneSearch + 50} durationInFrames={24} volume={0.16} />
        <Audio name="S2 Photos popup" src={staticFile("audio/ping.wav")} from={S.phoneSearch + 76} durationInFrames={16} volume={0.16} />
        <Audio name="S2 Timing popup" src={staticFile("audio/ping.wav")} from={S.phoneSearch + 95} durationInFrames={16} volume={0.16} />
        <Audio name="S2 Fees popup" src={staticFile("audio/ping.wav")} from={S.phoneSearch + 115} durationInFrames={16} volume={0.16} />

        {/* S3 Lost Customer cues (223..336) */}
        <Audio name="S3 Agle gym marker" src={staticFile("audio/ob-paper-thud.wav")} from={S.lostLead + 44} durationInFrames={12} volume={0.20} />
        <Audio name="S3 Skip path whoosh" src={staticFile("audio/whoosh.wav")} from={S.lostLead + 48} durationInFrames={20} volume={0.16} />
        <Audio name="S3 Member lost alert" src={staticFile("audio/fd-error-beep.wav")} from={S.lostLead + 68} durationInFrames={14} volume={0.12} />

        {/* S4 Website Demo cues (336..506) */}
        <Audio name="S4 Website reveal chime" src={staticFile("audio/ding.wav")} from={S.websiteDemo + 6} durationInFrames={28} volume={0.18} />
        <Audio name="S4 Naam chip" src={staticFile("audio/switch.wav")} from={S.websiteDemo + 76} durationInFrames={14} volume={0.16} />
        <Audio name="S4 Photos chip" src={staticFile("audio/switch.wav")} from={S.websiteDemo + 98} durationInFrames={14} volume={0.16} />
        <Audio name="S4 Plans chip" src={staticFile("audio/switch.wav")} from={S.websiteDemo + 122} durationInFrames={14} volume={0.16} />
        <Audio name="S4 Popular plan punch" src={staticFile("audio/oe-button-thunk.wav")} from={S.websiteDemo + 128} durationInFrames={16} volume={0.20} />

        {/* S5 Pricing cues (506..614) */}
        <Audio name="S5 Price reveal chime" src={staticFile("audio/ding.wav")} from={S.pricing + 44} durationInFrames={28} volume={0.20} />
        <Audio name="S5 Bento 1" src={staticFile("audio/switch.wav")} from={S.pricing + 46} durationInFrames={14} volume={0.14} />
        <Audio name="S5 Bento 4 punch" src={staticFile("audio/oe-button-thunk.wav")} from={S.pricing + 74} durationInFrames={16} volume={0.22} />

        {/* S6 Demo First cues (614..658) */}
        <Audio name="S6 Step 1" src={staticFile("audio/switch.wav")} from={S.demoFirst + 8} durationInFrames={14} volume={0.14} />
        <Audio name="S6 Step 2" src={staticFile("audio/switch.wav")} from={S.demoFirst + 16} durationInFrames={14} volume={0.14} />
        <Audio name="S6 Step 3 punch" src={staticFile("audio/oe-button-thunk.wav")} from={S.demoFirst + 24} durationInFrames={16} volume={0.20} />

        {/* S7 CTA cues (658..762) */}
        <Audio name="S7 CTA button pop" src={staticFile("audio/oe-button-thunk.wav")} from={S.cta + 14} durationInFrames={16} volume={0.22} />
        <Audio name="S7 Typing GYM" src={staticFile("audio/fd-keyboard-clatter.wav")} from={S.cta + 28} durationInFrames={20} volume={0.14} />
        <Audio name="S7 Send click" src={staticFile("audio/click.wav")} from={S.cta + 52} durationInFrames={14} volume={0.26} />
        <Audio name="S7 Final chime" src={staticFile("audio/ding.wav")} from={S.cta + 58} durationInFrames={32} volume={0.20} />

        <TransitionSeries>
          <TransitionSeries.Sequence name="S1 Hook" durationInFrames={GYM_SCENE_DURATIONS.hook}>
            <GymScene1Hook />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={slide({ direction: "from-right" })}
            timing={linearTiming({ durationInFrames: GYM_TRANSITION_FRAMES })}
          />

          <TransitionSeries.Sequence name="S2 Phone Search" durationInFrames={GYM_SCENE_DURATIONS.phoneSearch}>
            <GymScene2PhoneSearch />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: GYM_TRANSITION_FRAMES })}
          />

          <TransitionSeries.Sequence name="S3 Lost Customer" durationInFrames={GYM_SCENE_DURATIONS.lostLead}>
            <GymScene3LostLead />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={slide({ direction: "from-bottom" })}
            timing={linearTiming({ durationInFrames: GYM_TRANSITION_FRAMES })}
          />

          <TransitionSeries.Sequence name="S4 Gym Website Demo" durationInFrames={GYM_SCENE_DURATIONS.websiteDemo}>
            <GymScene4WebsiteDemo />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={slide({ direction: "from-right" })}
            timing={linearTiming({ durationInFrames: GYM_TRANSITION_FRAMES })}
          />

          <TransitionSeries.Sequence name="S5 Pricing ₹4,999" durationInFrames={GYM_SCENE_DURATIONS.pricing}>
            <GymScene5Pricing />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: GYM_TRANSITION_FRAMES })}
          />

          <TransitionSeries.Sequence name="S6 Demo First" durationInFrames={GYM_SCENE_DURATIONS.demoFirst}>
            <GymScene6DemoFirst />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={slide({ direction: "from-bottom" })}
            timing={linearTiming({ durationInFrames: GYM_TRANSITION_FRAMES })}
          />

          <TransitionSeries.Sequence name="S7 CTA Comment GYM" durationInFrames={GYM_SCENE_DURATIONS.cta}>
            <GymScene7CTA />
          </TransitionSeries.Sequence>
        </TransitionSeries>
      </AbsoluteFill>
    </ThemeProvider>
  );
};
