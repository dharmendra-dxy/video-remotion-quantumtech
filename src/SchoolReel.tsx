import React from "react";
import { Audio } from "@remotion/media";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { AbsoluteFill, interpolate, staticFile } from "remotion";
import { SCENE_DURATIONS, TOTAL_DURATION_FRAMES, TRANSITION_FRAMES } from "./design";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Chaos } from "./scenes/Scene2Chaos";
import { Scene3Pain } from "./scenes/Scene3Pain";
import { Scene4Dashboard } from "./scenes/Scene4Dashboard";
import { Scene5Search } from "./scenes/Scene5Search";
import { Scene6Benefits } from "./scenes/Scene6Benefits";
import { Scene7CTA } from "./scenes/Scene7CTA";
import { ThemeProvider, type ThemeVariantId } from "./theme";

loadFont("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

export type SchoolReelProps = {
  readonly themeVariant?: ThemeVariantId;
};

/**
 * Global scene start frames (accounting for 12-frame overlaps):
 * - S1 Hook:      0   .. 144  (0.00s – 4.40s visible before cut)
 * - S2 Chaos:     132 .. 288  (4.40s – 9.20s)
 * - S3 Pain:      276 .. 416  (9.20s – 13.45s)
 * - S4 Dashboard: 404 .. 534  (13.45s – 17.40s)
 * - S5 Search:    522 .. 650  (17.40s – 21.25s)
 * - S6 Benefits:  638 .. 749  (21.25s – 24.55s)
 * - S7 CTA:       737 .. 936  (24.55s – 31.20s)
 * Total: 936 frames = 31.20s (voiceover s1.mp3 is 30.12s = 904 frames)
 */
export const SchoolReel: React.FC<SchoolReelProps> = ({ themeVariant = "blue500" }) => {
  return (
    <ThemeProvider variant={themeVariant}>
      <AbsoluteFill>
        {/* Primary Voiceover (30.12s = 904 frames) */}
        <Audio
          name="Voiceover (s1.mp3)"
          src={staticFile("audio/reels/s1.mp3")}
          durationInFrames={904}
          volume={1}
        />

        {/* Ducked background music bed so the voice stays crystal clear */}
        <Audio
          name="Background music"
          src={staticFile("audio/bg-music.wav")}
          durationInFrames={TOTAL_DURATION_FRAMES}
          volume={(f) =>
            interpolate(
              f,
              [0, 24, TOTAL_DURATION_FRAMES - 54, TOTAL_DURATION_FRAMES],
              [0, 0.07, 0.07, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            )
          }
        />

        {/* Subtle scene transition SFX synced to cut frames */}
        <Audio name="S1->S2 whoosh" src={staticFile("audio/whoosh.wav")} from={132} durationInFrames={24} volume={0.22} />
        <Audio name="S2->S3 whip" src={staticFile("audio/whip.wav")} from={276} durationInFrames={20} volume={0.18} />
        <Audio name="S3->S4 whoosh" src={staticFile("audio/whoosh.wav")} from={404} durationInFrames={24} volume={0.26} />
        <Audio name="S4->S5 whoosh" src={staticFile("audio/whoosh.wav")} from={522} durationInFrames={24} volume={0.22} />
        <Audio name="S5->S6 whip" src={staticFile("audio/whip.wav")} from={638} durationInFrames={20} volume={0.20} />
        <Audio name="S6->S7 whoosh" src={staticFile("audio/whoosh.wav")} from={737} durationInFrames={24} volume={0.24} />

        {/* S1 Hook cues (0..132) */}
        <Audio name="Still on paper popup" src={staticFile("audio/ping.wav")} from={36} durationInFrames={18} volume={0.16} />
        <Audio name="1997 red highlight" src={staticFile("audio/ob-paper-thud.wav")} from={68} durationInFrames={14} volume={0.22} />
        <Audio name="Manual entry popup" src={staticFile("audio/ping.wav")} from={78} durationInFrames={18} volume={0.14} />

        {/* S2 Chaos register slams (scene starts at 132) */}
        <Audio name="Attendance copy thud" src={staticFile("audio/ob-paper-thud.wav")} from={146} durationInFrames={14} volume={0.28} />
        <Audio name="Fees register thud" src={staticFile("audio/ob-paper-thud.wav")} from={184} durationInFrames={14} volume={0.28} />
        <Audio name="Result file thud" src={staticFile("audio/ob-paper-thud.wav")} from={224} durationInFrames={14} volume={0.28} />

        {/* S3 Pain moment (scene starts at 276) */}
        <Audio name="Principal chat ping" src={staticFile("audio/ping.wav")} from={286} durationInFrames={18} volume={0.18} />
        <Audio name="Page turn 1" src={staticFile("audio/page-turn.wav")} from={324} durationInFrames={20} volume={0.26} />
        <Audio name="Page turn 2" src={staticFile("audio/page-turn.wav")} from={348} durationInFrames={20} volume={0.24} />
        <Audio name="Clock tick" src={staticFile("audio/clock-tick.wav")} from={348} durationInFrames={36} volume={0.15} />

        {/* S4 Dashboard reveal (scene starts at 404) */}
        <Audio name="Dashboard reveal chime" src={staticFile("audio/ding.wav")} from={416} durationInFrames={34} volume={0.20} />
        <Audio name="Attendance chip" src={staticFile("audio/switch.wav")} from={440} durationInFrames={16} volume={0.16} />
        <Audio name="Fees chip" src={staticFile("audio/switch.wav")} from={454} durationInFrames={16} volume={0.16} />
        <Audio name="Results chip" src={staticFile("audio/switch.wav")} from={468} durationInFrames={16} volume={0.16} />

        {/* S5 Student search (scene starts at 522) */}
        <Audio name="Search typing" src={staticFile("audio/fd-keyboard-clatter.wav")} from={532} durationInFrames={34} volume={0.15} />
        <Audio name="Profile card chime" src={staticFile("audio/ding.wav")} from={574} durationInFrames={34} volume={0.22} />
        <Audio name="Found 0.2s badge" src={staticFile("audio/ping.wav")} from={616} durationInFrames={18} volume={0.18} />

        {/* S6 Benefits cards (scene starts at 638) */}
        <Audio name="Kam kagaz snap" src={staticFile("audio/switch.wav")} from={646} durationInFrames={16} volume={0.18} />
        <Audio name="Kam bhaag-daud snap" src={staticFile("audio/switch.wav")} from={672} durationInFrames={16} volume={0.18} />
        <Audio name="Zyada control punch" src={staticFile("audio/oe-button-thunk.wav")} from={700} durationInFrames={18} volume={0.28} />

        {/* S7 CTA (scene starts at 737) */}
        <Audio name="CTA button pop" src={staticFile("audio/oe-button-thunk.wav")} from={799} durationInFrames={18} volume={0.26} />
        <Audio name="Comment typing" src={staticFile("audio/fd-keyboard-clatter.wav")} from={815} durationInFrames={28} volume={0.15} />
        <Audio name="Send click" src={staticFile("audio/click.wav")} from={851} durationInFrames={16} volume={0.28} />
        <Audio name="CTA chime" src={staticFile("audio/ding.wav")} from={856} durationInFrames={36} volume={0.22} />

        <TransitionSeries>
          <TransitionSeries.Sequence name="S1 Hook" durationInFrames={SCENE_DURATIONS.hook}>
            <Scene1Hook />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={slide({ direction: "from-right" })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />

          <TransitionSeries.Sequence name="S2 Registers Chaos" durationInFrames={SCENE_DURATIONS.chaos}>
            <Scene2Chaos />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />

          <TransitionSeries.Sequence name="S3 Principal Pain" durationInFrames={SCENE_DURATIONS.pain}>
            <Scene3Pain />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={slide({ direction: "from-bottom" })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />

          <TransitionSeries.Sequence name="S4 One Dashboard" durationInFrames={SCENE_DURATIONS.dashboard}>
            <Scene4Dashboard />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={slide({ direction: "from-right" })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />

          <TransitionSeries.Sequence name="S5 Student Search" durationInFrames={SCENE_DURATIONS.search}>
            <Scene5Search />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={fade()}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />

          <TransitionSeries.Sequence name="S6 Benefits Trio" durationInFrames={SCENE_DURATIONS.benefits}>
            <Scene6Benefits />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={slide({ direction: "from-bottom" })}
            timing={linearTiming({ durationInFrames: TRANSITION_FRAMES })}
          />

          <TransitionSeries.Sequence name="S7 Free Demo CTA" durationInFrames={SCENE_DURATIONS.cta}>
            <Scene7CTA />
          </TransitionSeries.Sequence>
        </TransitionSeries>
      </AbsoluteFill>
    </ThemeProvider>
  );
};
