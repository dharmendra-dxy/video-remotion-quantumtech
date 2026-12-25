import React from "react";
import { Audio } from "@remotion/media";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { AbsoluteFill, interpolate, staticFile } from "remotion";
import { TRANSITION_FRAMES } from "../design";
import { ThemeProvider, type ThemeVariantId } from "../theme";
import { MED_SCENE_DURATIONS, MED_SCENE_STARTS, MED_TOTAL_FRAMES } from "./config";
import { MedScene1Hook } from "./scenes/MedScene1Hook";
import { MedScene2Rule } from "./scenes/MedScene2Rule";
import { MedScene3License } from "./scenes/MedScene3License";
import { MedScene4Pharmacist } from "./scenes/MedScene4Pharmacist";
import { MedScene5Stock } from "./scenes/MedScene5Stock";
import { MedScene6QR } from "./scenes/MedScene6QR";
import { MedScene7HospitalRule } from "./scenes/MedScene7HospitalRule";
import { MedScene8IndiaMap } from "./scenes/MedScene8IndiaMap";
import { MedScene7SharmaJi } from "./scenes/MedScene7SharmaJi";
import { MedScene8Website } from "./scenes/MedScene8Website";
import { MedScene9CounterQR } from "./scenes/MedScene9CounterQR";
import { MedScene10CTA } from "./scenes/MedScene10CTA";

