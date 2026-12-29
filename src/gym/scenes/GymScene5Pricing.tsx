import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { IconCheckCircle, IconClock, IconRupee } from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { TopBadge, WavyUnderline } from "../../components/Popups";
import { EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../../design";
import { useTheme } from "../../theme";
import { IconGlobe, IconImage, IconSmartphone, IconTag } from "../components/GymIcons";
import { GymMedia } from "../components/GymMedia";

export const GymScene5Pricing: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  // Animated count-up from 0 -> 4999 synced to "chaar hazaar nau sau ninyanve"
  const priceValue = Math.round(
    interpolate(frame, [12, 48], [0, 4999], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_OUT,
    })
  );
  const formattedPrice = priceValue.toLocaleString("en-IN");

  const bento = [
    {
      title: "Mobile Ready",
      sub: "Fast on every phone",
      icon: <IconSmartphone size={26} color="#0284c7" strokeWidth={2.4} />,
      highlight: false,
      start: 46,
    },
    {
      title: "Google Friendly",
      sub: "Easy to find & share",
      icon: <IconGlobe size={26} color="#0284c7" strokeWidth={2.4} />,
      highlight: false,
      start: 56,
    },
    {
      title: "Photos & Timing",
      sub: "Gallery + open hours",
      icon: <IconImage size={26} color="#0284c7" strokeWidth={2.4} />,
      highlight: false,
      start: 65,
    },
    {
      title: "Plans & Fees",
      sub: "Monthly to yearly",
      icon: <IconRupee size={26} color={palette.heroCardHighlightIconColor} strokeWidth={2.6} />,
      highlight: true,
      start: 74,
    },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="34%" />

      {/* Subtle feathered dumbbell hero accent anchored deep in bottom no-text zone */}
      <GymMedia
        src="gym/s1-gym-hero.jpg"
        isHeroScene={false}
        style={{
          left: 0,
          right: 0,
          bottom: -175,
          height: 820,
          opacity: 0.42,
        }}
        objectPosition="center 82%"
        zoomFrom={1.06}
        zoomTo={1.1}
        duration={116}
        fadeStart={4}
        maskDirection="top"
      />

      {/* Ambient sweeping thread line */}
      <LimeThread
        path="M -20 1295 C 260 1245, 520 1320, 820 1260 C 960 1235, 1050 1270, 1100 1255"
        startFrame={6}
        endFrame={48}
        strokeWidth={4.5}
        color={palette.heroThread}
        opacity={0.4}
      />

      {/* Centered Top Header */}
      <div
        style={{
          position: "absolute",
          top: 108,
          left: 64,
          right: 64,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
          gap: 16,
        }}
      >
        <TopBadge text="AFFORDABLE START" dark startFrame={0} />
        <div
          style={{
            fontSize: 64,
            fontWeight: 800,
            lineHeight: 1.09,
            letterSpacing: "-0.035em",
            color: palette.heroText,
            opacity: interpolate(frame, [4, 18], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Template website{" "}
          <span style={{ position: "relative", display: "inline-block", color: palette.heroAccentText }}>
            starting at
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -12 }}>
              <WavyUnderline
                color={palette.heroUnderline}
                startFrame={16}
                duration={18}
                strokeWidth={7}
              />
            </div>
          </span>
        </div>
      </div>

      {/* Main Glossy Price Ticket Card (y = 314..818) */}
      <div
        style={{
          position: "absolute",
          top: 314,
          left: 68,
          right: 68,
          height: 504,
          borderRadius: 42,
          background: "#ffffff",
          border: "2.5px solid #7dd3fc",
          boxShadow: "0 36px 84px rgba(12, 74, 110, 0.20), 0 8px 22px rgba(14, 165, 233, 0.14)",
          padding: "36px 40px",
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          textAlign: "center",
          opacity: interpolate(frame, [8, 22], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [8, 28], [0.84, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: SPRING_POP,
            output: "perceptual-scale",
          }),
        }}
      >
        {/* Ticket Eyebrow */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            background: "#e0f2fe",
            color: "#0369a1",
            borderRadius: 999,
            padding: "10px 24px",
            fontSize: 23,
            fontWeight: 800,
            letterSpacing: "0.02em",
          }}
        >
          <IconTag size={22} color="#0284c7" strokeWidth={2.5} />
          TEMPLATE GYM WEBSITE
        </div>

        {/* Giant Animated Price */}
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "center",
            gap: 8,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          <span
            style={{
              fontSize: 104,
              fontWeight: 800,
              color: palette.heroHighlightBg,
              lineHeight: 1,
            }}
          >
            ₹
          </span>
          <span
            style={{
              fontSize: 162,
              fontWeight: 800,
              color: "#0f172a",
              letterSpacing: "-0.045em",
              lineHeight: 0.95,
            }}
          >
            {formattedPrice}
          </span>
        </div>

        {/* Spelled Hinglish Line */}
        <div
          style={{
            fontSize: 29,
            fontWeight: 700,
            color: "#475569",
            letterSpacing: "-0.015em",
          }}
        >
          Chaar hazaar nau sau ninyanve se shuru
        </div>

        {/* Dashed Ticket Divider + Reassurance Row */}
        <div
          style={{
            width: "100%",
            borderTop: "2px dashed #bae6fd",
            paddingTop: 22,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            gap: 28,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 22, fontWeight: 700, color: "#0f172a" }}>
            <IconCheckCircle size={22} color="#0ea5e9" strokeWidth={2.5} />
            Your Brand & Name
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 22, fontWeight: 700, color: "#0f172a" }}>
            <IconClock size={22} color="#0ea5e9" strokeWidth={2.5} />
            Fast Launch
          </div>
        </div>
      </div>

      {/* 2x2 Compact Feature Bento Grid (y = 858..1176 << 1320!) */}
      <div
        style={{
          position: "absolute",
          top: 858,
          left: 68,
          right: 68,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 18,
        }}
      >
        {bento.map((item) => (
          <div
            key={item.title}
            style={{
              height: 148,
              borderRadius: 30,
              padding: "22px 24px",
              boxSizing: "border-box",
              background: item.highlight ? palette.heroCardHighlightBg : "#ffffff",
              border: item.highlight
                ? "2px solid rgba(56, 189, 248, 0.55)"
                : "1.5px solid rgba(14, 165, 233, 0.16)",
              boxShadow: item.highlight ? SHADOW.cardDark : SHADOW.card,
              display: "flex",
              alignItems: "center",
              gap: 18,
              opacity: interpolate(frame, [item.start, item.start + 12], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              scale: interpolate(frame, [item.start, item.start + 18], [0.8, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: SPRING_POP,
                output: "perceptual-scale",
              }),
            }}
          >
            <div
              style={{
                width: 60,
                height: 60,
                borderRadius: 20,
                background: item.highlight ? palette.heroCardHighlightIconBg : "#e0f2fe",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              {item.icon}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: item.highlight ? palette.heroCardHighlightText : "#0f172a",
                  letterSpacing: "-0.02em",
                }}
              >
                {item.title}
              </span>
              <span
                style={{
                  fontSize: 20,
                  fontWeight: 600,
                  color: item.highlight ? "rgba(224,242,254,0.82)" : "#475569",
                }}
              >
                {item.sub}
              </span>
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
