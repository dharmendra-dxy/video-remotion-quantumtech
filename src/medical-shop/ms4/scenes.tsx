import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import {
  BrandLogo,
  IconCheck,
  IconClock,
  IconSearch,
  IconSend,
  IconShieldCheck,
} from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { MarkerHighlight, PillPopup, TopBadge, WavyUnderline } from "../../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../../design";
import { useTheme } from "../../theme";
import { DEVANAGARI_FONT } from "./config";

const IconMoon: React.FC<{ size?: number; color?: string }> = ({ size = 28, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.3} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
  </svg>
);

const IconSun: React.FC<{ size?: number; color?: string }> = ({ size = 28, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.3} strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
);

const IconHeart: React.FC<{ size?: number; color?: string }> = ({ size = 26, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
  </svg>
);

const IconTruck: React.FC<{ size?: number; color?: string }> = ({ size = 28, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.3} strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
    <path d="M15 18H9" />
    <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
    <circle cx="17" cy="18" r="2" />
    <circle cx="7" cy="18" r="2" />
  </svg>
);

const IconPhone: React.FC<{ size?: number; color?: string; strokeWidth?: number }> = ({
  size = 26,
  color = "currentColor",
  strokeWidth = 2.3,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
  </svg>
);

const IconUpload: React.FC<{ size?: number; color?: string; strokeWidth?: number }> = ({
  size = 26,
  color = "currentColor",
  strokeWidth = 2.3,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="17 8 12 3 7 8" />
    <line x1="12" y1="3" x2="12" y2="15" />
  </svg>
);

const IconPhoneMissed: React.FC<{ size?: number; color?: string }> = ({ size = 28, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.3} strokeLinecap="round" strokeLinejoin="round">
    <line x1="22" y1="2" x2="16" y2="8" />
    <line x1="16" y1="2" x2="22" y2="8" />
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92Z" />
  </svg>
);

const IconPlusCross: React.FC<{ size?: number; color?: string }> = ({ size = 34, color = "#ffffff" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M9.5 3h5v6.5H21v5h-6.5V21h-5v-6.5H3v-5h6.5V3Z" />
  </svg>
);

const IconArrowRight: React.FC<{ size?: number; color?: string }> = ({ size = 26, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" />
    <path d="m12 5 7 7-7 7" />
  </svg>
);

/* ============================================================================
 * S1 · HOOK — 3D Rolling Shutter Slams Down at Night (0..122f, dur 134f)
 * Screen hook: "रात 11 बजे, दवा ख़त्म!"
 * VO: "Raat ke gyaarah baje hain… aur maa ki dawa khatam ho gayi hai."
 * ============================================================================ */
export const MS4Scene1ShutterHook: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  // Heavy shutter slam from f12 -> f29, with bounce impact
  const slamRaw = interpolate(frame, [10, 27], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: (t) => t * t * t, // accelerating gravity slam
  });
  const bounce =
    frame >= 27 && frame <= 38
      ? Math.sin(((frame - 27) / 11) * Math.PI * 2) * (1 - (frame - 27) / 11) * 0.045
      : 0;
  const shutterDrop = Math.min(1, Math.max(0, slamRaw - bounce));

  // Subtle camera shake on slam impact (f27..f38)
  const shakeEnv = interpolate(frame, [27, 28, 38], [0, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shakeX = Math.sin(frame * 2.9) * 14 * shakeEnv;
  const shakeY = Math.cos(frame * 3.7) * 10 * shakeEnv;

  // Interior light dims dramatically once shutter slams past 60%
  const nightDim = interpolate(shutterDrop, [0.35, 1], [0.22, 0.72], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Impact dust puff
  const dustOpacity = interpolate(frame, [27, 31, 50], [0, 0.7, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dustSpread = interpolate(frame, [27, 50], [0.6, 1.35], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  const slats = Array.from({ length: 16 });

  return (
    <AbsoluteFill
      style={{
        fontFamily: FONT_FAMILY,
        transform: `translate(${shakeX}px, ${shakeY}px)`,
      }}
    >
      {/* Blue-500 Hero canvas with subtle deep night mood vignette */}
      <Backdrop theme="dark" glowX="50%" glowY="46%" glowIntensity={0.85} />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 110% 80% at 50% 42%, rgba(15, 23, 42, 0.08) 0%, rgba(15, 23, 42, 0.46) 72%, rgba(2, 6, 23, 0.72) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Twinkling subtle stars in upper sky */}
      {[
        { x: 112, y: 150, s: 5, d: 0 },
        { x: 960, y: 180, s: 6, d: 12 },
        { x: 890, y: 295, s: 4, d: 6 },
        { x: 168, y: 310, s: 4.5, d: 18 },
      ].map((star, idx) => (
        <div
          key={idx}
          style={{
            position: "absolute",
            left: star.x,
            top: star.y,
            width: star.s,
            height: star.s,
            borderRadius: 999,
            background: "#e0f2fe",
            opacity: 0.45 + 0.55 * Math.abs(Math.sin((frame + star.d) / 14)),
            boxShadow: "0 0 12px rgba(224,242,254,0.8)",
          }}
        />
      ))}

      {/* Top Night Time Badge + Screen Hook (strictly above y = 455px) */}
      <div
        style={{
          position: "absolute",
          top: 96,
          left: 56,
          right: 56,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 18,
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "11px 26px",
            borderRadius: 999,
            background: "rgba(15, 23, 42, 0.68)",
            border: "1.5px solid rgba(147, 197, 253, 0.52)",
            color: "#e0f2fe",
            fontSize: 27,
            fontWeight: 800,
            letterSpacing: "0.02em",
            boxShadow: SHADOW.pillDark,
            opacity: interpolate(frame, [0, 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <IconMoon size={24} color="#7dd3fc" />
          <span>11:00 PM</span>
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 999,
              background: "#ef4444",
              boxShadow: "0 0 12px #ef4444",
              opacity: 0.5 + 0.5 * Math.sin(frame / 4),
            }}
          />
          <span style={{ color: "#fca5a5" }}>EMERGENCY</span>
        </div>

        <div
          style={{
            fontFamily: DEVANAGARI_FONT,
            fontSize: 90,
            fontWeight: 800,
            lineHeight: 1.12,
            color: "#ffffff",
            letterSpacing: "-0.02em",
            textShadow: "0 8px 32px rgba(15, 23, 42, 0.45)",
            opacity: interpolate(frame, [2, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            translate: `0px ${interpolate(frame, [2, 14], [28, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT })}px`,
          }}
        >
          रात 11 बजे,
          <br />
          <MarkerHighlight
            color={COLORS.red}
            textColor="#ffffff"
            startFrame={42}
            duration={14}
            paddingX={26}
            radius={22}
          >
            दवा ख़त्म!
          </MarkerHighlight>
        </div>
      </div>

      {/* 3D Perspective Framed Pharmacy Storefront + Animated Rolling Shutter */}
      <div
        style={{
          position: "absolute",
          left: 84,
          right: 84,
          top: 506,
          height: 642,
          perspective: 1400,
          zIndex: 10,
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            borderRadius: 40,
            overflow: "hidden",
            border: "3px solid rgba(255,255,255,0.48)",
            boxShadow: "0 34px 90px rgba(2, 6, 23, 0.62), 0 0 0 1px rgba(96,165,250,0.28)",
            transform: `rotateX(${interpolate(shutterDrop, [0, 1], [6, 1.5])}deg)`,
            transformOrigin: "center top",
            background: "#0f172a",
          }}
        >
          {/* Glowing Pharmacy Interior */}
          <Img
            src={staticFile("medical-shop/s1-medical-store.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center 68%",
              filter: `brightness(${1 - nightDim * 0.55}) saturate(1.12)`,
              scale: interpolate(frame, [0, 134], [1.02, 1.09]),
            }}
          />

          {/* Blue Night Tint Overlay */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `linear-gradient(180deg, rgba(15, 23, 42, ${nightDim * 0.72}) 0%, rgba(30, 58, 138, ${nightDim * 0.55}) 100%)`,
              pointerEvents: "none",
            }}
          />

          {/* Blue-500 Awning Header Bar */}
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              height: 92,
              background: "linear-gradient(180deg, #2563eb 0%, #1d4ed8 100%)",
              borderBottom: "4px solid #60a5fa",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 30px",
              zIndex: 8,
              boxShadow: "0 12px 28px rgba(2, 6, 23, 0.45)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 14,
                  background: "rgba(255,255,255,0.22)",
                  border: "2px solid rgba(255,255,255,0.5)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <IconPlusCross size={30} color="#ffffff" />
              </div>
              <span style={{ fontSize: 30, fontWeight: 800, color: "#ffffff", letterSpacing: "0.02em" }}>
                MEDICAL STORE
              </span>
            </div>
            <div
              style={{
                padding: "7px 18px",
                borderRadius: 999,
                background: shutterDrop > 0.7 ? "#dc2626" : "rgba(255,255,255,0.22)",
                color: "#ffffff",
                fontSize: 21,
                fontWeight: 800,
                letterSpacing: "0.08em",
              }}
            >
              {shutterDrop > 0.7 ? "CLOSED" : "CLOSING"}
            </div>
          </div>

          {/* Left & Right Metal Shutter Guide Rails */}
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 92,
              bottom: 0,
              width: 22,
              background: "linear-gradient(90deg, #1e293b 0%, #64748b 50%, #0f172a 100%)",
              zIndex: 7,
            }}
          />
          <div
            style={{
              position: "absolute",
              right: 0,
              top: 92,
              bottom: 0,
              width: 22,
              background: "linear-gradient(90deg, #0f172a 0%, #64748b 50%, #1e293b 100%)",
              zIndex: 7,
            }}
          />

          {/* Animated Corrugated 3D Steel Rolling Shutter */}
          <div
            style={{
              position: "absolute",
              left: 20,
              right: 20,
              top: 92,
              height: `${shutterDrop * 100}%`,
              overflow: "hidden",
              zIndex: 6,
              display: "flex",
              flexDirection: "column",
              justifyContent: "flex-end",
              boxShadow: "0 18px 42px rgba(2, 6, 23, 0.75)",
            }}
          >
            {slats.map((_, idx) => (
              <div
                key={idx}
                style={{
                  flex: "0 0 38px",
                  width: "100%",
                  background:
                    idx % 2 === 0
                      ? "linear-gradient(180deg, #64748b 0%, #94a3b8 32%, #475569 78%, #1e293b 100%)"
                      : "linear-gradient(180deg, #475569 0%, #8395ad 35%, #334155 78%, #0f172a 100%)",
                  borderBottom: "2px solid rgba(15, 23, 42, 0.65)",
                  position: "relative",
                }}
              >
                {/* Metallic sheen sweep */}
                <div
                  style={{
                    position: "absolute",
                    inset: 0,
                    background:
                      "linear-gradient(95deg, transparent 22%, rgba(224,242,254,0.22) 48%, transparent 66%)",
                  }}
                />
              </div>
            ))}

            {/* Bottom Heavy Lock Bar */}
            <div
              style={{
                flex: "0 0 28px",
                width: "100%",
                background: "linear-gradient(180deg, #334155 0%, #1e293b 65%, #0f172a 100%)",
                borderTop: "3px solid #94a3b8",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 260,
              }}
            >
              <div style={{ width: 64, height: 10, borderRadius: 6, background: "#94a3b8" }} />
              <div style={{ width: 64, height: 10, borderRadius: 6, background: "#94a3b8" }} />
            </div>
          </div>

          {/* Center Stamp when shutter is slammed down */}
          {shutterDrop > 0.85 && (
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "58%",
                transform: "translate(-50%, -50%) rotate(-8deg)",
                padding: "16px 42px",
                borderRadius: 20,
                border: "5px solid #ef4444",
                background: "rgba(15, 23, 42, 0.82)",
                color: "#fca5a5",
                fontSize: 48,
                fontWeight: 800,
                letterSpacing: "0.08em",
                boxShadow: "0 20px 50px rgba(0,0,0,0.55)",
                zIndex: 9,
                scale: interpolate(frame, [28, 38], [1.55, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: SPRING_POP,
                  output: "perceptual-scale",
                }),
                opacity: interpolate(frame, [28, 33], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              BAND HAI
            </div>
          )}

          {/* Impact Dust Cloud at Bottom */}
          <div
            style={{
              position: "absolute",
              left: 40,
              right: 40,
              bottom: 6,
              height: 44,
              borderRadius: 999,
              background: "radial-gradient(ellipse at center, rgba(224,242,254,0.65) 0%, transparent 72%)",
              opacity: dustOpacity,
              scale: `${dustSpread} 1`,
              zIndex: 9,
              pointerEvents: "none",
            }}
          />
        </div>
      </div>

      {/* Floating Alert Pill cleanly above the awning bar (zero overlap!) */}
      <PillPopup
        icon={<IconClock size={24} color="#dc2626" strokeWidth={2.5} />}
        iconBg="#fee2e2"
        text="Maa ki dawa khatam"
        startFrame={58}
        tiltDeg={-2}
        style={{ position: "absolute", left: 86, top: 418, zIndex: 25 }}
      />

      {/* Decorative bottom glow extending cleanly into bottom 30% text-free zone */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: -120,
          width: 900,
          height: 520,
          transform: "translateX(-50%)",
          background: "radial-gradient(ellipse at center, rgba(59, 130, 246, 0.36) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Bottom 30% pure ambient graphic: soft night city skyline silhouette (NO text!) */}
      <svg
        viewBox="0 0 1080 320"
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          width: "100%",
          height: 320,
          opacity: 0.28,
          pointerEvents: "none",
        }}
      >
        <path
          d="M0 320 L0 190 L85 190 L85 135 L175 135 L175 210 L260 210 L260 110 L365 110 L365 170 L450 170 L450 95 L560 95 L560 165 L665 165 L665 120 L770 120 L770 205 L865 205 L865 140 L975 140 L975 195 L1080 195 L1080 320 Z"
          fill="#0f172a"
        />
      </svg>

      {/* Blue theme corner accent thread */}
      <LimeThread
        path="M -20 1440 C 220 1380, 480 1510, 740 1420 C 900 1365, 1020 1420, 1110 1390"
        startFrame={12}
        endFrame={64}
        strokeWidth={5}
        color={palette.heroThread}
        opacity={0.42}
      />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * S2 · PAIN — Son Calls, Nobody Picks Up (122..237f, dur 127f)
 * VO: "Beta aapki dukaan ko phone karta hai, par koi nahi uthaata."
 * ============================================================================ */
export const MS4Scene2MissedCall: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  const missedAt = 68; // local ~6.33s -> "par koi nahi uthaata"
  const isMissed = frame >= missedAt;

  const callSeconds = Math.min(28, Math.max(1, Math.floor(interpolate(frame, [10, missedAt], [1, 28], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }))));
  const timerStr = `00:${String(callSeconds).padStart(2, "0")}`;

  const phoneShake = !isMissed
    ? Math.sin(frame * 1.9) * 3.5
    : frame < missedAt + 14
      ? Math.sin((frame - missedAt) * 3.2) * 12 * (1 - (frame - missedAt) / 14)
      : 0;

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="44%" glowColor={isMissed ? "rgba(239, 68, 68, 0.25)" : palette.heroGlow} />

      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 105% 75% at 50% 45%, rgba(15, 23, 42, 0.06) 0%, rgba(15, 23, 42, 0.42) 78%, rgba(2, 6, 23, 0.62) 100%)",
          pointerEvents: "none",
        }}
      />

      {/* Top Headline Block */}
      <div
        style={{
          position: "absolute",
          top: 98,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 18,
          zIndex: 20,
        }}
      >
        <TopBadge text="Raat 11:02 PM · Urgent Call" dark />

        <div
          style={{
            fontSize: 68,
            fontWeight: 800,
            lineHeight: 1.09,
            letterSpacing: "-0.03em",
            color: "#ffffff",
            opacity: interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          Beta call karta hai,
          <br />
          {isMissed ? (
            <MarkerHighlight
              color={COLORS.red}
              textColor="#ffffff"
              startFrame={missedAt}
              duration={12}
              paddingX={22}
              radius={18}
            >
              koi nahi uthaata!
            </MarkerHighlight>
          ) : (
            <span style={{ color: "#e0f2fe" }}>par ghanti bajti hai…</span>
          )}
        </div>
      </div>

      {/* Centered 3D Smartphone Calling Card */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 446,
          width: 580,
          transform: `translateX(-50%) translateX(${phoneShake}px)`,
          borderRadius: 56,
          padding: 14,
          background: "linear-gradient(145deg, #1e293b 0%, #0f172a 100%)",
          border: isMissed
            ? "3px solid rgba(248, 113, 113, 0.72)"
            : "3px solid rgba(147, 197, 253, 0.56)",
          boxShadow: isMissed
            ? "0 36px 90px rgba(2, 6, 23, 0.65), 0 0 60px rgba(239, 68, 68, 0.34)"
            : "0 36px 90px rgba(2, 6, 23, 0.55), 0 0 60px rgba(59, 130, 246, 0.38)",
          scale: interpolate(frame, [4, 20], [0.84, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: SPRING_POP,
            output: "perceptual-scale",
          }),
          zIndex: 15,
        }}
      >
        <div
          style={{
            borderRadius: 44,
            background: isMissed
              ? "linear-gradient(180deg, #1e1b2e 0%, #3b0d17 100%)"
              : "linear-gradient(180deg, #0f172a 0%, #1e3a8a 100%)",
            padding: "28px 34px 40px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 22,
          }}
        >
          {/* Phone notch */}
          <div style={{ width: 132, height: 26, borderRadius: 999, background: "#020617", opacity: 0.75 }} />

          {/* Pulsing Ring Avatar of Closed Shop */}
          <div style={{ position: "relative", width: 204, height: 204, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {[0, 1].map((ring) => {
              const phase = ((frame + ring * 18) % 36) / 36;
              return (
                <div
                  key={ring}
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: 999,
                    border: `3px solid ${isMissed ? "#ef4444" : "#60a5fa"}`,
                    scale: 0.92 + phase * 0.55,
                    opacity: (1 - phase) * (isMissed ? 0.45 : 0.7),
                  }}
                />
              );
            })}
            <div
              style={{
                width: 176,
                height: 176,
                borderRadius: 999,
                overflow: "hidden",
                border: `4px solid ${isMissed ? "#f87171" : "#93c5fd"}`,
                boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
              }}
            >
              <Img
                src={staticFile("medical-shop/s1-medical-store.jpg")}
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  filter: "brightness(0.45) contrast(1.15)",
                }}
              />
            </div>
          </div>

          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 40, fontWeight: 800, color: "#ffffff", letterSpacing: "-0.02em" }}>
              Aapki Medical Shop
            </div>
            <div
              style={{
                marginTop: 8,
                fontSize: 28,
                fontWeight: 700,
                color: isMissed ? "#fca5a5" : "#93c5fd",
              }}
            >
              {isMissed ? "No Answer · Missed Call" : `Ringing… ${timerStr}`}
            </div>
          </div>

          {/* Call Status Button Row */}
          <div style={{ display: "flex", alignItems: "center", gap: 26, marginTop: 6 }}>
            <div
              style={{
                padding: "14px 32px",
                borderRadius: 999,
                background: isMissed ? "#dc2626" : "rgba(255,255,255,0.14)",
                border: isMissed ? "2px solid #fca5a5" : "2px solid rgba(255,255,255,0.28)",
                display: "flex",
                alignItems: "center",
                gap: 12,
                color: "#ffffff",
                fontSize: 26,
                fontWeight: 800,
              }}
            >
              {isMissed ? <IconPhoneMissed size={26} color="#ffffff" /> : <IconPhone size={26} color="#7dd3fc" />}
              {isMissed ? "Unanswered" : "Calling…"}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Missed Call Badge cleanly above phone card (zero overlap!) */}
      <PillPopup
        icon={<IconPhoneMissed size={24} color="#dc2626" />}
        iconBg="#fee2e2"
        text="3 Missed Calls"
        subtext="No reply at night"
        startFrame={missedAt + 4}
        tiltDeg={2.5}
        style={{ position: "absolute", right: 64, top: 382, zIndex: 25 }}
      />

      {/* Subtle night silhouette in bottom 30% text-free zone */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: 0,
          width: 820,
          height: 520,
          transform: "translateX(-50%)",
          opacity: 0.16,
          WebkitMaskImage: "radial-gradient(ellipse 72% 70% at 50% 62%, black 32%, transparent 88%)",
          maskImage: "radial-gradient(ellipse 72% 70% at 50% 62%, black 32%, transparent 88%)",
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile("medical-shop/s1-medical-store.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center bottom" }}
        />
      </div>

      {/* Ambient decorative phone ripple waves extending into bottom 30% */}
      <LimeThread
        path="M -40 1560 C 200 1460, 420 1650, 680 1520 C 880 1420, 1020 1540, 1120 1490"
        startFrame={8}
        endFrame={62}
        strokeWidth={5}
        color={isMissed ? "#fca5a5" : palette.heroThread}
        opacity={0.42}
      />
    </AbsoluteFill>
  );
};

/* ============================================================================
 * S3 · LOST CUSTOMER — Customer Walks Away (237..361f, dur 136f)
 * VO: "Use pata hi nahi ki dawa milegi ya nahi, toh woh kahin aur chala jaata hai."
 * ============================================================================ */
export const MS4Scene3LostCustomer: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const leaveStart = 72; // local ~10.30s -> "toh woh kahin aur chala jaata hai"

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="46%" glowIntensity={0.9} />

      <div
        style={{
          position: "absolute",
          top: 98,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 16,
          zIndex: 20,
        }}
      >
        <TopBadge text="Stock? Availability? Koi jawaab nahi" dark />

        <div
          style={{
            fontSize: 66,
            fontWeight: 800,
            lineHeight: 1.09,
            letterSpacing: "-0.03em",
            color: "#ffffff",
          }}
        >
          Dawa milegi ya nahi?
          <br />
          <MarkerHighlight
            color="#ffffff"
            textColor="#1d4ed8"
            startFrame={leaveStart}
            duration={12}
            paddingX={22}
            radius={18}
          >
            Kahin aur chala jaata hai!
          </MarkerHighlight>
        </div>
      </div>

      {/* Comparison Cards strictly inside y = 415..1125px */}
      <div
        style={{
          position: "absolute",
          left: 64,
          right: 64,
          top: 418,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          zIndex: 15,
        }}
      >
        {/* Your Closed Shop Card */}
        <div
          style={{
            width: "100%",
            background: "rgba(15, 23, 42, 0.72)",
            border: "2px solid rgba(255,255,255,0.22)",
            borderRadius: 34,
            padding: "28px 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: SHADOW.cardDark,
            opacity: interpolate(frame, [2, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            translate: `0px ${interpolate(frame, [2, 18], [32, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT })}px`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <div
              style={{
                width: 82,
                height: 82,
                borderRadius: 24,
                background: "rgba(255,255,255,0.10)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <IconMoon size={38} color="#cbd5e1" />
            </div>
            <div>
              <div style={{ fontSize: 34, fontWeight: 800, color: "#f1f5f9" }}>Aapki Dukaan</div>
              <div style={{ fontSize: 24, fontWeight: 600, color: "#94a3b8", marginTop: 4 }}>
                Call missed · No website
              </div>
            </div>
          </div>

          <div
            style={{
              padding: "12px 22px",
              borderRadius: 999,
              background: "#fef3c7",
              color: "#92400e",
              fontSize: 24,
              fontWeight: 800,
              whiteSpace: "nowrap",
            }}
          >
            ? Stock Unknown
          </div>
        </div>

        {/* Animated Sweeping Redirect Path */}
        <svg width="260" height="106" viewBox="0 0 260 106" style={{ overflow: "visible" }}>
          <path
            d="M 130 6 C 130 46, 130 60, 130 96"
            fill="none"
            stroke="#e0f2fe"
            strokeWidth="8"
            strokeDasharray="12 10"
            strokeLinecap="round"
            opacity={interpolate(frame, [leaveStart - 10, leaveStart + 6], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}
          />
          <polygon
            points="112,80 148,80 130,104"
            fill="#e0f2fe"
            opacity={interpolate(frame, [leaveStart, leaveStart + 10], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}
          />
        </svg>

        {/* Competitor / Other Online Pharmacy Card */}
        <div
          style={{
            width: "100%",
            background: "#ffffff",
            border: "3px solid #93c5fd",
            borderRadius: 34,
            padding: "30px 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            boxShadow: SHADOW.cardDark,
            opacity: interpolate(frame, [leaveStart - 6, leaveStart + 10], [0.25, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            scale: interpolate(frame, [leaveStart - 2, leaveStart + 14], [0.9, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: SPRING_POP,
              output: "perceptual-scale",
            }),
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <div
              style={{
                width: 82,
                height: 82,
                borderRadius: 24,
                background: "#dbeafe",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <IconArrowRight size={38} color="#1d4ed8" />
            </div>
            <div>
              <div style={{ fontSize: 34, fontWeight: 800, color: "#0f172a" }}>Doosri Dukaan / App</div>
              <div style={{ fontSize: 24, fontWeight: 600, color: "#475569", marginTop: 4 }}>
                Order placed online instantly
              </div>
            </div>
          </div>

          <div
            style={{
              padding: "12px 22px",
              borderRadius: 999,
              background: "#fee2e2",
              color: "#b91c1c",
              fontSize: 24,
              fontWeight: 800,
              whiteSpace: "nowrap",
            }}
          >
            Customer Lost
          </div>
        </div>
      </div>

      {/* Bottom ambient visual: soft glowing web mockup silhouette (ZERO text!) */}
      <LimeThread
        path="M -30 1480 C 260 1380, 560 1560, 820 1430 C 960 1370, 1040 1410, 1110 1380"
        startFrame={10}
        endFrame={58}
        strokeWidth={5}
        color={palette.heroThread}
        opacity={0.4}
      />
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: -20,
          width: 860,
          height: 540,
          transform: "translateX(-50%)",
          opacity: 0.22,
          WebkitMaskImage: "radial-gradient(ellipse 70% 70% at 50% 64%, black 30%, transparent 86%)",
          maskImage: "radial-gradient(ellipse 70% 70% at 50% 64%, black 30%, transparent 86%)",
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile("medical-shop/s1-medical-store.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center bottom" }}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * S4 · SOLUTION — Phone Lights Up: Search, Upload & Request (361..564f, dur 215f)
 * LIGHT REASSURING SCENE!
 * VO: "Ab sochiye, aapki apni website ho. Wahaan dawa khojein, parcha upload karein, aur apni request chhod dein."
 * ============================================================================ */
export const MS4Scene4PhoneFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  // Exact local frame cues mapped to silence-detected VO clauses:
  // "Wahaan dawa khojein" -> 15.17s => local f94
  // "parcha upload karein" -> 16.40s => local f131
  // "aur apni request chhod dein" -> 17.54s => local f165
  const searchStart = 88;
  const uploadStart = 128;
  const requestStart = 162;

  const query = "BP / Sugar Dawa";
  const typedLen = Math.floor(
    interpolate(frame, [searchStart, searchStart + 26], [0, query.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const uploadPct = Math.round(
    interpolate(frame, [uploadStart, uploadStart + 24], [0, 100], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_OUT,
    })
  );
  const isRequested = frame >= requestStart;

  const step1Active = frame >= searchStart;
  const step2Active = frame >= uploadStart;
  const step3Active = frame >= requestStart;

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="48%" glowIntensity={1.1} />

      {/* Top Headline */}
      <div
        style={{
          position: "absolute",
          top: 94,
          left: 56,
          right: 56,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 14,
          zIndex: 20,
        }}
      >
        <TopBadge text="Ab sochiye · Apni Pharmacy Website" dark={false} />

        <div
          style={{
            fontSize: 66,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: "-0.03em",
            color: palette.lightText,
          }}
        >
          Aapki apni{" "}
          <span style={{ color: palette.lightAccentText, position: "relative", display: "inline-block" }}>
            website
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -6 }}>
              <WavyUnderline color={palette.lightUnderline} startFrame={28} duration={18} strokeWidth={8} />
            </div>
          </span>{" "}
          ho!
        </div>
      </div>

      {/* Lighting-Up 3D Smartphone UI (all text strictly y = 410..1120px!) */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 416,
          width: 810,
          transform: "translateX(-50%)",
          borderRadius: 48,
          padding: 14,
          background: "linear-gradient(145deg, #1e3a8a 0%, #0f172a 100%)",
          boxShadow: "0 36px 86px rgba(37, 99, 235, 0.28), 0 0 80px rgba(59, 130, 246, 0.28)",
          border: "3px solid rgba(147, 197, 253, 0.65)",
          scale: interpolate(frame, [2, 22], [0.84, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: SPRING_POP,
            output: "perceptual-scale",
          }),
          zIndex: 15,
        }}
      >
        <div
          style={{
            borderRadius: 36,
            background: "#ffffff",
            padding: "28px 34px 32px",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          {/* Phone Browser Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingBottom: 14, borderBottom: "1.5px solid #e2e8f0" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 12,
                  background: "#3b82f6",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <IconPlusCross size={24} color="#ffffff" />
              </div>
              <span style={{ fontSize: 27, fontWeight: 800, color: "#0f172a" }}>AapkiMedical.in</span>
            </div>
            <span
              style={{
                padding: "7px 18px",
                borderRadius: 999,
                background: "#dbeafe",
                color: "#1d4ed8",
                fontSize: 20,
                fontWeight: 800,
              }}
            >
              ● 24×7 LIVE
            </span>
          </div>

          {/* Step 1: Search Medicine */}
          <div
            style={{
              padding: "18px 22px",
              borderRadius: 24,
              background: step1Active ? "#eff6ff" : "#f8fafc",
              border: step1Active ? "2.5px solid #3b82f6" : "2px solid #e2e8f0",
              boxShadow: step1Active ? "0 10px 28px rgba(59, 130, 246, 0.16)" : "none",
              display: "flex",
              alignItems: "center",
              gap: 16,
              scale: step1Active
                ? interpolate(frame, [searchStart, searchStart + 12], [0.97, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" })
                : 1,
            }}
          >
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: 16,
                background: step1Active ? "#3b82f6" : "#cbd5e1",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <IconSearch size={26} color="#ffffff" strokeWidth={2.5} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 19, fontWeight: 700, color: "#2563eb", letterSpacing: "0.04em" }}>
                STEP 1 · DAWA KHOJEIN
              </div>
              <div style={{ fontSize: 29, fontWeight: 800, color: typedLen > 0 ? "#0f172a" : "#94a3b8", marginTop: 2 }}>
                {typedLen > 0 ? query.slice(0, typedLen) : "Search medicine…"}
              </div>
            </div>
            {typedLen >= query.length && (
              <div
                style={{
                  padding: "8px 16px",
                  borderRadius: 999,
                  background: "#dbeafe",
                  color: "#1d4ed8",
                  fontSize: 20,
                  fontWeight: 800,
                }}
              >
                Found ✓
              </div>
            )}
          </div>

          {/* Step 2: Upload Prescription */}
          <div
            style={{
              padding: "18px 22px",
              borderRadius: 24,
              background: step2Active ? "#eff6ff" : "#f8fafc",
              border: step2Active ? "2.5px solid #3b82f6" : "2px solid #e2e8f0",
              boxShadow: step2Active ? "0 10px 28px rgba(59, 130, 246, 0.16)" : "none",
              display: "flex",
              flexDirection: "column",
              gap: 12,
              scale: step2Active
                ? interpolate(frame, [uploadStart, uploadStart + 12], [0.97, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" })
                : 1,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 16,
                  background: step2Active ? "#3b82f6" : "#cbd5e1",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <IconUpload size={26} color="#ffffff" strokeWidth={2.5} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 19, fontWeight: 700, color: "#2563eb", letterSpacing: "0.04em" }}>
                  STEP 2 · PARCHA UPLOAD
                </div>
                <div style={{ fontSize: 28, fontWeight: 800, color: step2Active ? "#0f172a" : "#94a3b8", marginTop: 2 }}>
                  {uploadPct >= 100 ? "prescription_photo.jpg" : step2Active ? `Uploading… ${uploadPct}%` : "Upload prescription"}
                </div>
              </div>
              {uploadPct >= 100 && <IconCheck size={30} color="#2563eb" strokeWidth={3} />}
            </div>

            {step2Active && (
              <div style={{ height: 10, borderRadius: 999, background: "#dbeafe", overflow: "hidden" }}>
                <div
                  style={{
                    width: `${uploadPct}%`,
                    height: "100%",
                    borderRadius: 999,
                    background: "linear-gradient(90deg, #3b82f6 0%, #38bdf8 100%)",
                  }}
                />
              </div>
            )}
          </div>

          {/* Step 3: Leave Request Button */}
          <div
            style={{
              padding: "22px 26px",
              borderRadius: 24,
              background: isRequested
                ? "linear-gradient(90deg, #1d4ed8 0%, #3b82f6 100%)"
                : "#e2e8f0",
              color: isRequested ? "#ffffff" : "#64748b",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
              fontSize: 30,
              fontWeight: 800,
              whiteSpace: "nowrap",
              boxShadow: isRequested ? "0 16px 36px rgba(59, 130, 246, 0.42)" : "none",
              scale: step3Active
                ? interpolate(frame, [requestStart, requestStart + 12], [0.92, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" })
                : 1,
            }}
          >
            {isRequested ? <IconCheck size={32} color="#7dd3fc" strokeWidth={3.2} /> : <IconSend size={28} color="#64748b" />}
            {isRequested ? "Request Sent · Subah Check Hogi" : "Request Chhod Dein"}
          </div>
        </div>
      </div>

      {/* Bottom 30% clean visual echo: feathered pharmacy website 3D render (ZERO text!) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 590,
          display: "flex",
          justifyContent: "center",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 26%, black 100%)",
          maskImage: "linear-gradient(to bottom, transparent 0%, black 26%, black 100%)",
          opacity: 0.92,
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile("medical-shop/s8-pharmacy-website.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 82%",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * S5 · MORNING PHARMACIST — Verify, Tick & Delivery Box (564..708f, dur 156f)
 * LIGHT REASSURING SCENE!
 * VO: "Subah pharmacist parcha jaanche, order pakka kare, aur delivery ka samay bataaye."
 * ============================================================================ */
export const MS4Scene5PharmacistMorning: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  // Exact local frame cues:
  // "Subah pharmacist parcha jaanche" -> 18.95s => local f5
  // "order pakka kare" -> 20.75s => local f59
  // "aur delivery ka samay bataaye" -> 22.13s => local f100
  const tickAt = 58;
  const deliveryAt = 98;

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="42%" glowIntensity={1.1} />

      <div
        style={{
          position: "absolute",
          top: 96,
          left: 56,
          right: 56,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 16,
          zIndex: 20,
        }}
      >
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 12,
            padding: "10px 24px",
            borderRadius: 999,
            background: "#dbeafe",
            border: "1.5px solid #93c5fd",
            color: "#1d4ed8",
            fontSize: 25,
            fontWeight: 800,
          }}
        >
          <IconSun size={24} color="#2563eb" />
          Subah 8:30 AM · Morning Verify
        </div>

        <div
          style={{
            fontSize: 66,
            fontWeight: 800,
            lineHeight: 1.09,
            letterSpacing: "-0.03em",
            color: palette.lightText,
          }}
        >
          Pharmacist{" "}
          <span style={{ color: palette.lightAccentText }}>jaanche,</span>
          <br />
          order pakka kare!
        </div>
      </div>

      {/* 3-Step Verification Stack (strictly y = 445..1125px!) */}
      <div
        style={{
          position: "absolute",
          left: 64,
          right: 64,
          top: 452,
          display: "flex",
          flexDirection: "column",
          gap: 28,
          zIndex: 15,
        }}
      >
        {/* Row 1: Pharmacist checks prescription */}
        <div
          style={{
            background: "#ffffff",
            borderRadius: 34,
            padding: "24px 30px",
            border: "2.5px solid #93c5fd",
            boxShadow: SHADOW.card,
            display: "flex",
            alignItems: "center",
            gap: 24,
            opacity: interpolate(frame, [2, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            translate: `0px ${interpolate(frame, [2, 16], [30, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT })}px`,
          }}
        >
          <div
            style={{
              width: 96,
              height: 96,
              borderRadius: 28,
              overflow: "hidden",
              border: "3px solid #3b82f6",
              flexShrink: 0,
            }}
          >
            <Img
              src={staticFile("medical-shop/s4-pharmacist-avatar.jpg")}
              style={{ width: "100%", height: "100%", objectFit: "cover" }}
            />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 21, fontWeight: 700, color: "#2563eb" }}>STEP 1 · SUBAH</div>
            <div style={{ fontSize: 34, fontWeight: 800, color: "#0f172a", marginTop: 2 }}>
              Parcha Jaanch Liya
            </div>
            <div style={{ fontSize: 23, fontWeight: 600, color: "#475569", marginTop: 2 }}>
              Registered pharmacist verified
            </div>
          </div>
          <div
            style={{
              width: 58,
              height: 58,
              borderRadius: 999,
              background: "#dbeafe",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <IconShieldCheck size={32} color="#1d4ed8" />
          </div>
        </div>

        {/* Row 2: Order Confirmed Big Pharmacist Tick */}
        <div
          style={{
            background: frame >= tickAt ? "#0f172a" : "#ffffff",
            borderRadius: 34,
            padding: "26px 30px",
            border: frame >= tickAt ? "2.5px solid #3b82f6" : "2px solid #e2e8f0",
            boxShadow: frame >= tickAt ? "0 24px 58px rgba(15, 23, 42, 0.28)" : SHADOW.card,
            display: "flex",
            alignItems: "center",
            gap: 24,
            opacity: interpolate(frame, [tickAt - 8, tickAt + 6], [0.28, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            scale: frame >= tickAt
              ? interpolate(frame, [tickAt, tickAt + 14], [0.9, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" })
              : 1,
          }}
        >
          <div
            style={{
              width: 88,
              height: 88,
              borderRadius: 999,
              background: frame >= tickAt ? "#3b82f6" : "#e2e8f0",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              boxShadow: frame >= tickAt ? "0 0 32px rgba(59, 130, 246, 0.65)" : "none",
            }}
          >
            <IconCheck size={46} color="#ffffff" strokeWidth={3.4} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 21, fontWeight: 700, color: frame >= tickAt ? "#7dd3fc" : "#64748b" }}>
              STEP 2 · CONFIRM
            </div>
            <div style={{ fontSize: 36, fontWeight: 800, color: frame >= tickAt ? "#ffffff" : "#0f172a", marginTop: 2 }}>
              Order Pakka!
            </div>
            <div style={{ fontSize: 23, fontWeight: 600, color: frame >= tickAt ? "#cbd5e1" : "#64748b", marginTop: 2 }}>
              Saari dawa stock mein ready
            </div>
          </div>
        </div>

        {/* Row 3: Delivery Time Slot */}
        <div
          style={{
            background: "#eff6ff",
            borderRadius: 34,
            padding: "24px 30px",
            border: "2.5px solid #3b82f6",
            boxShadow: SHADOW.card,
            display: "flex",
            alignItems: "center",
            gap: 24,
            opacity: interpolate(frame, [deliveryAt - 8, deliveryAt + 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            translate: `0px ${interpolate(frame, [deliveryAt - 6, deliveryAt + 12], [28, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT })}px`,
          }}
        >
          <div
            style={{
              width: 82,
              height: 82,
              borderRadius: 24,
              background: "#3b82f6",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <IconTruck size={40} color="#ffffff" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 21, fontWeight: 700, color: "#1d4ed8" }}>STEP 3 · DELIVERY SLOT</div>
            <div style={{ fontSize: 34, fontWeight: 800, color: "#0f172a", marginTop: 2 }}>
              10:30 AM – 11:00 AM
            </div>
            <div style={{ fontSize: 23, fontWeight: 600, color: "#475569", marginTop: 2 }}>
              SMS / WhatsApp update bheja gaya
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 30% pure 3D hero asset: our freshly generated Delivery Box! (ZERO text!) */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: 42,
          width: 470,
          height: 470,
          transform: "translateX(-50%)",
          borderRadius: 44,
          overflow: "hidden",
          border: "4px solid #ffffff",
          boxShadow: "0 26px 64px rgba(37, 99, 235, 0.22), 0 4px 16px rgba(15, 23, 42, 0.08)",
          scale: interpolate(frame, [deliveryAt - 14, deliveryAt + 14], [0.82, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: SPRING_POP,
            output: "perceptual-scale",
          }),
          opacity: interpolate(frame, [deliveryAt - 14, deliveryAt + 4], [0.35, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile("medical-shop/ms4-delivery-box.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * S6 · TRUST PROMISE — Dukaan band rahe, grahak juda rahe (708..807f, dur 111f)
 * VIBRANT Blue-500 HERO THEME!
 * VO: "Dukaan band rahe, par grahak aapse juda rahe."
 * ============================================================================ */
export const MS4Scene6ConnectedPromise: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const connectAt = 34;

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="42%" glowIntensity={1.05} />

      <div
        style={{
          position: "absolute",
          top: 100,
          left: 56,
          right: 56,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 18,
          zIndex: 20,
        }}
      >
        <TopBadge text="24×7 Digital Bharosa" dark />

        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1.24,
            letterSpacing: "-0.03em",
            color: "#ffffff",
          }}
        >
          Dukaan band rahe,
          <br />
          <MarkerHighlight
            color="#ffffff"
            textColor="#1d4ed8"
            startFrame={connectAt}
            duration={14}
            paddingX={24}
            radius={20}
          >
            grahak juda rahe!
          </MarkerHighlight>
        </div>
      </div>

      {/* Stacked Promise Trio Cards (strictly y = 492..1110px!) */}
      <div
        style={{
          position: "absolute",
          left: 68,
          right: 68,
          top: 492,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 26,
          zIndex: 15,
        }}
      >
        {/* Card 1: Peaceful closed night */}
        <div
          style={{
            width: "100%",
            background: "#ffffff",
            borderRadius: 34,
            padding: "28px 34px",
            boxShadow: SHADOW.cardDark,
            display: "flex",
            alignItems: "center",
            gap: 24,
            opacity: interpolate(frame, [0, 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            translate: `0px ${interpolate(frame, [0, 14], [28, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT })}px`,
          }}
        >
          <div
            style={{
              width: 82,
              height: 82,
              borderRadius: 24,
              background: "#dbeafe",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <IconMoon size={38} color="#1d4ed8" />
          </div>
          <div>
            <div style={{ fontSize: 36, fontWeight: 800, color: "#0f172a" }}>Shutter Band · Raat 11 PM</div>
            <div style={{ fontSize: 25, fontWeight: 600, color: "#475569", marginTop: 4 }}>
              Website par request receive hoti rahegi
            </div>
          </div>
        </div>

        {/* Glowing connector bridge */}
        <div
          style={{
            width: 8,
            height: 82,
            borderRadius: 999,
            background: "linear-gradient(180deg, #ffffff 0%, #7dd3fc 100%)",
            boxShadow: "0 0 24px rgba(125, 211, 252, 0.85)",
            scale: `1 ${interpolate(frame, [connectAt - 10, connectAt + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT })}`,
            transformOrigin: "top center",
          }}
        />

        {/* Card 2: Highlight slate-900 card (exact Blue-500 S6 spec!) */}
        <div
          style={{
            width: "100%",
            background: palette.heroCardHighlightBg,
            border: "2.5px solid rgba(147, 197, 253, 0.56)",
            borderRadius: 34,
            padding: "32px 34px",
            boxShadow: "0 28px 66px rgba(2, 6, 23, 0.55)",
            display: "flex",
            alignItems: "center",
            gap: 24,
            scale: interpolate(frame, [connectAt - 2, connectAt + 14], [0.9, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: SPRING_POP,
              output: "perceptual-scale",
            }),
            opacity: interpolate(frame, [connectAt - 6, connectAt + 6], [0.25, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <div
            style={{
              width: 86,
              height: 86,
              borderRadius: 24,
              background: palette.heroCardHighlightIconBg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <IconHeart size={42} color={palette.heroCardHighlightIconColor} />
          </div>
          <div>
            <div style={{ fontSize: 38, fontWeight: 800, color: "#ffffff" }}>
              Grahak Aapse Juda · 24×7
            </div>
            <div style={{ fontSize: 25, fontWeight: 600, color: "#bae6fd", marginTop: 4 }}>
              Trust wahi, order kahin aur nahi jaayega
            </div>
          </div>
        </div>
      </div>

      {/* Bottom 30% framed 3D delivery box accent per Blue-500 guide (ZERO text!) */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: 52,
          width: 470,
          height: 470,
          transform: "translateX(-50%)",
          borderRadius: 44,
          overflow: "hidden",
          border: "3px solid rgba(255,255,255,0.48)",
          boxShadow: SHADOW.cardDark,
          scale: interpolate(frame, [10, 32], [0.9, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT }),
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile("medical-shop/ms4-delivery-box.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      </div>
    </AbsoluteFill>
  );
};

/* ============================================================================
 * S7 · WARM CTA — Share With Pharmacy Friend (807..930f, dur 123f)
 * LIGHT WARM CLOSER!
 * VO: "Ye video apne pharmacy wale dost ko bhejiye."
 * ============================================================================ */
export const MS4Scene7ShareCTA: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const ctaPulse = 1 + 0.04 * Math.sin(frame / 7);

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="46%" glowIntensity={1.08} />

      <LimeThread
        path="M -20 1440 C 200 1360, 480 1510, 740 1410 C 900 1350, 1020 1410, 1110 1370"
        startFrame={6}
        endFrame={48}
        strokeWidth={5}
        color={palette.lightThread}
        opacity={0.42}
      />

      {/* Top safe-area Brand + Headline + Share CTA Button (y = 94..585px) */}
      <div
        style={{
          position: "absolute",
          top: 94,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 20,
          zIndex: 20,
        }}
      >
        {/* Real QuantumTech Digital Brand Pill */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            background: palette.brandPillBg,
            padding: "11px 28px 11px 13px",
            borderRadius: 999,
            boxShadow: SHADOW.pill,
            scale: interpolate(frame, [0, 16], [0.8, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: SPRING_POP,
              output: "perceptual-scale",
            }),
          }}
        >
          <BrandLogo size={50} radius={999} />
          <span style={{ fontSize: 30, fontWeight: 800, color: "#ffffff", letterSpacing: "-0.02em" }}>
            Quantum<span style={{ color: palette.brandPillAccent }}>Tech</span> Digital
          </span>
        </div>

        <div
          style={{
            fontSize: 68,
            fontWeight: 800,
            lineHeight: 1.09,
            letterSpacing: "-0.03em",
            color: palette.lightText,
            opacity: interpolate(frame, [4, 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            translate: `0px ${interpolate(frame, [4, 18], [26, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT })}px`,
          }}
        >
          Apne{" "}
          <span style={{ color: palette.lightAccentText, position: "relative", display: "inline-block" }}>
            pharmacy wale
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -7 }}>
              <WavyUnderline color={palette.lightUnderline} startFrame={14} duration={18} strokeWidth={8} />
            </div>
          </span>
          <br />
          dost ko bhejiye!
        </div>

        {/* Pulsing Share CTA Pill */}
        <div
          style={{
            marginTop: 6,
            background: palette.ctaPillBg,
            color: palette.ctaPillText,
            padding: "22px 54px",
            borderRadius: 999,
            fontSize: 40,
            fontWeight: 800,
            letterSpacing: "-0.02em",
            boxShadow: palette.ctaPillShadow,
            display: "inline-flex",
            alignItems: "center",
            gap: 16,
            scale:
              interpolate(frame, [18, 32], [0.76, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: SPRING_POP,
                output: "perceptual-scale",
              }) * ctaPulse,
            opacity: interpolate(frame, [18, 26], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          <IconSend size={34} color="#ffffff" strokeWidth={2.5} />
          Share with a Pharmacy Friend
        </div>
      </div>

      {/* Smiling 3D Indian Pharmacy Duo portrait showcase (strictly above captions!) */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 626,
          width: 720,
          height: 525,
          transform: "translateX(-50%)",
          borderRadius: 44,
          overflow: "hidden",
          border: "4px solid #ffffff",
          boxShadow: "0 28px 68px rgba(37, 99, 235, 0.22), 0 4px 16px rgba(15,23,42,0.08)",
          background: "#eff6ff",
          opacity: interpolate(frame, [8, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          translate: `0px ${interpolate(frame, [8, 24], [38, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT })}px`,
          zIndex: 12,
        }}
      >
        <Img
          src={staticFile("medical-shop/s10-happy-team.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 16%",
            scale: interpolate(frame, [0, 123], [1.0, 1.06]),
          }}
        />
      </div>

      {/* Floating gentle heart & share icon orbs (no text!) inside lower decorative area */}
      {[
        { left: 112, top: 1480, delay: 22, icon: <IconHeart size={36} color="#3b82f6" /> },
        { left: 896, top: 1440, delay: 28, icon: <IconSend size={34} color="#1d4ed8" /> },
        { left: 496, top: 1580, delay: 34, icon: <IconShieldCheck size={38} color="#2563eb" /> },
      ].map((orb, idx) => (
        <div
          key={idx}
          style={{
            position: "absolute",
            left: orb.left,
            top: orb.top + Math.sin((frame + orb.delay) / 14) * 14,
            width: 82,
            height: 82,
            borderRadius: 999,
            background: "rgba(255,255,255,0.88)",
            border: "2px solid #bfdbfe",
            boxShadow: SHADOW.pill,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: interpolate(frame, [orb.delay, orb.delay + 12], [0, 0.92], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            pointerEvents: "none",
          }}
        >
          {orb.icon}
        </div>
      ))}
    </AbsoluteFill>
  );
};
