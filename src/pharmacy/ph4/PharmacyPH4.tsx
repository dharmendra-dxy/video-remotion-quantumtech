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
import { PH4_CAPTION_PAGES } from "./captions";
import { PH4_SCENE_DURATIONS, PH4_SCENE_MODES, PH4_SCENE_STARTS, PH4_TOTAL_FRAMES, PH4_VOICEOVER_FRAMES } from "./config";
import { PH4Scene1Hook, PH4Scene2Problem, PH4Scene3Integration, PH4Scene4Synced, PH4Scene5CTA } from "./scenes";

loadPlusJakarta("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] });
loadDevanagari("normal", { weights: ["600", "700", "800"], subsets: ["devanagari"] });

export const PharmacyPH4: React.FC<{ readonly themeVariant?: ThemeVariantId }> = ({
  themeVariant = "pharmaEmerald",
}) => {
  const S = PH4_SCENE_STARTS;
  return (
    <ThemeProvider variant={themeVariant}>
      <AbsoluteFill>
        <Audio name="VO ph4" src={staticFile("audio/medical-shop/pharmacy/ph4.mp3")} durationInFrames={PH4_VOICEOVER_FRAMES} volume={1} />
        <Audio
          name="BG music"
          src={staticFile("audio/bg-music.wav")}
          durationInFrames={PH4_TOTAL_FRAMES}
          volume={(f) => interpolate(f, [0, 30, PH4_TOTAL_FRAMES - 48, PH4_TOTAL_FRAMES], [0, 0.065, 0.065, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
        />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.problem} durationInFrames={20} volume={0.22} />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.integration} durationInFrames={22} volume={0.26} />
        <Audio src={staticFile("audio/whip.wav")} from={S.synced} durationInFrames={18} volume={0.20} />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.cta} durationInFrames={22} volume={0.24} />
        <Audio src={staticFile("audio/fd-error-beep.wav")} from={48} durationInFrames={14} volume={0.18} />
        <Audio src={staticFile("audio/ding.wav")} from={S.integration + 30} durationInFrames={26} volume={0.22} />
        <Audio src={staticFile("audio/switch.wav")} from={S.integration + 210} durationInFrames={14} volume={0.20} />
        <Audio src={staticFile("audio/ping.wav")} from={S.synced + 42} durationInFrames={16} volume={0.16} />
        <Audio src={staticFile("audio/oe-button-thunk.wav")} from={S.cta + 28} durationInFrames={16} volume={0.26} />
        <Audio src={staticFile("audio/fd-keyboard-clatter.wav")} from={S.cta + 84} durationInFrames={34} volume={0.16} />
        <Audio src={staticFile("audio/click.wav")} from={S.cta + 126} durationInFrames={12} volume={0.28} />
        <Audio src={staticFile("audio/ding.wav")} from={S.cta + 130} durationInFrames={30} volume={0.22} />

        <TransitionSeries>
          <TransitionSeries.Sequence name="S1 Hook" durationInFrames={PH4_SCENE_DURATIONS.hook}><PH4Scene1Hook /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S2 Problem" durationInFrames={PH4_SCENE_DURATIONS.problem}><PH4Scene2Problem /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S3 Integration" durationInFrames={PH4_SCENE_DURATIONS.integration}><PH4Scene3Integration /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S4 Synced" durationInFrames={PH4_SCENE_DURATIONS.synced}><PH4Scene4Synced /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S5 CTA" durationInFrames={PH4_SCENE_DURATIONS.cta}><PH4Scene5CTA /></TransitionSeries.Sequence>
        </TransitionSeries>

        <PharmacyCaptions pages={PH4_CAPTION_PAGES} sceneModes={PH4_SCENE_MODES} />
      </AbsoluteFill>
    </ThemeProvider>
  );
};
