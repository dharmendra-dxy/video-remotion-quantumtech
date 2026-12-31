import { Composition } from "remotion";
import { SchoolReel } from "./SchoolReel";
import { ReelS2RFID, S2_TOTAL_FRAMES } from "./reels/ReelS2RFID";
import { ReelS3Face, S3_TOTAL_FRAMES } from "./reels/ReelS3Face";
import { ReelS4Alert, S4_TOTAL_FRAMES } from "./reels/ReelS4Alert";
import { ReelS5Fees, S5_TOTAL_FRAMES } from "./reels/ReelS5Fees";
import { TOTAL_DURATION_FRAMES, VIDEO_FPS, VIDEO_HEIGHT, VIDEO_WIDTH } from "./design";
import { MedicalShopReel } from "./medical-shop/MedicalShopReel";
import { MED_TOTAL_FRAMES } from "./medical-shop/config";
import { MedicalShopMS2 } from "./medical-shop/ms2/MedicalShopMS2";
import { MS2_TOTAL_FRAMES } from "./medical-shop/ms2/config";
import { MedicalShopMS3 } from "./medical-shop/ms3/MedicalShopMS3";
import { MS3_TOTAL_FRAMES } from "./medical-shop/ms3/config";
import { MedicalShopMS4 } from "./medical-shop/ms4/MedicalShopMS4";
import { MS4_TOTAL_FRAMES } from "./medical-shop/ms4/config";
import { GymReel } from "./gym/GymReel";
import { GYM_TOTAL_FRAMES } from "./gym/config";
import { PharmacyPH1 } from "./pharmacy/ph1/PharmacyPH1";
import { PH1_TOTAL_FRAMES } from "./pharmacy/ph1/config";
import { PharmacyPH2 } from "./pharmacy/ph2/PharmacyPH2";
import { PH2_TOTAL_FRAMES } from "./pharmacy/ph2/config";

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

      {/* Medical Shop · UP FSDA Website Mandate (all 3 registered blue themes, 53.6s) */}
      <Composition
        id="MedicalShopReel-Blue500"
        component={MedicalShopReel}
        durationInFrames={MED_TOTAL_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ themeVariant: "blue500" }}
      />
      <Composition
        id="MedicalShopReel-SkyAiry"
        component={MedicalShopReel}
        durationInFrames={MED_TOTAL_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ themeVariant: "skyAiry" }}
      />
      <Composition
        id="MedicalShopReel-IceCobalt"
        component={MedicalShopReel}
        durationInFrames={MED_TOTAL_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ themeVariant: "iceCobalt" }}
      />

      {/* Medical Shop MS2 · Sharma Ji / WEBSITE CTA (ms2.mp3, 83.6s, all 3 themes) */}
      <Composition
        id="MedicalShopMS2-Blue500"
        component={MedicalShopMS2}
        durationInFrames={MS2_TOTAL_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ themeVariant: "blue500" }}
      />
      <Composition
        id="MedicalShopMS2-SkyAiry"
        component={MedicalShopMS2}
        durationInFrames={MS2_TOTAL_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ themeVariant: "skyAiry" }}
      />
      <Composition
        id="MedicalShopMS2-IceCobalt"
        component={MedicalShopMS2}
        durationInFrames={MS2_TOTAL_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ themeVariant: "iceCobalt" }}
      />

      {/* Medical Shop MS3 · Gupta Ji / MEDICAL STORE CTA (ms3.mp3, 89.2s, all 3 themes) */}
      <Composition
        id="MedicalShopMS3-Blue500"
        component={MedicalShopMS3}
        durationInFrames={MS3_TOTAL_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ themeVariant: "blue500" }}
      />
      <Composition
        id="MedicalShopMS3-SkyAiry"
        component={MedicalShopMS3}
        durationInFrames={MS3_TOTAL_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ themeVariant: "skyAiry" }}
      />
      <Composition
        id="MedicalShopMS3-IceCobalt"
        component={MedicalShopMS3}
        durationInFrames={MS3_TOTAL_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ themeVariant: "iceCobalt" }}
      />

      {/* Medical Shop MS4 · 11 PM Night Shutter -> Website Flow (ms4.mp3, 31.0s, Blue-500 theme) */}
      <Composition
        id="MedicalShopMS4-Blue500"
        component={MedicalShopMS4}
        durationInFrames={MS4_TOTAL_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ themeVariant: "blue500" }}
      />

      {/* GYM · Gym Website from ₹4,999 (skyAiry primary, voiceover slot ready) */}
      <Composition
        id="GymReel-SkyAiry"
        component={GymReel}
        durationInFrames={GYM_TOTAL_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ themeVariant: "skyAiry" }}
      />

      {/* Pharmacy PH1 · Script 1 Lucknow Shutdown Redesign (PharmaEmerald theme, ph1.mp3, 49.6s) */}
      <Composition
        id="PharmacyPH1-Emerald"
        component={PharmacyPH1}
        durationInFrames={PH1_TOTAL_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ themeVariant: "pharmaEmerald" }}
      />

      {/* Pharmacy PH2 · Script 2 Drug Inspector Surprise Panic (PharmaEmerald theme, ph2.mp3, 47.2s) */}
      <Composition
        id="PharmacyPH2-Emerald"
        component={PharmacyPH2}
        durationInFrames={PH2_TOTAL_FRAMES}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{ themeVariant: "pharmaEmerald" }}
      />
    </>
  );
};
