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

export const IconDumbbell: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <path d="M6.5 6.5v11" />
    <path d="M17.5 6.5v11" />
    <path d="M3 9v6" />
    <path d="M21 9v6" />
    <path d="M6.5 12h11" />
    <path d="M3 12h3.5" />
    <path d="M17.5 12H21" />
  </svg>
);

export const IconMapPin: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export const IconMapPinOff: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <path d="M12.75 7.09a3 3 0 0 1 2.16 2.16" />
    <path d="M17.072 17.072c-1.634 2.17-3.527 3.912-4.471 4.727a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 1.432-4.568" />
    <path d="m2 2 20 20" />
    <path d="M8.475 2.818A8 8 0 0 1 20 10c0 1.183-.31 2.377-.81 3.533" />
  </svg>
);

export const IconImage: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <rect x="3" y="3" width="18" height="18" rx="3" />
    <circle cx="9" cy="9" r="2" />
    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
  </svg>
);

export const IconGlobe: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <circle cx="12" cy="12" r="9.5" />
    <path d="M2.5 12h19" />
    <path d="M12 2.5a15 15 0 0 1 4 9.5 15 15 0 0 1-4 9.5 15 15 0 0 1-4-9.5 15 15 0 0 1 4-9.5Z" />
  </svg>
);

export const IconSmartphone: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
    <line x1="12" y1="18" x2="12.01" y2="18" strokeWidth={3} />
  </svg>
);

export const IconArrowRight: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <path d="M5 12h14" />
    <path d="m13 6 6 6-6 6" />
  </svg>
);

export const IconStar: React.FC<IconProps & { readonly filled?: boolean }> = ({
  size,
  color = "currentColor",
  strokeWidth = 2,
  filled = true,
}) => (
  <svg {...base(size, strokeWidth)} stroke={color} fill={filled ? color : "none"}>
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

export const IconTag: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
    <circle cx="7.5" cy="7.5" r="1.2" fill={color} />
  </svg>
);

export const IconPlay: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth = 2 }) => (
  <svg {...base(size, strokeWidth)} stroke={color} fill={color}>
    <polygon points="7 4 20 12 7 20 7 4" />
  </svg>
);

export const IconNavigation: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <polygon points="3 11 22 2 13 21 11 13 3 11" />
  </svg>
);

export const IconSparkles: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <path d="M12 3l1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3z" />
    <path d="M19 3l.8 2.2L22 6l-2.2.8L19 9l-.8-2.2L16 6l2.2-.8L19 3z" />
  </svg>
);

export const IconEye: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

export const IconWifi: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <path d="M12 20h.01" strokeWidth={3} />
    <path d="M2 8.82a15 15 0 0 1 20 0" />
    <path d="M5 12.859a10 10 0 0 1 14 0" />
    <path d="M8.5 16.429a5 5 0 0 1 7 0" />
  </svg>
);
