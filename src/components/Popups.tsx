import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../design";

type PillPopupProps = {
  readonly icon: React.ReactNode;
  readonly iconBg: string;
  readonly text: string;
  readonly subtext?: string;
  readonly startFrame: number;
  readonly tiltDeg?: number;
  readonly dark?: boolean;
  readonly style?: React.CSSProperties;
};

export const PillPopup: React.FC<PillPopupProps> = ({
  icon,
  iconBg,
  text,
  subtext,
  startFrame,
  tiltDeg = 0,
  dark = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const floatY = Math.sin((frame - startFrame) / 16) * 5;

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 16,
        background: dark ? COLORS.greenDark : COLORS.cardWhite,
        border: dark
          ? "1.5px solid rgba(150, 242, 61, 0.28)"
          : `1.5px solid ${COLORS.cardBorderLight}`,
        borderRadius: 999,
        padding: subtext ? "16px 28px 16px 18px" : "15px 28px 15px 16px",
        boxShadow: dark ? SHADOW.pillDark : SHADOW.pill,
        fontFamily: FONT_FAMILY,
        opacity: interpolate(frame, [startFrame, startFrame + 8], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        scale: interpolate(frame, [startFrame, startFrame + 18], [0.55, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: SPRING_POP,
          output: "perceptual-scale",
        }),
        translate: `0px ${
          interpolate(frame, [startFrame, startFrame + 18], [30, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_OUT,
          }) + floatY
        }px`,
        rotate: `${tiltDeg}deg`,
        ...style,
      }}
    >
      <div
        style={{
          width: 48,
          height: 48,
          borderRadius: 999,
          background: iconBg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {icon}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        <span
          style={{
            fontSize: 30,
            fontWeight: 700,
            color: dark ? "#ffffff" : COLORS.lightText,
            lineHeight: 1.15,
            whiteSpace: "nowrap",
            letterSpacing: "-0.02em",
          }}
        >
          {text}
        </span>
        {subtext && (
          <span
            style={{
              fontSize: 22,
              fontWeight: 500,
              color: dark ? "rgba(255,255,255,0.72)" : COLORS.lightSubtext,
              lineHeight: 1.1,
              whiteSpace: "nowrap",
            }}
          >
            {subtext}
          </span>
        )}
      </div>
    </div>
  );
};

type WavyUnderlineProps = {
  readonly color?: string;
  readonly startFrame?: number;
  readonly duration?: number;
  readonly width?: number | string;
  readonly strokeWidth?: number;
};

export const WavyUnderline: React.FC<WavyUnderlineProps> = ({
  color = COLORS.lime,
  startFrame = 12,
  duration = 20,
  width = "100%",
  strokeWidth = 8,
}) => {
  const frame = useCurrentFrame();
  const progress = interpolate(
    frame,
    [startFrame, startFrame + duration],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_OUT,
    }
  );

  return (
    <svg
      viewBox="0 0 320 28"
      preserveAspectRatio="none"
      style={{
        width,
        height: 20,
        display: "block",
        overflow: "visible",
      }}
    >
      <path
        d="M4 16 C 65 4, 130 24, 195 12 C 245 4, 285 16, 316 10"
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        pathLength={100}
        strokeDasharray="100"
        strokeDashoffset={100 - progress * 100}
      />
    </svg>
  );
};

type MarkerHighlightProps = {
  readonly children: React.ReactNode;
  readonly color?: string;
  readonly textColor?: string;
  readonly startFrame?: number;
  readonly duration?: number;
  readonly paddingX?: number;
  readonly radius?: number;
};

export const MarkerHighlight: React.FC<MarkerHighlightProps> = ({
  children,
  color = COLORS.lime,
  textColor = COLORS.darkBgDeep,
  startFrame = 10,
  duration = 16,
  paddingX = 18,
  radius = 18,
}) => {
  const frame = useCurrentFrame();
  const sweep = interpolate(frame, [startFrame, startFrame + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  return (
    <span
      style={{
        position: "relative",
        display: "inline-block",
        paddingLeft: paddingX,
        paddingRight: paddingX,
        zIndex: 1,
        color: sweep > 0.35 ? textColor : undefined,
      }}
    >
      <span
        style={{
          position: "absolute",
          inset: "4% 0%",
          background: color,
          borderRadius: radius,
          zIndex: -1,
          transformOrigin: "left center",
          scale: `${sweep} 1`,
        }}
      />
      {children}
    </span>
  );
};

type TopBadgeProps = {
  readonly text: string;
  readonly dark?: boolean;
  readonly startFrame?: number;
};

export const TopBadge: React.FC<TopBadgeProps> = ({
  text,
  dark = true,
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: "12px 26px",
        borderRadius: 999,
        background: dark
          ? "rgba(150, 242, 61, 0.14)"
          : "rgba(24, 136, 30, 0.10)",
        border: dark
          ? "1.5px solid rgba(150, 242, 61, 0.38)"
          : "1.5px solid rgba(24, 136, 30, 0.28)",
        fontFamily: FONT_FAMILY,
        fontSize: 26,
        fontWeight: 700,
        letterSpacing: "0.01em",
        color: dark ? COLORS.lime : COLORS.greenDark,
        opacity: interpolate(frame, [startFrame, startFrame + 12], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        translate: `0px ${interpolate(frame, [startFrame, startFrame + 14], [-18, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_OUT,
        })}px`,
      }}
    >
      <span
        style={{
          width: 10,
          height: 10,
          borderRadius: 999,
          background: dark ? COLORS.lime : COLORS.green,
          boxShadow: dark ? "0 0 12px #96f23d" : "none",
        }}
      />
      {text}
    </div>
  );
};
