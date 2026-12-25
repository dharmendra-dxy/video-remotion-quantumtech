import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { IconClock, IconMessageCircle, IconUsers } from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { MarkerHighlight, PillPopup, TopBadge } from "../../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../../design";
import { useTheme } from "../../theme";
import { HeroMedia } from "../components/HeroMedia";
import { IconStore } from "../components/MedicalIcons";

/**
 * Synced to ms1.mp3 (57.00s – 61.80s -> 0 .. 144 f):
 * "Ab Gupta Ji — dukaan sambhalein ya har hafte website update karein?"
 */
export const MedScene7SharmaJi: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const alertPulse = 0.24 + 0.12 * Math.sin(frame / 7);

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop
        theme="dark"
        glowX="50%"
        glowY="58%"
        glowColor={palette.heroIsDarkText ? "rgba(239, 68, 68, 0.16)" : "rgba(255, 255, 255, 0.24)"}
        glowIntensity={alertPulse * 2.2}
      />

      <LimeThread
        path="M -30 1560 C 130 1380, 190 1120, 290 950 C 440 740, 820 790, 910 1050 C 980 1240, 860 1440, 980 1600"
        startFrame={4}
        endFrame={52}
        strokeWidth={5.5}
        color={palette.heroThread}
        dotEnd={{ x: 980, y: 1600 }}
      />

      <HeroMedia
        src="medical-shop/s7-sharma-ji-stressed.jpg"
        isHeroScene
        height={1090}
        framedHeight={980}
        framedBottom={76}
        framedSide={64}
        objectPosition="center 26%"
        zoomTo={1.08}
        duration={156}
      />

      {/* Header */}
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
        <TopBadge text="Relatable Problem · Tension" dark startFrame={0} />

        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: "-0.035em",
            color: palette.heroText,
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
          Ab Gupta Ji soch rahe:
          <br />
          <MarkerHighlight
            color={palette.heroHighlightBg}
            textColor={palette.heroHighlightText}
            startFrame={20}
            duration={14}
            paddingX={20}
            radius={18}
          >
            sab akele
          </MarkerHighlight>{" "}
          kaise karein?
        </div>
      </div>

      {/* Thought Bubble Popup */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 418,
          background: "#ffffff",
          borderRadius: "28px 28px 28px 6px",
          padding: "20px 28px",
          boxShadow: SHADOW.card,
          border: "1.5px solid rgba(15,23,42,0.06)",
          display: "flex",
          flexDirection: "column",
          gap: 8,
          maxWidth: 720,
          opacity: interpolate(frame, [10, 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [10, 26], [0.68, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: SPRING_POP,
            output: "perceptual-scale",
          }),
          rotate: "-1.8deg",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 999,
              background: COLORS.iceBg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <IconMessageCircle size={19} color={COLORS.blueDark} />
          </div>
          <span style={{ fontSize: 21, fontWeight: 700, color: COLORS.blueDark }}>
            Gupta Ji • Medical Store Owner
          </span>
        </div>
        <div style={{ fontSize: 30, fontWeight: 800, color: COLORS.lightText, lineHeight: 1.22 }}>
          “Dukaan sambhalein, ya har hafte website update karein?”
        </div>
      </div>

      {/* 3 Relatable Burden Pills — strictly above y = 1320px! */}
      <div style={{ position: "absolute", left: 54, top: 825 }}>
        <PillPopup
          icon={<IconStore size={22} color={COLORS.blue} />}
          iconBg={COLORS.royalBg}
          text="Dukaan sambhalein?"
          startFrame={32}
          tiltDeg={-3}
        />
      </div>

      <div style={{ position: "absolute", right: 54, top: 970 }}>
        <PillPopup
          icon={<IconUsers size={22} color={COLORS.amber} />}
          iconBg={COLORS.amberBg}
          text="Customers dekhein?"
          startFrame={58}
          tiltDeg={2.8}
        />
      </div>

      <div style={{ position: "absolute", left: 66, top: 1135 }}>
        <PillPopup
          icon={<IconClock size={22} color={COLORS.red} />}
          iconBg={COLORS.redBg}
          text="Weekly website update?"
          subtext="Time kahan se laayein!"
          startFrame={84}
          tiltDeg={-2}
        />
      </div>
    </AbsoluteFill>
  );
};
