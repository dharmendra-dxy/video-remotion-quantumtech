import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { IconCheckCircle, IconShieldCheck } from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { PillPopup, TopBadge, WavyUnderline } from "../../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../../design";
import { useTheme } from "../../theme";
import { HeroMedia } from "../components/HeroMedia";
import { IconIdCard, IconPill, IconQrCode, IconStore } from "../components/MedicalIcons";

const FEATURES = [
  { label: "License Info", icon: IconShieldCheck, delay: 92 },
  { label: "Pharmacist", icon: IconIdCard, delay: 118 },
  { label: "Medicine Stock", icon: IconPill, delay: 146 },
  { label: "QR Code Ready", icon: IconQrCode, delay: 176 },
] as const;

/**
 * Synced to ms1.mp3 (75.40s – 86.20s -> 0 .. 324 f):
 * "Aur paaiye aapki apni website, aapke apne naam se!
 *  License, pharmacist, medicine stock aur QR code — poora digital setup karne mein hamari team aapki madad karegi."
 */
export const MedScene9CounterQR: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="62%" />

      <LimeThread
        path="M -20 1560 C 160 1440, 220 1220, 200 1040 C 180 880, 440 810, 740 830 C 920 845, 1000 925, 1080 995"
        startFrame={6}
        endFrame={52}
        strokeWidth={5.5}
        color={palette.heroThread}
        dotEnd={{ x: 1080, y: 995 }}
      />

      <HeroMedia
        src="medical-shop/s9-counter-qr-stand.jpg"
        isHeroScene
        height={930}
        framedHeight={780}
        framedBottom={68}
        framedSide={72}
        objectPosition="center center"
        duration={336}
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
        <TopBadge text="Poora Digital Setup · Your Own Brand" dark startFrame={0} />

        <div
          style={{
            fontSize: 70,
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
          Aapki apni{" "}
          <span
            style={{
              color: palette.heroAccentText,
              position: "relative",
              display: "inline-block",
            }}
          >
            Website,
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}>
              <WavyUnderline
                color={palette.heroUnderline}
                startFrame={16}
                duration={18}
                strokeWidth={8}
              />
            </div>
          </span>
          <br />
          aapke apne naam se!
        </div>
      </div>

      {/* 2x2 Feature Cards Grid (strictly y = 408..685) */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 408,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 18,
        }}
      >
        {FEATURES.map((item, idx) => {
          const Icon = item.icon;
          const isHighlight = idx === 3;
          return (
            <div
              key={item.label}
              style={{
                background: isHighlight ? palette.heroCardHighlightBg : "#ffffff",
                borderRadius: 24,
                padding: "22px 24px",
                boxShadow: SHADOW.card,
                border: isHighlight ? "none" : `1.5px solid ${palette.heroCardBorder}`,
                display: "flex",
                alignItems: "center",
                gap: 16,
                opacity: interpolate(frame, [item.delay, item.delay + 12], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                scale: interpolate(frame, [item.delay, item.delay + 20], [0.76, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: SPRING_POP,
                  output: "perceptual-scale",
                }),
              }}
            >
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: 16,
                  background: isHighlight ? palette.heroCardHighlightIconBg : COLORS.iceBg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <Icon
                  size={28}
                  color={isHighlight ? palette.heroCardHighlightIconColor : palette.lightAccentText}
                  strokeWidth={2.4}
                />
              </div>
              <span
                style={{
                  fontSize: 27,
                  fontWeight: 800,
                  color: isHighlight ? palette.heroCardHighlightText : "#0f172a",
                  flex: 1,
                }}
              >
                {item.label}
              </span>
              <IconCheckCircle
                size={22}
                color={isHighlight ? "#7dd3fc" : palette.lightUnderline}
              />
            </div>
          );
        })}
      </div>

      {/* Floating Billing Counter QR Pill strictly above y = 1320px */}
      <div style={{ position: "absolute", left: 60, top: 724 }}>
        <PillPopup
          icon={<IconStore size={24} color={COLORS.blue} />}
          iconBg={COLORS.iceBg}
          text="End-to-End Digital Setup"
          subtext="QuantumTech Digital team madad karegi"
          startFrame={224}
          tiltDeg={-2}
        />
      </div>
    </AbsoluteFill>
  );
};
