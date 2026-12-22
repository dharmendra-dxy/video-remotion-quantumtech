import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../components/Backdrop";
import { IconCalendarX, IconFileText, IconRupee } from "../components/Icons";
import { LimeThread } from "../components/LimeThread";
import { PillPopup, TopBadge, WavyUnderline } from "../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../design";
import { useTheme } from "../theme";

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

  const slideY = interpolate(frame, [startFrame, startFrame + 22], [-150, finalY], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  const rot = interpolate(frame, [startFrame, startFrame + 24], [finalRotate * 3, finalRotate], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SPRING_POP,
  });

  const floatY = Math.sin((frame - startFrame) / 18) * 5;

  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: 460,
        marginLeft: -375,
        width: 750,
        height: 158,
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
          right: -42,
          top: 30,
          width: 70,
          height: 44,
          borderRadius: "0 10px 10px 0",
          background: tabColor,
          boxShadow: "0 8px 18px rgba(15,23,42,0.18)",
          rotate: "4deg",
        }}
      />

      {/* Register hardbound cover */}
      <div
        style={{
          width: "100%",
          height: "100%",
          borderRadius: 24,
          background: "#ffffff",
          boxShadow: SHADOW.card,
          display: "flex",
          overflow: "hidden",
          border: "1.5px solid rgba(15,23,42,0.08)",
        }}
      >
        {/* Hardbound cloth spine */}
        <div
          style={{
            width: 72,
            height: "100%",
            background: spineColor,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            boxShadow: "inset -10px 0 18px rgba(0,0,0,0.20)",
          }}
        >
          <div style={{ width: 38, height: 4, borderRadius: 4, background: "rgba(255,255,255,0.34)" }} />
          <div style={{ width: 38, height: 4, borderRadius: 4, background: "rgba(255,255,255,0.34)" }} />
          <div style={{ width: 38, height: 4, borderRadius: 4, background: "rgba(255,255,255,0.34)" }} />
        </div>

        {/* Cover face */}
        <div
          style={{
            flex: 1,
            padding: "20px 28px",
            display: "flex",
            alignItems: "center",
            gap: 20,
            background:
              "repeating-linear-gradient(0deg, transparent, transparent 25px, rgba(59,130,246,0.06) 25px, rgba(59,130,246,0.06) 27px), #ffffff",
          }}
        >
          <div
            style={{
              width: 66,
              height: 66,
              borderRadius: 18,
              background: badgeBg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            {icon}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 4, flex: 1 }}>
            <div
              style={{
                fontSize: 36,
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
                fontSize: 23,
                fontWeight: 600,
                color: "#475569",
              }}
            >
              {sublabel}
            </div>
          </div>

          <div
            style={{
              background: badgeBg,
              color: badgeText,
              padding: "8px 16px",
              borderRadius: 10,
              fontSize: 19,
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
  const palette = useTheme();

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop
        theme="dark"
        glowX="50%"
        glowY="46%"
      />

      {/* Signature tangled chaos scribble loop */}
      <LimeThread
        path="M -40 1620 C 120 1520, 240 1240, 320 1000 C 390 760, 110 560, 240 460 C 380 350, 860 400, 920 620 C 970 810, 140 940, 150 760 C 160 560, 790 480, 850 720 C 910 950, 260 1100, 440 950 C 600 810, 940 1140, 1120 1060"
        startFrame={10}
        endFrame={86}
        strokeWidth={6}
        color={palette.heroThread}
        opacity={palette.heroIsDarkText ? 0.65 : 0.9}
      />

      {/* Header */}
      <div
        style={{
          position: "absolute",
          top: 116,
          left: 72,
          right: 72,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 20,
        }}
      >
        <TopBadge text="Roz ki problem" dark startFrame={0} />

        <div
          style={{
            fontSize: 84,
            fontWeight: 800,
            color: palette.heroText,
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
          <span
            style={{
              color: palette.heroAccentText,
              position: "relative",
              display: "inline-block",
            }}
          >
            copies,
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
          roz ka confusion.
        </div>
      </div>

      {/* 3 Stacked Chaotic Registers */}
      <RegisterBook
        label="Attendance Copy"
        sublabel="Daily roll call · Class 1–10"
        spineColor="#e11d48"
        tabColor="#facc15"
        badgeBg={COLORS.redBg}
        badgeText={COLORS.red}
        icon={<IconCalendarX size={34} color={COLORS.red} />}
        startFrame={18}
        finalRotate={-3.5}
        finalX={-20}
        finalY={0}
        zIndex={1}
      />

      <RegisterBook
        label="Fees Register"
        sublabel="Receipts, dues & ledgers"
        spineColor="#1d4ed8"
        tabColor="#fb7185"
        badgeBg={COLORS.amberBg}
        badgeText={COLORS.amber}
        icon={<IconRupee size={34} color={COLORS.amber} />}
        startFrame={52}
        finalRotate={3.0}
        finalX={20}
        finalY={170}
        zIndex={2}
      />

      <RegisterBook
        label="Result File"
        sublabel="Marks sheets & reports"
        spineColor="#0284c7"
        tabColor="#38bdf8"
        badgeBg={COLORS.royalBg}
        badgeText={COLORS.blue}
        icon={<IconFileText size={34} color={COLORS.blue} />}
        startFrame={88}
        finalRotate={-2.2}
        finalX={-10}
        finalY={340}
        zIndex={3}
      />

      {/* 3 Floating White Popups — strictly above y = 1320px! */}
      <div style={{ position: "absolute", left: 56, top: 1015, zIndex: 10 }}>
        <PillPopup
          icon={<IconCalendarX size={24} color={COLORS.red} />}
          iconBg={COLORS.redBg}
          text="Attendance ek copy mein"
          startFrame={26}
          tiltDeg={-2.2}
        />
      </div>

      <div style={{ position: "absolute", right: 56, top: 1105, zIndex: 10 }}>
        <PillPopup
          icon={<IconRupee size={24} color={COLORS.amber} />}
          iconBg={COLORS.amberBg}
          text="Fees doosri mein"
          startFrame={60}
          tiltDeg={2.4}
        />
      </div>

      <div style={{ position: "absolute", left: 86, top: 1195, zIndex: 10 }}>
        <PillPopup
          icon={<IconFileText size={24} color={COLORS.blue} />}
          iconBg={COLORS.royalBg}
          text="Result teesri file mein"
          startFrame={96}
          tiltDeg={-1.6}
        />
      </div>
    </AbsoluteFill>
  );
};
