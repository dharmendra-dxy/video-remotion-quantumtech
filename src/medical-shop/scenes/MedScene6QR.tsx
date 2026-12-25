import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { IconCheckCircle } from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { PillPopup, TopBadge, WavyUnderline } from "../../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../../design";
import { useTheme } from "../../theme";
import { HeroMedia } from "../components/HeroMedia";
import { IconLink, IconQrCode, StylizedQR } from "../components/MedicalIcons";

export const MedScene6QR: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  const scanY = interpolate(frame % 60, [0, 30, 60], [10, 128, 10], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="62%" />

      <LimeThread
        path="M -20 910 C 190 850, 440 935, 700 865 C 900 815, 1010 880, 1110 850"
        startFrame={6}
        endFrame={48}
        strokeWidth={4.5}
        color={palette.lightThread}
        opacity={0.36}
      />

      {/* 3D Smartphone Scanning QR Hero Image in bottom half */}
      <HeroMedia
        src="medical-shop/s6-qr-scan.jpg"
        isHeroScene={false}
        height={1010}
        objectPosition="center center"
        duration={162}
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
        <TopBadge text="Point 04 of 04 · Mandatory" dark={false} startFrame={0} />

        <div
          style={{
            fontSize: 72,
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
          Website Link aur
          <br />
          <span
            style={{
              color: palette.lightAccentText,
              position: "relative",
              display: "inline-block",
            }}
          >
            QR Code
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}>
              <WavyUnderline
                color={palette.lightUnderline}
                startFrame={16}
                duration={18}
                strokeWidth={8}
              />
            </div>
          </span>{" "}
          live!
        </div>

        <div
          style={{
            fontSize: 29,
            fontWeight: 600,
            color: palette.lightSubtext,
            lineHeight: 1.3,
            opacity: interpolate(frame, [16, 32], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Billing counter par address & QR saaf-saaf dikhna chahiye.
        </div>
      </div>

      {/* Website Link + Live Animated QR Card (strictly y = 468..730) */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 468,
          background: "#ffffff",
          borderRadius: 30,
          padding: "24px 28px",
          boxShadow: SHADOW.card,
          border: "2px solid rgba(59,130,246,0.22)",
          display: "flex",
          alignItems: "center",
          gap: 24,
          opacity: interpolate(frame, [14, 28], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [14, 34], [0.84, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: SPRING_POP,
            output: "perceptual-scale",
          }),
        }}
      >
        <div
          style={{
            position: "relative",
            borderRadius: 20,
            border: `3px solid ${palette.lightUnderline}`,
            overflow: "hidden",
            flexShrink: 0,
            background: "#f8fbff",
          }}
        >
          <StylizedQR size={156} fg="#0f172a" bg="#ffffff" />
          {/* Animated scanning laser line */}
          <div
            style={{
              position: "absolute",
              left: 8,
              right: 8,
              top: scanY,
              height: 4,
              borderRadius: 99,
              background: palette.lightUnderline,
              boxShadow: `0 0 14px ${palette.lightUnderline}`,
            }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <IconLink size={20} color={palette.lightAccentText} />
            <span style={{ fontSize: 18, fontWeight: 800, color: palette.lightAccentText }}>
              PUBLIC STORE WEBSITE
            </span>
          </div>

          <div
            style={{
              background: "#f0f7ff",
              borderRadius: 14,
              padding: "12px 18px",
              fontSize: 27,
              fontWeight: 800,
              color: palette.lightText,
              border: "1.5px solid rgba(59,130,246,0.18)",
            }}
          >
            guptamedical.in
          </div>

          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              fontSize: 21,
              fontWeight: 700,
              color: COLORS.teal,
            }}
          >
            <IconCheckCircle size={20} color={COLORS.teal} />
            Scan & Verify in 1 sec
          </div>
        </div>
      </div>

      {/* Floating popup pill strictly above y = 1320px */}
      <div style={{ position: "absolute", right: 56, top: 750 }}>
        <PillPopup
          icon={<IconQrCode size={22} color={palette.lightAccentText} />}
          iconBg={COLORS.iceBg}
          text="Easy for customers"
          startFrame={60}
          tiltDeg={2.5}
        />
      </div>
    </AbsoluteFill>
  );
};
