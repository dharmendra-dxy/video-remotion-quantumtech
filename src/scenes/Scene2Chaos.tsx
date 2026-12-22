import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { IconCalendarX, IconFileText, IconRupee } from "../components/Icons";
import { LimeThread } from "../components/LimeThread";
import { PillPopup, TopBadge, WavyUnderline } from "../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../design";

type RegisterBookProps = {
  readonly label: string;
  readonly sublabel: string;
  readonly spineColor: string;
  readonly tabColor: string;
  readonly badgeBg: string;
  readonly badgeText: string;
  readonly icon: React.ReactNode;
  readonly startFrame: number;
  readonly finalRotate: number;
  readonly finalX: number;
  readonly finalY: number;
  readonly zIndex: number;
};

const RegisterBook: React.FC<RegisterBookProps> = ({
  label,
  sublabel,
  spineColor,
  tabColor,
  badgeBg,
  badgeText,
  icon,
  startFrame,
  finalRotate,
  finalX,
  finalY,
  zIndex,
}) => {
  const frame = useCurrentFrame();

  const slideX = interpolate(frame, [startFrame, startFrame + 22], [finalX < 0 ? -520 : 520, finalX], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SPRING_POP,
  });

  const slideY = interpolate(frame, [startFrame, startFrame + 22], [-180, finalY], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  const rot = interpolate(frame, [startFrame, startFrame + 24], [finalRotate * 3, finalRotate], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SPRING_POP,
  });

  const floatY = Math.sin((frame - startFrame) / 18) * 6;

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: 660,
        marginLeft: -370,
        width: 740,
        height: 215,
        zIndex,
        translate: `${slideX}px ${slideY + floatY}px`,
        rotate: `${rot}deg`,
        opacity: interpolate(frame, [startFrame, startFrame + 6], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      {/* Sticky note tab poking out right side */}
      <div
        style={{
          position: "absolute",
          right: -46,
          top: 42,
          width: 78,
          height: 52,
          borderRadius: "0 12px 12px 0",
          background: tabColor,
          boxShadow: "0 8px 18px rgba(0,0,0,0.28)",
          rotate: "4deg",
        }}
      />

      {/* Register hardbound cover */}
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 28,
          background: "#faf6ee",
          boxShadow: SHADOW.cardDark,
          display: "flex",
          overflow: "hidden",
          border: "2px solid rgba(255,255,255,0.22)",
        }}
      >
        {/* Hardbound cloth spine */}
        <div
          style={{
            width: 82,
            height: "100%",
            background: spineColor,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 18,
            boxShadow: "inset -10px 0 18px rgba(0,0,0,0.22)",
          }}
        >
          <div style={{ width: 44, height: 4, borderRadius: 4, background: "rgba(255,255,255,0.3)" }} />
          <div style={{ width: 44, height: 4, borderRadius: 4, background: "rgba(255,255,255,0.3)" }} />
          <div style={{ width: 44, height: 4, borderRadius: 4, background: "rgba(255,255,255,0.3)" }} />
        </div>

        {/* Cover face */}
        <div
          style={{
            flex: 1,
            padding: "28px 34px",
            display: "flex",
            alignItems: "center",
            gap: 24,
            background:
              "repeating-linear-gradient(0deg, transparent, transparent 29px, rgba(16,47,27,0.05) 29px, rgba(16,47,27,0.05) 31px), #fcf9f2",
          }}
        >
          <div
            style={{
              width: 78,
              height: 78,
              borderRadius: 22,
              background: badgeBg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {icon}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 6, flex: 1 }}>
            <div
              style={{
                fontSize: 42,
                fontWeight: 800,
                color: COLORS.lightText,
                letterSpacing: "-0.025em",
                lineHeight: 1.1,
              }}
            >
              {label}
            </div>
            <div
              style={{
                fontSize: 27,
                fontWeight: 600,
                color: COLORS.lightSubtext,
              }}
            >
              {sublabel}
            </div>
          </div>

          <div
            style={{
              background: badgeBg,
              color: badgeText,
              padding: "10px 18px",
              borderRadius: 12,
              fontSize: 22,
              fontWeight: 800,
              letterSpacing: "0.02em",
            }}
          >
            COPY
          </div>
        </div>
      </div>
    </div>
  );
};

