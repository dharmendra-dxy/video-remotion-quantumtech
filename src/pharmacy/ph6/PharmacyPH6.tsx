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
import { PH6_CAPTION_PAGES } from "./captions";
import { PH6_SCENE_DURATIONS, PH6_SCENE_MODES, PH6_SCENE_STARTS, PH6_TOTAL_FRAMES, PH6_VOICEOVER_FRAMES } from "./config";
import { PH6Scene1Hook, PH6Scene2Problem, PH6Scene3Classic, PH6Scene4Bento, PH6Scene5CTA } from "./scenes";

loadPlusJakarta("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] });
loadDevanagari("normal", { weights: ["600", "700", "800"], subsets: ["devanagari"] });

export const PharmacyPH6: React.FC<{ readonly themeVariant?: ThemeVariantId }> = ({
  themeVariant = "pharmaEmerald",
}) => {
  const S = PH6_SCENE_STARTS;
  return (
    <ThemeProvider variant={themeVariant}>
      <AbsoluteFill>
        <Audio name="VO ph6" src={staticFile("audio/medical-shop/pharmacy/ph6.mp3")} durationInFrames={PH6_VOICEOVER_FRAMES} volume={1} />
        <Audio name="BG music" src={staticFile("audio/bg-music.wav")} durationInFrames={PH6_TOTAL_FRAMES} volume={(f) => interpolate(f, [0, 30, PH6_TOTAL_FRAMES - 48, PH6_TOTAL_FRAMES], [0, 0.065, 0.065, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.problem} durationInFrames={20} volume={0.22} />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.classic} durationInFrames={22} volume={0.24} />
        <Audio src={staticFile("audio/whip.wav")} from={S.bento} durationInFrames={18} volume={0.22} />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.cta} durationInFrames={22} volume={0.24} />
        <Audio src={staticFile("audio/ding.wav")} from={S.classic + 20} durationInFrames={24} volume={0.20} />
        <Audio src={staticFile("audio/switch.wav")} from={S.classic + 190} durationInFrames={14} volume={0.18} />
        <Audio src={staticFile("audio/ding.wav")} from={S.bento + 20} durationInFrames={24} volume={0.22} />
        <Audio src={staticFile("audio/switch.wav")} from={S.bento + 190} durationInFrames={14} volume={0.18} />
        <Audio src={staticFile("audio/oe-button-thunk.wav")} from={S.cta + 28} durationInFrames={16} volume={0.26} />
        <Audio src={staticFile("audio/fd-keyboard-clatter.wav")} from={S.cta + 120} durationInFrames={44} volume={0.15} />
        <Audio src={staticFile("audio/click.wav")} from={S.cta + 182} durationInFrames={12} volume={0.28} />
        <Audio src={staticFile("audio/ding.wav")} from={S.cta + 186} durationInFrames={30} volume={0.22} />
        <TransitionSeries>
          <TransitionSeries.Sequence name="S1 Hook" durationInFrames={PH6_SCENE_DURATIONS.hook}><PH6Scene1Hook /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S2 Problem" durationInFrames={PH6_SCENE_DURATIONS.problem}><PH6Scene2Problem /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S3 Classic" durationInFrames={PH6_SCENE_DURATIONS.classic}><PH6Scene3Classic /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S4 Bento" durationInFrames={PH6_SCENE_DURATIONS.bento}><PH6Scene4Bento /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S5 CTA" durationInFrames={PH6_SCENE_DURATIONS.cta}><PH6Scene5CTA /></TransitionSeries.Sequence>
        </TransitionSeries>
        <PharmacyCaptions pages={PH6_CAPTION_PAGES} sceneModes={PH6_SCENE_MODES} />
      </AbsoluteFill>
    </ThemeProvider>
  );
};
