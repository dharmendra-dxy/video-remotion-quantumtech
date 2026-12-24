import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Backdrop } from "./Backdrop";
import { BrandLogo, IconMessageCircle, IconSend } from "./Icons";
import { LimeThread } from "./LimeThread";
import { WavyUnderline } from "./Popups";
import { EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../design";
import { useTheme } from "../theme";

export type ReelCTASceneProps = {
  readonly headlineTop: string;
  readonly highlightWord: string;
  readonly headlineEnd: string;
  readonly subtext: string;
  readonly actionVerb: "Comment" | "DM";
  readonly keyword: string;
  readonly footerLine: string;
  readonly ctaPopFrame?: number;
  readonly typeStartFrame?: number;
  readonly typeEndFrame?: number;
};

/**
 * Reusable closer CTA scene following docs/BLUE_THEME_REEL_GUIDE.md.
 * ALL text, buttons & comment inputs sit strictly above y = 850 px (well inside top 70% safe zone).
 * Bottom 50%+ features the smiling 3D QuantumTech Digital school leaders duo.
 */
export const ReelCTAScene: React.FC<ReelCTASceneProps> = ({
  headlineTop,
  highlightWord,
  headlineEnd,
  subtext,
  actionVerb,
  keyword,
  footerLine,
  ctaPopFrame = 24,
  typeStartFrame = 42,
  typeEndFrame = 74,
}) => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  const ctaPulse = 1 + 0.035 * Math.sin(frame / 7);
  const typedCount = Math.floor(
    interpolate(frame, [typeStartFrame, typeEndFrame], [0, keyword.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedWord = keyword.slice(0, typedCount);
  const sendPressStart = typeEndFrame + 4;

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="68%" />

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
            "linear-gradient(to bottom, transparent 0%, black 14%, black 97%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 14%, black 97%, transparent 100%)",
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

      {/* Top safe-area Brand + Headline + CTA block (strictly above y = 850px) */}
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

        <div
          style={{
            fontSize: 76,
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
          {headlineTop}
          <br />
          <span
            style={{
              color: palette.lightAccentText,
              position: "relative",
              display: "inline-block",
            }}
          >
            {highlightWord}
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}>
              <WavyUnderline
                color={palette.lightUnderline}
                startFrame={16}
                duration={18}
                strokeWidth={9}
              />
            </div>
          </span>{" "}
          {headlineEnd}
        </div>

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
          {subtext}
        </div>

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
              interpolate(frame, [ctaPopFrame, ctaPopFrame + 18], [0.72, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: SPRING_POP,
                output: "perceptual-scale",
              }) * ctaPulse,
            opacity: interpolate(frame, [ctaPopFrame, ctaPopFrame + 10], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <IconMessageCircle size={38} color={palette.ctaPillText} strokeWidth={2.6} />
          {actionVerb} “{keyword}”
        </div>

        {/* Animated Input Box */}
        <div
          style={{
            marginTop: 6,
            width: 740,
            background: "#ffffff",
            borderRadius: 999,
            padding: "14px 16px 14px 32px",
            boxShadow: SHADOW.card,
            border: "2.5px solid rgba(59,130,246,0.28)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: interpolate(frame, [typeStartFrame - 8, typeStartFrame + 4], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(frame, [typeStartFrame - 8, typeStartFrame + 6], [24, 0], {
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
            {typedWord.length > 0
              ? typedWord
              : actionVerb === "DM"
                ? "Type a message..."
                : "Add a comment..."}
            {frame >= typeStartFrame - 2 && frame < sendPressStart + 14 && Math.floor(frame / 7) % 2 === 0 && (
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
              background: typedCount === keyword.length ? palette.brandPillBg : "#e2eef9",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              scale:
                frame >= sendPressStart && frame <= sendPressStart + 10
                  ? interpolate(frame, [sendPressStart, sendPressStart + 5, sendPressStart + 10], [1, 0.86, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    })
                  : 1,
            }}
          >
            <IconSend
              size={26}
              color={typedCount === keyword.length ? palette.brandPillAccent : "#758da8"}
            />
          </div>
        </div>

        <div
          style={{
            fontSize: 28,
            fontWeight: 700,
            color: palette.brandPillBg,
            opacity: interpolate(frame, [sendPressStart + 2, sendPressStart + 16], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          {footerLine}
        </div>
      </div>
    </AbsoluteFill>
  );
};
