import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { IconCheckCircle, IconFileText, IconShieldCheck } from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { PillPopup, TopBadge, WavyUnderline } from "../../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../../design";
import { useTheme } from "../../theme";
import { HeroMedia } from "../components/HeroMedia";
import { IconStore } from "../components/MedicalIcons";

/**
 * Synced to ms1.mp3 (22.80s – 28.40s -> 0 .. 168 f):
 * "Pehla: pharmacy ka naam, drug license number, license holder ka naam aur pata."
 */
export const MedScene3License: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="62%" />

      <LimeThread
        path="M -20 1560 C 160 1440, 220 1200, 180 1020 C 150 860, 420 790, 720 820 C 900 840, 990 920, 1060 980"
        startFrame={6}
        endFrame={48}
        strokeWidth={5.5}
        color={palette.heroThread}
        dotEnd={{ x: 1060, y: 980 }}
      />

      <HeroMedia
        src="medical-shop/s3-drug-license.jpg"
        isHeroScene
        height={920}
        framedHeight={780}
        framedBottom={68}
        framedSide={76}
        objectPosition="center center"
        duration={180}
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
        <TopBadge text="Point 01 of 04 · Mandatory" dark startFrame={0} />

        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            lineHeight: 1.07,
            letterSpacing: "-0.035em",
            color: palette.heroText,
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
          Pharmacy Naam,
          <br />
          <span
            style={{
              color: palette.heroAccentText,
              position: "relative",
              display: "inline-block",
            }}
          >
            Drug License
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}>
              <WavyUnderline
                color={palette.heroUnderline}
                startFrame={16}
                duration={18}
                strokeWidth={8}
              />
            </div>
          </span>{" "}
          & Pata
        </div>
      </div>

      {/* Store & Drug License Mockup Card with Address (strictly y = 408..768) */}
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 56,
          top: 408,
          background: "#ffffff",
          borderRadius: 30,
          padding: "26px 30px",
          boxShadow: SHADOW.card,
          border: `1.5px solid ${palette.heroCardBorder}`,
          display: "flex",
          flexDirection: "column",
          gap: 16,
          opacity: interpolate(frame, [12, 26], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [12, 32], [0.84, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: SPRING_POP,
            output: "perceptual-scale",
          }),
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: 18,
              background: COLORS.iceBg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <IconStore size={34} color={palette.lightAccentText} strokeWidth={2.3} />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 17, fontWeight: 700, color: palette.lightAccentText }}>
              PUBLIC STORE PROFILE
            </div>
            <div style={{ fontSize: 33, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.025em" }}>
              Gupta Medical Hall
            </div>
          </div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              background: COLORS.iceBg,
              color: palette.lightAccentText,
              padding: "8px 16px",
              borderRadius: 999,
              fontSize: 17,
              fontWeight: 800,
            }}
          >
            <IconCheckCircle size={18} color={palette.lightAccentText} />
            VERIFIED
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div
            style={{
              background: "#f4f9ff",
              borderRadius: 16,
              padding: "14px 18px",
              border: "1px solid rgba(59,130,246,0.16)",
              opacity: interpolate(frame, [46, 58], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            }}
          >
            <div style={{ fontSize: 16, fontWeight: 700, color: "#475569" }}>Drug License No.</div>
            <div style={{ fontSize: 23, fontWeight: 800, color: "#0f172a", marginTop: 4 }}>
              UP-32-20B-12345
            </div>
          </div>
          <div
            style={{
              background: "#f4f9ff",
              borderRadius: 16,
              padding: "14px 18px",
              border: "1px solid rgba(59,130,246,0.16)",
              opacity: interpolate(frame, [82, 94], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            }}
          >
            <div style={{ fontSize: 16, fontWeight: 700, color: "#475569" }}>License Holder</div>
            <div style={{ fontSize: 23, fontWeight: 800, color: "#0f172a", marginTop: 4 }}>
              Rajesh Gupta
            </div>
          </div>
        </div>

        <div
          style={{
            background: "#f4f9ff",
            borderRadius: 16,
            padding: "14px 18px",
            border: "1px solid rgba(59,130,246,0.16)",
            fontSize: 21,
            fontWeight: 700,
            color: "#334155",
            opacity: interpolate(frame, [118, 130], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          Address: <span style={{ color: "#0f172a", fontWeight: 800 }}>Gomti Nagar, Lucknow, UP</span>
        </div>
      </div>

      {/* Floating Pills strictly above y = 1320px */}
      <div style={{ position: "absolute", left: 56, top: 825 }}>
        <PillPopup
          icon={<IconFileText size={22} color={COLORS.blue} />}
          iconBg={COLORS.royalBg}
          text="License Number"
          startFrame={54}
          tiltDeg={-2.5}
        />
      </div>

      <div style={{ position: "absolute", right: 56, top: 1125 }}>
        <PillPopup
          icon={<IconShieldCheck size={22} color={COLORS.teal} />}
          iconBg={COLORS.tealBg}
          text="Holder & Full Address"
          startFrame={116}
          tiltDeg={2.5}
        />
      </div>
    </AbsoluteFill>
  );
};
