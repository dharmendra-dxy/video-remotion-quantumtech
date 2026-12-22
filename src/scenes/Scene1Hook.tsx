import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { IconAlertCircle, IconCalendarX, IconLayers } from "../components/Icons";
import { LimeThread } from "../components/LimeThread";
import { MarkerHighlight, PillPopup, TopBadge, WavyUnderline } from "../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY, SPRING_POP } from "../design";

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();

  const imgOpacity = interpolate(frame, [4, 24], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const imgScale = interpolate(frame, [0, 140], [1.0, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const imgY = interpolate(frame, [0, 26], [60, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop
        theme="dark"
        glowX="52%"
        glowY="66%"
        glowColor="rgba(150, 242, 61, 0.24)"
        glowIntensity={1.15}
      />

      {/* Signature flowing lime thread curving from bottom-left behind the stack */}
      <LimeThread
        path="M -20 1560 C 140 1510, 210 1320, 170 1120 C 130 920, 320 790, 560 760 C 780 735, 920 820, 960 980"
        startFrame={6}
        endFrame={52}
        strokeWidth={6}
        dotEnd={{ x: 960, y: 980 }}
      />

      {/* 3D Stacked Registers Hero Image (seamlessly feathered into dark forest canvas) */}
      <div
        style={{
          position: "absolute",
          left: 40,
          right: 40,
          bottom: 40,
          height: 1120,
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          opacity: imgOpacity,
          translate: `0px ${imgY}px`,
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 18%, black 88%, transparent 100%), linear-gradient(to right, transparent 0%, black 14%, black 86%, transparent 100%)",
          WebkitMaskComposite: "source-in",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 18%, black 88%, transparent 100%)",
        }}
      >
        <Img
          src={staticFile("registers-stack.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center bottom",
            scale: imgScale,
            borderRadius: 40,
          }}
        />
      </div>

      {/* Top safe-area content */}
      <div
        style={{
          position: "absolute",
          top: 128,
          left: 72,
          right: 72,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 28,
        }}
      >
        <TopBadge text="Register → One dashboard · Free demo" dark startFrame={0} />

        {/* Hook Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 10,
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
              fontSize: 94,
              fontWeight: 800,
              lineHeight: 1.04,
              letterSpacing: "-0.035em",
              color: "#ffffff",
            }}
          >
            School{" "}
            <span style={{ color: COLORS.lime, position: "relative", display: "inline-block" }}>
              2027
              <div style={{ position: "absolute", left: 0, right: 0, bottom: -10 }}>
                <WavyUnderline color={COLORS.lime} startFrame={18} duration={18} strokeWidth={9} />
              </div>
            </span>{" "}
            mein,
          </div>

          <div
            style={{
              fontSize: 92,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: "-0.035em",
              color: "#ffffff",
              marginTop: 8,
            }}
          >
            register{" "}
            <MarkerHighlight
              color="#dc3545"
              textColor="#ffffff"
              startFrame={34}
              duration={16}
              paddingX={22}
              radius={20}
            >
              1997
            </MarkerHighlight>{" "}
            wala?
          </div>
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: 36,
            fontWeight: 500,
            color: COLORS.darkSubtext,
            lineHeight: 1.35,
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

      {/* Floating tilted white pill popups matching Truetym style */}
      <div style={{ position: "absolute", left: 64, top: 820 }}>
        <PillPopup
          icon={<IconCalendarX size={26} color={COLORS.red} />}
          iconBg={COLORS.redBg}
          text="Still on paper?"
          startFrame={42}
          tiltDeg={-4}
        />
      </div>

      <div style={{ position: "absolute", right: 56, top: 1090 }}>
        <PillPopup
          icon={<IconAlertCircle size={26} color={COLORS.amber} />}
          iconBg={COLORS.amberBg}
          text="Manual entry"
          startFrame={60}
          tiltDeg={3.5}
        />
      </div>

      {/* Bottom accent pill stamp */}
      <div
        style={{
          position: "absolute",
          left: 72,
          bottom: 132,
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          background: "rgba(16, 47, 27, 0.82)",
          border: "1.5px solid rgba(150, 242, 61, 0.35)",
          borderRadius: 20,
          padding: "16px 26px",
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
        <IconLayers size={28} color={COLORS.lime} />
        <span style={{ fontSize: 28, fontWeight: 700, color: "#ffffff" }}>
          Register vs{" "}
          <span style={{ color: COLORS.lime }}>Smart Software</span>
        </span>
      </div>
    </AbsoluteFill>
  );
};
