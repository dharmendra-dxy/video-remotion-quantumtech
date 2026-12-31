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
import {
  PH1_SCENE_DURATIONS,
  PH1_SCENE_STARTS,
  PH1_TOTAL_FRAMES,
  PH1_VOICEOVER_FRAMES,
} from "./config";
import { Ph1Captions } from "./Ph1Captions";
import {
  PH1Scene1Hook,
  PH1Scene2Tease,
  PH1Scene3License,
  PH1Scene4Pharmacist,
  PH1Scene5Inventory,
  PH1Scene6QR,
  PH1Scene7Admin,
  PH1Scene8CTA,
} from "./scenes";

loadPlusJakarta("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

loadDevanagari("normal", {
  weights: ["600", "700", "800"],
  subsets: ["devanagari"],
});

export type PharmacyPH1Props = {
  readonly themeVariant?: ThemeVariantId;
};

/**
 * QuantumTech Digital — Pharmacy PH1 Reel (PharmaEmerald theme)
 * Script 1: "Lucknow में 9 फार्मेसी सस्पेंड — मैं आपकी वेबसाइट ऐसे डिज़ाइन करता!"
 * Real screenshots of open-pharmacy (index.html, bento-ui.html, admin.html).
 * Synced to `public/audio/medical-shop/pharmacy/ph1.mp3` (49.01s = 1470f), total 1488f (49.60s).
 */
export const PharmacyPH1: React.FC<PharmacyPH1Props> = ({
  themeVariant = "pharmaEmerald",
}) => {
  const S = PH1_SCENE_STARTS;

  return (
    <ThemeProvider variant={themeVariant}>
      <AbsoluteFill>
        {/* Primary Voiceover */}
        <Audio
          name="Voiceover (ph1.mp3)"
          src={staticFile("audio/medical-shop/pharmacy/ph1.mp3")}
          durationInFrames={PH1_VOICEOVER_FRAMES}
          volume={1}
        />

        {/* Ducked Background Music Bed */}
        <Audio
          name="Background music"
          src={staticFile("audio/bg-music.wav")}
          durationInFrames={PH1_TOTAL_FRAMES}
          volume={(f) =>
            interpolate(
              f,
              [0, 30, 250, 280, PH1_TOTAL_FRAMES - 48, PH1_TOTAL_FRAMES],
              [0, 0.055, 0.055, 0.085, 0.085, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            )
          }
        />

        {/* Scene transition SFX */}
        <Audio name="S1->S2 whoosh" src={staticFile("audio/whoosh.wav")} from={S.tease} durationInFrames={22} volume={0.24} />
        <Audio name="S2->S3 whip" src={staticFile("audio/whip.wav")} from={S.license} durationInFrames={18} volume={0.20} />
        <Audio name="S3->S4 whoosh" src={staticFile("audio/whoosh.wav")} from={S.pharmacist} durationInFrames={20} volume={0.22} />
        <Audio name="S4->S5 whip" src={staticFile("audio/whip.wav")} from={S.inventory} durationInFrames={18} volume={0.20} />
        <Audio name="S5->S6 whoosh" src={staticFile("audio/whoosh.wav")} from={S.qr} durationInFrames={20} volume={0.22} />
        <Audio name="S6->S7 whip" src={staticFile("audio/whip.wav")} from={S.admin} durationInFrames={18} volume={0.20} />
        <Audio name="S7->S8 reveal whoosh" src={staticFile("audio/whoosh.wav")} from={S.cta} durationInFrames={22} volume={0.24} />

        {/* S1: Breaking Stamp + Error pills */}
        <Audio name="S1 Suspended stamp thud" src={staticFile("audio/ob-paper-thud.wav")} from={48} durationInFrames={16} volume={0.44} />
        <Audio name="S1 Fail pill 1" src={staticFile("audio/fd-error-beep.wav")} from={132} durationInFrames={12} volume={0.14} />
        <Audio name="S1 Fail pill 2" src={staticFile("audio/fd-error-beep.wav")} from={158} durationInFrames={12} volume={0.14} />
        <Audio name="S1 Fail pill 3" src={staticFile("audio/fd-error-beep.wav")} from={184} durationInFrames={12} volume={0.14} />

        {/* S2: Redesign fan reveal */}
        <Audio name="S2 Demo chime" src={staticFile("audio/ding.wav")} from={S.tease + 32} durationInFrames={26} volume={0.22} />
        <Audio name="S2 Demo pill" src={staticFile("audio/ping.wav")} from={S.tease + 46} durationInFrames={16} volume={0.16} />

        {/* S3: License section reveal + swap */}
        <Audio name="S3 Spotlight switch" src={staticFile("audio/switch.wav")} from={S.license + 60} durationInFrames={14} volume={0.20} />
        <Audio name="S3 License pill" src={staticFile("audio/ping.wav")} from={S.license + 78} durationInFrames={16} volume={0.16} />
        <Audio name="S3 Holder pill" src={staticFile("audio/ping.wav")} from={S.license + 116} durationInFrames={16} volume={0.16} />

        {/* S4: Pharmacist section */}
        <Audio name="S4 UPPC pill" src={staticFile("audio/ping.wav")} from={S.pharmacist + 56} durationInFrames={16} volume={0.16} />
        <Audio name="S4 Hours pill" src={staticFile("audio/ping.wav")} from={S.pharmacist + 92} durationInFrames={16} volume={0.16} />
        <Audio name="S4 Classic swap" src={staticFile("audio/switch.wav")} from={S.pharmacist + 115} durationInFrames={14} volume={0.18} />

        {/* S5: Live inventory pills */}
        <Audio name="S5 Brand pill" src={staticFile("audio/ping.wav")} from={S.inventory + 60} durationInFrames={14} volume={0.15} />
        <Audio name="S5 Stock pill" src={staticFile("audio/ping.wav")} from={S.inventory + 90} durationInFrames={14} volume={0.15} />
        <Audio name="S5 Date pill" src={staticFile("audio/switch.wav")} from={S.inventory + 122} durationInFrames={14} volume={0.18} />

        {/* S6: QR standee */}
        <Audio name="S6 QR pill" src={staticFile("audio/ping.wav")} from={S.qr + 40} durationInFrames={16} volume={0.16} />
        <Audio name="S6 Print guide swap" src={staticFile("audio/switch.wav")} from={S.qr + 82} durationInFrames={14} volume={0.18} />
        <Audio name="S6 PNG pill" src={staticFile("audio/ding.wav")} from={S.qr + 88} durationInFrames={22} volume={0.18} />

        {/* S7: Admin dashboard */}
        <Audio name="S7 Admin KPI pill" src={staticFile("audio/ping.wav")} from={S.admin + 32} durationInFrames={14} volume={0.16} />
        <Audio name="S7 Bulk CSV swap" src={staticFile("audio/switch.wav")} from={S.admin + 82} durationInFrames={14} volume={0.20} />

        {/* S8: QuantumTech CTA */}
        <Audio name="S8 CTA pop" src={staticFile("audio/oe-button-thunk.wav")} from={S.cta + 46} durationInFrames={16} volume={0.26} />
        <Audio name="S8 Comment typing" src={staticFile("audio/fd-keyboard-clatter.wav")} from={S.cta + 96} durationInFrames={38} volume={0.16} />
        <Audio name="S8 Send click" src={staticFile("audio/click.wav")} from={S.cta + 144} durationInFrames={12} volume={0.28} />
        <Audio name="S8 Final warm chime" src={staticFile("audio/ding.wav")} from={S.cta + 148} durationInFrames={34} volume={0.24} />

        {/* 8-Scene TransitionSeries */}
        <TransitionSeries>
          <TransitionSeries.Sequence name="S1 Lucknow Hook" durationInFrames={PH1_SCENE_DURATIONS.hook}>
            <PH1Scene1Hook />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={slide({ direction: "from-right" })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />
          <TransitionSeries.Sequence name="S2 Redesign Tease" durationInFrames={PH1_SCENE_DURATIONS.tease}>
            <PH1Scene2Tease />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />
          <TransitionSeries.Sequence name="S3 Homepage & License" durationInFrames={PH1_SCENE_DURATIONS.license}>
            <PH1Scene3License />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={slide({ direction: "from-bottom" })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />
          <TransitionSeries.Sequence name="S4 Pharmacist" durationInFrames={PH1_SCENE_DURATIONS.pharmacist}>
            <PH1Scene4Pharmacist />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={slide({ direction: "from-right" })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />
          <TransitionSeries.Sequence name="S5 Live Inventory" durationInFrames={PH1_SCENE_DURATIONS.inventory}>
            <PH1Scene5Inventory />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />
          <TransitionSeries.Sequence name="S6 Counter QR Standee" durationInFrames={PH1_SCENE_DURATIONS.qr}>
            <PH1Scene6QR />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={slide({ direction: "from-bottom" })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />
          <TransitionSeries.Sequence name="S7 Admin Dashboard" durationInFrames={PH1_SCENE_DURATIONS.admin}>
            <PH1Scene7Admin />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={slide({ direction: "from-right" })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />
          <TransitionSeries.Sequence name="S8 QuantumTech CTA" durationInFrames={PH1_SCENE_DURATIONS.cta}>
            <PH1Scene8CTA />
          </TransitionSeries.Sequence>
        </TransitionSeries>

        {/* Global Word-Synced Hinglish Captions (bottom edge at y = 1302px, bottom 30% clean!) */}
        <Ph1Captions />
      </AbsoluteFill>
    </ThemeProvider>
  );
};
