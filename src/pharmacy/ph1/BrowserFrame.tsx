import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { EASE_OUT, FONT_FAMILY, SPRING_POP } from "../../design";

type BrowserFrameProps = {
  readonly src: string;
  readonly secondarySrc?: string;
  readonly swapFrame?: number;
  readonly url: string;
  readonly badgeLabel?: string;
  readonly startFrame?: number;
  readonly width?: number;
  readonly height?: number;
  readonly tiltDeg?: number;
  readonly zoomFrom?: number;
  readonly zoomTo?: number;
  readonly panYFrom?: number;
  readonly panYTo?: number;
  readonly darkRim?: boolean;
  readonly style?: React.CSSProperties;
};

/**
 * Crisp browser mockup frame for showcasing real `open-pharmacy` screenshots
 * inside the PharmaEmerald theme (black/emerald bezel, yellow indicator accent, subtle motion).
 */
export const BrowserFrame: React.FC<BrowserFrameProps> = ({
  src,
  secondarySrc,
  swapFrame = 90,
  url,
  badgeLabel,
  startFrame = 8,
  width = 964,
  height = 590,
  tiltDeg = 0,
  zoomFrom = 1,
  zoomTo = 1.07,
  panYFrom = 0,
  panYTo = -10,
  darkRim = false,
  style,
}) => {
  const frame = useCurrentFrame();

  const enterOpacity = interpolate(frame, [startFrame, startFrame + 10], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const enterScale = interpolate(frame, [startFrame, startFrame + 20], [0.9, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SPRING_POP,
    output: "perceptual-scale",
  });
  const enterY = interpolate(frame, [startFrame, startFrame + 18], [34, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  const kenScale = interpolate(frame, [startFrame, startFrame + 190], [zoomFrom, zoomTo], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const kenY = interpolate(frame, [startFrame, startFrame + 190], [panYFrom, panYTo], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const swapProgress = secondarySrc
    ? interpolate(frame, [swapFrame - 4, swapFrame + 12], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0;

  return (
    <div
      style={{
        width,
        borderRadius: 28,
        overflow: "hidden",
        background: "#ffffff",
        border: darkRim
          ? "3px solid rgba(10, 15, 13, 0.90)"
          : "3px solid rgba(250, 204, 21, 0.72)",
        boxShadow: darkRim
          ? "0 28px 64px rgba(5, 46, 27, 0.24), 0 8px 20px rgba(10, 15, 13, 0.14)"
          : "0 30px 72px rgba(0, 0, 0, 0.42), 0 0 0 1px rgba(255,255,255,0.18)",
        opacity: enterOpacity,
        scale: enterScale,
        translate: `0px ${enterY}px`,
        rotate: `${tiltDeg}deg`,
        fontFamily: FONT_FAMILY,
        ...style,
      }}
    >
      {/* Top browser chrome bar */}
      <div
        style={{
          height: 44,
          background: "#0a0f0d",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 18px",
          borderBottom: "1px solid rgba(250, 204, 21, 0.26)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <span style={{ width: 11, height: 11, borderRadius: 99, background: "#ef4444" }} />
          <span style={{ width: 11, height: 11, borderRadius: 99, background: "#facc15" }} />
          <span style={{ width: 11, height: 11, borderRadius: 99, background: "#22c55e" }} />
        </div>

        <div
          style={{
            background: "rgba(255,255,255,0.10)",
            border: "1px solid rgba(255,255,255,0.14)",
            borderRadius: 999,
            padding: "4px 18px",
            fontSize: 16,
            fontWeight: 600,
            color: "#ecfdf5",
            letterSpacing: "0.01em",
            whiteSpace: "nowrap",
          }}
        >
          {url}
        </div>

        <div style={{ minWidth: 54, textAlign: "right" }}>
          {badgeLabel && (
            <span
              style={{
                background: "#facc15",
                color: "#0a0f0d",
                borderRadius: 999,
                padding: "3px 10px",
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
              }}
            >
              {badgeLabel}
            </span>
          )}
        </div>
      </div>

      {/* Viewport */}
      <div
        style={{
          position: "relative",
          width: "100%",
          height: height - 44,
          overflow: "hidden",
          background: "#f8fafc",
        }}
      >
        <Img
          src={staticFile(src)}
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "top center",
            transform: `scale(${kenScale}) translateY(${kenY}px)`,
            opacity: secondarySrc ? 1 - swapProgress : 1,
          }}
        />
        {secondarySrc && (
          <Img
            src={staticFile(secondarySrc)}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "top center",
              transform: `scale(${interpolate(frame, [swapFrame - 4, swapFrame + 110], [1, 1.06], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})`,
              opacity: swapProgress,
            }}
          />
        )}
      </div>
    </div>
  );
};
