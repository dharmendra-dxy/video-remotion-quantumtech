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
import { PH7_CAPTION_PAGES } from "./captions";
import { PH7_SCENE_DURATIONS, PH7_SCENE_MODES, PH7_SCENE_STARTS, PH7_TOTAL_FRAMES, PH7_VOICEOVER_FRAMES } from "./config";
import { PH7Scene1Hook, PH7Scene2Problem, PH7Scene3Standee, PH7Scene4LiveScan, PH7Scene5CTA } from "./scenes";

loadPlusJakarta("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] });
loadDevanagari("normal", { weights: ["600", "700", "800"], subsets: ["devanagari"] });

export const PharmacyPH7: React.FC<{ readonly themeVariant?: ThemeVariantId }> = ({
  themeVariant = "pharmaEmerald",
}) => {
  const S = PH7_SCENE_STARTS;
  return (
    <ThemeProvider variant={themeVariant}>
      <AbsoluteFill>
        <Audio name="VO ph7" src={staticFile("audio/medical-shop/pharmacy/ph7.mp3")} durationInFrames={PH7_VOICEOVER_FRAMES} volume={1} />
        <Audio name="BG music" src={staticFile("audio/bg-music.wav")} durationInFrames={PH7_TOTAL_FRAMES} volume={(f) => interpolate(f, [0, 30, PH7_TOTAL_FRAMES - 48, PH7_TOTAL_FRAMES], [0, 0.065, 0.065, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.problem} durationInFrames={20} volume={0.22} />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.standee} durationInFrames={22} volume={0.26} />
        <Audio src={staticFile("audio/whip.wav")} from={S.liveScan} durationInFrames={18} volume={0.20} />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.cta} durationInFrames={22} volume={0.24} />
        <Audio src={staticFile("audio/ob-paper-thud.wav")} from={132} durationInFrames={16} volume={0.42} />
        <Audio src={staticFile("audio/ding.wav")} from={S.standee + 24} durationInFrames={24} volume={0.22} />
        <Audio src={staticFile("audio/switch.wav")} from={S.standee + 190} durationInFrames={14} volume={0.18} />
        <Audio src={staticFile("audio/switch.wav")} from={S.liveScan + 88} durationInFrames={14} volume={0.18} />
        <Audio src={staticFile("audio/switch.wav")} from={S.liveScan + 175} durationInFrames={14} volume={0.18} />
        <Audio src={staticFile("audio/oe-button-thunk.wav")} from={S.cta + 22} durationInFrames={16} volume={0.26} />
        <Audio src={staticFile("audio/click.wav")} from={S.cta + 72} durationInFrames={12} volume={0.28} />
        <Audio src={staticFile("audio/ding.wav")} from={S.cta + 76} durationInFrames={30} volume={0.22} />
        <TransitionSeries>
          <TransitionSeries.Sequence name="S1 Hook" durationInFrames={PH7_SCENE_DURATIONS.hook}><PH7Scene1Hook /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S2 Problem" durationInFrames={PH7_SCENE_DURATIONS.problem}><PH7Scene2Problem /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S3 Standee" durationInFrames={PH7_SCENE_DURATIONS.standee}><PH7Scene3Standee /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S4 Live Scan" durationInFrames={PH7_SCENE_DURATIONS.liveScan}><PH7Scene4LiveScan /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S5 CTA" durationInFrames={PH7_SCENE_DURATIONS.cta}><PH7Scene5CTA /></TransitionSeries.Sequence>
        </TransitionSeries>
        <PharmacyCaptions pages={PH7_CAPTION_PAGES} sceneModes={PH7_SCENE_MODES} />
      </AbsoluteFill>
    </ThemeProvider>
  );
};
