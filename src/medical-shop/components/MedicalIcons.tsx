import React from "react";

type IconProps = {
  readonly size?: number;
  readonly color?: string;
  readonly strokeWidth?: number;
};

const base = (size = 24, strokeWidth = 2.2) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  strokeWidth,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

export const IconStore: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <path d="M3 9l1.5-5h15L21 9" />
    <path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
    <path d="M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8" />
    <path d="M10 21v-5h4v5" />
  </svg>
);

export const IconPill: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <path d="M10.5 20.5 3.5 13.5a4.95 4.95 0 0 1 7-7l7 7a4.95 4.95 0 0 1-7 7Z" />
    <path d="m8.5 8.5 7 7" />
  </svg>
);

export const IconQrCode: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <rect x="3" y="3" width="7" height="7" rx="1.2" />
    <rect x="14" y="3" width="7" height="7" rx="1.2" />
    <rect x="3" y="14" width="7" height="7" rx="1.2" />
    <rect x="14" y="14" width="3" height="3" />
    <path d="M21 14v3h-3" />
    <path d="M14 21h3" />
    <path d="M21 21h.01" />
  </svg>
);

export const IconGlobe: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18" />
    <path d="M12 3a14 14 0 0 1 0 18a14 14 0 0 1 0-18Z" />
  </svg>
);

export const IconIdCard: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <rect x="2" y="5" width="20" height="14" rx="2.5" />
    <circle cx="8" cy="11" r="2.2" />
    <path d="M5.5 16c.6-1.4 1.5-2 2.5-2s1.9.6 2.5 2" />
    <line x1="13.5" y1="10" x2="18.5" y2="10" />
    <line x1="13.5" y1="14" x2="17" y2="14" />
  </svg>
);

export const IconRefresh: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <path d="M21 12a9 9 0 0 0-15.5-6.3L3 8" />
    <path d="M3 3v5h5" />
    <path d="M3 12a9 9 0 0 0 15.5 6.3L21 16" />
    <path d="M16 16h5v5" />
  </svg>
);

export const IconCross: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6V3z" />
  </svg>
);

export const IconLink: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
    <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  </svg>
);

/** Crisp vector QR code graphic for UI mockups (no external dependency needed) */
export const StylizedQR: React.FC<{
  readonly size?: number;
  readonly fg?: string;
  readonly bg?: string;
}> = ({ size = 148, fg = "#0f172a", bg = "#ffffff" }) => {
  const cells = [
    "1111111010101111111",
    "1000001001001000001",
    "1011101011101011101",
    "1011101000101011101",
    "1011101010001011101",
    "1000001011001000001",
    "1111111010101111111",
    "0000000011000000000",
    "1101011010110110101",
    "0110100101001001010",
    "1011011110110110111",
    "0000000010101001001",
    "1111111001010110110",
    "1000001011010001001",
    "1011101010111110111",
    "1011101001000101010",
    "1011101011101100111",
    "1000001000100011001",
    "1111111011010101111",
  ];
  const n = cells.length;
  return (
    <div
      style={{
        width: size,
        height: size,
        background: bg,
        padding: Math.round(size * 0.08),
        borderRadius: Math.round(size * 0.12),
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <svg viewBox={`0 0 ${n} ${n}`} width="100%" height="100%">
        {cells.map((row, y) =>
          row.split("").map((val, x) =>
            val === "1" ? (
              <rect
                key={`${x}-${y}`}
                x={x}
                y={y}
                width={0.94}
                height={0.94}
                rx={0.18}
                fill={fg}
              />
            ) : null
          )
        )}
      </svg>
    </div>
  );
};
