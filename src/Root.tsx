import { Composition } from "remotion";
import { SchoolReel } from "./SchoolReel";
import { TOTAL_DURATION_FRAMES, VIDEO_FPS, VIDEO_HEIGHT, VIDEO_WIDTH } from "./design";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="SchoolReel"
        component={SchoolReel}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
    </>
  );
};
