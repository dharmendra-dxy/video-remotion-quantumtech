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
  MS4_SCENE_DURATIONS,
  MS4_SCENE_STARTS,
  MS4_TOTAL_FRAMES,
  MS4_VOICEOVER_FRAMES,
} from "./config";
import { HinglishCaptions } from "./HinglishCaptions";
import {
  MS4Scene1ShutterHook,
  MS4Scene2MissedCall,
  MS4Scene3LostCustomer,
  MS4Scene4PhoneFlow,
  MS4Scene5PharmacistMorning,
  MS4Scene6ConnectedPromise,
  MS4Scene7ShareCTA,
} from "./scenes";

loadPlusJakarta("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

loadDevanagari("normal", {
  weights: ["700", "800"],
  subsets: ["devanagari"],
});

export type MedicalShopMS4Props = {
  readonly themeVariant?: ThemeVariantId;
};

/**
 * QuantumTech Digital — Medical Shop MS4 Reel (Blue-500 theme)
 * "रात 11 बजे, दवा ख़त्म!" — 3D night shutter slam -> phone flow -> morning pharmacist tick & delivery.
 * Synced strictly to `public/audio/medical-shop/ms4.mp3` (29.57s = 887f), total 930f (31.00s).
 */
export const MedicalShopMS4: React.FC<MedicalShopMS4Props> = ({
  themeVariant = "blue500",
}) => {
  const S = MS4_SCENE_STARTS;

  return (
    <ThemeProvider variant={themeVariant}>
      <AbsoluteFill>
        {/* Primary Voiceover (ms4.mp3: 29.57s = 887 frames) */}
        <Audio
          name="Voiceover (ms4.mp3)"
          src={staticFile("audio/medical-shop/ms4.mp3")}
          durationInFrames={MS4_VOICEOVER_FRAMES}
          volume={1}
        />

        {/* Subtle ducked background music bed (starts gently after tense whisper opening) */}
        <Audio
          name="Background music"
          src={staticFile("audio/bg-music.wav")}
          durationInFrames={MS4_TOTAL_FRAMES}
          volume={(f) =>
            interpolate(
              f,
              [0, 30, 355, 385, MS4_TOTAL_FRAMES - 48, MS4_TOTAL_FRAMES],
              [0, 0.045, 0.055, 0.085, 0.085, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            )
          }
        />

        {/* Scene transition SFX */}
        <Audio name="S1->S2 whoosh" src={staticFile("audio/whoosh.wav")} from={S.missedCall} durationInFrames={20} volume={0.22} />
        <Audio name="S2->S3 whip" src={staticFile("audio/whip.wav")} from={S.lostCustomer} durationInFrames={18} volume={0.18} />
        <Audio name="S3->S4 reveal whoosh" src={staticFile("audio/whoosh.wav")} from={S.phoneFlow} durationInFrames={24} volume={0.26} />
        <Audio name="S4->S5 whoosh" src={staticFile("audio/whoosh.wav")} from={S.pharmacistMorning} durationInFrames={20} volume={0.22} />
        <Audio name="S5->S6 whip" src={staticFile("audio/whip.wav")} from={S.connectedPromise} durationInFrames={18} volume={0.18} />
        <Audio name="S6->S7 whoosh" src={staticFile("audio/whoosh.wav")} from={S.shareCta} durationInFrames={22} volume={0.22} />

        {/* S1: Heavy shutter slam + दवा ख़त्म alert */}
        <Audio name="S1 Shutter slam thud" src={staticFile("audio/ob-paper-thud.wav")} from={26} durationInFrames={16} volume={0.44} />
        <Audio name="S1 Shutter lock latch" src={staticFile("audio/oe-button-thunk.wav")} from={28} durationInFrames={18} volume={0.34} />
        <Audio name="S1 Dawa khatam pop" src={staticFile("audio/ping.wav")} from={58} durationInFrames={16} volume={0.16} />

        {/* S2: Ringing tension + Missed Call beep */}
        <Audio name="S2 Clock tick tension" src={staticFile("audio/clock-tick.wav")} from={S.missedCall + 18} durationInFrames={44} volume={0.14} />
        <Audio name="S2 Missed call alert" src={staticFile("audio/fd-error-beep.wav")} from={S.missedCall + 68} durationInFrames={16} volume={0.18} />
        <Audio name="S2 Missed badge ping" src={staticFile("audio/ping.wav")} from={S.missedCall + 74} durationInFrames={16} volume={0.15} />

        {/* S3: Redirect lost customer */}
        <Audio name="S3 Walk away whip" src={staticFile("audio/whip.wav")} from={S.lostCustomer + 72} durationInFrames={18} volume={0.20} />
        <Audio name="S3 Customer lost beep" src={staticFile("audio/fd-error-beep.wav")} from={S.lostCustomer + 78} durationInFrames={14} volume={0.14} />

        {/* S4: Reassuring website lights up + Search + Upload + Request */}
        <Audio name="S4 Website chime" src={staticFile("audio/ding.wav")} from={S.phoneFlow + 18} durationInFrames={28} volume={0.24} />
        <Audio name="S4 Typing medicine search" src={staticFile("audio/fd-keyboard-clatter.wav")} from={S.phoneFlow + 88} durationInFrames={28} volume={0.14} />
        <Audio name="S4 Upload switch" src={staticFile("audio/switch.wav")} from={S.phoneFlow + 128} durationInFrames={14} volume={0.18} />
        <Audio name="S4 Upload complete ping" src={staticFile("audio/ping.wav")} from={S.phoneFlow + 152} durationInFrames={16} volume={0.18} />
        <Audio name="S4 Request submitted thunk" src={staticFile("audio/oe-button-thunk.wav")} from={S.phoneFlow + 162} durationInFrames={16} volume={0.24} />

        {/* S5: Pharmacist check + Confirm tick + Delivery slot */}
        <Audio name="S5 Morning check ping" src={staticFile("audio/ping.wav")} from={S.pharmacistMorning + 10} durationInFrames={16} volume={0.16} />
        <Audio name="S5 Order pakka ding" src={staticFile("audio/ding.wav")} from={S.pharmacistMorning + 58} durationInFrames={28} volume={0.24} />
        <Audio name="S5 Delivery slot switch" src={staticFile("audio/switch.wav")} from={S.pharmacistMorning + 98} durationInFrames={16} volume={0.18} />
        <Audio name="S5 Delivery box pop" src={staticFile("audio/ping.wav")} from={S.pharmacistMorning + 108} durationInFrames={16} volume={0.16} />

        {/* S6: Trust promise card */}
        <Audio name="S6 Connected card punch" src={staticFile("audio/oe-button-thunk.wav")} from={S.connectedPromise + 34} durationInFrames={16} volume={0.22} />

        {/* S7: Warm share CTA */}
        <Audio name="S7 Share button pop" src={staticFile("audio/oe-button-thunk.wav")} from={S.shareCta + 18} durationInFrames={16} volume={0.22} />
        <Audio name="S7 Final warm chime" src={staticFile("audio/ding.wav")} from={S.shareCta + 28} durationInFrames={34} volume={0.22} />

        {/* 7-Scene TransitionSeries */}
        <TransitionSeries>
          <TransitionSeries.Sequence
            name="S1 Night Shutter Hook"
            durationInFrames={MS4_SCENE_DURATIONS.shutterHook}
          >
            <MS4Scene1ShutterHook />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={slide({ direction: "from-right" })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />
          <TransitionSeries.Sequence
            name="S2 Missed Call"
            durationInFrames={MS4_SCENE_DURATIONS.missedCall}
          >
            <MS4Scene2MissedCall />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />
          <TransitionSeries.Sequence
            name="S3 Lost Customer"
            durationInFrames={MS4_SCENE_DURATIONS.lostCustomer}
          >
            <MS4Scene3LostCustomer />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={slide({ direction: "from-bottom" })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />
          <TransitionSeries.Sequence
            name="S4 Phone Lights Up"
            durationInFrames={MS4_SCENE_DURATIONS.phoneFlow}
          >
            <MS4Scene4PhoneFlow />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={slide({ direction: "from-right" })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />
          <TransitionSeries.Sequence
            name="S5 Pharmacist Morning"
            durationInFrames={MS4_SCENE_DURATIONS.pharmacistMorning}
          >
            <MS4Scene5PharmacistMorning />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />
          <TransitionSeries.Sequence
            name="S6 Connected Promise"
            durationInFrames={MS4_SCENE_DURATIONS.connectedPromise}
          >
            <MS4Scene6ConnectedPromise />
          </TransitionSeries.Sequence>
          <TransitionSeries.Transition
            presentation={slide({ direction: "from-bottom" })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />
          <TransitionSeries.Sequence
            name="S7 Share CTA"
            durationInFrames={MS4_SCENE_DURATIONS.shareCta}
          >
            <MS4Scene7ShareCTA />
          </TransitionSeries.Sequence>
        </TransitionSeries>

        {/* Global Word-Synced Hinglish Captions (strictly above bottom 30% zone) */}
        <HinglishCaptions />
      </AbsoluteFill>
    </ThemeProvider>
  );
};
