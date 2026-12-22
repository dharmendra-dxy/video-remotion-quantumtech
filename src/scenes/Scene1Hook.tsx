import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { IconAlertCircle, IconCalendarX, IconLayers } from "../components/Icons";
import { LimeThread } from "../components/LimeThread";
import { MarkerHighlight, PillPopup, TopBadge, WavyUnderline } from "../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../design";
import { useTheme } from "../theme";

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const isFramed = palette.heroImageSurface === "framed-card";

  const imgOpacity = interpolate(frame, [4, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const imgScale = interpolate(frame, [0, 140], [1.0, 1.06], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const imgY = interpolate(frame, [0, 26], [56, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop
        theme="dark"
        glowX="52%"
        glowY="64%"
      />

      {/* Signature flowing thread */}
      <LimeThread
        path="M -20 1560 C 140 1480, 210 1280, 170 1080 C 130 880, 330 740, 560 720 C 780 700, 920 790, 960 950"
        startFrame={6}
        endFrame={52}
        strokeWidth={6}
        color={palette.heroThread}
        dotEnd={{ x: 960, y: 950 }}
      />

      {/* 3D Light-BG Stacked Registers Hero Image */}
      <div
        style={{
          position: "absolute",
          left: isFramed ? 88 : 20,
          right: isFramed ? 88 : 20,
          bottom: isFramed ? 84 : 0,
          height: isFramed ? 1100 : 1190,
          borderRadius: isFramed ? 44 : 0,
          overflow: isFramed ? "hidden" : "visible",
          boxShadow: isFramed ? SHADOW.cardDark : "none",
          border: isFramed ? "3px solid rgba(255,255,255,0.45)" : "none",
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          opacity: imgOpacity,
          translate: `0px ${imgY}px`,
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
          src={staticFile("registers-stack-light.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center bottom",
            scale: imgScale,
          }}
        />
      </div>

      {/* Top safe-area content (strictly above y = 1320px) */}
      <div
        style={{
          position: "absolute",
          top: 116,
          left: 72,
          right: 72,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 24,
        }}
      >
        <TopBadge text="Register → One dashboard · Free demo" dark startFrame={0} />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 8,
            opacity: interpolate(frame, [4, 18], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(frame, [4, 22], [36, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE_OUT,
            })}px`,
          }}
        >
          <div
            style={{
              fontSize: 92,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
              color: palette.heroText,
            }}
          >
            School{" "}
            <span
              style={{
                color: palette.heroAccentText,
                position: "relative",
                display: "inline-block",
              }}
            >
              2027
              <div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}>
                <WavyUnderline
                  color={palette.heroUnderline}
                  startFrame={18}
                  duration={18}
                  strokeWidth={9}
                />
              </div>
            </span>{" "}
            mein,
          </div>

          <div
            style={{
              fontSize: 90,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.035em",
              color: palette.heroText,
              marginTop: 8,
            }}
          >
            register{" "}
            <MarkerHighlight
              color="#ef4444"
              textColor="#ffffff"
              startFrame={68}
              duration={14}
              paddingX={22}
              radius={20}
            >
              1997
            </MarkerHighlight>{" "}
            wala?
          </div>
        </div>

        <div
          style={{
            fontSize: 34,
            fontWeight: 500,
            color: palette.heroSubtext,
            lineHeight: 1.32,
            maxWidth: 820,
            opacity: interpolate(frame, [26, 44], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(frame, [26, 44], [20, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE_OUT,
            })}px`,
          }}
        >
          Aaj bhi dusty copies, manual entries, aur confusing paper files?
        </div>
      </div>

      {/* Floating tilted white pill popups (all strictly above y = 1320px!) */}
      <div style={{ position: "absolute", left: 56, top: 750 }}>
        <PillPopup
          icon={<IconCalendarX size={24} color={COLORS.red} />}
          iconBg={COLORS.redBg}
          text="Still on paper?"
          startFrame={36}
          tiltDeg={-4}
        />
      </div>

      <div style={{ position: "absolute", right: 56, top: 965 }}>
        <PillPopup
          icon={<IconAlertCircle size={24} color={COLORS.amber} />}
          iconBg={COLORS.amberBg}
          text="Manual entry"
          startFrame={78}
          tiltDeg={3.5}
        />
      </div>

      {/* Accent pill stamp — strictly inside top 70% zone */}
      <div
        style={{
          position: "absolute",
          left: 68,
          top: 1150,
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          background: palette.heroStampBg,
          border: `1.5px solid ${palette.heroStampBorder}`,
          borderRadius: 20,
          padding: "14px 24px",
          backdropFilter: "blur(8px)",
          opacity: interpolate(frame, [72, 88], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [72, 92], [0.7, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: SPRING_POP,
            output: "perceptual-scale",
          }),
        }}
      >
        <IconLayers size={26} color={palette.heroStampAccent} />
        <span style={{ fontSize: 26, fontWeight: 700, color: palette.heroStampText }}>
          Register vs <span style={{ color: palette.heroStampAccent }}>Smart Software</span>
        </span>
      </div>
    </AbsoluteFill>
  );
};
