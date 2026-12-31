import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { EASE_OUT, FONT_FAMILY, SPRING_POP } from "../../design";

export type PhoneScreenSlide = {
  readonly src: string;
  readonly label?: string;
  /** Top pixels to crop inside the viewport (hides sticky web headers when scrolled) */
  readonly cropTop?: number;
  /** Local frame when this screen slides in */
  readonly fromFrame: number;
};

type PhoneFrameProps = {
  readonly screens: readonly PhoneScreenSlide[];
  readonly url?: string;
  readonly width?: number;
  readonly height?: number;
  readonly tiltDeg?: number;
  readonly startFrame?: number;
  readonly showScanLine?: boolean;
  readonly scanUntilFrame?: number;
  readonly style?: React.CSSProperties;
};

/**
 * Realistic flagship smartphone frame (matte-black titanium chassis, side hardware buttons,
 * glossy edge highlight, Dynamic Island, iOS status bar, and Safari-style URL bar).
 * Reusable across all Pharmacy reels (PH2–PH10).
 */
export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  screens,
  url = "guptamedicalstore.in",
  width = 336,
  height = 684,
  tiltDeg = 0,
  startFrame = 6,
  showScanLine = false,
  scanUntilFrame = 55,
  style,
}) => {
  const frame = useCurrentFrame();

  const enterOpacity = interpolate(frame, [startFrame, startFrame + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const enterScale = interpolate(frame, [startFrame, startFrame + 20], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SPRING_POP,
    output: "perceptual-scale",
  });
  const enterY = interpolate(frame, [startFrame, startFrame + 18], [32, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  const bezelPad = 11;
  const outerRadius = 52;
  const innerRadius = outerRadius - bezelPad + 2;

  const scanY = interpolate(
    (frame - startFrame) % 42,
    [0, 21, 42],
    [16, 82, 16],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const scanOpacity =
    showScanLine && frame >= startFrame && frame <= scanUntilFrame
      ? interpolate(frame, [scanUntilFrame - 10, scanUntilFrame], [1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      : 0;

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        opacity: enterOpacity,
        scale: enterScale,
        translate: `0px ${enterY}px`,
        rotate: `${tiltDeg}deg`,
        fontFamily: FONT_FAMILY,
        ...style,
      }}
    >
      {/* Left hardware buttons (mute + volume up/down) */}
      <div
        style={{
          position: "absolute",
          left: -4,
          top: 112,
          width: 4,
          height: 30,
          borderRadius: "4px 0 0 4px",
          background: "linear-gradient(180deg, #52525b, #18181b)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -4,
          top: 162,
          width: 4,
          height: 52,
          borderRadius: "4px 0 0 4px",
          background: "linear-gradient(180deg, #52525b, #18181b)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -4,
          top: 226,
          width: 4,
          height: 52,
          borderRadius: "4px 0 0 4px",
          background: "linear-gradient(180deg, #52525b, #18181b)",
        }}
      />
      {/* Right power button */}
      <div
        style={{
          position: "absolute",
          right: -4,
          top: 174,
          width: 4,
          height: 76,
          borderRadius: "0 4px 4px 0",
          background: "linear-gradient(180deg, #52525b, #18181b)",
        }}
      />

      {/* Outer titanium chassis */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: outerRadius,
          padding: bezelPad,
          background: "linear-gradient(145deg, #52525b 0%, #1c1c1e 28%, #09090b 70%, #3f3f46 100%)",
          boxShadow:
            "0 36px 76px rgba(5, 46, 27, 0.42), 0 12px 28px rgba(0, 0, 0, 0.36), inset 0 1px 1px rgba(255, 255, 255, 0.34), inset 0 -1px 2px rgba(255, 255, 255, 0.12)",
        }}
      >
        {/* Inner black glass bezel + screen */}
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            borderRadius: innerRadius,
            background: "#ffffff",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            boxShadow: "inset 0 0 0 1.5px #000000",
          }}
        >
          {/* iOS Status Bar + Dynamic Island */}
          <div
            style={{
              height: 44,
              background: "#ffffff",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "4px 20px 0 22px",
              flexShrink: 0,
              position: "relative",
              zIndex: 15,
              borderBottom: "1px solid rgba(15, 23, 42, 0.05)",
            }}
          >
            <span style={{ fontSize: 13.5, fontWeight: 700, color: "#0a0f0d", letterSpacing: "-0.02em" }}>
              9:41
            </span>

            {/* Dynamic Island */}
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: 9,
                translate: "-50% 0px",
                width: 92,
                height: 26,
                borderRadius: 999,
                background: "#09090b",
                display: "flex",
                alignItems: "center",
                justifyContent: "flex-end",
                paddingRight: 8,
                boxShadow: "0 1px 2px rgba(0,0,0,0.45)",
              }}
            >
              <div
                style={{
                  width: 9,
                  height: 9,
                  borderRadius: 99,
                  background: "radial-gradient(circle at 35% 35%, #3b82f6 0%, #1e1b4b 55%, #000000 100%)",
                  border: "1px solid rgba(255,255,255,0.14)",
                }}
              />
            </div>

            {/* Signal, Wi-Fi, Battery */}
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <svg width="15" height="10" viewBox="0 0 18 12" fill="#0a0f0d">
                <rect x="0" y="8" width="3" height="4" rx="1" />
                <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
                <rect x="10" y="3" width="3" height="9" rx="1" />
                <rect x="15" y="0" width="3" height="12" rx="1" />
              </svg>
              <div
                style={{
                  width: 21,
                  height: 11,
                  borderRadius: 3,
                  border: "1.5px solid #0a0f0d",
                  padding: 1.5,
                  position: "relative",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <div style={{ width: "86%", height: "100%", borderRadius: 1.5, background: "#087443" }} />
                <div
                  style={{
                    position: "absolute",
                    right: -3.5,
                    top: 2.5,
                    width: 2,
                    height: 4,
                    borderRadius: "0 2px 2px 0",
                    background: "#0a0f0d",
                  }}
                />
              </div>
            </div>
          </div>

          {/* Screen viewport */}
          <div style={{ position: "relative", flex: 1, overflow: "hidden", background: "#f8fafc" }}>
            {screens.map((sc, idx) => {
              const nextFrom = screens[idx + 1]?.fromFrame ?? 9999;
              const isFirst = idx === 0;
              const enterP = isFirst
                ? 1
                : interpolate(frame, [sc.fromFrame - 4, sc.fromFrame + 10], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: EASE_OUT,
                  });
              const exitP =
                idx < screens.length - 1
                  ? interpolate(frame, [nextFrom - 4, nextFrom + 10], [0, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                    })
                  : 0;
              const opacity = Math.max(0, Math.min(1, enterP * (1 - exitP)));
              if (opacity <= 0.01) return null;

              const gentleScroll = interpolate(
                frame,
                [sc.fromFrame, Math.min(nextFrom, sc.fromFrame + 110)],
                [0, -18],
                { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
              );
              const slideX = isFirst ? 0 : (1 - enterP) * 44;

              return (
                <div
                  key={`${sc.src}-${idx}`}
                  style={{
                    position: "absolute",
                    inset: 0,
                    opacity,
                    transform: `translateX(${slideX}px)`,
                    overflow: "hidden",
                  }}
                >
                  <Img
                    src={staticFile(sc.src)}
                    style={{
                      position: "absolute",
                      left: 0,
                      right: 0,
                      top: -(sc.cropTop ?? 0),
                      width: "100%",
                      height: `calc(100% + ${sc.cropTop ?? 0}px + 24px)`,
                      objectFit: "cover",
                      objectPosition: "top center",
                      transform: `translateY(${gentleScroll}px)`,
                    }}
                  />
                </div>
              );
            })}

            {/* Animated QR scan laser overlay */}
            {scanOpacity > 0.01 && (
              <div
                style={{
                  position: "absolute",
                  left: 14,
                  right: 14,
                  top: `${scanY}%`,
                  height: 4,
                  background: "linear-gradient(90deg, transparent 0%, #facc15 20%, #22c55e 50%, #facc15 80%, transparent 100%)",
                  boxShadow: "0 0 18px 6px rgba(250, 204, 21, 0.55)",
                  opacity: scanOpacity,
                  zIndex: 12,
                }}
              />
            )}
          </div>

          {/* Bottom Safari compact URL bar + home indicator */}
          <div
            style={{
              background: "rgba(248, 250, 252, 0.96)",
              borderTop: "1px solid rgba(15, 23, 42, 0.08)",
              padding: "8px 16px 8px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 7,
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: "100%",
                height: 29,
                borderRadius: 10,
                background: "#ffffff",
                border: "1px solid rgba(15, 23, 42, 0.12)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 6,
                fontSize: 12.5,
                fontWeight: 600,
                color: "#0a0f0d",
                boxShadow: "0 2px 6px rgba(15,23,42,0.06)",
              }}
            >
              <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="#087443" strokeWidth={2.8}>
                <rect x="3" y="11" width="18" height="11" rx="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              {url}
            </div>
            <div style={{ width: 108, height: 4.5, borderRadius: 99, background: "#0a0f0d", opacity: 0.85 }} />
          </div>

          {/* Subtle diagonal glass reflection */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "linear-gradient(128deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.02) 28%, transparent 52%)",
              pointerEvents: "none",
              zIndex: 20,
            }}
          />
        </div>
      </div>
    </div>
  );
};
