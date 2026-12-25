import React from "react";
import { Audio } from "@remotion/media";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { AbsoluteFill, interpolate, staticFile } from "remotion";
import { TRANSITION_FRAMES } from "../../design";
import { ThemeProvider, type ThemeVariantId } from "../../theme";
import { MS2_SCENE_DURATIONS, MS2_SCENE_STARTS, MS2_TOTAL_FRAMES } from "./config";
import {
  MS2Scene1Hook,
  MS2Scene2Rule,
  MS2Scene3License,
  MS2Scene4Pharmacist,
  MS2Scene5Stock,
  MS2Scene6QR,
  MS2Scene7SharmaJi,
  MS2Scene8Website,
  MS2Scene9CounterQR,
  MS2Scene10CTA,
} from "./scenes";

loadFont("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] });

export type MedicalShopMS2Props = {
  readonly themeVariant?: ThemeVariantId;
};

export const MedicalShopMS2: React.FC<MedicalShopMS2Props> = ({ themeVariant = "blue500" }) => {
  const S = MS2_SCENE_STARTS;
  return (
    <ThemeProvider variant={themeVariant}>
      <AbsoluteFill>
        <Audio name="Voiceover (ms2.mp3)" src={staticFile("audio/medical-shop/ms2.mp3")} durationInFrames={2492} volume={1} />
        <Audio
          name="Background music"
          src={staticFile("audio/bg-music.wav")}
          loop
          durationInFrames={MS2_TOTAL_FRAMES}
          volume={(f) => interpolate(f, [0, 24, MS2_TOTAL_FRAMES - 60, MS2_TOTAL_FRAMES], [0, 0.065, 0.065, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
        />

        {/* Scene transition SFX */}
        <Audio src={staticFile("audio/whoosh.wav")} from={S.rule} durationInFrames={24} volume={0.22} />
        <Audio src={staticFile("audio/whip.wav")} from={S.license} durationInFrames={20} volume={0.18} />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.pharmacist} durationInFrames={24} volume={0.20} />
        <Audio src={staticFile("audio/whip.wav")} from={S.stock} durationInFrames={20} volume={0.18} />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.qr} durationInFrames={24} volume={0.20} />
        <Audio src={staticFile("audio/whip.wav")} from={S.sharmaJi} durationInFrames={20} volume={0.18} />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.website} durationInFrames={24} volume={0.24} />
        <Audio src={staticFile("audio/whip.wav")} from={S.counterQr} durationInFrames={20} volume={0.18} />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.cta} durationInFrames={24} volume={0.22} />

        {/* Scene popup cues */}
        <Audio src={staticFile("audio/ping.wav")} from={S.hook + 74} durationInFrames={18} volume={0.16} />
        <Audio src={staticFile("audio/ob-paper-thud.wav")} from={S.hook + 192} durationInFrames={14} volume={0.24} />
        <Audio src={staticFile("audio/ping.wav")} from={S.rule + 20} durationInFrames={18} volume={0.18} />
        <Audio src={staticFile("audio/switch.wav")} from={S.rule + 210} durationInFrames={16} volume={0.15} />
        <Audio src={staticFile("audio/switch.wav")} from={S.rule + 232} durationInFrames={16} volume={0.15} />
        <Audio src={staticFile("audio/switch.wav")} from={S.rule + 254} durationInFrames={16} volume={0.15} />
        <Audio src={staticFile("audio/switch.wav")} from={S.rule + 276} durationInFrames={16} volume={0.15} />
        <Audio src={staticFile("audio/ding.wav")} from={S.license + 14} durationInFrames={28} volume={0.18} />
        <Audio src={staticFile("audio/ding.wav")} from={S.pharmacist + 16} durationInFrames={28} volume={0.18} />
        <Audio src={staticFile("audio/ping.wav")} from={S.stock + 106} durationInFrames={18} volume={0.16} />
        <Audio src={staticFile("audio/ding.wav")} from={S.qr + 18} durationInFrames={28} volume={0.18} />
        <Audio src={staticFile("audio/ob-paper-thud.wav")} from={S.sharmaJi + 54} durationInFrames={14} volume={0.20} />
        <Audio src={staticFile("audio/ob-paper-thud.wav")} from={S.sharmaJi + 98} durationInFrames={14} volume={0.20} />
        <Audio src={staticFile("audio/clock-tick.wav")} from={S.sharmaJi + 164} durationInFrames={36} volume={0.16} />
        <Audio src={staticFile("audio/ding.wav")} from={S.website + 28} durationInFrames={30} volume={0.22} />
        <Audio src={staticFile("audio/oe-button-thunk.wav")} from={S.counterQr + 98} durationInFrames={18} volume={0.24} />
        <Audio src={staticFile("audio/ding.wav")} from={S.counterQr + 178} durationInFrames={28} volume={0.18} />
        <Audio src={staticFile("audio/oe-button-thunk.wav")} from={S.cta + 112} durationInFrames={18} volume={0.26} />
        <Audio src={staticFile("audio/fd-keyboard-clatter.wav")} from={S.cta + 140} durationInFrames={38} volume={0.16} />
        <Audio src={staticFile("audio/click.wav")} from={S.cta + 182} durationInFrames={16} volume={0.28} />
        <Audio src={staticFile("audio/ding.wav")} from={S.cta + 190} durationInFrames={34} volume={0.22} />

        <TransitionSeries>
          <TransitionSeries.Sequence name="S1 Hook" durationInFrames={MS2_SCENE_DURATIONS.hook}><MS2Scene1Hook /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S2 UP Map & Rule" durationInFrames={MS2_SCENE_DURATIONS.rule}><MS2Scene2Rule /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S3 Drug License" durationInFrames={MS2_SCENE_DURATIONS.license}><MS2Scene3License /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S4 Pharmacist" durationInFrames={MS2_SCENE_DURATIONS.pharmacist}><MS2Scene4Pharmacist /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S5 Weekly Stock" durationInFrames={MS2_SCENE_DURATIONS.stock}><MS2Scene5Stock /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S6 Link & QR" durationInFrames={MS2_SCENE_DURATIONS.qr}><MS2Scene6QR /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S7 Sharma Ji" durationInFrames={MS2_SCENE_DURATIONS.sharmaJi}><MS2Scene7SharmaJi /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S8 Solution Website" durationInFrames={MS2_SCENE_DURATIONS.website}><MS2Scene8Website /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S9 All-in-One & QR" durationInFrames={MS2_SCENE_DURATIONS.counterQr}><MS2Scene9CounterQR /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S10 CTA WEBSITE" durationInFrames={MS2_SCENE_DURATIONS.cta}><MS2Scene10CTA /></TransitionSeries.Sequence>
        </TransitionSeries>
      </AbsoluteFill>
    </ThemeProvider>
  );
};