loadFont("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

export type MedicalShopReelProps = {
  readonly themeVariant?: ThemeVariantId;
};

/**
 * UP FSDA Medical Store Website Reel — 12 scenes synced to `ms1.mp3` (96.76s = 2903 frames)
 * Total composition: 2916 frames = 97.20s @ 30fps (0.44s end tail)
 * Registered across all 3 QuantumTech Digital Blue Themes:
 * - MedicalShopReel-Blue500   (themeVariant: "blue500")
 * - MedicalShopReel-SkyAiry   (themeVariant: "skyAiry")
 * - MedicalShopReel-IceCobalt (themeVariant: "iceCobalt")
 */
export const MedicalShopReel: React.FC<MedicalShopReelProps> = ({
  themeVariant = "blue500",
}) => {
  const S = MED_SCENE_STARTS;

  return (
    <ThemeProvider variant={themeVariant}>
      <AbsoluteFill>
        {/* Primary Voiceover (ms1.mp3: 96.76s = 2903 frames) */}
        <Audio
          name="Voiceover (ms1.mp3)"
          src={staticFile("audio/medical-shop/ms1.mp3")}
          durationInFrames={2903}
          volume={1}
        />

        {/* Ducked looped background music bed so narration stays crisp */}
        <Audio
          name="Background music"
          src={staticFile("audio/bg-music.wav")}
          loop
          durationInFrames={MED_TOTAL_FRAMES}
          volume={(f) =>
            interpolate(
              f,
              [0, 24, MED_TOTAL_FRAMES - 60, MED_TOTAL_FRAMES],
              [0, 0.065, 0.065, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            )
          }
        />

        {/* Subtle scene transition SFX synced to cut frames */}
        <Audio name="S1->S2 whoosh" src={staticFile("audio/whoosh.wav")} from={S.rule} durationInFrames={24} volume={0.22} />
        <Audio name="S2->S3 whip" src={staticFile("audio/whip.wav")} from={S.license} durationInFrames={20} volume={0.18} />
        <Audio name="S3->S4 whoosh" src={staticFile("audio/whoosh.wav")} from={S.pharmacist} durationInFrames={24} volume={0.20} />
        <Audio name="S4->S5 whip" src={staticFile("audio/whip.wav")} from={S.stock} durationInFrames={20} volume={0.18} />
        <Audio name="S5->S6 whoosh" src={staticFile("audio/whoosh.wav")} from={S.qr} durationInFrames={24} volume={0.20} />
        <Audio name="S6->S7 whip" src={staticFile("audio/whip.wav")} from={S.hospitalRule} durationInFrames={20} volume={0.18} />
        <Audio name="S7->S8 whoosh" src={staticFile("audio/whoosh.wav")} from={S.indiaMap} durationInFrames={24} volume={0.22} />
        <Audio name="S8->S9 whip" src={staticFile("audio/whip.wav")} from={S.guptaJi} durationInFrames={20} volume={0.18} />
        <Audio name="S9->S10 whoosh" src={staticFile("audio/whoosh.wav")} from={S.website} durationInFrames={24} volume={0.24} />
        <Audio name="S10->S11 whip" src={staticFile("audio/whip.wav")} from={S.counterQr} durationInFrames={20} volume={0.18} />
        <Audio name="S11->S12 whoosh" src={staticFile("audio/whoosh.wav")} from={S.cta} durationInFrames={24} volume={0.22} />

        {/* S1 Hook cues (0..342) */}
        <Audio name="S1 SUSPEND highlight" src={staticFile("audio/ob-paper-thud.wav")} from={S.hook + 68} durationInFrames={14} volume={0.26} />
        <Audio name="S1 Nakli Nahi" src={staticFile("audio/ping.wav")} from={S.hook + 112} durationInFrames={18} volume={0.15} />
        <Audio name="S1 Expired Nahi" src={staticFile("audio/ping.wav")} from={S.hook + 164} durationInFrames={18} volume={0.15} />
        <Audio name="S1 Missing alert" src={staticFile("audio/fd-error-beep.wav")} from={S.hook + 228} durationInFrames={16} volume={0.14} />

        {/* S2 UP Map & Rule cues (342..684) */}
        <Audio name="S2 Lucknow pin ping" src={staticFile("audio/ping.wav")} from={S.rule + 22} durationInFrames={18} volume={0.18} />
        <Audio name="S2 Retail pill" src={staticFile("audio/switch.wav")} from={S.rule + 122} durationInFrames={16} volume={0.16} />
        <Audio name="S2 Hospital pill" src={staticFile("audio/switch.wav")} from={S.rule + 158} durationInFrames={16} volume={0.16} />
        <Audio name="S2 Website needed" src={staticFile("audio/ding.wav")} from={S.rule + 204} durationInFrames={28} volume={0.18} />

        {/* S3 License cues (684..852) */}
        <Audio name="S3 Card ding" src={staticFile("audio/ding.wav")} from={S.license + 14} durationInFrames={28} volume={0.18} />
        <Audio name="S3 License pill" src={staticFile("audio/ping.wav")} from={S.license + 54} durationInFrames={18} volume={0.16} />
        <Audio name="S3 Address pill" src={staticFile("audio/ping.wav")} from={S.license + 116} durationInFrames={18} volume={0.16} />

        {/* S4 Pharmacist cues (852..984) */}
        <Audio name="S4 ID ding" src={staticFile("audio/ding.wav")} from={S.pharmacist + 18} durationInFrames={28} volume={0.18} />
        <Audio name="S4 Reg pill" src={staticFile("audio/ping.wav")} from={S.pharmacist + 42} durationInFrames={18} volume={0.15} />
        <Audio name="S4 Photo pill" src={staticFile("audio/ping.wav")} from={S.pharmacist + 68} durationInFrames={18} volume={0.15} />

        {/* S5 Stock cues (984..1104) */}
        <Audio name="S5 Row 1" src={staticFile("audio/switch.wav")} from={S.stock + 14} durationInFrames={16} volume={0.15} />
        <Audio name="S5 Row 2" src={staticFile("audio/switch.wav")} from={S.stock + 28} durationInFrames={16} volume={0.15} />
        <Audio name="S5 Row 3" src={staticFile("audio/switch.wav")} from={S.stock + 42} durationInFrames={16} volume={0.15} />
        <Audio name="S5 Weekly pill" src={staticFile("audio/ping.wav")} from={S.stock + 58} durationInFrames={18} volume={0.16} />

        {/* S6 QR cues (1104..1260) */}
        <Audio name="S6 QR ding" src={staticFile("audio/ding.wav")} from={S.qr + 18} durationInFrames={28} volume={0.18} />
        <Audio name="S6 Easy pill" src={staticFile("audio/ping.wav")} from={S.qr + 60} durationInFrames={18} volume={0.16} />

        {/* S7 Hospital Pharmacy Rule cues (1260..1530) */}
        <Audio name="S7 Price card" src={staticFile("audio/ding.wav")} from={S.hospitalRule + 16} durationInFrames={28} volume={0.18} />
        <Audio name="S7 Purchase rate" src={staticFile("audio/switch.wav")} from={S.hospitalRule + 132} durationInFrames={16} volume={0.16} />
        <Audio name="S7 Selling rate" src={staticFile("audio/switch.wav")} from={S.hospitalRule + 172} durationInFrames={16} volume={0.16} />
        <Audio name="S7 Transparency pill" src={staticFile("audio/ping.wav")} from={S.hospitalRule + 192} durationInFrames={18} volume={0.16} />

        {/* S8 India Map cues (1530..1710) */}
        <Audio name="S8 UP alert ping" src={staticFile("audio/ping.wav")} from={S.indiaMap + 36} durationInFrames={18} volume={0.18} />
        <Audio name="S8 Ripple chime" src={staticFile("audio/ding.wav")} from={S.indiaMap + 88} durationInFrames={30} volume={0.20} />

        {/* S9 Gupta Ji tension cues (1710..1854) */}
        <Audio name="S9 Thought bubble" src={staticFile("audio/ping.wav")} from={S.guptaJi + 12} durationInFrames={18} volume={0.16} />
        <Audio name="S9 Burden 1" src={staticFile("audio/ob-paper-thud.wav")} from={S.guptaJi + 32} durationInFrames={14} volume={0.20} />
        <Audio name="S9 Burden 2" src={staticFile("audio/ob-paper-thud.wav")} from={S.guptaJi + 58} durationInFrames={14} volume={0.20} />
        <Audio name="S9 Clock tick" src={staticFile("audio/clock-tick.wav")} from={S.guptaJi + 84} durationInFrames={36} volume={0.15} />

        {/* S10 QuantumTech + Integration cues (1854..2262) */}
        <Audio name="S10 Brand reveal" src={staticFile("audio/ding.wav")} from={S.website + 16} durationInFrames={30} volume={0.20} />
        <Audio name="S10 Existing pill" src={staticFile("audio/switch.wav")} from={S.website + 168} durationInFrames={16} volume={0.16} />
        <Audio name="S10 Integration chime" src={staticFile("audio/ding.wav")} from={S.website + 242} durationInFrames={28} volume={0.18} />

        {/* S11 Complete Setup + QR cues (2262..2586) */}
        <Audio name="S11 Tile 1" src={staticFile("audio/switch.wav")} from={S.counterQr + 92} durationInFrames={16} volume={0.16} />
        <Audio name="S11 Tile 2" src={staticFile("audio/switch.wav")} from={S.counterQr + 118} durationInFrames={16} volume={0.16} />
        <Audio name="S11 Tile 3" src={staticFile("audio/switch.wav")} from={S.counterQr + 146} durationInFrames={16} volume={0.16} />
        <Audio name="S11 Tile 4 punch" src={staticFile("audio/oe-button-thunk.wav")} from={S.counterQr + 176} durationInFrames={18} volume={0.24} />
        <Audio name="S11 End-to-End pill" src={staticFile("audio/ding.wav")} from={S.counterQr + 224} durationInFrames={28} volume={0.18} />

        {/* S12 CTA cues (2586..2916) */}
        <Audio name="S12 CTA button pop" src={staticFile("audio/oe-button-thunk.wav")} from={S.cta + 72} durationInFrames={18} volume={0.26} />
        <Audio name="S12 Typing PHARMACY" src={staticFile("audio/fd-keyboard-clatter.wav")} from={S.cta + 96} durationInFrames={38} volume={0.16} />
        <Audio name="S12 Send click" src={staticFile("audio/click.wav")} from={S.cta + 138} durationInFrames={16} volume={0.28} />
        <Audio name="S12 Final chime" src={staticFile("audio/ding.wav")} from={S.cta + 146} durationInFrames={34} volume={0.22} />

        <TransitionSeries>
          <TransitionSeries.Sequence name="S1 Hook Suspended" durationInFrames={MED_SCENE_DURATIONS.hook}>
            <MedScene1Hook />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={slide({ direction: "from-right" })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />

          <TransitionSeries.Sequence name="S2 UP Rule & UP Map" durationInFrames={MED_SCENE_DURATIONS.rule}>
            <MedScene2Rule />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />

          <TransitionSeries.Sequence name="S3 Drug License & Address" durationInFrames={MED_SCENE_DURATIONS.license}>
            <MedScene3License />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={slide({ direction: "from-bottom" })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />

          <TransitionSeries.Sequence name="S4 Pharmacist" durationInFrames={MED_SCENE_DURATIONS.pharmacist}>
            <MedScene4Pharmacist />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={slide({ direction: "from-right" })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />

          <TransitionSeries.Sequence name="S5 Weekly Stock" durationInFrames={MED_SCENE_DURATIONS.stock}>
            <MedScene5Stock />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />

          <TransitionSeries.Sequence name="S6 Billing Counter QR" durationInFrames={MED_SCENE_DURATIONS.qr}>
            <MedScene6QR />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={slide({ direction: "from-bottom" })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />

          <TransitionSeries.Sequence name="S7 Hospital Pharmacy Rule" durationInFrames={MED_SCENE_DURATIONS.hospitalRule}>
            <MedScene7HospitalRule />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={slide({ direction: "from-right" })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />

          <TransitionSeries.Sequence name="S8 India Map" durationInFrames={MED_SCENE_DURATIONS.indiaMap}>
            <MedScene8IndiaMap />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />

          <TransitionSeries.Sequence name="S9 Gupta Ji Tension" durationInFrames={MED_SCENE_DURATIONS.guptaJi}>
            <MedScene7SharmaJi />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={slide({ direction: "from-right" })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />

          <TransitionSeries.Sequence name="S10 QuantumTech Integration" durationInFrames={MED_SCENE_DURATIONS.website}>
            <MedScene8Website />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />

          <TransitionSeries.Sequence name="S11 Complete Digital Setup" durationInFrames={MED_SCENE_DURATIONS.counterQr}>
            <MedScene9CounterQR />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={slide({ direction: "from-bottom" })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />

          <TransitionSeries.Sequence name="S12 CTA PHARMACY" durationInFrames={MED_SCENE_DURATIONS.cta}>
            <MedScene10CTA />
          </TransitionSeries.Sequence>
        </TransitionSeries>
      </AbsoluteFill>
    </ThemeProvider>
  );
};
