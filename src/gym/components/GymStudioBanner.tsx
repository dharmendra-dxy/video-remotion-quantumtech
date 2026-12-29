import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { IconClock } from "../../components/Icons";
import { IconStar } from "./GymIcons";

type GymStudioBannerProps = {
  /** Compact thumbnail variant for S6 mini preview card */
  readonly compact?: boolean;
};

/**
 * Clean architectural sky-blue Gym Studio hero banner combining our bespoke
 * Pixar-style 3D equipment render (`gym/s1-gym-hero.jpg`) with subtle studio
 * architectural framing — used inside the S4 Website Demo and S6 Demo Preview.
 */
export const GymStudioBanner: React.FC<GymStudioBannerProps> = ({ compact = false }) => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 220], [1.0, 1.07], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        background:
          "linear-gradient(125deg, #0f172a 0%, #0c4a6e 46%, #0ea5e9 78%, #bae6fd 100%)",
      }}
    >
      {/* Subtle architectural diagonal light beams */}
      <svg
        viewBox="0 0 900 360"
        preserveAspectRatio="none"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0.22 }}
      >
        <polygon points="360,0 520,0 410,360 240,360" fill="#e0f2fe" />
        <polygon points="560,0 710,0 600,360 450,360" fill="#7dd3fc" />
        <circle cx="720" cy="190" r="150" fill="none" stroke="#bae6fd" strokeWidth="2" opacity="0.5" />
      </svg>

      {/* Bespoke 3D Gym Equipment Render anchored right side */}
      <div
        style={{
          position: "absolute",
          right: compact ? -28 : -16,
          top: compact ? -10 : -24,
          bottom: compact ? -16 : -28,
          width: compact ? "74%" : "58%",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, black 22%, black 100%)",
          maskImage:
            "linear-gradient(to right, transparent 0%, black 22%, black 100%)",
        }}
      >
        <Img
          src={staticFile("gym/s1-gym-hero.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 84%",
            scale: zoom,
          }}
        />
      </div>

      {/* Left dark readability scrim */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: compact
            ? "linear-gradient(100deg, rgba(15,23,42,0.52) 0%, rgba(15,23,42,0.18) 60%, transparent 100%)"
            : "linear-gradient(100deg, rgba(15,23,42,0.88) 0%, rgba(15,23,42,0.60) 48%, transparent 82%)",
        }}
      />

      {!compact && (
        <>
          {/* Rating glass pill top-right */}
          <div
            style={{
              position: "absolute",
              right: 22,
              top: 20,
              display: "inline-flex",
              alignItems: "center",
              gap: 6,
              background: "rgba(15, 23, 42, 0.80)",
              border: "1.5px solid rgba(125, 211, 252, 0.5)",
              color: "#ffffff",
              padding: "7px 14px",
              borderRadius: 999,
              fontSize: 17,
              fontWeight: 800,
            }}
          >
            <IconStar size={16} color="#fbbf24" />
            4.9 · 320+ Members
          </div>

          {/* Left Hero Copy inside Demo Website */}
          <div
            style={{
              position: "absolute",
              left: 30,
              bottom: 28,
              display: "flex",
              flexDirection: "column",
              gap: 10,
            }}
          >
            <div
              style={{
                alignSelf: "flex-start",
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(56, 189, 248, 0.94)",
                color: "#0f172a",
                padding: "6px 14px",
                borderRadius: 999,
                fontSize: 17,
                fontWeight: 800,
              }}
            >
              <IconClock size={16} color="#0f172a" strokeWidth={2.6} />
              Mon–Sun · 6 AM – 10 PM
            </div>
            <div
              style={{
                fontSize: 40,
                fontWeight: 800,
                color: "#ffffff",
                lineHeight: 1.08,
                letterSpacing: "-0.025em",
              }}
            >
              Stronger Every Day.
            </div>
            <div style={{ fontSize: 20, fontWeight: 600, color: "rgba(224,242,254,0.94)" }}>
              Modern Equipment · Certified Coaches · AC Studio
            </div>
          </div>
        </>
      )}
    </div>
  );
};
