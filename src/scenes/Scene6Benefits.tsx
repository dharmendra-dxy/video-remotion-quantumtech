import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { IconLayers, IconShieldCheck, IconZap } from "../components/Icons";
import { LimeThread } from "../components/LimeThread";
import { TopBadge, WavyUnderline } from "../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../design";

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

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop
        theme="dark"
        glowX="50%"
        glowY="68%"
        glowColor="rgba(150, 242, 61, 0.30)"
        glowIntensity={1.25}
      />

      {/* Glowing lime thread sweeping behind cards */}
      <LimeThread
        path="M -30 1620 C 190 1500, 360 1710, 620 1540 C 820 1410, 940 1200, 1080 1050"
        startFrame={6}
        endFrame={64}
        strokeWidth={6}
      />

      {/* Header */}
      <div
        style={{
          position: "absolute",
          top: 138,
          left: 72,
          right: 72,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 24,
        }}
      >
        <TopBadge text="Smart School Upgrade" dark startFrame={0} />

        <div
          style={{
            fontSize: 88,
            fontWeight: 800,
            color: "#ffffff",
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
          <span style={{ color: COLORS.lime, position: "relative", display: "inline-block" }}>
            smooth & fast.
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -10 }}>
              <WavyUnderline color={COLORS.lime} startFrame={16} duration={18} strokeWidth={8} />
            </div>
          </span>
        </div>
      </div>

      {/* 3 Punchy Stacked Benefit Cards */}
      <div
        style={{
          position: "absolute",
          left: 64,
          right: 64,
          top: 560,
          display: "flex",
          flexDirection: "column",
          gap: 34,
        }}
      >
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const isHighlight = "highlight" in item && item.highlight;
          return (
            <div
              key={item.num}
              style={{
                background: isHighlight ? COLORS.lime : "rgba(255, 255, 255, 0.96)",
                borderRadius: 34,
                padding: "42px 38px",
                boxShadow: isHighlight
                  ? "0 24px 70px rgba(150, 242, 61, 0.35), 0 4px 16px rgba(0,0,0,0.22)"
                  : SHADOW.cardDark,
                display: "flex",
                alignItems: "center",
                gap: 28,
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
              {/* Accent left pill bar */}
              <div
                style={{
                  position: "absolute",
                  left: 0,
                  top: 26,
                  bottom: 26,
                  width: 10,
                  borderRadius: "0 10px 10px 0",
                  background: isHighlight ? COLORS.darkBgDeep : COLORS.lime,
                }}
              />

              <div
                style={{
                  width: 96,
                  height: 96,
                  borderRadius: 28,
                  background: isHighlight ? COLORS.darkBgDeep : COLORS.greenBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Icon
                  size={48}
                  color={isHighlight ? COLORS.lime : COLORS.greenDark}
                  strokeWidth={2.4}
                />
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 6, flex: 1 }}>
                <div
                  style={{
                    fontSize: 56,
                    fontWeight: 800,
                    color: COLORS.darkBgDeep,
                    letterSpacing: "-0.03em",
                    lineHeight: 1.08,
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    fontSize: 28,
                    fontWeight: 600,
                    color: isHighlight ? "rgba(9, 31, 17, 0.8)" : COLORS.lightSubtext,
                  }}
                >
                  {item.subtitle}
                </div>
              </div>

              <div
                style={{
                  fontSize: 38,
                  fontWeight: 800,
                  color: isHighlight ? "rgba(9, 31, 17, 0.25)" : "rgba(16, 47, 27, 0.14)",
                }}
              >
                {item.num}
              </div>
            </div>
          );
        })}
      </div>

      {/* Bottom tagline */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 148,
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
            color: "#ffffff",
            letterSpacing: "-0.01em",
          }}
        >
          Register → <span style={{ color: COLORS.lime }}>One Dashboard</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
