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
import { PH3_CAPTION_PAGES } from "./captions";
import { PH3_SCENE_DURATIONS, PH3_SCENE_MODES, PH3_SCENE_STARTS, PH3_TOTAL_FRAMES, PH3_VOICEOVER_FRAMES } from "./config";
import { PH3Scene1Hook, PH3Scene2Problem, PH3Scene3BulkCsv, PH3Scene4Overview, PH3Scene5CTA } from "./scenes";

loadPlusJakarta("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] });
loadDevanagari("normal", { weights: ["600", "700", "800"], subsets: ["devanagari"] });

export const PharmacyPH3: React.FC<{ readonly themeVariant?: ThemeVariantId }> = ({
  themeVariant = "pharmaEmerald",
}) => {
  const S = PH3_SCENE_STARTS;
  return (
    <ThemeProvider variant={themeVariant}>
      <AbsoluteFill>
        <Audio name="VO ph3" src={staticFile("audio/medical-shop/pharmacy/ph3.mp3")} durationInFrames={PH3_VOICEOVER_FRAMES} volume={1} />
        <Audio
          name="BG music"
          src={staticFile("audio/bg-music.wav")}
          durationInFrames={PH3_TOTAL_FRAMES}
          volume={(f) => interpolate(f, [0, 30, PH3_TOTAL_FRAMES - 48, PH3_TOTAL_FRAMES], [0, 0.065, 0.065, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
        />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.problem} durationInFrames={20} volume={0.22} />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.bulkCsv} durationInFrames={22} volume={0.26} />
        <Audio src={staticFile("audio/whip.wav")} from={S.overview} durationInFrames={18} volume={0.20} />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.cta} durationInFrames={22} volume={0.24} />
        <Audio src={staticFile("audio/clock-tick.wav")} from={50} durationInFrames={44} volume={0.14} />
        <Audio src={staticFile("audio/fd-error-beep.wav")} from={S.problem + 195} durationInFrames={14} volume={0.16} />
        <Audio src={staticFile("audio/ding.wav")} from={S.bulkCsv + 36} durationInFrames={24} volume={0.22} />
        <Audio src={staticFile("audio/switch.wav")} from={S.bulkCsv + 190} durationInFrames={14} volume={0.20} />
        <Audio src={staticFile("audio/ping.wav")} from={S.overview + 44} durationInFrames={16} volume={0.16} />
        <Audio src={staticFile("audio/oe-button-thunk.wav")} from={S.cta + 28} durationInFrames={16} volume={0.26} />
        <Audio src={staticFile("audio/fd-keyboard-clatter.wav")} from={S.cta + 76} durationInFrames={44} volume={0.16} />
        <Audio src={staticFile("audio/click.wav")} from={S.cta + 128} durationInFrames={12} volume={0.28} />
        <Audio src={staticFile("audio/ding.wav")} from={S.cta + 132} durationInFrames={30} volume={0.22} />

        <TransitionSeries>
          <TransitionSeries.Sequence name="S1 Hook" durationInFrames={PH3_SCENE_DURATIONS.hook}><PH3Scene1Hook /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S2 Problem" durationInFrames={PH3_SCENE_DURATIONS.problem}><PH3Scene2Problem /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S3 Bulk CSV" durationInFrames={PH3_SCENE_DURATIONS.bulkCsv}><PH3Scene3BulkCsv /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S4 Overview" durationInFrames={PH3_SCENE_DURATIONS.overview}><PH3Scene4Overview /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S5 CTA" durationInFrames={PH3_SCENE_DURATIONS.cta}><PH3Scene5CTA /></TransitionSeries.Sequence>
        </TransitionSeries>

        <PharmacyCaptions pages={PH3_CAPTION_PAGES} sceneModes={PH3_SCENE_MODES} />
      </AbsoluteFill>
    </ThemeProvider>
  );
};
