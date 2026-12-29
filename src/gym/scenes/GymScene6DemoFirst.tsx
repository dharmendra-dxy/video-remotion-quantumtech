import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { LimeThread } from "../../components/LimeThread";
import { MarkerHighlight, TopBadge } from "../../components/Popups";
import { EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../../design";
import { useTheme } from "../../theme";
import { IconCheckCircle } from "../../components/Icons";
import { IconEye, IconPlay, IconSmartphone } from "../components/GymIcons";
import { GymStudioBanner } from "../components/GymStudioBanner";

export const GymScene6DemoFirst: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  const steps = [
    {
      num: "01",
      title: "Demo Dekho",
      desc: "Pehle website ka live look dekhein",
      icon: <IconEye size={24} color="#0284c7" strokeWidth={2.5} />,
      highlight: false,
      start: 8,
    },
    {
      num: "02",
      title: "Details Bhejo",
      desc: "Naam, gym photos & fee plans",
      icon: <IconSmartphone size={24} color="#0284c7" strokeWidth={2.5} />,
      highlight: false,
      start: 16,
    },
    {
      num: "03",
      title: "Go Live Fast",
      desc: "Google par share karne ready",
      icon: <IconCheckCircle size={24} color="#0f172a" strokeWidth={2.5} />,
      highlight: true,
      start: 24,
    },
  ];

  const lineProgress = interpolate(frame, [6, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  const playPulse = 1 + 0.08 * Math.sin(frame / 8);

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="68%" glowY="46%" />

      {/* Decorative sky-blue ribbon wave along safe boundary */}
      <LimeThread
        path="M -20 1290 C 220 1235, 500 1315, 780 1265 C 940 1238, 1030 1272, 1100 1258"
        startFrame={4}
        endFrame={46}
        strokeWidth={4.5}
        color={palette.lightThread}
        opacity={0.4}
      />

      {/* Asymmetric 2-Column Split (y = 148..1120 << 1320!) */}
      <div
        style={{
          position: "absolute",
          top: 148,
          left: 58,
          right: 58,
          display: "flex",
          gap: 36,
          alignItems: "flex-start",
        }}
      >
        {/* LEFT COLUMN: Bold Headline + Tilted Mini Demo Card */}
        <div
          style={{
            width: 440,
            display: "flex",
            flexDirection: "column",
            alignItems: "flex-start",
            gap: 24,
            flexShrink: 0,
          }}
        >
          <TopBadge text="ZERO RISK" dark={false} startFrame={0} />

          <div
            style={{
              fontSize: 78,
              fontWeight: 800,
              lineHeight: 1.07,
              letterSpacing: "-0.038em",
              color: palette.lightText,
              opacity: interpolate(frame, [4, 18], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              translate: `0px ${interpolate(frame, [4, 20], [26, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE_OUT,
              })}px`,
            }}
          >
            Pehle
            <br />
            <MarkerHighlight
              color={palette.lightHighlightBg}
              textColor={palette.lightHighlightText}
              startFrame={6}
              duration={12}
              paddingX={20}
              radius={20}
            >
              demo
            </MarkerHighlight>
            <br />
            dekhiye.
          </div>

          <div
            style={{
              fontSize: 28,
              fontWeight: 600,
              color: palette.lightSubtext,
              lineHeight: 1.35,
              opacity: interpolate(frame, [16, 30], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            Pasand aaye tabhi
            <br />
            aage badhein.
          </div>

          {/* Tilted Mini Demo Thumbnail Card with pulsing Play badge */}
          <div
            style={{
              marginTop: 18,
              width: 420,
              height: 360,
              borderRadius: 34,
              background: "#ffffff",
              padding: 14,
              border: "2px solid #bae6fd",
              boxShadow: "0 28px 64px rgba(12, 74, 110, 0.18)",
              rotate: "-3deg",
              opacity: interpolate(frame, [4, 14], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              scale: interpolate(frame, [4, 18], [0.85, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: SPRING_POP,
                output: "perceptual-scale",
              }),
              display: "flex",
              flexDirection: "column",
              gap: 12,
            }}
          >
            <div
              style={{
                position: "relative",
                flex: 1,
                borderRadius: 24,
                overflow: "hidden",
              }}
            >
              <GymStudioBanner compact />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(15, 23, 42, 0.28)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <div
                  style={{
                    width: 78,
                    height: 78,
                    borderRadius: 999,
                    background: "#0ea5e9",
                    border: "5px solid rgba(255,255,255,0.88)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 14px 30px rgba(14, 165, 233, 0.45)",
                    scale: playPulse,
                  }}
                >
                  <IconPlay size={30} color="#ffffff" />
                </div>
              </div>
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "0 10px 4px",
              }}
            >
              <span style={{ fontSize: 22, fontWeight: 800, color: "#0f172a" }}>Gym Demo Link</span>
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 800,
                  color: "#0369a1",
                  background: "#e0f2fe",
                  padding: "4px 12px",
                  borderRadius: 999,
                }}
              >
                Live Preview
              </span>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Vertical Numbered 3-Step Timeline */}
        <div
          style={{
            flex: 1,
            position: "relative",
            paddingTop: 58,
            display: "flex",
            flexDirection: "column",
            gap: 28,
          }}
        >
          {/* Vertical Connecting Line behind cards */}
          <div
            style={{
              position: "absolute",
              left: 36,
              top: 130,
              width: 5,
              height: 360 * lineProgress,
              borderRadius: 999,
              background: "linear-gradient(to bottom, #38bdf8, #0284c7)",
              opacity: 0.55,
            }}
          />

          {steps.map((s) => (
            <div
              key={s.num}
              style={{
                position: "relative",
                display: "flex",
                alignItems: "center",
                gap: 20,
                background: s.highlight ? "#0f172a" : "#ffffff",
                borderRadius: 32,
                padding: "30px 26px",
                border: s.highlight ? "2px solid #38bdf8" : "1.5px solid #bae6fd",
                boxShadow: s.highlight ? SHADOW.cardDark : SHADOW.card,
                opacity: interpolate(frame, [s.start, s.start + 8], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                translate: `${interpolate(frame, [s.start, s.start + 12], [28, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: EASE_OUT,
                })}px 0px`,
              }}
            >
              {/* Number Circle */}
              <div
                style={{
                  width: 66,
                  height: 66,
                  borderRadius: 999,
                  background: s.highlight ? "#38bdf8" : "#e0f2fe",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {s.icon}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                <span
                  style={{
                    fontSize: 18,
                    fontWeight: 800,
                    color: s.highlight ? "#38bdf8" : "#0284c7",
                    letterSpacing: "0.06em",
                  }}
                >
                  STEP {s.num}
                </span>
                <span
                  style={{
                    fontSize: 33,
                    fontWeight: 800,
                    color: s.highlight ? "#ffffff" : "#0f172a",
                    letterSpacing: "-0.025em",
                    lineHeight: 1.1,
                  }}
                >
                  {s.title}
                </span>
                <span
                  style={{
                    fontSize: 21,
                    fontWeight: 600,
                    color: s.highlight ? "rgba(224,242,254,0.85)" : "#475569",
                    lineHeight: 1.25,
                  }}
                >
                  {s.desc}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
