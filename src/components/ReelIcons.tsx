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

export const IconCreditCard: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <rect x="2" y="5" width="20" height="14" rx="2.5" />
    <line x1="2" y1="10" x2="22" y2="10" />
    <line x1="6" y1="15" x2="10" y2="15" />
  </svg>
);

export const IconScanFace: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <path d="M3 7V5a2 2 0 0 1 2-2h2" />
    <path d="M17 3h2a2 2 0 0 1 2 2v2" />
    <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
    <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
    <line x1="9" y1="9" x2="9.01" y2="9" strokeWidth={3} />
    <line x1="15" y1="9" x2="15.01" y2="9" strokeWidth={3} />
  </svg>
);

export const IconBell: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
  </svg>
);

export const IconSmartphone: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <rect x="5" y="2" width="14" height="20" rx="2.5" />
    <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth={3} />
  </svg>
);

export const IconPhoneOff: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <line x1="2" y1="2" x2="22" y2="22" />
    <path d="M10.68 13.31a16 16 0 0 0 3.41 2.6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7 2 2 0 0 1 1.72 2v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.42 19.42 0 0 1-3.33-2.67" />
    <path d="M4.72 4.72a19.79 19.79 0 0 0-2.72 4.1 2 2 0 0 0 1.7 2.81l.65.08" />
  </svg>
);

export const IconHeart: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
  </svg>
);

export const IconWifi: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <path d="M5 12.55a11 11 0 0 1 14.08 0" />
    <path d="M1.42 9a16 16 0 0 1 21.16 0" />
    <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
    <circle cx="12" cy="20" r="1" fill={color} />
  </svg>
);

export const IconUserX: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="8.5" cy="7" r="4" />
    <line x1="18" y1="8" x2="23" y2="13" />
    <line x1="23" y1="8" x2="18" y2="13" />
  </svg>
);

export const IconUserCheck: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
    <circle cx="8.5" cy="7" r="4" />
    <polyline points="17 11 19 13 23 9" />
  </svg>
);
