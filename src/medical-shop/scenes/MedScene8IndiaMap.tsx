import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { IconAlertCircle } from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { MarkerHighlight, PillPopup, TopBadge, WavyUnderline } from "../../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY } from "../../design";
import { useTheme } from "../../theme";
import { IndiaStatesMap } from "../components/IndiaUPMaps";
import { IconGlobe } from "../components/MedicalIcons";

export const MedScene8IndiaMap: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="58%" />

      <LimeThread
        path="M -20 920 C 180 860, 440 960, 720 880 C 900 830, 1000 890, 1110 865"
        startFrame={6}
        endFrame={48}
        strokeWidth={4.5}
        color={palette.lightThread}
        opacity={0.32}
      />

      {/* Official Vector India Map highlighting UP first, then rippling across states */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 96,
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
        }}
      >
        <IndiaStatesMap startFrame={4} rippleStartFrame={54} width={920} height={1020} />
      </div>

      {/* Header (strictly top safe zone) */}
      <div
        style={{
          position: "absolute",
          top: 108,
          left: 68,
          right: 68,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 18,
        }}
      >
        <TopBadge text="Pan-India Warning · Be Prepared" dark={false} startFrame={0} />

        <div
          style={{
            fontSize: 70,
            fontWeight: 800,
            lineHeight: 1.07,
            letterSpacing: "-0.035em",
            color: palette.lightText,
            opacity: interpolate(frame, [2, 16], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(frame, [2, 20], [30, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE_OUT,
            })}px`,
          }}
        >
          Sirf{" "}
          <MarkerHighlight
            color="#ef4444"
            textColor="#ffffff"
            startFrame={20}
            duration={14}
            paddingX={18}
            radius={16}
          >
            UP
          </MarkerHighlight>{" "}
          nahi —
          <br />
          kal{" "}
          <span
            style={{
              color: palette.lightAccentText,
              position: "relative",
              display: "inline-block",
            }}
          >
            aapka state
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}>
              <WavyUnderline
                color={palette.lightUnderline}
                startFrame={68}
                duration={18}
                strokeWidth={8}
              />
            </div>
          </span>{" "}
          bhi!
        </div>

        <div
          style={{
            fontSize: 29,
            fontWeight: 600,
            color: palette.lightSubtext,
            lineHeight: 1.3,
            maxWidth: 860,
            opacity: interpolate(frame, [18, 34], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Aaj Uttar Pradesh mein shuru hua hai — jaldi hi poore India mein aa sakta hai.
        </div>
      </div>

      {/* Floating pills strictly above y = 1320px */}
      <div style={{ position: "absolute", left: 56, top: 530 }}>
        <PillPopup
          icon={<IconAlertCircle size={22} color={COLORS.red} />}
          iconBg={COLORS.redBg}
          text="Aaj: Uttar Pradesh"
          startFrame={36}
          tiltDeg={-2.5}
        />
      </div>

      <div style={{ position: "absolute", right: 56, top: 610 }}>
        <PillPopup
          icon={<IconGlobe size={22} color={palette.lightAccentText} />}
          iconBg={COLORS.iceBg}
          text="Kal: Aapka State?"
          startFrame={88}
          tiltDeg={2.5}
        />
      </div>
    </AbsoluteFill>
  );
};
