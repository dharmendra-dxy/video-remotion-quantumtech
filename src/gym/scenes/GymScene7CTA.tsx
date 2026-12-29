import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { BrandLogo, IconMessageCircle, IconSend } from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { WavyUnderline } from "../../components/Popups";
import { EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../../design";
import { useTheme } from "../../theme";
import { IconTag } from "../components/GymIcons";
import { GymMedia } from "../components/GymMedia";

const COMMENT_WORD = "GYM";

export const GymScene7CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  const ctaPulse = 1 + 0.036 * Math.sin(frame / 7);
  const typedCount = Math.floor(
    interpolate(frame, [28, 48], [0, COMMENT_WORD.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedWord = COMMENT_WORD.slice(0, typedCount);

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="72%" />

      {/* Subtle blue ribbon curve separating text zone from smiling 3D duo */}
      <LimeThread
        path="M -20 848 C 220 818, 480 878, 740 834 C 920 806, 1020 840, 1100 822"
        startFrame={4}
        endFrame={40}
        strokeWidth={4.5}
        color={palette.lightThread}
        opacity={0.44}
      />

      {/* Smiling 3D Fitness Duo anchored cleanly in bottom half (zero text over them!) */}
      <GymMedia
        src="gym/s7-gym-duo-cta.jpg"
        isHeroScene={false}
        style={{
          left: 0,
          right: 0,
          bottom: 0,
          height: 1060,
        }}
        objectPosition="center 14%"
        zoomFrom={1.0}
        zoomTo={1.05}
        duration={104}
        fadeStart={2}
        maskDirection="both"
      />

      {/* TOP-LEFT Brand Bar + RIGHT Price Tag (distinct from centered School S7!) */}
      <div
        style={{
          position: "absolute",
          top: 106,
          left: 60,
          right: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Real QuantumTech Digital logo pill */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            background: palette.brandPillBg,
            padding: "10px 26px 10px 12px",
            borderRadius: 999,
            boxShadow: SHADOW.pill,
            opacity: interpolate(frame, [0, 14], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            scale: interpolate(frame, [0, 18], [0.82, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: SPRING_POP,
              output: "perceptual-scale",
            }),
          }}
        >
          <BrandLogo size={50} radius={999} />
          <span
            style={{
              fontSize: 28,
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
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            background: "#e0f2fe",
            border: "1.5px solid #7dd3fc",
            color: "#0369a1",
            padding: "12px 22px",
            borderRadius: 999,
            fontSize: 24,
            fontWeight: 800,
            opacity: interpolate(frame, [8, 20], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <IconTag size={20} color="#0284c7" strokeWidth={2.5} />
          From ₹4,999
        </div>
      </div>

      {/* Left-Aligned CTA Block (y = 204..796 << 1320!) */}
      <div
        style={{
          position: "absolute",
          top: 204,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          textAlign: "left",
          gap: 20,
        }}
      >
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
          Comment mein
          <br />
          <span
            style={{
              color: palette.lightAccentText,
              position: "relative",
              display: "inline-block",
            }}
          >
            GYM
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}>
              <WavyUnderline
                color={palette.lightUnderline}
                startFrame={8}
                duration={14}
                strokeWidth={9}
              />
            </div>
          </span>{" "}
          likhiye.
        </div>

        <div
          style={{
            fontSize: 30,
            fontWeight: 600,
            color: palette.lightSubtext,
            lineHeight: 1.3,
            opacity: interpolate(frame, [14, 28], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Pehle live demo dekhiye · Apne naam, photos & plans ke saath
        </div>

        {/* Pulsing CTA Pill */}
        <div
          style={{
            marginTop: 4,
            background: palette.ctaPillBg,
            color: palette.ctaPillText,
            padding: "22px 48px",
            borderRadius: 999,
            fontSize: 42,
            fontWeight: 800,
            letterSpacing: "-0.02em",
            boxShadow: palette.ctaPillShadow,
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            scale:
              interpolate(frame, [14, 28], [0.74, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: SPRING_POP,
                output: "perceptual-scale",
              }) * ctaPulse,
            opacity: interpolate(frame, [14, 22], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <IconMessageCircle size={36} color={palette.ctaPillText} strokeWidth={2.6} />
          Comment “GYM”
        </div>

        {/* Animated Instagram-style Comment Input Box */}
        <div
          style={{
            marginTop: 4,
            width: 720,
            background: "#ffffff",
            borderRadius: 999,
            padding: "14px 16px 14px 32px",
            boxShadow: SHADOW.card,
            border: "2.5px solid rgba(14, 165, 233, 0.34)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: interpolate(frame, [20, 30], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(frame, [20, 32], [20, 0], {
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
              letterSpacing: "0.08em",
              display: "flex",
              alignItems: "center",
            }}
          >
            {typedWord.length > 0 ? typedWord : "Add a comment..."}
            {frame >= 24 && frame < 68 && Math.floor(frame / 7) % 2 === 0 && (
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
              background: typedCount === COMMENT_WORD.length ? palette.brandPillBg : "#e0f2fe",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              scale:
                frame >= 50 && frame <= 60
                  ? interpolate(frame, [50, 54, 60], [1, 0.85, 1], {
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

        {/* Micro reassurance line */}
        <div
          style={{
            fontSize: 27,
            fontWeight: 700,
            color: palette.brandPillBg,
            opacity: interpolate(frame, [58, 72], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Demo link aapko DM mein mil jayega!
        </div>
      </div>
    </AbsoluteFill>
  );
};
