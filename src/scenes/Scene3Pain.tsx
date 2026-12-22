import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { IconClock, IconMessageCircle, IconBookOpen } from "../components/Icons";
import { LimeThread } from "../components/LimeThread";
import { MarkerHighlight, PillPopup, TopBadge } from "../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../design";

export const Scene3Pain: React.FC = () => {
  const frame = useCurrentFrame();

  const imgScale = interpolate(frame, [0, 155], [1.02, 1.1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Subtle anxious screen jitter during the peak stress moment
  const alertPulse = 0.25 + 0.15 * Math.sin(frame / 7);

  // Page counter ticking up rapidly ("Panne palat rahe hain...")
  const pageNum = Math.min(184, Math.floor(interpolate(frame, [38, 130], [12, 184], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  })));

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop
        theme="dark"
        glowX="50%"
        glowY="62%"
        glowColor="rgba(220, 53, 69, 0.28)"
        glowIntensity={alertPulse * 3}
      />

      {/* Signature lime thread curving behind the desk into a chaos halo */}
      <LimeThread
        path="M -30 1480 C 120 1320, 190 1080, 290 930 C 440 720, 820 790, 910 1040 C 980 1230, 860 1400, 980 1560"
        startFrame={4}
        endFrame={52}
        strokeWidth={5.5}
        dotEnd={{ x: 980, y: 1560 }}
      />

      {/* 3D Stressed Indian School Staff Illustration */}
      <div
        style={{
          position: "absolute",
          left: 20,
          right: 20,
          bottom: 40,
          height: 1160,
          display: "flex",
          justifyContent: "center",
          alignItems: "flex-end",
          opacity: interpolate(frame, [0, 16], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 22%, black 88%, transparent 100%)",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 22%, black 88%, transparent 100%)",
        }}
      >
        <Img
          src={staticFile("stressed-staff.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 35%",
            scale: imgScale,
          }}
        />
      </div>

      {/* Headline block */}
      <div
        style={{
          position: "absolute",
          top: 128,
          left: 72,
          right: 72,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 24,
        }}
      >
        <TopBadge text="Time waste · Stress" dark startFrame={0} />

        <div
          style={{
            fontSize: 84,
            fontWeight: 800,
            lineHeight: 1.07,
            letterSpacing: "-0.035em",
            color: "#ffffff",
            opacity: interpolate(frame, [2, 16], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(frame, [2, 18], [30, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE_OUT,
            })}px`,
          }}
        >
          Principal ne poochha,
          <br />
          staff{" "}
          <MarkerHighlight
            color={COLORS.lime}
            textColor={COLORS.darkBgDeep}
            startFrame={28}
            duration={16}
            paddingX={20}
            radius={18}
          >
            panne palatta
          </MarkerHighlight>
          <br />
          rehta hai.
        </div>
      </div>

      {/* Principal Chat Bubble Popup */}
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 720,
          background: "#ffffff",
          borderRadius: "28px 28px 28px 6px",
          padding: "24px 32px",
          boxShadow: SHADOW.cardDark,
          display: "flex",
          flexDirection: "column",
          gap: 10,
          maxWidth: 680,
          opacity: interpolate(frame, [18, 28], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [18, 36], [0.65, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: SPRING_POP,
            output: "perceptual-scale",
          }),
          rotate: "-2deg",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 34,
              height: 34,
              borderRadius: 999,
              background: COLORS.greenBg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <IconMessageCircle size={19} color={COLORS.greenDark} />
          </div>
          <span style={{ fontSize: 22, fontWeight: 700, color: COLORS.greenDark }}>
            Principal • Urgent
          </span>
        </div>
        <div style={{ fontSize: 34, fontWeight: 800, color: COLORS.lightText, lineHeight: 1.2 }}>
          “Aarav Sharma ki fee & attendance abhi batao?”
        </div>
      </div>

      {/* Flipping pages counter pill */}
      <div style={{ position: "absolute", right: 54, top: 960 }}>
        <PillPopup
          icon={<IconBookOpen size={26} color={COLORS.amber} />}
          iconBg={COLORS.amberBg}
          text={`Page ${pageNum}...`}
          subtext="Searching 6 registers"
          startFrame={40}
          tiltDeg={3.5}
        />
      </div>

      {/* 20 min later clock popup */}
      <div style={{ position: "absolute", left: 68, bottom: 160 }}>
        <PillPopup
          icon={<IconClock size={28} color={COLORS.red} />}
          iconBg={COLORS.redBg}
          text="20 min later..."
          subtext="Still not found!"
          startFrame={78}
          tiltDeg={-2.5}
        />
      </div>
    </AbsoluteFill>
  );
};
