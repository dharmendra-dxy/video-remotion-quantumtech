import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS, EASE_OUT } from "../design";

type LimeThreadProps = {
  readonly path: string;
  readonly startFrame?: number;
  readonly endFrame?: number;
  readonly strokeWidth?: number;
  readonly color?: string;
  readonly dotEnd?: { readonly x: number; readonly y: number };
  readonly opacity?: number;
};

/** Signature flowing glowing sky-blue ribbon line with leading node */
export const LimeThread: React.FC<LimeThreadProps> = ({
  path,
  startFrame = 0,
  endFrame = 38,
  strokeWidth = 6,
  color = COLORS.sky,
  dotEnd,
  opacity = 1,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(frame, [startFrame, endFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  const dotOpacity = interpolate(frame, [endFrame - 6, endFrame + 2], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dotPulse = 1 + 0.16 * Math.sin(frame / 8);

  return (
    <svg
      viewBox="0 0 1080 1920"
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        opacity,
      }}
    >
      <defs>
        <filter id="sky-glow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Soft outer glow */}
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth * 2.4}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={100}
        strokeDasharray="100"
        strokeDashoffset={100 - progress * 100}
        opacity={0.22}
      />

      {/* Crisp neon sky-blue line */}
      <path
        d={path}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        pathLength={100}
        strokeDasharray="100"
        strokeDashoffset={100 - progress * 100}
        filter="url(#sky-glow)"
      />

      {/* Signature glowing endpoint node */}
      {dotEnd && (
        <g opacity={dotOpacity}>
          <circle
            cx={dotEnd.x}
            cy={dotEnd.y}
            r={18 * dotPulse}
            fill={color}
            opacity={0.28}
          />
          <circle cx={dotEnd.x} cy={dotEnd.y} r={10} fill={color} />
          <circle cx={dotEnd.x} cy={dotEnd.y} r={4.5} fill="#ffffff" />
        </g>
      )}
    </svg>
  );
};
