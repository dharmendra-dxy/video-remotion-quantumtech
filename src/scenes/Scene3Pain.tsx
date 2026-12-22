import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { IconBookOpen, IconClock, IconMessageCircle } from "../components/Icons";
import { LimeThread } from "../components/LimeThread";
import { MarkerHighlight, PillPopup, TopBadge } from "../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../design";
import { useTheme } from "../theme";

export const Scene3Pain: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const isFramed = palette.heroImageSurface === "framed-card";

  const imgScale = interpolate(frame, [0, 155], [1.02, 1.09], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const alertPulse = 0.22 + 0.12 * Math.sin(frame / 7);

  const pageNum = Math.min(
    184,
    Math.floor(
      interpolate(frame, [46, 118], [12, 184], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    )
  );

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop
        theme="dark"
        glowX="50%"
        glowY="58%"
        glowColor={palette.heroIsDarkText ? "rgba(239, 68, 68, 0.16)" : "rgba(255, 255, 255, 0.22)"}
        glowIntensity={alertPulse * 2.4}
      />

      {/* Glowing thread framing the stressed clerk */}
      <LimeThread
        path="M -30 1560 C 120 1380, 190 1120, 290 950 C 440 720, 820 790, 910 1050 C 980 1240, 860 1440, 980 1600"
        startFrame={4}
        endFrame={52}
        strokeWidth={5.5}
        color={palette.heroThread}
        dotEnd={{ x: 980, y: 1600 }}
      />

      {/* 3D Light-BG Stressed Staff Illustration */}
      <div
        style={{
          position: "absolute",
          left: isFramed ? 56 : 0,
          right: isFramed ? 56 : 0,
          bottom: isFramed ? 80 : 0,
          height: isFramed ? 1090 : 1190,
          borderRadius: isFramed ? 44 : 0,
          overflow: isFramed ? "hidden" : "visible",
          boxShadow: isFramed ? SHADOW.cardDark : "none",
          border: isFramed ? "3px solid rgba(255,255,255,0.45)" : "none",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          opacity: interpolate(frame, [0, 16], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          ...(isFramed
            ? {}
            : {
                WebkitMaskImage:
                  "linear-gradient(to bottom, transparent 0%, black 10%, black 96%, transparent 100%)",
                maskImage:
                  "linear-gradient(to bottom, transparent 0%, black 10%, black 96%, transparent 100%)",
              }),
        }}
      >
        <Img
          src={staticFile("stressed-staff-light.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 36%",
            scale: imgScale,
          }}
        />
      </div>

      {/* Headline block */}
      <div
        style={{
          position: "absolute",
          top: 116,
          left: 72,
          right: 72,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 20,
        }}
      >
        <TopBadge text="Time waste · Stress" dark startFrame={0} />

        <div
          style={{
            fontSize: 80,
            fontWeight: 800,
            lineHeight: 1.07,
            letterSpacing: "-0.035em",
            color: palette.heroText,
            opacity: interpolate(frame, [2, 16], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(frame, [2, 18], [30, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE_OUT,
            })}px`,
          }}
        >
          Principal ne poochha,
          <br />
          staff{" "}
          <MarkerHighlight
            color={palette.heroHighlightBg}
            textColor={palette.heroHighlightText}
            startFrame={28}
            duration={16}
            paddingX={20}
            radius={18}
          >
            panne palatta
          </MarkerHighlight>
          <br />
          rehta hai.
        </div>
      </div>

      {/* Principal Chat Bubble Popup */}
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 560,
          background: "#ffffff",
          borderRadius: "28px 28px 28px 6px",
          padding: "22px 30px",
          boxShadow: SHADOW.card,
          border: "1.5px solid rgba(15,23,42,0.06)",
          display: "flex",
          flexDirection: "column",
          gap: 8,
          maxWidth: 680,
          opacity: interpolate(frame, [10, 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [10, 28], [0.65, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: SPRING_POP,
            output: "perceptual-scale",
          }),
          rotate: "-2deg",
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
          <span style={{ fontSize: 22, fontWeight: 700, color: COLORS.blueDark }}>
            Principal • Urgent
          </span>
        </div>
        <div style={{ fontSize: 32, fontWeight: 800, color: COLORS.lightText, lineHeight: 1.2 }}>
          “Aarav Sharma ki fee & attendance abhi batao?”
        </div>
      </div>

      {/* Flipping pages counter pill */}
      <div style={{ position: "absolute", right: 54, top: 805 }}>
        <PillPopup
          icon={<IconBookOpen size={24} color={COLORS.amber} />}
          iconBg={COLORS.amberBg}
          text={`Page ${pageNum}...`}
          subtext="Searching 6 registers"
          startFrame={48}
          tiltDeg={3.5}
        />
      </div>

      {/* 20 min later clock popup — strictly inside top 70% zone */}
      <div style={{ position: "absolute", left: 60, top: 1155 }}>
        <PillPopup
          icon={<IconClock size={26} color={COLORS.red} />}
          iconBg={COLORS.redBg}
          text="20 min later..."
          subtext="Still not found!"
          startFrame={72}
          tiltDeg={-2.5}
        />
      </div>
    </AbsoluteFill>
  );
};
