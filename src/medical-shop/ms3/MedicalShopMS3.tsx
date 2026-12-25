import React from "react";
import { Audio } from "@remotion/media";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { AbsoluteFill, interpolate, staticFile } from "remotion";
import { TRANSITION_FRAMES } from "../../design";
import { ThemeProvider, type ThemeVariantId } from "../../theme";
import { MS3_SCENE_DURATIONS, MS3_SCENE_STARTS, MS3_TOTAL_FRAMES } from "./config";
import {
  MS3Scene1Hook,
  MS3Scene2Rule,
  MS3Scene3LicensePharm,
  MS3Scene4Stock,
  MS3Scene5QR,
  MS3Scene6HospitalPrice,
  MS3Scene7GuptaPanic,
  MS3Scene8SolutionBrand,
  MS3Scene9PlatformSetup,
  MS3Scene10CTA,
} from "./scenes";

loadFont("normal", { weights: ["500", "600", "700", "800"], subsets: ["latin"] });

export type MedicalShopMS3Props = {
  readonly themeVariant?: ThemeVariantId;
};

export const MedicalShopMS3: React.FC<MedicalShopMS3Props> = ({ themeVariant = "blue500" }) => {
  const S = MS3_SCENE_STARTS;
  return (
    <ThemeProvider variant={themeVariant}>
      <AbsoluteFill>
        <Audio name="Voiceover (ms3.mp3)" src={staticFile("audio/medical-shop/ms3.mp3")} durationInFrames={2661} volume={1} />
        <Audio
          name="Background music"
          src={staticFile("audio/bg-music.wav")}
          loop
          durationInFrames={MS3_TOTAL_FRAMES}
          volume={(f) => interpolate(f, [0, 24, MS3_TOTAL_FRAMES - 60, MS3_TOTAL_FRAMES], [0, 0.065, 0.065, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
        />

        {/* Scene transition SFX */}
        <Audio src={staticFile("audio/whoosh.wav")} from={S.rule} durationInFrames={24} volume={0.22} />
        <Audio src={staticFile("audio/whip.wav")} from={S.licensePharm} durationInFrames={20} volume={0.18} />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.stock} durationInFrames={24} volume={0.20} />
        <Audio src={staticFile("audio/whip.wav")} from={S.qr} durationInFrames={20} volume={0.18} />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.hospitalPrice} durationInFrames={24} volume={0.20} />
        <Audio src={staticFile("audio/whip.wav")} from={S.guptaPanic} durationInFrames={20} volume={0.18} />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.solutionBrand} durationInFrames={24} volume={0.24} />
        <Audio src={staticFile("audio/whip.wav")} from={S.platformSetup} durationInFrames={20} volume={0.18} />
        <Audio src={staticFile("audio/whoosh.wav")} from={S.cta} durationInFrames={24} volume={0.22} />

        {/* Key popup SFX */}
        <Audio src={staticFile("audio/ob-paper-thud.wav")} from={S.hook + 112} durationInFrames={14} volume={0.24} />
        <Audio src={staticFile("audio/ping.wav")} from={S.hook + 126} durationInFrames={18} volume={0.16} />
        <Audio src={staticFile("audio/ping.wav")} from={S.rule + 22} durationInFrames={18} volume={0.18} />
        <Audio src={staticFile("audio/switch.wav")} from={S.rule + 92} durationInFrames={16} volume={0.16} />
        <Audio src={staticFile("audio/switch.wav")} from={S.rule + 126} durationInFrames={16} volume={0.16} />
        <Audio src={staticFile("audio/ding.wav")} from={S.licensePharm + 12} durationInFrames={28} volume={0.18} />
        <Audio src={staticFile("audio/ping.wav")} from={S.licensePharm + 90} durationInFrames={18} volume={0.16} />
        <Audio src={staticFile("audio/switch.wav")} from={S.stock + 12} durationInFrames={16} volume={0.15} />
        <Audio src={staticFile("audio/ding.wav")} from={S.qr + 14} durationInFrames={28} volume={0.18} />
        <Audio src={staticFile("audio/ding.wav")} from={S.hospitalPrice + 14} durationInFrames={28} volume={0.18} />
        <Audio src={staticFile("audio/ob-paper-thud.wav")} from={S.guptaPanic + 56} durationInFrames={14} volume={0.18} />
        <Audio src={staticFile("audio/ob-paper-thud.wav")} from={S.guptaPanic + 106} durationInFrames={14} volume={0.18} />
        <Audio src={staticFile("audio/fd-error-beep.wav")} from={S.guptaPanic + 198} durationInFrames={16} volume={0.14} />
        <Audio src={staticFile("audio/ding.wav")} from={S.solutionBrand + 18} durationInFrames={30} volume={0.22} />
        <Audio src={staticFile("audio/oe-button-thunk.wav")} from={S.platformSetup + 108} durationInFrames={18} volume={0.24} />
        <Audio src={staticFile("audio/ding.wav")} from={S.platformSetup + 210} durationInFrames={28} volume={0.18} />
        <Audio src={staticFile("audio/oe-button-thunk.wav")} from={S.cta + 78} durationInFrames={18} volume={0.26} />
        <Audio src={staticFile("audio/fd-keyboard-clatter.wav")} from={S.cta + 108} durationInFrames={54} volume={0.16} />
        <Audio src={staticFile("audio/click.wav")} from={S.cta + 170} durationInFrames={16} volume={0.28} />
        <Audio src={staticFile("audio/ding.wav")} from={S.cta + 178} durationInFrames={34} volume={0.22} />

        <TransitionSeries>
          <TransitionSeries.Sequence name="S1 Hook Gupta Ji" durationInFrames={MS3_SCENE_DURATIONS.hook}><MS3Scene1Hook /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S2 UP Map & 1 Nov" durationInFrames={MS3_SCENE_DURATIONS.rule}><MS3Scene2Rule /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S3 License & Pharmacist" durationInFrames={MS3_SCENE_DURATIONS.licensePharm}><MS3Scene3LicensePharm /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S4 Weekly Stock" durationInFrames={MS3_SCENE_DURATIONS.stock}><MS3Scene4Stock /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S5 Counter QR" durationInFrames={MS3_SCENE_DURATIONS.qr}><MS3Scene5QR /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S6 Hospital Price" durationInFrames={MS3_SCENE_DURATIONS.hospitalPrice}><MS3Scene6HospitalPrice /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S7 Gupta Ji IT Panic" durationInFrames={MS3_SCENE_DURATIONS.guptaPanic}><MS3Scene7GuptaPanic /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S8 Branding Website" durationInFrames={MS3_SCENE_DURATIONS.solutionBrand}><MS3Scene8SolutionBrand /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S9 Platform Setup" durationInFrames={MS3_SCENE_DURATIONS.platformSetup}><MS3Scene9PlatformSetup /></TransitionSeries.Sequence>
          <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })} />
          <TransitionSeries.Sequence name="S10 CTA MEDICAL STORE" durationInFrames={MS3_SCENE_DURATIONS.cta}><MS3Scene10CTA /></TransitionSeries.Sequence>
        </TransitionSeries>
      </AbsoluteFill>
    </ThemeProvider>
  );
};
