import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { EASE_OUT, FONT_FAMILY, SPRING_POP } from "../../design";
import { useTheme } from "../../theme";
import { INDIA_MAP_VIEWBOX, INDIA_STATES } from "../data/indiaMapData";
import { UP_CITIES, UP_DISTRICTS, UP_LUCKNOW_POINT, UP_MAP_VIEWBOX } from "../data/upMapData";

type UPMapProps = {
  readonly startFrame?: number;
  readonly lucknowAlertFrame?: number;
  readonly width?: number;
  readonly height?: number;
  readonly showDistrictLabels?: boolean;
};

/**
 * Crisp animated vector map of Uttar Pradesh (all 75 districts)
 * Highlights Lucknow with pulsing radar rings — zero network dependency!
 */
export const UPDistrictMap: React.FC<UPMapProps> = ({
  startFrame = 4,
  lucknowAlertFrame = 18,
  width = 940,
  height = 800,
  showDistrictLabels = true,
}) => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  const enterOpacity = interpolate(frame, [startFrame, startFrame + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const enterScale = interpolate(frame, [startFrame, startFrame + 28], [0.88, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SPRING_POP,
    output: "perceptual-scale",
  });

  const pulseCycle = (frame - lucknowAlertFrame) % 45;
  const ringR =
    frame >= lucknowAlertFrame
      ? interpolate(pulseCycle, [0, 45], [14, 92], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : 0;
  const ringOp =
    frame >= lucknowAlertFrame
      ? interpolate(pulseCycle, [0, 45], [0.75, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : 0;

  const pinScale = interpolate(frame, [lucknowAlertFrame, lucknowAlertFrame + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SPRING_POP,
    output: "perceptual-scale",
  });

  const isBlue500 = palette.id === "blue500";
  const baseFill = isBlue500 ? "#bfdbfe" : palette.id === "skyAiry" ? "#bae6fd" : "#c7d2fe";
  const strokeCol = "#ffffff";
  const upGlow = palette.lightAccentText;

  return (
    <div
      style={{
        width,
        height,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: enterOpacity,
        scale: enterScale,
        filter: "drop-shadow(0 24px 48px rgba(15, 23, 42, 0.16))",
      }}
    >
      <svg viewBox={UP_MAP_VIEWBOX} width="100%" height="100%" style={{ overflow: "visible" }}>
        <defs>
          <radialGradient id={`up-hl-${palette.id}`} cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor={palette.lightUnderline} stopOpacity="1" />
            <stop offset="100%" stopColor={palette.lightAccentText} stopOpacity="1" />
          </radialGradient>
        </defs>

        {/* All 75 Uttar Pradesh districts */}
        {UP_DISTRICTS.map((dist) => {
          const isLucknow = dist.name === "Lucknow";
          return (
            <path
              key={dist.name}
              d={dist.d}
              fill={isLucknow ? "#ef4444" : baseFill}
              stroke={isLucknow ? "#ffffff" : strokeCol}
              strokeWidth={isLucknow ? 3 : 1.1}
              strokeLinejoin="round"
            />
          );
        })}

        {/* Subtle major UP city dots */}
        {showDistrictLabels &&
          UP_CITIES.filter((c) => c.name !== "Lucknow").map((city, i) => {
            const cOp = interpolate(frame, [lucknowAlertFrame + 16 + i * 8, lucknowAlertFrame + 28 + i * 8], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            return (
              <g key={city.name} opacity={cOp}>
                <circle cx={city.x} cy={city.y} r={7} fill={upGlow} stroke="#ffffff" strokeWidth={2.5} />
              </g>
            );
          })}

        {/* Lucknow pulsing radar rings */}
        {frame >= lucknowAlertFrame && (
          <g>
            <circle
              cx={UP_LUCKNOW_POINT.x}
              cy={UP_LUCKNOW_POINT.y}
              r={ringR}
              fill="none"
              stroke="#ef4444"
              strokeWidth={4}
              opacity={ringOp}
            />
            <circle
              cx={UP_LUCKNOW_POINT.x}
              cy={UP_LUCKNOW_POINT.y}
              r={ringR * 0.58}
              fill="rgba(239, 68, 68, 0.22)"
              opacity={ringOp}
            />
          </g>
        )}

        {/* Lucknow pin marker + floating label */}
        <g
          transform={`translate(${UP_LUCKNOW_POINT.x}, ${UP_LUCKNOW_POINT.y}) scale(${pinScale})`}
          style={{ transformOrigin: "0 0" }}
        >
          <circle r={13} fill="#ef4444" stroke="#ffffff" strokeWidth={4} />
          <g transform="translate(0, -52)">
            <rect
              x={-84}
              y={-28}
              width={168}
              height={46}
              rx={23}
              fill="#0f172a"
              stroke="#ffffff"
              strokeWidth={2.5}
            />
            <text
              x={0}
              y={3}
              textAnchor="middle"
              fill="#ffffff"
              fontFamily={FONT_FAMILY}
              fontSize={22}
              fontWeight={800}
            >
              Lucknow
            </text>
          </g>
        </g>
      </svg>
    </div>
  );
};

const RIPPLE_STATES = [
  { name: "Delhi", delay: 48 },
  { name: "Madhya Pradesh", delay: 58 },
  { name: "Rajasthan", delay: 68 },
  { name: "Bihar", delay: 78 },
  { name: "Uttarakhand", delay: 84 },
  { name: "Haryana", delay: 90 },
  { name: "Gujarat", delay: 98 },
  { name: "Maharashtra", delay: 108 },
  { name: "West Bengal", delay: 118 },
  { name: "Karnataka", delay: 128 },
  { name: "Tamil Nadu", delay: 138 },
] as const;

type IndiaMapProps = {
  readonly startFrame?: number;
  readonly rippleStartFrame?: number;
  readonly width?: number;
  readonly height?: number;
};

/**
 * Crisp animated vector map of India (all 36 states & UTs, official boundaries).
 * Starts by highlighting Uttar Pradesh, then ripples outward to other states!
 */
export const IndiaStatesMap: React.FC<IndiaMapProps> = ({
  startFrame = 4,
  rippleStartFrame = 32,
  width = 860,
  height = 955,
}) => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  const enterOpacity = interpolate(frame, [startFrame, startFrame + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const enterY = interpolate(frame, [startFrame, startFrame + 24], [38, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  const upState = INDIA_STATES.find((s) => s.name === "Uttar Pradesh");
  const upPulse = (frame - 16) % 48;
  const upRingR =
    frame >= 16
      ? interpolate(upPulse, [0, 48], [18, 125], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : 0;
  const upRingOp =
    frame >= 16
      ? interpolate(upPulse, [0, 48], [0.7, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
      : 0;

  const baseFill = "#bfdbfe";
  const rippleFill = palette.lightUnderline;
  const upFill = "#ef4444";

  return (
    <div
      style={{
        width,
        height,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        opacity: enterOpacity,
        translate: `0px ${enterY}px`,
        filter: "drop-shadow(0 26px 52px rgba(15, 23, 42, 0.18))",
      }}
    >
      <svg viewBox={INDIA_MAP_VIEWBOX} width="100%" height="100%" style={{ overflow: "visible" }}>
        {INDIA_STATES.map((st) => {
          const isUP = st.name === "Uttar Pradesh";
          const rippleCfg = RIPPLE_STATES.find((r) => r.name === st.name);
          const activeProgress =
            rippleCfg && frame >= rippleStartFrame + rippleCfg.delay - 32
              ? interpolate(
                  frame,
                  [rippleStartFrame + rippleCfg.delay - 32, rippleStartFrame + rippleCfg.delay - 18],
                  [0, 1],
                  { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                )
              : 0;

          const fill = isUP ? upFill : activeProgress > 0.35 ? rippleFill : baseFill;
          const stroke = isUP ? upFill : activeProgress > 0.35 ? rippleFill : baseFill;

          return (
            <g key={st.name}>
              <path
                d={st.d}
                fill={fill}
                stroke={stroke}
                strokeWidth={isUP ? 1.5 : 0.8}
                strokeLinejoin="round"
                fillOpacity={isUP ? 1 : activeProgress > 0.35 ? 0.55 + 0.4 * activeProgress : 1}
              />
            </g>
          );
        })}

        {/* Crisp white outer state outline dots for activated ripple states */}
        {RIPPLE_STATES.map((r) => {
          const st = INDIA_STATES.find((s) => s.name === r.name);
          if (!st) return null;
          const showAt = rippleStartFrame + r.delay - 30;
          const op = interpolate(frame, [showAt, showAt + 14], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          });
          if (op <= 0) return null;
          return (
            <circle
              key={`dot-${r.name}`}
              cx={st.cx}
              cy={st.cy}
              r={6.5}
              fill="#ffffff"
              stroke={palette.lightAccentText}
              strokeWidth={3}
              opacity={op}
            />
          );
        })}

        {/* Expanding pulse ring centered on Uttar Pradesh */}
        {upState && frame >= 16 && (
          <g>
            <circle
              cx={upState.cx}
              cy={upState.cy}
              r={upRingR}
              fill="none"
              stroke="#ef4444"
              strokeWidth={4}
              opacity={upRingOp}
            />
            <circle
              cx={upState.cx}
              cy={upState.cy}
              r={upRingR * 0.56}
              fill="rgba(239, 68, 68, 0.16)"
              opacity={upRingOp}
            />
            {/* UP Pin Label */}
            <g transform={`translate(${upState.cx}, ${upState.cy})`}>
              <circle r={11} fill="#ffffff" stroke="#ef4444" strokeWidth={4} />
              <g transform="translate(0, -44)">
                <rect
                  x={-72}
                  y={-24}
                  width={144}
                  height={40}
                  rx={20}
                  fill="#0f172a"
                  stroke="#ffffff"
                  strokeWidth={2}
                />
                <text
                  x={0}
                  y={4}
                  textAnchor="middle"
                  fill="#ffffff"
                  fontFamily={FONT_FAMILY}
                  fontSize={20}
                  fontWeight={800}
                >
                  UP · Active
                </text>
              </g>
            </g>
          </g>
        )}
      </svg>
    </div>
  );
};
