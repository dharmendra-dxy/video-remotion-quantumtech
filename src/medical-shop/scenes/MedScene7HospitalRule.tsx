import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { IconRupee } from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { MarkerHighlight, PillPopup, TopBadge } from "../../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../../design";
import { useTheme } from "../../theme";
import { HeroMedia } from "../components/HeroMedia";
import { IconPill } from "../components/MedicalIcons";

export const MedScene7HospitalRule: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="62%" />

      <LimeThread
        path="M -20 1560 C 160 1440, 220 1200, 190 1030 C 160 880, 440 810, 740 830 C 920 845, 1000 925, 1080 995"
        startFrame={6}
        endFrame={54}
        strokeWidth={5.5}
        color={palette.heroThread}
        dotEnd={{ x: 1080, y: 995 }}
      />

      <HeroMedia
        src="medical-shop/s2-fsda-rule.jpg"
        isHeroScene
        height={900}
        framedHeight={700}
        framedBottom={68}
        framedSide={84}
        objectPosition="center center"
        duration={282}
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
        <TopBadge text="Special Rule · Hospital Pharmacy" dark startFrame={0} />

        <div
          style={{
            fontSize: 68,
            fontWeight: 800,
            lineHeight: 1.08,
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
          Hospital pharmacy ko
          <br />
          <MarkerHighlight
            color={palette.heroHighlightBg}
            textColor={palette.heroHighlightText}
            startFrame={26}
            duration={16}
            paddingX={20}
            radius={18}
          >
            price bhi
          </MarkerHighlight>{" "}
          dikhana hoga!
        </div>
      </div>

      {/* Price Transparency Mockup Card (strictly y = 398..792) */}
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 56,
          top: 398,
          background: "#ffffff",
          borderRadius: 30,
          padding: "24px 28px",
          boxShadow: SHADOW.card,
          border: `1.5px solid ${palette.heroCardBorder}`,
          display: "flex",
          flexDirection: "column",
          gap: 16,
          opacity: interpolate(frame, [14, 28], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [14, 34], [0.85, 1], {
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
            borderBottom: "1.5px solid rgba(15,23,42,0.08)",
            paddingBottom: 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <IconPill size={24} color={palette.lightAccentText} />
            <span style={{ fontSize: 24, fontWeight: 800, color: "#0f172a" }}>
              Mandatory Drug Disclosure
            </span>
          </div>
          <span
            style={{
              background: COLORS.iceBg,
              color: palette.lightAccentText,
              padding: "6px 14px",
              borderRadius: 999,
              fontSize: 17,
              fontWeight: 800,
            }}
          >
            HOSPITAL ONLY
          </span>
        </div>

        {/* Company / Brand / Generic grid */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
          {[
            { label: "Company", val: "Sun Pharma", delay: 42 },
            { label: "Brand Name", val: "Dolo 650", delay: 68 },
            { label: "Generic Name", val: "Paracetamol", delay: 92 },
          ].map((col) => (
            <div
              key={col.label}
              style={{
                background: "#f4f9ff",
                borderRadius: 16,
                padding: "14px 16px",
                border: "1px solid rgba(59,130,246,0.14)",
                opacity: interpolate(frame, [col.delay, col.delay + 12], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
              }}
            >
              <div style={{ fontSize: 16, fontWeight: 700, color: "#475569" }}>{col.label}</div>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#0f172a", marginTop: 4 }}>
                {col.val}
              </div>
            </div>
          ))}
        </div>

        {/* Purchase Rate vs Selling Rate */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div
            style={{
              background: COLORS.royalBg,
              borderRadius: 18,
              padding: "16px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: interpolate(frame, [132, 146], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              scale: interpolate(frame, [132, 152], [0.86, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: SPRING_POP,
                output: "perceptual-scale",
              }),
            }}
          >
            <div>
              <div style={{ fontSize: 17, fontWeight: 700, color: COLORS.blueDark }}>
                Khareedne ka daam
              </div>
              <div style={{ fontSize: 32, fontWeight: 800, color: "#0f172a", marginTop: 2 }}>
                ₹18.00
              </div>
            </div>
            <IconRupee size={28} color={COLORS.blue} />
          </div>

          <div
            style={{
              background: palette.heroCardHighlightBg,
              borderRadius: 18,
              padding: "16px 20px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: interpolate(frame, [172, 186], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              scale: interpolate(frame, [172, 192], [0.86, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: SPRING_POP,
                output: "perceptual-scale",
              }),
            }}
          >
            <div>
              <div style={{ fontSize: 17, fontWeight: 700, color: "rgba(219,234,254,0.88)" }}>
                Bechne ka daam
              </div>
              <div style={{ fontSize: 32, fontWeight: 800, color: "#ffffff", marginTop: 2 }}>
                ₹24.50
              </div>
            </div>
            <IconRupee size={28} color="#7dd3fc" />
          </div>
        </div>
      </div>

      {/* Floating pill strictly inside safe zone */}
      <div style={{ position: "absolute", left: 60, top: 825 }}>
        <PillPopup
          icon={<IconRupee size={22} color={COLORS.red} />}
          iconBg={COLORS.redBg}
          text="Full Price Transparency"
          subtext="Har dawa ke liye zaroori"
          startFrame={192}
          tiltDeg={-2}
        />
      </div>
    </AbsoluteFill>
  );
};
