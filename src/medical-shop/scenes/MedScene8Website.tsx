import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { BrandLogo, IconCheckCircle } from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { PillPopup, TopBadge, WavyUnderline } from "../../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../../design";
import { useTheme } from "../../theme";
import { HeroMedia } from "../components/HeroMedia";
import { IconGlobe, IconRefresh } from "../components/MedicalIcons";

/**
 * Synced to ms1.mp3 (61.80s – 75.40s -> 0 .. 408 f):
 * 61.8–64.8s (0–90f):    "Yahi kaam aata hai QuantumTech Digital!"
 * 64.8–70.2s (90–252f):  "Aapki dukaan mein pehle se koi medical store management software chal raha hai? Chalne dijiye!"
 * 70.2–75.4s (252–408f): "Hum aapki maujooda vyavastha ke saath website integration ka samadhan taiyar karne mein madad kar sakte hain."
 */
export const MedScene8Website: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const spinDeg = interpolate(frame, [0, 420], [0, 540]);

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="58%" />

      <LimeThread
        path="M -20 925 C 200 870, 480 960, 760 885 C 940 835, 1020 905, 1110 880"
        startFrame={6}
        endFrame={48}
        strokeWidth={4.5}
        color={palette.lightThread}
        opacity={0.36}
      />

      {/* 3D Professional Pharmacy Website Hero in bottom half */}
      <HeroMedia
        src="medical-shop/s8-pharmacy-website.jpg"
        isHeroScene={false}
        height={920}
        objectPosition="center bottom"
        duration={420}
      />

      {/* Header */}
      <div
        style={{
          position: "absolute",
          top: 108,
          left: 68,
          right: 68,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 18,
        }}
      >
        <TopBadge text="The Solution · QuantumTech Digital" dark={false} startFrame={0} />

        <div
          style={{
            fontSize: 68,
            fontWeight: 800,
            lineHeight: 1.07,
            letterSpacing: "-0.035em",
            color: palette.lightText,
            opacity: interpolate(frame, [2, 16], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(frame, [2, 20], [30, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE_OUT,
            })}px`,
          }}
        >
          Yahi kaam aata hai
          <br />
          <span
            style={{
              color: palette.lightAccentText,
              position: "relative",
              display: "inline-block",
            }}
          >
            QuantumTech
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}>
              <WavyUnderline
                color={palette.lightUnderline}
                startFrame={16}
                duration={18}
                strokeWidth={8}
              />
            </div>
          </span>{" "}
          Digital!
        </div>
      </div>

      {/* Browser + Existing Software Integration Card (strictly y = 398..815) */}
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 56,
          top: 398,
          background: "#ffffff",
          borderRadius: 30,
          overflow: "hidden",
          boxShadow: SHADOW.card,
          border: "2px solid rgba(59,130,246,0.22)",
          opacity: interpolate(frame, [16, 30], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [16, 36], [0.85, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: SPRING_POP,
            output: "perceptual-scale",
          }),
        }}
      >
        <div
          style={{
            background: palette.sidebarBg,
            padding: "16px 24px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <BrandLogo size={38} radius={10} />
            <div style={{ fontSize: 23, fontWeight: 800, color: "#ffffff" }}>
              Quantum<span style={{ color: palette.brandPillAccent }}>Tech</span> Digital
            </div>
          </div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(255,255,255,0.14)",
              padding: "7px 16px",
              borderRadius: 999,
              fontSize: 18,
              fontWeight: 700,
              color: "#e0f2fe",
            }}
          >
            <IconGlobe size={18} color="#7dd3fc" />
            guptamedical.in
          </div>
        </div>

        {/* Integration Flow Body */}
        <div
          style={{
            padding: "24px 26px",
            background: "#f8fbff",
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div style={{ fontSize: 24, fontWeight: 800, color: palette.lightText }}>
            Pehle se software chal raha hai? <span style={{ color: palette.lightAccentText }}>Chalne dijiye!</span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 14,
            }}
          >
            <div
              style={{
                flex: 1,
                background: "#ffffff",
                borderRadius: 18,
                padding: "18px 18px",
                border: "1.5px solid rgba(15,23,42,0.08)",
                opacity: interpolate(frame, [96, 114], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              }}
            >
              <div style={{ fontSize: 16, fontWeight: 700, color: palette.lightSubtext }}>
                EXISTING SYSTEM
              </div>
              <div style={{ fontSize: 23, fontWeight: 800, color: palette.lightText, marginTop: 4 }}>
                Your Billing Software
              </div>
            </div>

            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: 999,
                background: palette.lightBadgeBg,
                border: `2px solid ${palette.lightUnderline}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                opacity: interpolate(frame, [196, 212], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              }}
            >
              <div style={{ display: "flex", rotate: `${spinDeg}deg` }}>
                <IconRefresh size={28} color={palette.lightAccentText} strokeWidth={2.5} />
              </div>
            </div>

            <div
              style={{
                flex: 1,
                background: palette.sidebarBg,
                borderRadius: 18,
                padding: "18px 18px",
                opacity: interpolate(frame, [242, 260], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              }}
            >
              <div style={{ fontSize: 16, fontWeight: 700, color: palette.brandPillAccent }}>
                LIVE SYNC
              </div>
              <div style={{ fontSize: 23, fontWeight: 800, color: "#ffffff", marginTop: 4 }}>
                Public Website
              </div>
            </div>
          </div>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontSize: 20,
              fontWeight: 700,
              color: COLORS.teal,
              opacity: interpolate(frame, [276, 294], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            }}
          >
            <IconCheckCircle size={20} color={COLORS.teal} />
            Seamless Website Integration Support
          </div>
        </div>
      </div>

      {/* Floating pill synced to "Chalne dijiye!" */}
      <div style={{ position: "absolute", right: 56, top: 830 }}>
        <PillPopup
          icon={<IconCheckCircle size={22} color={COLORS.teal} />}
          iconBg={COLORS.tealBg}
          text="No software change needed"
          startFrame={168}
          tiltDeg={2.2}
        />
      </div>
    </AbsoluteFill>
  );
};
