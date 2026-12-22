import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { IconLayers, IconShieldCheck, IconZap } from "../components/Icons";
import { LimeThread } from "../components/LimeThread";
import { TopBadge, WavyUnderline } from "../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../design";
import { useTheme } from "../theme";

const ITEMS = [
  {
    num: "01",
    title: "Kam kagaz",
    subtitle: "100% digital, paperless school records",
    icon: IconLayers,
    delay: 14,
  },
  {
    num: "02",
    title: "Kam bhaag-daud",
    subtitle: "Instant search & zero register hunting",
    icon: IconZap,
    delay: 36,
  },
  {
    num: "03",
    title: "Zyada control",
    subtitle: "Live clarity for principals & admins",
    icon: IconShieldCheck,
    delay: 58,
    highlight: true,
  },
] as const;

export const Scene6Benefits: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="56%" />

      {/* Glowing thread sweeping through bottom visual zone */}
      <LimeThread
        path="M -30 1620 C 200 1480, 380 1710, 650 1530 C 840 1400, 960 1240, 1080 1120"
        startFrame={6}
        endFrame={64}
        strokeWidth={6}
        color={palette.heroThread}
      />

      {/* Header */}
      <div
        style={{
          position: "absolute",
          top: 118,
          left: 72,
          right: 72,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 20,
        }}
      >
        <TopBadge text="Smart School Upgrade" dark startFrame={0} />

        <div
          style={{
            fontSize: 84,
            fontWeight: 800,
            color: palette.heroText,
            lineHeight: 1.06,
            letterSpacing: "-0.035em",
            opacity: interpolate(frame, [2, 16], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Ab kaam hoga
          <br />
          <span
            style={{
              color: palette.heroAccentText,
              position: "relative",
              display: "inline-block",
            }}
          >
            smooth & fast.
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}>
              <WavyUnderline
                color={palette.heroUnderline}
                startFrame={16}
                duration={18}
                strokeWidth={8}
              />
            </div>
          </span>
        </div>
      </div>

      {/* 3 Punchy Stacked Benefit Cards (strictly inside y=435..1095) */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 435,
          display: "flex",
          flexDirection: "column",
          gap: 26,
        }}
      >
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const isHighlight = "highlight" in item && item.highlight;
          return (
            <div
              key={item.num}
              style={{
                background: isHighlight ? palette.heroCardHighlightBg : "#ffffff",
                borderRadius: 30,
                padding: "34px 34px",
                boxShadow: SHADOW.card,
                border: isHighlight ? "none" : `1.5px solid ${palette.heroCardBorder}`,
                display: "flex",
                alignItems: "center",
                gap: 26,
                position: "relative",
                overflow: "hidden",
                opacity: interpolate(frame, [item.delay, item.delay + 12], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                scale: interpolate(frame, [item.delay, item.delay + 20], [0.82, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: SPRING_POP,
                  output: "perceptual-scale",
                }),
                translate: `${interpolate(frame, [item.delay, item.delay + 20], [-60, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: EASE_OUT,
                })}px 0px`,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 22,
                  bottom: 22,
                  width: 10,
                  borderRadius: "0 10px 10px 0",
                  background: isHighlight ? "#38bdf8" : palette.lightUnderline,
                }}
              />

              <div
                style={{
                  width: 86,
                  height: 86,
                  borderRadius: 24,
                  background: isHighlight ? palette.heroCardHighlightIconBg : COLORS.iceBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Icon
                  size={42}
                  color={isHighlight ? palette.heroCardHighlightIconColor : palette.lightAccentText}
                  strokeWidth={2.4}
                />
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1 }}>
                <div
                  style={{
                    fontSize: 52,
                    fontWeight: 800,
                    color: isHighlight ? palette.heroCardHighlightText : "#0f172a",
                    letterSpacing: "-0.03em",
                    lineHeight: 1.08,
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    fontSize: 25,
                    fontWeight: 600,
                    color: isHighlight ? "rgba(219, 234, 254, 0.88)" : "#475569",
                  }}
                >
                  {item.subtitle}
                </div>
              </div>

              <div
                style={{
                  fontSize: 34,
                  fontWeight: 800,
                  color: isHighlight ? "rgba(255, 255, 255, 0.28)" : "rgba(15, 23, 42, 0.14)",
                }}
              >
                {item.num}
              </div>
            </div>
          );
        })}
      </div>

      {/* Tagline — strictly above y = 1320px */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          top: 1155,
          display: "flex",
          justifyContent: "center",
          opacity: interpolate(frame, [74, 92], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            fontSize: 34,
            fontWeight: 700,
            color: palette.heroText,
            letterSpacing: "-0.01em",
          }}
        >
          Register → <span style={{ color: palette.heroAccentText }}>One Dashboard</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
