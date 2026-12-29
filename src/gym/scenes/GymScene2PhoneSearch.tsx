import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { IconClock, IconRupee, IconSearch } from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { PillPopup, TopBadge, WavyUnderline } from "../../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY, SPRING_POP } from "../../design";
import { useTheme } from "../../theme";
import { IconImage, IconMapPin, IconMapPinOff, IconStar, IconWifi } from "../components/GymIcons";

const QUERY = "gym near me";

export const GymScene2PhoneSearch: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  const typedChars = Math.floor(
    interpolate(frame, [14, 48], [0, QUERY.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedText = QUERY.slice(0, typedChars);

  const showResults = interpolate(frame, [50, 62], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  const pinPulse = 1 + 0.14 * Math.sin(frame / 9);
  const phoneFloat = Math.sin(frame / 22) * 4;

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="46%" />

      {/* Subtle ribbon line sweeping gently behind the phone */}
      <LimeThread
        path="M -20 1290 C 220 1240, 420 1320, 620 1275 C 820 1230, 960 1280, 1100 1250"
        startFrame={8}
        endFrame={52}
        strokeWidth={4}
        color={palette.lightThread}
        opacity={0.35}
      />

      {/* Centered compact header block (y = 106–320) */}
      <div
        style={{
          position: "absolute",
          top: 106,
          left: 60,
          right: 60,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 16,
        }}
      >
        <TopBadge text="PHONE SEARCH" dark={false} startFrame={0} />
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1.09,
            letterSpacing: "-0.035em",
            color: palette.lightText,
            opacity: interpolate(frame, [4, 18], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(frame, [4, 20], [22, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE_OUT,
            })}px`,
          }}
        >
          Koi paas mein gym dhoondhe...
          <br />
          <span style={{ position: "relative", display: "inline-block", color: palette.lightAccentText }}>
            photos, timing, fees?
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -12 }}>
              <WavyUnderline
                color={palette.lightUnderline}
                startFrame={20}
                duration={20}
                strokeWidth={7}
              />
            </div>
          </span>
        </div>
      </div>

      {/* Centered sleek Smartphone Search Mockup (y = 378..1202 — strictly above 1320!) */}
      <div
        style={{
          position: "absolute",
          top: 378,
          left: 295,
          width: 490,
          height: 824,
          borderRadius: 56,
          background: "#0f172a",
          padding: 14,
          boxShadow: "0 36px 80px rgba(15, 23, 42, 0.28), 0 8px 20px rgba(14, 165, 233, 0.16)",
          opacity: interpolate(frame, [6, 20], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [6, 26], [0.88, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: SPRING_POP,
            output: "perceptual-scale",
          }),
          translate: `0px ${phoneFloat}px`,
        }}
      >
        {/* Inner Screen */}
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 44,
            background: "#f8fbff",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
            padding: "16px 20px 20px",
            boxSizing: "border-box",
            gap: 14,
          }}
        >
          {/* Phone status bar + dynamic island */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0 6px",
              height: 28,
            }}
          >
            <span style={{ fontSize: 18, fontWeight: 700, color: "#0f172a" }}>9:41</span>
            <div
              style={{
                width: 96,
                height: 24,
                borderRadius: 999,
                background: "#0f172a",
              }}
            />
            <IconWifi size={18} color="#0f172a" strokeWidth={2.4} />
          </div>

          {/* Search bar */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              background: "#ffffff",
              borderRadius: 999,
              padding: "14px 20px",
              border: `2.5px solid ${typedChars > 0 ? palette.searchBorderActive : "#dbeafe"}`,
              boxShadow: "0 6px 18px rgba(14, 165, 233, 0.14)",
            }}
          >
            <IconSearch size={24} color={palette.lightAccentText} strokeWidth={2.6} />
            <div
              style={{
                fontSize: 25,
                fontWeight: 700,
                color: typedChars > 0 ? "#0f172a" : "#94a3b8",
                display: "flex",
                alignItems: "center",
              }}
            >
              {typedChars > 0 ? typedText : "Search Google..."}
              {frame >= 12 && frame < 54 && Math.floor(frame / 6) % 2 === 0 && (
                <span
                  style={{
                    width: 3,
                    height: 24,
                    background: palette.lightUnderline,
                    marginLeft: 4,
                    borderRadius: 2,
                  }}
                />
              )}
            </div>
          </div>

          {/* Mini Map Preview */}
          <div
            style={{
              position: "relative",
              height: 170,
              borderRadius: 24,
              background: "linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%)",
              border: "1.5px solid #7dd3fc",
              overflow: "hidden",
              opacity: showResults,
              scale: 0.94 + 0.06 * showResults,
            }}
          >
            {/* Subtle street grid */}
            <svg width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
              <path d="M0 58 L460 72" stroke="#ffffff" strokeWidth="10" opacity="0.85" />
              <path d="M0 128 L460 112" stroke="#ffffff" strokeWidth="7" opacity="0.7" />
              <path d="M128 0 L150 180" stroke="#ffffff" strokeWidth="9" opacity="0.82" />
              <path d="M312 0 L288 180" stroke="#ffffff" strokeWidth="8" opacity="0.78" />
            </svg>

            {/* Pulsing "You are here" dot */}
            <div
              style={{
                position: "absolute",
                left: 196,
                top: 84,
                width: 24,
                height: 24,
                borderRadius: 999,
                background: "#0ea5e9",
                border: "4px solid #ffffff",
                boxShadow: "0 0 0 10px rgba(14,165,233,0.22)",
                scale: pinPulse,
              }}
            />

            {/* Competitor pin */}
            <div
              style={{
                position: "absolute",
                left: 52,
                top: 32,
                display: "flex",
                alignItems: "center",
                gap: 6,
                background: "#0f172a",
                color: "#ffffff",
                padding: "6px 12px",
                borderRadius: 999,
                fontSize: 16,
                fontWeight: 700,
              }}
            >
              <IconMapPin size={15} color="#38bdf8" strokeWidth={2.5} />
              FitZone
            </div>

            {/* Your Gym missing pin */}
            <div
              style={{
                position: "absolute",
                right: 36,
                top: 108,
                display: "flex",
                alignItems: "center",
                gap: 6,
                background: COLORS.red,
                color: "#ffffff",
                padding: "6px 12px",
                borderRadius: 999,
                fontSize: 16,
                fontWeight: 700,
              }}
            >
              <IconMapPinOff size={15} color="#ffffff" strokeWidth={2.5} />
              Aapka Gym?
            </div>
          </div>

          {/* Search Result 1: Competitor with full listing */}
          <div
            style={{
              background: "#ffffff",
              borderRadius: 24,
              padding: 16,
              border: "1.5px solid #e0f2fe",
              boxShadow: "0 6px 20px rgba(15,23,42,0.06)",
              display: "flex",
              flexDirection: "column",
              gap: 10,
              opacity: interpolate(frame, [52, 64], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              translate: `0px ${interpolate(frame, [52, 66], [18, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE_OUT,
              })}px`,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div>
                <div style={{ fontSize: 22, fontWeight: 800, color: "#0f172a" }}>FitZone Studio</div>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 2 }}>
                  <IconStar size={15} color="#f59e0b" />
                  <span style={{ fontSize: 16, fontWeight: 700, color: "#334155" }}>4.8 · Open · 6 AM</span>
                </div>
              </div>
              <div
                style={{
                  background: "#e0f2fe",
                  color: "#0369a1",
                  fontSize: 15,
                  fontWeight: 800,
                  padding: "6px 12px",
                  borderRadius: 999,
                }}
              >
                Website ✓
              </div>
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              <div style={{ flex: 1, height: 48, borderRadius: 12, background: "#bae6fd" }} />
              <div style={{ flex: 1, height: 48, borderRadius: 12, background: "#7dd3fc" }} />
              <div style={{ flex: 1, height: 48, borderRadius: 12, background: "#38bdf8" }} />
            </div>
          </div>

          {/* Search Result 2: Your Gym — EMPTY / MISSING */}
          <div
            style={{
              background: "#fff5f6",
              borderRadius: 24,
              padding: 18,
              border: `2.5px dashed ${COLORS.red}`,
              display: "flex",
              flexDirection: "column",
              gap: 14,
              opacity: interpolate(frame, [64, 74], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              scale: interpolate(frame, [64, 78], [0.9, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: SPRING_POP,
                output: "perceptual-scale",
              }),
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#0f172a" }}>Aapka Gym</div>
              <div
                style={{
                  background: COLORS.red,
                  color: "#ffffff",
                  fontSize: 14,
                  fontWeight: 800,
                  padding: "5px 12px",
                  borderRadius: 999,
                }}
              >
                No Website
              </div>
            </div>

            {/* 3 Missing Info Rows */}
            {[
              { label: "Photos", value: "Missing", icon: <IconImage size={18} color={COLORS.red} /> },
              { label: "Timing", value: "Not listed", icon: <IconClock size={18} color={COLORS.amber} /> },
              { label: "Fees & Plans", value: "Hidden", icon: <IconRupee size={18} color={COLORS.red} /> },
            ].map((row) => (
              <div
                key={row.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  background: "#ffffff",
                  borderRadius: 14,
                  padding: "10px 14px",
                  border: "1px solid #fecdd3",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  {row.icon}
                  <span style={{ fontSize: 18, fontWeight: 700, color: "#334155" }}>{row.label}</span>
                </div>
                <span style={{ fontSize: 16, fontWeight: 800, color: COLORS.red }}>{row.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Flanking Popups on LEFT & RIGHT sides of the phone (distinct layout!) */}
      <PillPopup
        icon={<IconImage size={24} color={COLORS.red} strokeWidth={2.4} />}
        iconBg={COLORS.redBg}
        text="Photos?"
        startFrame={76}
        tiltDeg={-4}
        style={{ position: "absolute", left: 36, top: 610 }}
      />

      <PillPopup
        icon={<IconClock size={24} color={COLORS.amber} strokeWidth={2.4} />}
        iconBg={COLORS.amberBg}
        text="Timing?"
        startFrame={95}
        tiltDeg={3.5}
        style={{ position: "absolute", right: 34, top: 750 }}
      />

      <PillPopup
        icon={<IconRupee size={24} color={COLORS.red} strokeWidth={2.4} />}
        iconBg={COLORS.redBg}
        text="Fees?"
        startFrame={115}
        tiltDeg={-3}
        style={{ position: "absolute", left: 42, top: 960 }}
      />
    </AbsoluteFill>
  );
};
