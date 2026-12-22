import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { BrandLogo, IconMessageCircle, IconSend } from "../components/Icons";
import { LimeThread } from "../components/LimeThread";
import { WavyUnderline } from "../components/Popups";
import { EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../design";
import { useTheme } from "../theme";

const COMMENT_WORD = "SCHOOL";

export const Scene7CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  const ctaPulse = 1 + 0.035 * Math.sin(frame / 7);
  const typedCount = Math.floor(
    interpolate(frame, [78, 108], [0, COMMENT_WORD.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedWord = COMMENT_WORD.slice(0, typedCount);

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="68%" />

      {/* Signature flowing blue ribbon wave separating text safe zone from heroes */}
      <LimeThread
        path="M -20 915 C 160 880, 380 945, 560 905 C 740 865, 920 915, 1100 885"
        startFrame={6}
        endFrame={44}
        strokeWidth={4.5}
        color={palette.lightThread}
        opacity={0.42}
      />

      {/* 3D School Leaders Hero Image anchored cleanly in bottom half */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 1000,
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          opacity: interpolate(frame, [6, 22], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          translate: `0px ${interpolate(frame, [6, 26], [50, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_OUT,
          })}px`,
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 18%, black 97%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 18%, black 97%, transparent 100%)",
        }}
      >
        <Img
          src={staticFile("school-leaders-blue.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 16%",
          }}
        />
      </div>

      {/* Top safe-area Brand + Headline + CTA block */}
      <div
        style={{
          position: "absolute",
          top: 106,
          left: 72,
          right: 72,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 22,
        }}
      >
        {/* QuantumTech Digital Brand Pill with real logo */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            background: palette.brandPillBg,
            padding: "12px 30px 12px 14px",
            borderRadius: 999,
            boxShadow: SHADOW.pill,
            opacity: interpolate(frame, [0, 14], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            scale: interpolate(frame, [0, 20], [0.8, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: SPRING_POP,
              output: "perceptual-scale",
            }),
          }}
        >
          <BrandLogo size={54} radius={999} />
          <span
            style={{
              fontSize: 32,
              fontWeight: 800,
              color: "#ffffff",
              letterSpacing: "-0.02em",
            }}
          >
            Quantum<span style={{ color: palette.brandPillAccent }}>Tech</span> Digital
          </span>
        </div>

        {/* Headline */}
        <div
          style={{
            fontSize: 78,
            fontWeight: 800,
            lineHeight: 1.07,
            letterSpacing: "-0.035em",
            color: palette.lightText,
            opacity: interpolate(frame, [4, 18], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(frame, [4, 22], [28, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE_OUT,
            })}px`,
          }}
        >
          Apne school ke liye
          <br />
          <span
            style={{
              color: palette.lightAccentText,
              position: "relative",
              display: "inline-block",
            }}
          >
            Free Demo
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}>
              <WavyUnderline
                color={palette.lightUnderline}
                startFrame={16}
                duration={18}
                strokeWidth={9}
              />
            </div>
          </span>{" "}
          chahiye?
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: 30,
            fontWeight: 600,
            color: palette.lightSubtext,
            lineHeight: 1.3,
            opacity: interpolate(frame, [16, 32], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Register → One dashboard · Free demo
        </div>

        {/* CTA Pill Button */}
        <div
          style={{
            marginTop: 6,
            background: palette.ctaPillBg,
            color: palette.ctaPillText,
            padding: "24px 54px",
            borderRadius: 999,
            fontSize: 44,
            fontWeight: 800,
            letterSpacing: "-0.02em",
            boxShadow: palette.ctaPillShadow,
            display: "inline-flex",
            alignItems: "center",
            gap: 16,
            scale:
              interpolate(frame, [62, 78], [0.72, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: SPRING_POP,
                output: "perceptual-scale",
              }) * ctaPulse,
            opacity: interpolate(frame, [62, 72], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <IconMessageCircle size={38} color={palette.ctaPillText} strokeWidth={2.6} />
          Comment “SCHOOL”
        </div>

        {/* Animated Instagram-style Comment Input Box */}
        <div
          style={{
            marginTop: 6,
            width: 740,
            background: "#ffffff",
            borderRadius: 999,
            padding: "14px 16px 14px 32px",
            boxShadow: SHADOW.card,
            border: `2.5px solid rgba(59,130,246,0.28)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: interpolate(frame, [70, 82], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(frame, [70, 84], [24, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE_OUT,
            })}px`,
          }}
        >
          <div
            style={{
              fontSize: 34,
              fontWeight: 800,
              color: typedWord.length > 0 ? palette.brandPillBg : "#94a3b8",
              letterSpacing: "0.06em",
              display: "flex",
              alignItems: "center",
            }}
          >
            {typedWord.length > 0 ? typedWord : "Add a comment..."}
            {frame >= 74 && frame < 120 && Math.floor(frame / 7) % 2 === 0 && (
              <span
                style={{
                  width: 4,
                  height: 34,
                  background: palette.lightUnderline,
                  marginLeft: 6,
                  borderRadius: 3,
                }}
              />
            )}
          </div>

          <div
            style={{
              width: 60,
              height: 60,
              borderRadius: 999,
              background: typedCount === COMMENT_WORD.length ? palette.brandPillBg : "#e2eef9",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              scale:
                frame >= 112 && frame <= 122
                  ? interpolate(frame, [112, 117, 122], [1, 0.86, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    })
                  : 1,
            }}
          >
            <IconSend
              size={26}
              color={typedCount === COMMENT_WORD.length ? palette.brandPillAccent : "#758da8"}
            />
          </div>
        </div>

        {/* Contact reassurance line */}
        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: palette.brandPillBg,
            opacity: interpolate(frame, [118, 134], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Hum aapse contact karenge!
        </div>
      </div>
    </AbsoluteFill>
  );
};
