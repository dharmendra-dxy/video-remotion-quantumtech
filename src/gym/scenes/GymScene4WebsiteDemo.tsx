import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { IconCheck } from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { TopBadge, WavyUnderline } from "../../components/Popups";
import { EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../../design";
import { useTheme } from "../../theme";
import { IconDumbbell, IconGlobe, IconImage, IconMapPin, IconSparkles } from "../components/GymIcons";
import { GymStudioBanner } from "../components/GymStudioBanner";

export const GymScene4WebsiteDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  // Gentle 3D tilt-to-flat arrival for the website demo card
  const tiltDeg = interpolate(frame, [4, 28], [2.4, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  const chips = [
    { label: "Aapka Naam", icon: <IconDumbbell size={20} color="#0284c7" strokeWidth={2.5} />, start: 76 },
    { label: "Real Photos", icon: <IconImage size={20} color="#0284c7" strokeWidth={2.5} />, start: 98 },
    { label: "Clear Plans", icon: <IconSparkles size={20} color="#0284c7" strokeWidth={2.5} />, start: 122 },
  ];

  const plans = [
    { title: "Monthly", price: "₹999", note: "Gym + Cardio", popular: false, start: 116 },
    { title: "Quarterly", price: "₹2,499", note: "Best Value · 3 Mo", popular: true, start: 128 },
    { title: "Yearly", price: "₹7,999", note: "All Access + PT", popular: false, start: 140 },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="50%" />

      {/* Subtle flowing sky-blue thread under the website demo card */}
      <LimeThread
        path="M -20 1296 C 240 1265, 520 1320, 780 1282 C 940 1260, 1040 1292, 1100 1278"
        startFrame={10}
        endFrame={60}
        strokeWidth={4.5}
        color={palette.lightThread}
        opacity={0.38}
      />

      {/* Split Header Row: Headline LEFT + Badge RIGHT */}
      <div
        style={{
          position: "absolute",
          top: 106,
          left: 56,
          right: 56,
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: 20,
        }}
      >
        <div
          style={{
            fontSize: 56,
            fontWeight: 800,
            lineHeight: 1.09,
            letterSpacing: "-0.034em",
            color: palette.lightText,
            opacity: interpolate(frame, [2, 16], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(frame, [2, 20], [20, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE_OUT,
            })}px`,
          }}
        >
          Aapke gym ki{" "}
          <span style={{ position: "relative", display: "inline-block", color: palette.lightAccentText }}>
            apni website
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -6 }}>
              <WavyUnderline
                color={palette.lightUnderline}
                startFrame={14}
                duration={20}
                strokeWidth={7}
              />
            </div>
          </span>
        </div>

        <TopBadge text="LIVE DEMO" dark={false} startFrame={6} />
      </div>

      {/* Horizontal 3-Chip Feature Strip (y = 266..328) */}
      <div
        style={{
          position: "absolute",
          top: 266,
          left: 56,
          right: 56,
          display: "flex",
          gap: 14,
        }}
      >
        {chips.map((chip) => (
          <div
            key={chip.label}
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 10,
              background: "#ffffff",
              borderRadius: 999,
              padding: "12px 18px",
              border: "1.5px solid #bae6fd",
              boxShadow: "0 10px 26px rgba(14, 165, 233, 0.14)",
              opacity: interpolate(frame, [chip.start, chip.start + 12], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              scale: interpolate(frame, [chip.start, chip.start + 18], [0.76, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: SPRING_POP,
                output: "perceptual-scale",
              }),
            }}
          >
            {chip.icon}
            <span style={{ fontSize: 23, fontWeight: 800, color: palette.lightText }}>
              {chip.label}
            </span>
          </div>
        ))}
      </div>

      {/* Interactive Gym Website Demo Browser Card (y = 364..1244 << 1320!) */}
      <div
        style={{
          position: "absolute",
          top: 364,
          left: 56,
          right: 56,
          height: 880,
          borderRadius: 38,
          background: "#ffffff",
          border: "2px solid #bae6fd",
          boxShadow: "0 34px 80px rgba(12, 74, 110, 0.18), 0 8px 20px rgba(14, 165, 233, 0.12)",
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
          opacity: interpolate(frame, [10, 26], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [10, 32], [0.9, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: SPRING_POP,
            output: "perceptual-scale",
          }),
          rotate: `${tiltDeg}deg`,
        }}
      >
        {/* Browser Chrome Top Bar */}
        <div
          style={{
            height: 64,
            background: "#f0f9ff",
            borderBottom: "1.5px solid #e0f2fe",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "0 24px",
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", gap: 9 }}>
            <div style={{ width: 14, height: 14, borderRadius: 999, background: "#f87171" }} />
            <div style={{ width: 14, height: 14, borderRadius: 999, background: "#fbbf24" }} />
            <div style={{ width: 14, height: 14, borderRadius: 999, background: "#38bdf8" }} />
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              background: "#ffffff",
              border: "1.5px solid #bae6fd",
              borderRadius: 999,
              padding: "6px 26px",
              fontSize: 20,
              fontWeight: 700,
              color: "#0369a1",
            }}
          >
            <IconGlobe size={18} color="#0ea5e9" strokeWidth={2.4} />
            yourgymname.in
          </div>

          <div style={{ width: 58 }} />
        </div>

        {/* Website Navbar */}
        <div
          style={{
            height: 80,
            padding: "0 30px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 12,
                background: "#0f172a",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <IconDumbbell size={24} color="#38bdf8" strokeWidth={2.5} />
            </div>
            <span style={{ fontSize: 26, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.02em" }}>
              IRON<span style={{ color: "#0ea5e9" }}>CORE</span> GYM
            </span>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <span style={{ fontSize: 19, fontWeight: 600, color: "#475569" }}>Photos</span>
            <span style={{ fontSize: 19, fontWeight: 600, color: "#475569" }}>Timing</span>
            <span style={{ fontSize: 19, fontWeight: 600, color: "#475569" }}>Plans</span>
            <div
              style={{
                background: "#0ea5e9",
                color: "#ffffff",
                padding: "9px 22px",
                borderRadius: 999,
                fontSize: 19,
                fontWeight: 800,
              }}
            >
              Join Now
            </div>
          </div>
        </div>

        {/* Hero Photo Banner */}
        <div
          style={{
            position: "relative",
            margin: "0 26px",
            height: 332,
            borderRadius: 28,
            overflow: "hidden",
            flexShrink: 0,
          }}
        >
          <GymStudioBanner />
        </div>

        {/* Section Heading: Membership Plans */}
        <div
          style={{
            padding: "22px 30px 10px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: 25, fontWeight: 800, color: "#0f172a" }}>Membership Plans</span>
          <span style={{ fontSize: 19, fontWeight: 700, color: "#0284c7" }}>Transparent Fees</span>
        </div>

        {/* 3-Column Plans Row */}
        <div
          style={{
            padding: "0 26px",
            display: "flex",
            gap: 16,
            flex: 1,
          }}
        >
          {plans.map((p) => (
            <div
              key={p.title}
              style={{
                flex: 1,
                borderRadius: 24,
                padding: "20px 18px",
                background: p.popular ? "#0f172a" : "#f0f9ff",
                border: p.popular ? "2px solid #38bdf8" : "1.5px solid #bae6fd",
                boxShadow: p.popular ? SHADOW.card : "none",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                opacity: interpolate(frame, [p.start, p.start + 12], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                translate: `0px ${interpolate(frame, [p.start, p.start + 16], [24, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: EASE_OUT,
                })}px`,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span
                  style={{
                    fontSize: 22,
                    fontWeight: 800,
                    color: p.popular ? "#38bdf8" : "#0369a1",
                  }}
                >
                  {p.title}
                </span>
                {p.popular && (
                  <span
                    style={{
                      fontSize: 13,
                      fontWeight: 800,
                      background: "#38bdf8",
                      color: "#0f172a",
                      padding: "4px 10px",
                      borderRadius: 999,
                    }}
                  >
                    POPULAR
                  </span>
                )}
              </div>

              <div>
                <div
                  style={{
                    fontSize: 40,
                    fontWeight: 800,
                    color: p.popular ? "#ffffff" : "#0f172a",
                    letterSpacing: "-0.03em",
                  }}
                >
                  {p.price}
                </div>
                <div
                  style={{
                    fontSize: 17,
                    fontWeight: 600,
                    color: p.popular ? "rgba(224,242,254,0.85)" : "#475569",
                    marginTop: 4,
                  }}
                >
                  {p.note}
                </div>
              </div>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  fontSize: 16,
                  fontWeight: 700,
                  color: p.popular ? "#7dd3fc" : "#0284c7",
                }}
              >
                <IconCheck size={16} color={p.popular ? "#38bdf8" : "#0ea5e9"} strokeWidth={3} />
                Included
              </div>
            </div>
          ))}
        </div>

        {/* Demo Footer Strip */}
        <div
          style={{
            marginTop: 18,
            height: 68,
            background: "#f8fbff",
            borderTop: "1.5px solid #e0f2fe",
            padding: "0 30px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexShrink: 0,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 19, fontWeight: 700, color: "#334155" }}>
            <IconMapPin size={19} color="#0ea5e9" strokeWidth={2.5} />
            Main Road · Free Trial Available
          </div>
          <div style={{ fontSize: 19, fontWeight: 800, color: "#0284c7" }}>Book Visit →</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
