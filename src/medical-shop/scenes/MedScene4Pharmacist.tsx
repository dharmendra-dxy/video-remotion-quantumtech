import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { IconCheckCircle, IconShieldCheck } from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { PillPopup, TopBadge, WavyUnderline } from "../../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../../design";
import { useTheme } from "../../theme";
import { HeroMedia } from "../components/HeroMedia";
import { IconIdCard } from "../components/MedicalIcons";

export const MedScene4Pharmacist: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="62%" />

      <LimeThread
        path="M -20 905 C 200 845, 480 945, 760 865 C 930 820, 1020 885, 1110 860"
        startFrame={6}
        endFrame={48}
        strokeWidth={4.5}
        color={palette.lightThread}
        opacity={0.36}
      />

      {/* 3D Smiling Pharmacist Hero in bottom half */}
      <HeroMedia
        src="medical-shop/s4-pharmacist-hero.jpg"
        isHeroScene={false}
        height={1010}
        objectPosition="center 18%"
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
        <TopBadge text="Point 02 of 04 · Mandatory" dark={false} startFrame={0} />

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
          Registered{" "}
          <span
            style={{
              color: palette.lightAccentText,
              position: "relative",
              display: "inline-block",
            }}
          >
            Pharmacist
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}>
              <WavyUnderline
                color={palette.lightUnderline}
                startFrame={16}
                duration={18}
                strokeWidth={8}
              />
            </div>
          </span>
          <br />
          ka Naam, No. & Photo
        </div>
      </div>

      {/* Pharmacist Profile ID Card with real 3D avatar (y = 415..715) */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 412,
          background: "#ffffff",
          borderRadius: 30,
          padding: "26px 28px",
          boxShadow: SHADOW.card,
          border: `2px solid rgba(59,130,246,0.22)`,
          display: "flex",
          alignItems: "center",
          gap: 24,
          opacity: interpolate(frame, [16, 30], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [16, 36], [0.82, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: SPRING_POP,
            output: "perceptual-scale",
          }),
        }}
      >
        <div
          style={{
            width: 148,
            height: 148,
            borderRadius: 26,
            overflow: "hidden",
            border: `4px solid ${palette.lightUnderline}`,
            flexShrink: 0,
            boxShadow: "0 10px 26px rgba(37,99,235,0.22)",
            background: "#dff1ff",
          }}
        >
          <Img
            src={staticFile("medical-shop/s4-pharmacist-avatar.jpg")}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "center top",
            }}
          />
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              background: palette.lightBadgeBg,
              color: palette.lightBadgeText,
              padding: "6px 14px",
              borderRadius: 999,
              fontSize: 17,
              fontWeight: 800,
              alignSelf: "flex-start",
            }}
          >
            <IconCheckCircle size={17} color={palette.lightAccentText} />
            VERIFIED PHARMACIST
          </div>
          <div style={{ fontSize: 34, fontWeight: 800, color: palette.lightText, lineHeight: 1.1 }}>
            Dr. Amit Verma
          </div>
          <div style={{ fontSize: 22, fontWeight: 600, color: palette.lightSubtext }}>
            B.Pharm · Reg. No: <span style={{ color: palette.lightText, fontWeight: 800 }}>UP-45892</span>
          </div>
        </div>
      </div>

      {/* Floating Pills strictly above y = 1320px */}
      <div style={{ position: "absolute", left: 56, top: 695 }}>
        <PillPopup
          icon={<IconIdCard size={22} color={palette.lightAccentText} />}
          iconBg={COLORS.iceBg}
          text="Registration No."
          startFrame={42}
          tiltDeg={-2.5}
        />
      </div>

      <div style={{ position: "absolute", right: 56, top: 765 }}>
        <PillPopup
          icon={<IconShieldCheck size={22} color={COLORS.teal} />}
          iconBg={COLORS.tealBg}
          text="Clear Photo Live"
          startFrame={68}
          tiltDeg={2.5}
        />
      </div>
    </AbsoluteFill>
  );
};
