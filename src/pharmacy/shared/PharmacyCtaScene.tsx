import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { BrandLogo, IconSend } from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { FONT_FAMILY, SPRING_POP } from "../../design";
import { useTheme } from "../../theme";
import { PhoneFrame } from "./PhoneFrame";

const PH_FONT = `'Noto Sans Devanagari', 'Plus Jakarta Sans', ${FONT_FAMILY}`;

type PharmacyCtaSceneProps = {
  readonly headlineTop: string;
  readonly headlineAccent: string;
  readonly ctaLabel: string;
  readonly keyword: string;
  readonly footerText: string;
  readonly phoneSrc?: string;
  readonly phoneCropTop?: number;
  /** Typing animation start frame (relative to scene start) */
  readonly typeStartFrame?: number;
  readonly typeEndFrame?: number;
};

/**
 * Reusable PharmaEmerald CTA closer scene featuring QuantumTech Digital logo,
 * 3D happy team + realistic mini PhoneFrame, pulsing yellow pill, and animated comment box.
 * Strictly keeps all content above y = 1120px so captions & bottom 30% remain crisp and clean.
 */
export const PharmacyCtaScene: React.FC<PharmacyCtaSceneProps> = ({
  headlineTop,
  headlineAccent,
  ctaLabel,
  keyword,
  footerText,
  phoneSrc = "pharmacy/mobile/mob-bento-license.png",
  phoneCropTop = 145,
  typeStartFrame = 78,
  typeEndFrame = 122,
}) => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  const typedCount = Math.floor(
    interpolate(frame, [typeStartFrame, typeEndFrame], [0, keyword.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedText = keyword.slice(0, typedCount);
  const showCursor =
    frame >= typeStartFrame - 6 && frame < typeEndFrame + 32 && Math.floor(frame / 10) % 2 === 0;
  const ctaPulse = 1 + 0.03 * Math.sin((frame - 30) / 8);

  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="light" glowX="50%" glowY="38%" glowIntensity={1.15} />
      <LimeThread
        path="M -60 1540 C 280 1380, 760 1660, 1020 1440"
        startFrame={4}
        endFrame={52}
        color={palette.lightThread}
        strokeWidth={6}
        opacity={0.36}
        dotEnd={{ x: 1020, y: 1440 }}
      />

      {/* Brand Logo Pill */}
      <div
        style={{
          position: "absolute",
          top: 98,
          left: "50%",
          translate: "-50% 0px",
          display: "inline-flex",
          alignItems: "center",
          gap: 16,
          background: "#0a0f0d",
          border: "2px solid #087443",
          padding: "13px 28px 13px 15px",
          borderRadius: 999,
          boxShadow: "0 18px 42px rgba(5,46,27,0.22)",
        }}
      >
        <div
          style={{
            width: 54,
            height: 54,
            borderRadius: 999,
            overflow: "hidden",
            border: "2px solid #facc15",
            flexShrink: 0,
            background: "#fff",
          }}
        >
          <BrandLogo size={54} />
        </div>
        <div style={{ fontSize: 30, fontWeight: 800, color: "#ffffff", letterSpacing: "-0.02em" }}>
          QuantumTech <span style={{ color: "#facc15" }}>Digital</span>
        </div>
      </div>

      {/* Headline */}
      <div
        style={{
          position: "absolute",
          top: 206,
          left: 60,
          right: 60,
          textAlign: "center",
          color: "#0a0f0d",
          fontSize: 56,
          fontWeight: 800,
          lineHeight: 1.16,
          letterSpacing: "-0.025em",
        }}
      >
        {headlineTop}{" "}
        <span style={{ color: "#087443" }}>{headlineAccent}</span>
      </div>

      {/* 3D Happy Team + Mini Realistic PhoneFrame */}
      <div
        style={{
          position: "absolute",
          top: 326,
          left: "50%",
          translate: "-50% 0px",
          display: "flex",
          alignItems: "center",
          gap: 28,
        }}
      >
        <div
          style={{
            width: 390,
            height: 368,
            borderRadius: 32,
            overflow: "hidden",
            border: "3px solid #0a0f0d",
            background: "#e0f2fe",
            boxShadow: "0 22px 48px rgba(5,46,27,0.18)",
          }}
        >
          <Img
            src={staticFile("medical-shop/s10-happy-team.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
          />
        </div>

        <PhoneFrame
          screens={[{ src: phoneSrc, cropTop: phoneCropTop, fromFrame: 0 }]}
          url="guptamedicalstore.in"
          width={214}
          height={378}
          tiltDeg={4}
          startFrame={10}
        />
      </div>

      {/* Pulsing Yellow CTA Pill */}
      <div
        style={{
          position: "absolute",
          top: 762,
          left: "50%",
          translate: "-50% 0px",
          scale:
            interpolate(frame, [28, 44], [0.76, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: SPRING_POP,
              output: "perceptual-scale",
            }) * ctaPulse,
          background: "#facc15",
          color: "#0a0f0d",
          border: "3px solid #0a0f0d",
          borderRadius: 999,
          padding: "22px 54px",
          fontSize: 38,
          fontWeight: 900,
          whiteSpace: "nowrap",
          boxShadow: "0 20px 50px rgba(250, 204, 21, 0.46), 0 6px 16px rgba(10, 15, 13, 0.16)",
        }}
      >
        {ctaLabel}
      </div>

      {/* Animated Comment Input Box */}
      <div
        style={{
          position: "absolute",
          top: 890,
          left: 110,
          right: 110,
          height: 92,
          borderRadius: 999,
          background: "#ffffff",
          border: "3px solid #0a0f0d",
          boxShadow: "0 18px 42px rgba(5,46,27,0.16)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 14px 0 36px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 34, fontWeight: 800 }}>
          <span style={{ color: "#64748b", fontWeight: 600 }}>Comment:</span>
          <span style={{ color: "#0a0f0d", letterSpacing: "0.05em" }}>
            {typedText}
            {showCursor && <span style={{ color: "#087443" }}>|</span>}
          </span>
        </div>
        <div
          style={{
            width: 66,
            height: 66,
            borderRadius: 999,
            background: typedCount === keyword.length ? "#087443" : "#facc15",
            border: "2px solid #0a0f0d",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            scale: frame >= typeEndFrame + 6 && frame <= typeEndFrame + 20 ? 0.9 : 1,
          }}
        >
          <IconSend color={typedCount === keyword.length ? "#ffffff" : "#0a0f0d"} size={26} />
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 1018,
          left: "50%",
          translate: "-50% 0px",
          padding: "10px 26px",
          borderRadius: 999,
          background: "#0a0f0d",
          color: "#ecfdf5",
          fontSize: 22,
          fontWeight: 700,
          whiteSpace: "nowrap",
        }}
      >
        {footerText} · <span style={{ color: "#facc15" }}>FSDA Ready</span>
      </div>
    </AbsoluteFill>
  );
};