export const Scene2Chaos: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop
        theme="dark"
        glowX="50%"
        glowY="52%"
        glowColor="rgba(255, 196, 61, 0.16)"
        glowIntensity={1.0}
      />

      {/* Signature tangled neon-lime chaos scribble loop (inspired by Truetym f_6s.png!) */}
      <LimeThread
        path="M -40 1620 C 120 1540, 260 1380, 320 1200 C 390 980, 120 790, 240 650 C 370 500, 860 540, 910 750 C 960 950, 160 1120, 150 930 C 140 720, 780 620, 840 860 C 900 1090, 260 1240, 420 1080 C 580 920, 940 1210, 1120 1140"
        startFrame={10}
        endFrame={86}
        strokeWidth={6}
      />

      {/* Header */}
      <div
        style={{
          position: "absolute",
          top: 132,
          left: 72,
          right: 72,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 24,
        }}
      >
        <TopBadge text="Roz ki problem" dark startFrame={0} />

        <div
          style={{
            fontSize: 88,
            fontWeight: 800,
            color: "#ffffff",
            lineHeight: 1.06,
            letterSpacing: "-0.035em",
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
          Alag-alag{" "}
          <span style={{ color: COLORS.lime, position: "relative", display: "inline-block" }}>
            copies,
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}>
              <WavyUnderline color={COLORS.lime} startFrame={16} duration={18} strokeWidth={8} />
            </div>
          </span>
          <br />
          roz ka confusion.
        </div>
      </div>

      {/* 3 Stacked Chaotic Registers */}
      <RegisterBook
        label="Attendance Copy"
        sublabel="Daily roll call · Class 1–10"
        spineColor="#7c2d2d"
        tabColor="#facc15"
        badgeBg={COLORS.redBg}
        badgeText={COLORS.red}
        icon={<IconCalendarX size={38} color={COLORS.red} />}
        startFrame={18}
        finalRotate={-4.5}
        finalX={-24}
        finalY={-10}
        zIndex={1}
      />

      <RegisterBook
        label="Fees Register"
        sublabel="Receipts, dues & ledgers"
        spineColor="#1f4d31"
        tabColor="#ff7aa2"
        badgeBg={COLORS.amberBg}
        badgeText={COLORS.amber}
        icon={<IconRupee size={38} color={COLORS.amber} />}
        startFrame={52}
        finalRotate={3.8}
        finalX={22}
        finalY={215}
        zIndex={2}
      />

      <RegisterBook
        label="Result File"
        sublabel="Marks sheets & reports"
        spineColor="#2c4466"
        tabColor="#96f23d"
        badgeBg={COLORS.blueBg}
        badgeText={COLORS.blue}
        icon={<IconFileText size={38} color={COLORS.blue} />}
        startFrame={88}
        finalRotate={-2.8}
        finalX={-12}
        finalY={440}
        zIndex={3}
      />

      {/* 3 Floating White Popups synced to script beats */}
      <div style={{ position: "absolute", left: 56, top: 1410, zIndex: 10 }}>
        <PillPopup
          icon={<IconCalendarX size={26} color={COLORS.red} />}
          iconBg={COLORS.redBg}
          text="Attendance ek copy mein"
          startFrame={26}
          tiltDeg={-2.5}
        />
      </div>

      <div style={{ position: "absolute", right: 56, top: 1515, zIndex: 10 }}>
        <PillPopup
          icon={<IconRupee size={26} color={COLORS.amber} />}
          iconBg={COLORS.amberBg}
          text="Fees doosri mein"
          startFrame={60}
          tiltDeg={2.8}
        />
      </div>

      <div style={{ position: "absolute", left: 84, top: 1605, zIndex: 10 }}>
        <PillPopup
          icon={<IconFileText size={26} color={COLORS.blue} />}
          iconBg={COLORS.blueBg}
          text="Result teesri file mein"
          startFrame={96}
          tiltDeg={-1.8}
        />
      </div>
    </AbsoluteFill>
  );
};
