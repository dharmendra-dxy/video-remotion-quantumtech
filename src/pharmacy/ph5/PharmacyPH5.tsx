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
import { PH5_CAPTION_PAGES } from "./captions";
import { PH5_SCENE_DURATIONS, PH5_SCENE_MODES, PH5_SCENE_STARTS, PH5_TOTAL_FRAMES, PH5_VOICEOVER_FRAMES } from "./config";
import { PH5Scene1Hook, PH5Scene2Trap, PH5Scene3Table, PH5Scene4Toggle, PH5Scene5CTA } from "./scenes";

loadPlusJakarta("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] });
loadDevanagari("normal", { weights: ["600", "700", "800"], subsets: ["devanagari"] });

export const PharmacyPH5: React.FC<{ readonly themeVariant?: ThemeVariantId }> = ({
  themeVariant = "pharmaEmerald",
}) => {
  const S = PH5_SCENE_STARTS;
  return (
    <ThemeProvider variant={themeVariant}>
      <AbsoluteFill>
        <Audio name="VO ph5" src={staticFile("audio/medical-shop/pharmacy/ph5.mp3")} durationInFrames={PH5_VOICEOVER_FRAMES} volume={1} />
        <Audio
          name="BG music"
          src={staticFile("audio/bg-music.wav")}
          durationInFrames={PH5_TOTAL_FRAMES}
          volume={(f) => interpolate(f, [0, 30, PH5_TOTAL_FRAMES - 48, PH5_TOTAL_FRAMES], [0, 0.065, 0.065, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
        />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.trap} durationInFrames={20} volume={0.22} />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.table} durationInFrames={22} volume={0.26} />
        <Audio src={staticFile("audio/whip.wav")} from={S.toggle} durationInFrames={18} volume={0.20} />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.cta} durationInFrames={22} volume={0.24} />
        <Audio src={staticFile("audio/ping.wav")} from={S.trap + 40} durationInFrames={14} volume={0.14} />
        <Audio src={staticFile("audio/ping.wav")} from={S.trap + 155} durationInFrames={14} volume={0.14} />
        <Audio src={staticFile("audio/fd-error-beep.wav")} from={S.trap + 315} durationInFrames={14} volume={0.16} />
        <Audio src={staticFile("audio/ding.wav")} from={S.table + 24} durationInFrames={24} volume={0.22} />
        <Audio src={staticFile("audio/switch.wav")} from={S.toggle + 175} durationInFrames={14} volume={0.24} />
        <Audio src={staticFile("audio/oe-button-thunk.wav")} from={S.cta + 22} durationInFrames={16} volume={0.26} />
        <Audio src={staticFile("audio/fd-keyboard-clatter.wav")} from={S.cta + 24} durationInFrames={46} volume={0.14} />
        <Audio src={staticFile("audio/click.wav")} from={S.cta + 82} durationInFrames={12} volume={0.28} />
        <Audio src={staticFile("audio/ding.wav")} from={S.cta + 86} durationInFrames={30} volume={0.22} />

        <TransitionSeries>
          <TransitionSeries.Sequence name="S1 Hook" durationInFrames={PH5_SCENE_DURATIONS.hook}><PH5Scene1Hook /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S2 PTR Trap" durationInFrames={PH5_SCENE_DURATIONS.trap}><PH5Scene2Trap /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S3 Hospital Table" durationInFrames={PH5_SCENE_DURATIONS.table}><PH5Scene3Table /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S4 Toggle" durationInFrames={PH5_SCENE_DURATIONS.toggle}><PH5Scene4Toggle /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S5 CTA" durationInFrames={PH5_SCENE_DURATIONS.cta}><PH5Scene5CTA /></TransitionSeries.Sequence>
        </TransitionSeries>

        <PharmacyCaptions pages={PH5_CAPTION_PAGES} sceneModes={PH5_SCENE_MODES} />
      </AbsoluteFill>
    </ThemeProvider>
  );
};
