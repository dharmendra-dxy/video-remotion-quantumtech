import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { LimeThread } from "../../components/LimeThread";
import { MarkerHighlight, PillPopup, TopBadge } from "../../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../../design";
import { useTheme } from "../../theme";
import { IconDumbbell, IconMapPinOff, IconTag } from "../components/GymIcons";
import { GymMedia } from "../components/GymMedia";

export const GymScene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  const searchFloat = Math.sin(frame / 18) * 5;

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="68%" glowY="34%" />

      {/* Flowing sky-blue ribbon line guiding eye down from headline toward 3D hero */}
      <LimeThread
        path="M 880 120 C 1020 320, 960 660, 740 820 C 520 980, 260 1000, 120 1160"
        startFrame={2}
        endFrame={28}
        strokeWidth={5}
        color={palette.heroThread}
        dotEnd={{ x: 120, y: 1160 }}
        opacity={0.55}
      />

      {/* Bespoke 3D gym hero (feathered seamlessly on skyAiry, bottom zone strictly text-free) */}
      <GymMedia
        src="gym/s1-gym-hero.jpg"
        isHeroScene
        style={{
          left: 0,
          right: 0,
          bottom: -20,
          height: 1020,
        }}
        objectPosition="center 54%"
        zoomFrom={1.0}
        zoomTo={1.06}
        duration={71}
        fadeStart={0}
        maskDirection="top"
      />

      {/* Top asymmetric editorial header row (LEFT badge + RIGHT price ribbon) */}
      <div
        style={{
          position: "absolute",
          top: 108,
          left: 60,
          right: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <TopBadge text="GYM OWNERS · GOOGLE" dark startFrame={0} />

        {/* On-screen key text badge: Gym website from ₹4,999 */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "11px 22px",
            borderRadius: 999,
            background: palette.heroStampBg,
            border: `1.5px solid ${palette.heroStampBorder}`,
            boxShadow: SHADOW.pill,
            opacity: interpolate(frame, [6, 14], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            scale: interpolate(frame, [6, 18], [0.7, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: SPRING_POP,
              output: "perceptual-scale",
            }),
          }}
        >
          <IconTag size={22} color={palette.heroStampAccent} strokeWidth={2.5} />
          <span
            style={{
              fontSize: 24,
              fontWeight: 800,
              color: palette.heroStampText,
              letterSpacing: "-0.01em",
            }}
          >
            From <span style={{ color: palette.heroStampAccent }}>₹4,999</span>
          </span>
        </div>
      </div>

      {/* Left-aligned bold hook headline (distinct from centered School/Med hooks!) */}
      <div
        style={{
          position: "absolute",
          top: 204,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          textAlign: "left",
        }}
      >
        <div
          style={{
            fontSize: 84,
            fontWeight: 800,
            lineHeight: 1.07,
            letterSpacing: "-0.038em",
            color: palette.heroText,
            opacity: interpolate(frame, [2, 16], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(frame, [2, 20], [32, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE_OUT,
            })}px`,
          }}
        >
          Aapka gym
          <br />
          Google par
          <br />
          <MarkerHighlight
            color={COLORS.red}
            textColor="#ffffff"
            startFrame={14}
            duration={12}
            paddingX={22}
            radius={22}
          >
            kahan hai?
          </MarkerHighlight>
        </div>

        {/* Subheadline: required on-screen text */}
        <div
          style={{
            marginTop: 28,
            fontSize: 33,
            fontWeight: 700,
            color: palette.heroSubtext,
            lineHeight: 1.32,
            letterSpacing: "-0.015em",
            opacity: interpolate(frame, [8, 18], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(frame, [8, 18], [16, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE_OUT,
            })}px`,
          }}
        >
          Gym website from{" "}
          <span style={{ color: palette.heroAccentText, fontWeight: 800 }}>₹4,999</span>
        </div>
      </div>

      {/* Diagnostic dual pill row tucked comfortably around y = 690–790 */}
      <div
        style={{
          position: "absolute",
          top: 676,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          gap: 18,
          alignItems: "center",
        }}
      >
        <PillPopup
          icon={<IconMapPinOff size={24} color={COLORS.red} strokeWidth={2.4} />}
          iconBg={COLORS.redBg}
          text="Google par missing?"
          subtext="Photos · Timing · Fees"
          startFrame={24}
          tiltDeg={-2.2}
        />

        <PillPopup
          icon={<IconDumbbell size={24} color={palette.heroStampAccent} strokeWidth={2.4} />}
          iconBg="rgba(56, 189, 248, 0.2)"
          text="Website Ready"
          subtext="Starting ₹4,999"
          startFrame={34}
          tiltDeg={1.8}
          dark
        />
      </div>

      {/* Floating search query chip pinned right-side above hero (y = 820–900 << 1320) */}
      <div
        style={{
          position: "absolute",
          top: 822,
          right: 60,
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          background: "rgba(255,255,255,0.94)",
          border: "1.5px solid rgba(14,165,233,0.28)",
          borderRadius: 999,
          padding: "14px 26px",
          boxShadow: SHADOW.pill,
          opacity: interpolate(frame, [42, 50], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [42, 54], [0.75, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: SPRING_POP,
            output: "perceptual-scale",
          }),
          translate: `0px ${searchFloat}px`,
        }}
      >
        <span
          style={{
            width: 12,
            height: 12,
            borderRadius: 999,
            background: COLORS.red,
          }}
        />
        <span
          style={{
            fontSize: 26,
            fontWeight: 700,
            color: palette.heroText,
            letterSpacing: "-0.015em",
          }}
        >
          “gym near me”
        </span>
        <span
          style={{
            fontSize: 22,
            fontWeight: 700,
            color: COLORS.red,
            background: COLORS.redBg,
            padding: "4px 12px",
            borderRadius: 999,
          }}
        >
          Not found
        </span>
      </div>
    </AbsoluteFill>
  );
};
