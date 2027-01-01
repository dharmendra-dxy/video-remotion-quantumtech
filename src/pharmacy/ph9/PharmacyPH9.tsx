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
import { PH9_CAPTION_PAGES } from "./captions";
import { PH9_SCENE_DURATIONS, PH9_SCENE_MODES, PH9_SCENE_STARTS, PH9_TOTAL_FRAMES, PH9_VOICEOVER_FRAMES } from "./config";
import { PH9Scene1Hook, PH9Scene2Missing, PH9Scene3Spotlight, PH9Scene4AdminEdit, PH9Scene5CTA } from "./scenes";

loadPlusJakarta("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] });
loadDevanagari("normal", { weights: ["600", "700", "800"], subsets: ["devanagari"] });

export const PharmacyPH9: React.FC<{ readonly themeVariant?: ThemeVariantId }> = ({
  themeVariant = "pharmaEmerald",
}) => {
  const S = PH9_SCENE_STARTS;
  return (
    <ThemeProvider variant={themeVariant}>
      <AbsoluteFill>
        <Audio name="VO ph9" src={staticFile("audio/medical-shop/pharmacy/ph9.mp3")} durationInFrames={PH9_VOICEOVER_FRAMES} volume={1} />
        <Audio name="BG music" src={staticFile("audio/bg-music.wav")} durationInFrames={PH9_TOTAL_FRAMES} volume={(f) => interpolate(f, [0, 30, PH9_TOTAL_FRAMES - 48, PH9_TOTAL_FRAMES], [0, 0.065, 0.065, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.missing} durationInFrames={20} volume={0.22} />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.spotlight} durationInFrames={22} volume={0.26} />
        <Audio src={staticFile("audio/whip.wav")} from={S.adminEdit} durationInFrames={18} volume={0.20} />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.cta} durationInFrames={22} volume={0.24} />
        <Audio src={staticFile("audio/ding.wav")} from={S.spotlight + 20} durationInFrames={24} volume={0.22} />
        <Audio src={staticFile("audio/switch.wav")} from={S.spotlight + 195} durationInFrames={14} volume={0.18} />
        <Audio src={staticFile("audio/ping.wav")} from={S.adminEdit + 42} durationInFrames={16} volume={0.16} />
        <Audio src={staticFile("audio/oe-button-thunk.wav")} from={S.cta + 26} durationInFrames={16} volume={0.26} />
        <Audio src={staticFile("audio/fd-keyboard-clatter.wav")} from={S.cta + 40} durationInFrames={58} volume={0.14} />
        <Audio src={staticFile("audio/click.wav")} from={S.cta + 114} durationInFrames={12} volume={0.28} />
        <Audio src={staticFile("audio/ding.wav")} from={S.cta + 118} durationInFrames={30} volume={0.22} />
        <TransitionSeries>
          <TransitionSeries.Sequence name="S1 Hook" durationInFrames={PH9_SCENE_DURATIONS.hook}><PH9Scene1Hook /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S2 Missing" durationInFrames={PH9_SCENE_DURATIONS.missing}><PH9Scene2Missing /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S3 Spotlight" durationInFrames={PH9_SCENE_DURATIONS.spotlight}><PH9Scene3Spotlight /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S4 Admin Edit" durationInFrames={PH9_SCENE_DURATIONS.adminEdit}><PH9Scene4AdminEdit /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S5 CTA" durationInFrames={PH9_SCENE_DURATIONS.cta}><PH9Scene5CTA /></TransitionSeries.Sequence>
        </TransitionSeries>
        <PharmacyCaptions pages={PH9_CAPTION_PAGES} sceneModes={PH9_SCENE_MODES} />
      </AbsoluteFill>
    </ThemeProvider>
  );
};
