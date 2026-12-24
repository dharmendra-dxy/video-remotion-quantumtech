import { Composition } from "remotion";
import { SchoolReel } from "./SchoolReel";
import { ReelS2RFID, S2_TOTAL_FRAMES } from "./reels/ReelS2RFID";
import { ReelS3Face, S3_TOTAL_FRAMES } from "./reels/ReelS3Face";
import { ReelS4Alert, S4_TOTAL_FRAMES } from "./reels/ReelS4Alert";
import { ReelS5Fees, S5_TOTAL_FRAMES } from "./reels/ReelS5Fees";
import { TOTAL_DURATION_FRAMES, VIDEO_FPS, VIDEO_HEIGHT, VIDEO_WIDTH } from "./design";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* S1 · Register vs software (3 theme presets) */}
      <Composition
        id="SchoolReel-Blue500"
        component={SchoolReel}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ themeVariant: "blue500" }}
      />
      <Composition
        id="SchoolReel-SkyAiry"
        component={SchoolReel}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ themeVariant: "skyAiry" }}
      />
      <Composition
        id="SchoolReel-IceCobalt"
        component={SchoolReel}
        durationInFrames={TOTAL_DURATION_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ themeVariant: "iceCobalt" }}
      />

      {/* S2 · RFID attendance (skyAiry theme) */}
      <Composition
        id="ReelS2-RFID"
        component={ReelS2RFID}
        durationInFrames={S2_TOTAL_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      {/* S3 · Face attendance (Blue-500 theme) */}
      <Composition
        id="ReelS3-Face"
        component={ReelS3Face}
        durationInFrames={S3_TOTAL_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      {/* S4 · Absent alert (IceCobalt theme) */}
      <Composition
        id="ReelS4-Alert"
        component={ReelS4Alert}
        durationInFrames={S4_TOTAL_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />

      {/* S5 · Fee reminders (Blue-500 theme) */}
      <Composition
        id="ReelS5-Fees"
        component={ReelS5Fees}
        durationInFrames={S5_TOTAL_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
      />
    </>
  );
};
