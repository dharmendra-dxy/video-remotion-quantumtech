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
import { PH10_CAPTION_PAGES } from "./captions";
import { PH10_SCENE_DURATIONS, PH10_SCENE_MODES, PH10_SCENE_STARTS, PH10_TOTAL_FRAMES, PH10_VOICEOVER_FRAMES } from "./config";
import { PH10Scene1Hook, PH10Scene2WhatsappEasy, PH10Scene3OverviewAdd, PH10Scene4RapidTour, PH10Scene5CTA } from "./scenes";

loadPlusJakarta("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] });
loadDevanagari("normal", { weights: ["600", "700", "800"], subsets: ["devanagari"] });

export const PharmacyPH10: React.FC<{ readonly themeVariant?: ThemeVariantId }> = ({
  themeVariant = "pharmaEmerald",
}) => {
  const S = PH10_SCENE_STARTS;
  return (
    <ThemeProvider variant={themeVariant}>
      <AbsoluteFill>
        <Audio name="VO ph10" src={staticFile("audio/medical-shop/pharmacy/ph10.mp3")} durationInFrames={PH10_VOICEOVER_FRAMES} volume={1} />
        <Audio name="BG music" src={staticFile("audio/bg-music.wav")} durationInFrames={PH10_TOTAL_FRAMES} volume={(f) => interpolate(f, [0, 30, PH10_TOTAL_FRAMES - 48, PH10_TOTAL_FRAMES], [0, 0.065, 0.065, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.whatsappEasy} durationInFrames={20} volume={0.22} />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.overviewAdd} durationInFrames={22} volume={0.26} />
        <Audio src={staticFile("audio/whip.wav")} from={S.rapidTour} durationInFrames={18} volume={0.20} />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.cta} durationInFrames={22} volume={0.24} />
        <Audio src={staticFile("audio/ding.wav")} from={S.whatsappEasy + 18} durationInFrames={24} volume={0.22} />
        <Audio src={staticFile("audio/switch.wav")} from={S.overviewAdd + 190} durationInFrames={14} volume={0.20} />
        <Audio src={staticFile("audio/ping.wav")} from={S.overviewAdd + 220} durationInFrames={16} volume={0.16} />
        <Audio src={staticFile("audio/switch.wav")} from={S.rapidTour + 80} durationInFrames={12} volume={0.16} />
        <Audio src={staticFile("audio/switch.wav")} from={S.rapidTour + 160} durationInFrames={12} volume={0.16} />
        <Audio src={staticFile("audio/switch.wav")} from={S.rapidTour + 240} durationInFrames={12} volume={0.16} />
        <Audio src={staticFile("audio/oe-button-thunk.wav")} from={S.cta + 28} durationInFrames={16} volume={0.26} />
        <Audio src={staticFile("audio/fd-keyboard-clatter.wav")} from={S.cta + 78} durationInFrames={44} volume={0.15} />
        <Audio src={staticFile("audio/click.wav")} from={S.cta + 130} durationInFrames={12} volume={0.28} />
        <Audio src={staticFile("audio/ding.wav")} from={S.cta + 134} durationInFrames={30} volume={0.22} />
        <TransitionSeries>
          <TransitionSeries.Sequence name="S1 Hook" durationInFrames={PH10_SCENE_DURATIONS.hook}><PH10Scene1Hook /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S2 Easy" durationInFrames={PH10_SCENE_DURATIONS.whatsappEasy}><PH10Scene2WhatsappEasy /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S3 Add Med" durationInFrames={PH10_SCENE_DURATIONS.overviewAdd}><PH10Scene3OverviewAdd /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S4 Tour" durationInFrames={PH10_SCENE_DURATIONS.rapidTour}><PH10Scene4RapidTour /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S5 CTA" durationInFrames={PH10_SCENE_DURATIONS.cta}><PH10Scene5CTA /></TransitionSeries.Sequence>
        </TransitionSeries>
        <PharmacyCaptions pages={PH10_CAPTION_PAGES} sceneModes={PH10_SCENE_MODES} />
      </AbsoluteFill>
    </ThemeProvider>
  );
};
