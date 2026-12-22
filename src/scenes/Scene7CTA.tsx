import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { BrandMark, IconMessageCircle, IconSend } from "../components/Icons";
import { LimeThread } from "../components/LimeThread";
import { WavyUnderline } from "../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../design";

const COMMENT_WORD = "SCHOOL";

export const Scene7CTA: React.FC = () => {
  const frame = useCurrentFrame();

  const ctaPulse = 1 + 0.035 * Math.sin(frame / 7);
  const typedCount = Math.floor(
    interpolate(frame, [38, 68], [0, COMMENT_WORD.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedWord = COMMENT_WORD.slice(0, typedCount);

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop
        theme="light"
        glowX="50%"
        glowY="70%"
        glowColor="rgba(150, 242, 61, 0.34)"
        glowIntensity={1.25}
      />

      {/* Signature flowing green bottom thread above leaders */}
      <LimeThread
        path="M -20 960 C 160 920, 380 990, 560 945 C 740 900, 920 955, 1100 920"
        startFrame={6}
        endFrame={44}
        strokeWidth={4.5}
        color="#23a529"
        opacity={0.45}
      />

      {/* 3D School Leaders Hero Image anchored cleanly at bottom */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 980,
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
            "linear-gradient(to bottom, transparent 0%, black 18%, black 96%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 18%, black 96%, transparent 100%)",
        }}
      >
        <Img
          src={staticFile("school-leaders.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 18%",
          }}
        />
      </div>

      {/* Top safe-area Brand + Headline + CTA block (mirrors Truetym f_146s.png!) */}
      <div
        style={{
          position: "absolute",
          top: 118,
          left: 72,
          right: 72,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 26,
        }}
      >
        {/* Dark forest brand pill */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            background: COLORS.greenDark,
            padding: "16px 34px",
            borderRadius: 24,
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
          <BrandMark size={38} dark />
          <span
            style={{
              fontSize: 38,
              fontWeight: 800,
              color: "#ffffff",
              letterSpacing: "-0.02em",
            }}
          >
            school<span style={{ color: COLORS.lime }}>OS</span>
          </span>
        </div>

        {/* Headline */}
        <div
          style={{
            fontSize: 82,
            fontWeight: 800,
            lineHeight: 1.07,
            letterSpacing: "-0.035em",
            color: COLORS.lightText,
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
          <span style={{ color: COLORS.green, position: "relative", display: "inline-block" }}>
            Free Demo
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -10 }}>
              <WavyUnderline color={COLORS.green} startFrame={16} duration={18} strokeWidth={9} />
            </div>
          </span>{" "}
          chahiye?
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: 33,
            fontWeight: 600,
            color: COLORS.lightSubtext,
            lineHeight: 1.32,
            marginTop: 6,
            opacity: interpolate(frame, [16, 32], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Register → One dashboard · Free demo
        </div>

        {/* Signature Lime CTA Pill Button (matches Truetym f_146s.png!) */}
        <div
          style={{
            marginTop: 12,
            background: COLORS.lime,
            color: COLORS.darkBgDeep,
            padding: "28px 58px",
            borderRadius: 999,
            fontSize: 48,
            fontWeight: 800,
            letterSpacing: "-0.02em",
            boxShadow: "0 20px 54px rgba(150, 242, 61, 0.55), 0 4px 14px rgba(10,35,18,0.12)",
            display: "inline-flex",
            alignItems: "center",
            gap: 18,
            scale: interpolate(frame, [20, 38], [0.72, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: SPRING_POP,
              output: "perceptual-scale",
            }) * ctaPulse,
            opacity: interpolate(frame, [20, 30], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <IconMessageCircle size={42} color={COLORS.darkBgDeep} strokeWidth={2.6} />
          Comment “SCHOOL”
        </div>

        {/* Animated Instagram-style Comment Input Box */}
        <div
          style={{
            marginTop: 16,
            width: 760,
            background: "#ffffff",
            borderRadius: 999,
            padding: "16px 18px 16px 34px",
            boxShadow: SHADOW.card,
            border: `2.5px solid rgba(24,136,30,0.22)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: interpolate(frame, [32, 44], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(frame, [32, 46], [28, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE_OUT,
            })}px`,
          }}
        >
          <div
            style={{
              fontSize: 38,
              fontWeight: 800,
              color: typedWord.length > 0 ? COLORS.greenDark : "#8ea093",
              letterSpacing: "0.06em",
              display: "flex",
              alignItems: "center",
            }}
          >
            {typedWord.length > 0 ? typedWord : "Add a comment..."}
            {frame >= 36 && frame < 85 && Math.floor(frame / 7) % 2 === 0 && (
              <span
                style={{
                  width: 4,
                  height: 38,
                  background: COLORS.green,
                  marginLeft: 6,
                  borderRadius: 3,
                }}
              />
            )}
          </div>

          <div
            style={{
              width: 66,
              height: 66,
              borderRadius: 999,
              background: typedCount === COMMENT_WORD.length ? COLORS.greenDark : "#e2ece0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              scale:
                frame >= 72 && frame <= 82
                  ? interpolate(frame, [72, 77, 82], [1, 0.86, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    })
                  : 1,
            }}
          >
            <IconSend
              size={28}
              color={typedCount === COMMENT_WORD.length ? COLORS.lime : "#75897b"}
            />
          </div>
        </div>

        {/* Contact reassurance line */}
        <div
          style={{
            fontSize: 30,
            fontWeight: 700,
            color: COLORS.greenDark,
            opacity: interpolate(frame, [50, 68], [0, 1], {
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
