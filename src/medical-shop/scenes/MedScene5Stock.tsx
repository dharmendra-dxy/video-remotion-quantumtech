import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { LimeThread } from "../../components/LimeThread";
import { MarkerHighlight, PillPopup, TopBadge } from "../../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../../design";
import { useTheme } from "../../theme";
import { HeroMedia } from "../components/HeroMedia";
import { IconPill, IconRefresh } from "../components/MedicalIcons";

const STOCK_ROWS = [
  { name: "Paracetamol 500mg", status: "In Stock", chipBg: COLORS.iceBg, chipFg: COLORS.blue, delay: 14 },
  { name: "Amoxicillin 250mg", status: "Available", chipBg: COLORS.royalBg, chipFg: COLORS.blueDark, delay: 28 },
  { name: "Vitamin D3 60K", status: "Low Stock", chipBg: COLORS.amberBg, chipFg: COLORS.amber, delay: 42 },
] as const;

export const MedScene5Stock: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const spinDeg = interpolate(frame, [0, 168], [0, 360]);

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="62%" />

      <LimeThread
        path="M -20 1560 C 160 1440, 260 1220, 220 1040 C 190 900, 440 830, 740 850 C 920 865, 1000 940, 1080 1010"
        startFrame={6}
        endFrame={52}
        strokeWidth={5.5}
        color={palette.heroThread}
        dotEnd={{ x: 1080, y: 1010 }}
      />

      <HeroMedia
        src="medical-shop/s5-medicine-stock.jpg"
        isHeroScene
        height={920}
        framedHeight={760}
        framedBottom={68}
        framedSide={76}
        objectPosition="center center"
        duration={168}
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
        <TopBadge text="Point 03 of 04 · Mandatory" dark startFrame={0} />

        <div
          style={{
            fontSize: 74,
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
          Medicine Stock —
          <br />
          <MarkerHighlight
            color={palette.heroHighlightBg}
            textColor={palette.heroHighlightText}
            startFrame={24}
            duration={16}
            paddingX={20}
            radius={18}
          >
            har hafte
          </MarkerHighlight>{" "}
          update!
        </div>
      </div>

      {/* Clean Stock Table Card (strictly y = 398..748) */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 398,
          background: "#ffffff",
          borderRadius: 30,
          padding: "24px 28px",
          boxShadow: SHADOW.card,
          border: `1.5px solid ${palette.heroCardBorder}`,
          display: "flex",
          flexDirection: "column",
          gap: 14,
          opacity: interpolate(frame, [12, 24], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [12, 32], [0.85, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: SPRING_POP,
            output: "perceptual-scale",
          }),
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: 10,
            borderBottom: "1.5px solid rgba(15,23,42,0.08)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <IconPill size={24} color={palette.lightAccentText} />
            <span style={{ fontSize: 24, fontWeight: 800, color: "#0f172a" }}>
              Live Medicine Availability
            </span>
          </div>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: COLORS.iceBg,
              color: palette.lightAccentText,
              padding: "6px 14px",
              borderRadius: 999,
              fontSize: 17,
              fontWeight: 800,
            }}
          >
            <div style={{ display: "flex", rotate: `${spinDeg}deg` }}>
              <IconRefresh size={16} color={palette.lightAccentText} strokeWidth={2.6} />
            </div>
            Weekly Sync
          </div>
        </div>

        {STOCK_ROWS.map((row) => (
          <div
            key={row.name}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "14px 18px",
              borderRadius: 16,
              background: "#f4f9ff",
              opacity: interpolate(frame, [row.delay, row.delay + 10], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              translate: `${interpolate(frame, [row.delay, row.delay + 16], [-32, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE_OUT,
              })}px 0px`,
            }}
          >
            <span style={{ fontSize: 25, fontWeight: 700, color: "#0f172a" }}>{row.name}</span>
            <span
              style={{
                background: row.chipBg,
                color: row.chipFg,
                padding: "7px 16px",
                borderRadius: 999,
                fontSize: 19,
                fontWeight: 800,
              }}
            >
              {row.status}
            </span>
          </div>
        ))}
      </div>

      {/* Floating pill strictly inside safe zone */}
      <div style={{ position: "absolute", right: 56, top: 778 }}>
        <PillPopup
          icon={<IconRefresh size={22} color={COLORS.blue} />}
          iconBg={COLORS.iceBg}
          text="Updated every week"
          subtext="Mandatory FSDA rule"
          startFrame={58}
          tiltDeg={2.5}
        />
      </div>
    </AbsoluteFill>
  );
};
