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

export const IconCalendarX: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <rect x="3" y="4" width="18" height="18" rx="3" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
    <line x1="10" y1="14" x2="14" y2="18" />
    <line x1="14" y1="14" x2="10" y2="18" />
  </svg>
);

export const IconCalendarCheck: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <rect x="3" y="4" width="18" height="18" rx="3" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
    <path d="M9 16l2 2 4-4" />
  </svg>
);

export const IconRupee: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <path d="M6 4h12" />
    <path d="M6 9h12" />
    <path d="M9 4c3 0 5.5 2 5.5 5s-2.5 5-5.5 5H6l7.5 6" />
  </svg>
);

export const IconFileText: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="8" y1="13" x2="16" y2="13" />
    <line x1="8" y1="17" x2="13" y2="17" />
  </svg>
);

export const IconClock: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <circle cx="12" cy="12" r="9" />
    <polyline points="12 7 12 12 15.5 14" />
  </svg>
);

export const IconAlertCircle: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <circle cx="12" cy="12" r="9" />
    <line x1="12" y1="8" x2="12" y2="12.5" />
    <circle cx="12" cy="16" r="0.6" fill={color} />
  </svg>
);

export const IconSearch: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <circle cx="11" cy="11" r="7.5" />
    <line x1="20.5" y1="20.5" x2="16.4" y2="16.4" />
  </svg>
);

export const IconCheck: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth = 2.8 }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export const IconCheckCircle: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <circle cx="12" cy="12" r="9" />
    <path d="M8.5 12.5l2.3 2.3 4.7-5" />
  </svg>
);

export const IconMessageCircle: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  </svg>
);

export const IconSend: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" fill={color} stroke="none" />
  </svg>
);

export const IconDashboard: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <rect x="3" y="3" width="7" height="7" rx="1.8" />
    <rect x="14" y="3" width="7" height="7" rx="1.8" />
    <rect x="3" y="14" width="7" height="7" rx="1.8" />
    <rect x="14" y="14" width="7" height="7" rx="1.8" />
  </svg>
);

export const IconUsers: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 19.5c0-3.2 2.9-5.5 6.5-5.5s6.5 2.3 6.5 5.5" />
    <path d="M16.5 4.8a3.2 3.2 0 0 1 0 6.2" />
    <path d="M18.5 14.3c2 .7 3 2.5 3 5.2" />
  </svg>
);

export const IconGraduationCap: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <path d="M22 10L12 5 2 10l10 5 10-5z" />
    <path d="M6 12v5c0 1.8 2.7 3 6 3s6-1.2 6-3v-5" />
    <line x1="22" y1="10" x2="22" y2="16" />
  </svg>
);

export const IconAward: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <circle cx="12" cy="8.5" r="5.5" />
    <path d="M8.5 13.5L7 21l5-2.6L17 21l-1.5-7.5" />
  </svg>
);

export const IconBookOpen: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <path d="M2 5.5A2.5 2.5 0 0 1 4.5 3H12v17H4.5A2.5 2.5 0 0 0 2 22z" />
    <path d="M22 5.5A2.5 2.5 0 0 0 19.5 3H12v17h7.5a2.5 2.5 0 0 1 2.5 2z" />
  </svg>
);

export const IconZap: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </svg>
);

export const IconShieldCheck: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

export const IconArrowRight: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth = 2.5 }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
);

export const IconLayers: React.FC<IconProps> = ({ size, color = "currentColor", strokeWidth }) => (
  <svg {...base(size, strokeWidth)} stroke={color}>
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 12 12 17 22 12" />
    <polyline points="2 17 12 22 22 17" />
  </svg>
);

export const BrandMark: React.FC<{
  readonly size?: number;
  readonly dark?: boolean;
}> = ({ size = 40, dark = true }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
    <circle
      cx="24"
      cy="24"
      r="19"
      stroke={dark ? "#96f23d" : "#18881e"}
      strokeWidth="4.2"
    />
    <path
      d="M15.5 24.5L21.5 30.5L33 17.5"
      stroke={dark ? "#96f23d" : "#18881e"}
      strokeWidth="4.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
