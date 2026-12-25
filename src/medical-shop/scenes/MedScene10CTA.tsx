import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { BrandLogo, IconMessageCircle, IconSend } from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { WavyUnderline } from "../../components/Popups";
import { EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../../design";
import { useTheme } from "../../theme";
import { HeroMedia } from "../components/HeroMedia";

const COMMENT_WORD = "PHARMACY";

/**
 * Synced to ms1.mp3 (86.20s – 96.76s -> 0 .. 317 f, scene duration 330 f):
 * 86.2–90.8s (0–138f):   "Toh agar aapko bhi apni pharmacy ki website banwani hai, toh comment mein likhiye PHARMACY!"
 * 90.8–94.0s (138–234f): "QuantumTech Digital ki team aapse khud sampark karegi."
 * 94.0–96.8s (234–317f): "Apni pharmacy ko banaiye digital!"
 */
export const MedScene10CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  const ctaPulse = 1 + 0.035 * Math.sin(frame / 7);
  const typedCount = Math.floor(
    interpolate(frame, [96, 134], [0, COMMENT_WORD.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedWord = COMMENT_WORD.slice(0, typedCount);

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

      {/* 3D Team Duo anchored in bottom half */}
      <HeroMedia
        src="medical-shop/s10-happy-team.jpg"
        isHeroScene={false}
        height={1010}
        objectPosition="center 14%"
        duration={330}
        fadeStart={6}
      />

      {/* Top safe-area Brand + Headline + CTA block (strictly above y = 855px) */}
      <div
        style={{
          position: "absolute",
          top: 102,
          left: 68,
          right: 68,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 20,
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
            fontSize: 70,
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
          Apni pharmacy ko
          <br />
          banaiye{" "}
          <span
            style={{
              color: palette.lightAccentText,
              position: "relative",
              display: "inline-block",
            }}
          >
            Digital!
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}>
              <WavyUnderline
                color={palette.lightUnderline}
                startFrame={16}
                duration={18}
                strokeWidth={9}
              />
            </div>
          </span>
        </div>

        <div
          style={{
            fontSize: 28,
            fontWeight: 600,
            color: palette.lightSubtext,
            lineHeight: 1.28,
            opacity: interpolate(frame, [16, 32], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Website banwani ho toh abhi comment karein:
        </div>

        {/* Pulsing CTA Pill Button */}
        <div
          style={{
            marginTop: 4,
            background: palette.ctaPillBg,
            color: palette.ctaPillText,
            padding: "22px 52px",
            borderRadius: 999,
            fontSize: 42,
            fontWeight: 800,
            letterSpacing: "-0.02em",
            boxShadow: palette.ctaPillShadow,
            display: "inline-flex",
            alignItems: "center",
            gap: 16,
            scale:
              interpolate(frame, [72, 88], [0.72, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: SPRING_POP,
                output: "perceptual-scale",
              }) * ctaPulse,
            opacity: interpolate(frame, [72, 82], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <IconMessageCircle size={36} color={palette.ctaPillText} strokeWidth={2.6} />
          Comment “PHARMACY”
        </div>

        {/* Animated Comment Input Box */}
        <div
          style={{
            marginTop: 4,
            width: 740,
            background: "#ffffff",
            borderRadius: 999,
            padding: "14px 16px 14px 32px",
            boxShadow: SHADOW.card,
            border: "2.5px solid rgba(59,130,246,0.28)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: interpolate(frame, [86, 98], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(frame, [86, 100], [24, 0], {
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
            {frame >= 90 && frame < 150 && Math.floor(frame / 7) % 2 === 0 && (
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
                frame >= 138 && frame <= 148
                  ? interpolate(frame, [138, 143, 148], [1, 0.86, 1], {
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

        <div
          style={{
            fontSize: 27,
            fontWeight: 700,
            color: palette.brandPillBg,
            opacity: interpolate(frame, [148, 168], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          QuantumTech Digital ki team aapse khud sampark karegi!
        </div>
      </div>
    </AbsoluteFill>
  );
};
