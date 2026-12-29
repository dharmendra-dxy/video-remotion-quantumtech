import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { IconAlertCircle, IconCheckCircle } from "../../components/Icons";
import { MarkerHighlight, PillPopup, TopBadge } from "../../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../../design";
import { useTheme } from "../../theme";
import { IconArrowRight, IconMapPinOff, IconStar } from "../components/GymIcons";
import { GymMedia } from "../components/GymMedia";

export const GymScene3LostLead: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  // Animated progress of customer dot skipping past "Your Gym" to "Next Gym"
  const hopProgress = interpolate(frame, [42, 82], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  // Quadratic bezier dot coordinates along the skip arc (inside 952x120 SVG)
  const t = hopProgress;
  const p0x = 180;
  const p0y = 84;
  const p1x = 476;
  const p1y = -4;
  const p2x = 772;
  const p2y = 84;
  const dotX = (1 - t) * (1 - t) * p0x + 2 * (1 - t) * t * p1x + t * t * p2x;
  const dotY = (1 - t) * (1 - t) * p0y + 2 * (1 - t) * t * p1y + t * t * p2y;

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="28%" glowY="74%" />

      {/* 3D Worried Gym Owner anchored BOTTOM-LEFT (different placement from centered chars!) */}
      <GymMedia
        src="gym/s3-gym-owner-stressed.jpg"
        isHeroScene
        style={{
          left: -40,
          bottom: -20,
          width: 780,
          height: 920,
        }}
        objectPosition="center 16%"
        zoomFrom={1.0}
        zoomTo={1.05}
        duration={121}
        fadeStart={2}
        maskDirection="top-right"
      />

      {/* RIGHT-ALIGNED editorial header (distinct contrast vs S1 left & S2 center!) */}
      <div
        style={{
          position: "absolute",
          top: 108,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          textAlign: "right",
          gap: 18,
        }}
      >
        <TopBadge text="THE COST OF BEING INVISIBLE" dark startFrame={0} />

        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            lineHeight: 1.09,
            letterSpacing: "-0.036em",
            color: palette.heroText,
            opacity: interpolate(frame, [4, 18], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(frame, [4, 22], [26, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE_OUT,
            })}px`,
          }}
        >
          Agar kuch nahi milta,
          <br />
          toh woh{" "}
          <MarkerHighlight
            color={COLORS.red}
            textColor="#ffffff"
            startFrame={44}
            duration={14}
            paddingX={20}
            radius={20}
          >
            agle gym
          </MarkerHighlight>
          <br />
          par chala jaata hai.
        </div>
      </div>

      {/* Horizontal Skip-Path Diagram Card (y = 500..858) */}
      <div
        style={{
          position: "absolute",
          top: 496,
          left: 64,
          right: 64,
          background: "rgba(255, 255, 255, 0.94)",
          borderRadius: 36,
          padding: "28px 28px 30px",
          boxShadow: SHADOW.card,
          border: "2px solid rgba(14, 165, 233, 0.18)",
          opacity: interpolate(frame, [10, 22], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [10, 26], [0.9, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: SPRING_POP,
            output: "perceptual-scale",
          }),
        }}
      >
        {/* Curved skip arrow SVG on top */}
        <svg viewBox="0 0 952 104" style={{ width: "100%", height: 92, overflow: "visible" }}>
          <path
            d={`M ${p0x} ${p0y} Q ${p1x} ${p1y} ${p2x} ${p2y}`}
            fill="none"
            stroke={COLORS.red}
            strokeWidth={6}
            strokeDasharray="16 14"
            strokeLinecap="round"
            opacity={0.75}
          />
          {/* Moving customer dot */}
          <circle cx={dotX} cy={dotY} r={22} fill={COLORS.red} opacity={0.22} />
          <circle cx={dotX} cy={dotY} r={12} fill={COLORS.red} stroke="#ffffff" strokeWidth={4} />
        </svg>

        {/* Two comparison cards side by side */}
        <div
          style={{
            display: "flex",
            alignItems: "stretch",
            gap: 20,
            marginTop: 4,
          }}
        >
          {/* Left: Your Gym (Skipped) */}
          <div
            style={{
              flex: 1,
              background: "#fff5f6",
              border: `2px dashed ${COLORS.red}`,
              borderRadius: 24,
              padding: "20px 22px",
              display: "flex",
              flexDirection: "column",
              gap: 10,
              opacity: 1 - hopProgress * 0.22,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 12,
                  background: COLORS.redBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <IconMapPinOff size={22} color={COLORS.red} strokeWidth={2.4} />
              </div>
              <span style={{ fontSize: 28, fontWeight: 800, color: "#0f172a" }}>Aapka Gym</span>
            </div>
            <span style={{ fontSize: 22, fontWeight: 600, color: "#64748b" }}>
              No website · No plans
            </span>
            <span
              style={{
                alignSelf: "flex-start",
                fontSize: 18,
                fontWeight: 800,
                color: COLORS.red,
                background: COLORS.redBg,
                padding: "5px 14px",
                borderRadius: 999,
              }}
            >
              Skipped ✕
            </span>
          </div>

          {/* Center arrow badge */}
          <div
            style={{
              alignSelf: "center",
              width: 52,
              height: 52,
              borderRadius: 999,
              background: palette.brandPillBg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <IconArrowRight size={26} color={palette.brandPillAccent} strokeWidth={2.8} />
          </div>

          {/* Right: Next Gym (Wins Member) */}
          <div
            style={{
              flex: 1,
              background: "#0f172a",
              borderRadius: 24,
              padding: "20px 22px",
              display: "flex",
              flexDirection: "column",
              gap: 10,
              boxShadow: "0 16px 36px rgba(15, 23, 42, 0.24)",
              scale: 0.96 + 0.04 * hopProgress,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: 12,
                  background: "rgba(56, 189, 248, 0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <IconCheckCircle size={22} color="#38bdf8" strokeWidth={2.5} />
              </div>
              <span style={{ fontSize: 28, fontWeight: 800, color: "#ffffff" }}>Agla Gym</span>
            </div>
            <span style={{ fontSize: 22, fontWeight: 600, color: "rgba(224,242,254,0.88)" }}>
              Photos · Timing · Fees
            </span>
            <div
              style={{
                alignSelf: "flex-start",
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 18,
                fontWeight: 800,
                color: "#0f172a",
                background: "#38bdf8",
                padding: "5px 14px",
                borderRadius: 999,
              }}
            >
              <IconStar size={14} color="#0f172a" />
              Joined ✓
            </div>
          </div>
        </div>
      </div>

      {/* Warning Pill stacked on RIGHT side above hero safe zone (y = 905..995 << 1320) */}
      <PillPopup
        icon={<IconAlertCircle size={24} color={COLORS.red} strokeWidth={2.4} />}
        iconBg={COLORS.redBg}
        text="1 new member lost"
        subtext="Sirf ek website ki kami se"
        startFrame={68}
        tiltDeg={2.5}
        style={{ position: "absolute", right: 64, top: 912 }}
      />
    </AbsoluteFill>
  );
};
