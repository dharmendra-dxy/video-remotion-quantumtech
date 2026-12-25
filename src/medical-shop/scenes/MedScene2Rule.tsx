import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { IconCheckCircle } from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { MarkerHighlight, PillPopup, TopBadge, WavyUnderline } from "../../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY } from "../../design";
import { useTheme } from "../../theme";
import { UPDistrictMap } from "../components/IndiaUPMaps";
import { IconStore } from "../components/MedicalIcons";

/**
 * Synced to ms1.mp3 (11.40s – 22.80s -> 0 .. 342 f):
 * 11.4–15.5s (0–123f):   "1 November se Uttar Pradesh mein naya niyam laagu ho chuka hai."
 * 15.5–20.4s (123–270f): "Retail pharmacy ho ya hospital pharmacy — apni public website honi chahiye."
 * 20.4–22.8s (270–342f): "Aur us website par kya-kya hona chahiye?"
 */
export const MedScene2Rule: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="62%" />

      <LimeThread
        path="M -30 900 C 180 840, 420 940, 680 865 C 880 805, 980 870, 1110 840"
        startFrame={10}
        endFrame={52}
        strokeWidth={4.5}
        color={palette.lightThread}
        opacity={0.32}
      />

      {/* Official Vector Uttar Pradesh Map (all 75 districts, Lucknow highlighted!) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 150,
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
        }}
      >
        <UPDistrictMap startFrame={4} lucknowAlertFrame={22} width={960} height={815} />
      </div>

      {/* Header block */}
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
        <TopBadge text="1 November Se Laagu · Uttar Pradesh" dark={false} startFrame={0} />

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
          UP mein ab{" "}
          <span
            style={{
              color: palette.lightAccentText,
              position: "relative",
              display: "inline-block",
            }}
          >
            Public Website
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}>
              <WavyUnderline
                color={palette.lightUnderline}
                startFrame={18}
                duration={18}
                strokeWidth={8}
              />
            </div>
          </span>
          <br />
          zaroori hai!
        </div>

        <div
          style={{
            fontSize: 30,
            fontWeight: 600,
            color: palette.lightSubtext,
            lineHeight: 1.32,
            maxWidth: 880,
            opacity: interpolate(frame, [252, 274], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Website par yeh{" "}
          <MarkerHighlight
            color={palette.lightHighlightBg}
            textColor={palette.lightHighlightText}
            startFrame={266}
            duration={14}
            paddingX={14}
            radius={12}
          >
            4 details
          </MarkerHighlight>{" "}
          hona zaroori hai:
        </div>
      </div>

      {/* Retail & Hospital Pharmacy Pills synced to 15.5–20.4s */}
      <div style={{ position: "absolute", left: 56, top: 530 }}>
        <PillPopup
          icon={<IconStore size={24} color={palette.lightAccentText} />}
          iconBg={COLORS.iceBg}
          text="Retail Pharmacy"
          startFrame={122}
          tiltDeg={-2.8}
        />
      </div>

      <div style={{ position: "absolute", right: 56, top: 615 }}>
        <PillPopup
          icon={<IconCheckCircle size={24} color={COLORS.teal} />}
          iconBg={COLORS.tealBg}
          text="Hospital Pharmacy"
          startFrame={158}
          tiltDeg={2.8}
        />
      </div>

      <div style={{ position: "absolute", left: 68, top: 735 }}>
        <PillPopup
          icon={<IconCheckCircle size={22} color="#ffffff" />}
          iconBg={palette.lightAccentText}
          text="Both Need a Public Website!"
          dark
          startFrame={204}
          tiltDeg={-1.5}
        />
      </div>
    </AbsoluteFill>
  );
};
