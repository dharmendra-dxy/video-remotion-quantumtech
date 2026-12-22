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

export const SchoolReel: React.FC<SchoolReelProps> = ({ themeVariant = "blue500" }) => {
  return (
    <ThemeProvider variant={themeVariant}>
      <AbsoluteFill>
        {/* Background music bed (imported from reference repo) with gentle fade-in/out */}
        <Audio
          name="Background music"
          src={staticFile("audio/bg-music.wav")}
          durationInFrames={TOTAL_DURATION_FRAMES}
          volume={(f) =>
            interpolate(
              f,
              [0, 30, TOTAL_DURATION_FRAMES - 60, TOTAL_DURATION_FRAMES],
              [0, 0.14, 0.14, 0],
              { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
            )
          }
        />

        {/* Scene transitions SFX */}
        <Audio name="S1->S2 whoosh" src={staticFile("audio/whoosh.wav")} from={135} durationInFrames={24} volume={0.36} />
        <Audio name="S2->S3 whip" src={staticFile("audio/whip.wav")} from={315} durationInFrames={20} volume={0.28} />
        <Audio name="S3->S4 whoosh" src={staticFile("audio/whoosh.wav")} from={465} durationInFrames={24} volume={0.40} />
        <Audio name="S4->S5 whoosh" src={staticFile("audio/whoosh.wav")} from={630} durationInFrames={24} volume={0.34} />
        <Audio name="S5->S6 whip" src={staticFile("audio/whip.wav")} from={810} durationInFrames={20} volume={0.30} />
        <Audio name="S6->S7 whoosh" src={staticFile("audio/whoosh.wav")} from={915} durationInFrames={24} volume={0.38} />

        {/* S1 Hook popups */}
        <Audio name="Hook popup 1" src={staticFile("audio/ping.wav")} from={42} durationInFrames={20} volume={0.24} />
        <Audio name="Hook popup 2" src={staticFile("audio/ping.wav")} from={60} durationInFrames={20} volume={0.22} />

        {/* S2 Chaos register slams & popups (starts at frame 135) */}
        <Audio name="Attendance copy thud" src={staticFile("audio/ob-paper-thud.wav")} from={153} durationInFrames={16} volume={0.48} />
        <Audio name="Attendance popup ping" src={staticFile("audio/ping.wav")} from={161} durationInFrames={20} volume={0.22} />
        <Audio name="Fees register thud" src={staticFile("audio/ob-paper-thud.wav")} from={187} durationInFrames={16} volume={0.48} />
        <Audio name="Fees popup ping" src={staticFile("audio/ping.wav")} from={195} durationInFrames={20} volume={0.22} />
        <Audio name="Result file thud" src={staticFile("audio/ob-paper-thud.wav")} from={223} durationInFrames={16} volume={0.48} />
        <Audio name="Result popup ping" src={staticFile("audio/ping.wav")} from={231} durationInFrames={20} volume={0.22} />

        {/* S3 Pain moment (starts at frame 315) */}
        <Audio name="Principal message ping" src={staticFile("audio/ping.wav")} from={333} durationInFrames={20} volume={0.30} />
        <Audio name="Page turn 1" src={staticFile("audio/page-turn.wav")} from={355} durationInFrames={22} volume={0.38} />
        <Audio name="Page turn 2" src={staticFile("audio/page-turn.wav")} from={383} durationInFrames={22} volume={0.36} />
        <Audio name="Clock tick waiting" src={staticFile("audio/clock-tick.wav")} from={393} durationInFrames={45} volume={0.24} />
        <Audio name="Not found alert" src={staticFile("audio/fd-error-beep.wav")} from={405} durationInFrames={18} volume={0.18} />

        {/* S4 Dashboard reveal (starts at frame 465) */}
        <Audio name="Dashboard reveal chime" src={staticFile("audio/ding.wav")} from={478} durationInFrames={36} volume={0.28} />
        <Audio name="Attendance chip" src={staticFile("audio/switch.wav")} from={515} durationInFrames={18} volume={0.26} />
        <Audio name="Fees chip" src={staticFile("audio/switch.wav")} from={529} durationInFrames={18} volume={0.26} />
        <Audio name="Results chip" src={staticFile("audio/switch.wav")} from={543} durationInFrames={18} volume={0.26} />

        {/* S5 Student search (starts at frame 630) */}
        <Audio name="Search typing" src={staticFile("audio/fd-keyboard-clatter.wav")} from={650} durationInFrames={40} volume={0.24} />
        <Audio name="Profile card chime" src={staticFile("audio/ding.wav")} from={696} durationInFrames={38} volume={0.32} />
        <Audio name="Attendance tile" src={staticFile("audio/switch.wav")} from={712} durationInFrames={18} volume={0.24} />
        <Audio name="Fees tile" src={staticFile("audio/switch.wav")} from={728} durationInFrames={18} volume={0.24} />
        <Audio name="Result tile" src={staticFile("audio/switch.wav")} from={744} durationInFrames={18} volume={0.24} />
        <Audio name="Found 0.2s badge" src={staticFile("audio/ping.wav")} from={756} durationInFrames={20} volume={0.26} />

        {/* S6 Benefits cards (starts at frame 810) */}
        <Audio name="Benefit 1 snap" src={staticFile("audio/switch.wav")} from={824} durationInFrames={18} volume={0.28} />
        <Audio name="Benefit 2 snap" src={staticFile("audio/switch.wav")} from={846} durationInFrames={18} volume={0.28} />
        <Audio name="Zyada control punch" src={staticFile("audio/oe-button-thunk.wav")} from={868} durationInFrames={20} volume={0.44} />

        {/* S7 CTA (starts at frame 915) */}
        <Audio name="CTA button pop" src={staticFile("audio/oe-button-thunk.wav")} from={935} durationInFrames={20} volume={0.42} />
        <Audio name="Comment typing" src={staticFile("audio/fd-keyboard-clatter.wav")} from={953} durationInFrames={30} volume={0.24} />
        <Audio name="Send click" src={staticFile("audio/click.wav")} from={989} durationInFrames={16} volume={0.42} />
        <Audio name="CTA chime" src={staticFile("audio/ding.wav")} from={995} durationInFrames={40} volume={0.30} />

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
