import React from "react";
import { Audio } from "@remotion/media";
import { loadFont as loadPlusJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadDevanagari } from "@remotion/google-fonts/NotoSansDevanagari";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { AbsoluteFill, interpolate, staticFile } from "remotion";
import { TRANSITION_FRAMES } from "../../design";
import { ThemeProvider, type ThemeVariantId } from "../../theme";
import { PharmacyCaptions } from "../shared/PharmacyCaptions";
import { PH2_CAPTION_PAGES } from "./captions";
import {
  PH2_SCENE_DURATIONS,
  PH2_SCENE_MODES,
  PH2_SCENE_STARTS,
  PH2_TOTAL_FRAMES,
  PH2_VOICEOVER_FRAMES,
} from "./config";
import {
  PH2Scene1Hook,
  PH2Scene2Panic,
  PH2Scene3Solution,
  PH2Scene4MobileScan,
  PH2Scene5Standee,
  PH2Scene6CTA,
} from "./scenes";

loadPlusJakarta("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] });
loadDevanagari("normal", { weights: ["600", "700", "800"], subsets: ["devanagari"] });

export type PharmacyPH2Props = {
  readonly themeVariant?: ThemeVariantId;
};

/**
 * QuantumTech Digital — Pharmacy PH2 Reel (PharmaEmerald theme)
 * Script 2: "Drug Inspector Surprise Inspection Panic"
 * Combines 3D medical assets, desktop screenshots & a realistic flagship PhoneFrame.
 * Synced to `public/audio/medical-shop/pharmacy/ph2.mp3` (46.60s = 1398f), total 1416f (47.20s).
 */
export const PharmacyPH2: React.FC<PharmacyPH2Props> = ({
  themeVariant = "pharmaEmerald",
}) => {
  const S = PH2_SCENE_STARTS;

  return (
    <ThemeProvider variant={themeVariant}>
      <AbsoluteFill>
        {/* Voiceover */}
        <Audio
          name="Voiceover (ph2.mp3)"
          src={staticFile("audio/medical-shop/pharmacy/ph2.mp3")}
          durationInFrames={PH2_VOICEOVER_FRAMES}
          volume={1}
        />

        {/* Ducked Background Music */}
        <Audio
          name="Background music"
          src={staticFile("audio/bg-music.wav")}
          durationInFrames={PH2_TOTAL_FRAMES}
          volume={(f) =>
            interpolate(
              f,
              [0, 30, 620, 650, PH2_TOTAL_FRAMES - 48, PH2_TOTAL_FRAMES],
              [0, 0.045, 0.05, 0.085, 0.085, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            )
          }
        />

        {/* Scene transition SFX */}
        <Audio name="S1->S2 whoosh" src={staticFile("audio/whoosh.wav")} from={S.panic} durationInFrames={22} volume={0.24} />
        <Audio name="S2->S3 reveal whoosh" src={staticFile("audio/whoosh.wav")} from={S.solution} durationInFrames={22} volume={0.26} />
        <Audio name="S3->S4 whip" src={staticFile("audio/whip.wav")} from={S.mobileScan} durationInFrames={18} volume={0.20} />
        <Audio name="S4->S5 whoosh" src={staticFile("audio/whoosh.wav")} from={S.standee} durationInFrames={20} volume={0.22} />
        <Audio name="S5->S6 whoosh" src={staticFile("audio/whoosh.wav")} from={S.cta} durationInFrames={22} volume={0.24} />

        {/* S1: Quote bubble alert */}
        <Audio name="S1 Urgency chip" src={staticFile("audio/ping.wav")} from={48} durationInFrames={16} volume={0.14} />
        <Audio name="S1 Inspector quote" src={staticFile("audio/oe-button-thunk.wav")} from={142} durationInFrames={16} volume={0.28} />

        {/* S2: Failure stack + 7-Day Notice stamp */}
        <Audio name="S2 Fail 1" src={staticFile("audio/fd-error-beep.wav")} from={S.panic + 46} durationInFrames={12} volume={0.14} />
        <Audio name="S2 Fail 2" src={staticFile("audio/fd-error-beep.wav")} from={S.panic + 94} durationInFrames={12} volume={0.14} />
        <Audio name="S2 Fail 3" src={staticFile("audio/fd-error-beep.wav")} from={S.panic + 132} durationInFrames={12} volume={0.14} />
        <Audio name="S2 Notice stamp thud" src={staticFile("audio/ob-paper-thud.wav")} from={S.panic + 178} durationInFrames={16} volume={0.44} />

        {/* S3: Ready portal chime */}
        <Audio name="S3 Portal chime" src={staticFile("audio/ding.wav")} from={S.solution + 18} durationInFrames={26} volume={0.24} />
        <Audio name="S3 Dual pill" src={staticFile("audio/ping.wav")} from={S.solution + 36} durationInFrames={16} volume={0.16} />

        {/* S4: Mobile scan swaps */}
        <Audio name="S4 Scan chime" src={staticFile("audio/ping.wav")} from={S.mobileScan + 12} durationInFrames={16} volume={0.16} />
        <Audio name="S4 License swap" src={staticFile("audio/switch.wav")} from={S.mobileScan + 52} durationInFrames={14} volume={0.20} />
        <Audio name="S4 Pharmacist swap" src={staticFile("audio/switch.wav")} from={S.mobileScan + 136} durationInFrames={14} volume={0.20} />
        <Audio name="S4 Stock swap" src={staticFile("audio/switch.wav")} from={S.mobileScan + 204} durationInFrames={14} volume={0.20} />

        {/* S5: Standee */}
        <Audio name="S5 Print swap" src={staticFile("audio/switch.wav")} from={S.standee + 72} durationInFrames={14} volume={0.18} />
        <Audio name="S5 Safe badge" src={staticFile("audio/ping.wav")} from={S.standee + 64} durationInFrames={16} volume={0.16} />

        {/* S6: CTA */}
        <Audio name="S6 CTA pop" src={staticFile("audio/oe-button-thunk.wav")} from={S.cta + 46} durationInFrames={16} volume={0.26} />
        <Audio name="S6 Comment typing" src={staticFile("audio/fd-keyboard-clatter.wav")} from={S.cta + 104} durationInFrames={34} volume={0.16} />
        <Audio name="S6 Send click" src={staticFile("audio/click.wav")} from={S.cta + 148} durationInFrames={12} volume={0.28} />
        <Audio name="S6 Final chime" src={staticFile("audio/ding.wav")} from={S.cta + 152} durationInFrames={34} volume={0.24} />

        <TransitionSeries>
          <TransitionSeries.Sequence name="S1 Surprise Hook" durationInFrames={PH2_SCENE_DURATIONS.hook}>
            <PH2Scene1Hook />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={slide({ direction: "from-right" })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />
          <TransitionSeries.Sequence name="S2 Inspection Panic" durationInFrames={PH2_SCENE_DURATIONS.panic}>
            <PH2Scene2Panic />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />
          <TransitionSeries.Sequence name="S3 Solution Reveal" durationInFrames={PH2_SCENE_DURATIONS.solution}>
            <PH2Scene3Solution />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={slide({ direction: "from-bottom" })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />
          <TransitionSeries.Sequence name="S4 Mobile QR Scan" durationInFrames={PH2_SCENE_DURATIONS.mobileScan}>
            <PH2Scene4MobileScan />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={slide({ direction: "from-right" })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />
          <TransitionSeries.Sequence name="S5 Matte Standee" durationInFrames={PH2_SCENE_DURATIONS.standee}>
            <PH2Scene5Standee />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />
          <TransitionSeries.Sequence name="S6 Safe CTA" durationInFrames={PH2_SCENE_DURATIONS.cta}>
            <PH2Scene6CTA />
          </TransitionSeries.Sequence>
        </TransitionSeries>

        <PharmacyCaptions pages={PH2_CAPTION_PAGES} sceneModes={PH2_SCENE_MODES} />
      </AbsoluteFill>
    </ThemeProvider>
  );
};
