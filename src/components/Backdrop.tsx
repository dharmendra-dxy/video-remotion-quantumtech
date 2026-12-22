import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { useTheme } from "../theme";

type BackdropProps = {
  readonly theme: "dark" | "light";
  readonly glowX?: string;
  readonly glowY?: string;
  readonly glowColor?: string;
  readonly glowIntensity?: number;
};

export const Backdrop: React.FC<BackdropProps> = ({
  theme,
  glowX = "50%",
  glowY = "40%",
  glowColor,
  glowIntensity = 1,
}) => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const isHero = theme === "dark";

  const waveShift = interpolate(frame, [0, 300], [0, -60], {
    extrapolateRight: "extend",
  });

  const pulse = 0.88 + 0.12 * Math.sin(frame / 18);
  const dotColor = isHero ? palette.heroGridDot : palette.lightGridDot;
  const waveColor = isHero ? palette.heroWave : palette.lightWave;
  const baseBg = isHero
    ? palette.heroBg(glowX, glowY)
    : palette.lightBg(glowX, glowY);
  const resolvedGlow = glowColor ?? (isHero ? palette.heroGlow : palette.lightGlow);

  return (
    <AbsoluteFill style={{ background: baseBg, overflow: "hidden" }}>
      {/* Ambient pulsing background highlight bloom */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle 520px at ${glowX} ${glowY}, ${resolvedGlow} 0%, transparent 72%)`,
          opacity: glowIntensity * pulse,
          pointerEvents: "none",
        }}
      />

      {/* Signature dot-grid matrix */}
      <svg
        width="100%"
        height="100%"
        style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
      >
        <defs>
          <pattern
            id={`dot-grid-${palette.id}-${theme}`}
            width="44"
            height="44"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="2" cy="2" r="1.9" fill={dotColor} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#dot-grid-${palette.id}-${theme})`} />
      </svg>

      {/* Subtle flowing contour wave lines */}
      <svg
        viewBox="0 0 1080 1920"
        preserveAspectRatio="none"
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          pointerEvents: "none",
          translate: `${waveShift * 0.4}px 0px`,
        }}
      >
        <path
          d="M-120 260 C 160 150, 460 390, 760 240 C 980 130, 1140 240, 1280 200"
          fill="none"
          stroke={waveColor}
          strokeWidth="2.5"
        />
        <path
          d="M-120 560 C 190 420, 440 690, 790 520 C 990 420, 1140 530, 1280 480"
          fill="none"
          stroke={waveColor}
          strokeWidth="2"
        />
        <path
          d="M-120 920 C 220 790, 490 1060, 820 880 C 1020 770, 1160 900, 1280 860"
          fill="none"
          stroke={waveColor}
          strokeWidth="2.5"
        />
        <path
          d="M-120 1280 C 200 1160, 470 1420, 810 1240 C 1020 1130, 1160 1270, 1280 1220"
          fill="none"
          stroke={waveColor}
          strokeWidth="2"
        />
        <path
          d="M-120 1640 C 210 1520, 500 1760, 840 1590 C 1040 1490, 1160 1630, 1280 1580"
          fill="none"
          stroke={waveColor}
          strokeWidth="2.5"
        />
      </svg>
    </AbsoluteFill>
  );
};
