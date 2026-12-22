import React from "react";
import { loadFont } from "@remotion/google-fonts/PlusJakartaSans";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { SCENE_DURATIONS, TRANSITION_FRAMES } from "./design";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Chaos } from "./scenes/Scene2Chaos";
import { Scene3Pain } from "./scenes/Scene3Pain";
import { Scene4Dashboard } from "./scenes/Scene4Dashboard";
import { Scene5Search } from "./scenes/Scene5Search";
import { Scene6Benefits } from "./scenes/Scene6Benefits";
import { Scene7CTA } from "./scenes/Scene7CTA";

loadFont("normal", {
  weights: ["500", "600", "700", "800"],
  subsets: ["latin"],
});

export const SchoolReel: React.FC = () => {
  return (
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
  );
};
