import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Backdrop } from "../components/Backdrop";
import {
  IconAward,
  IconCalendarCheck,
  IconCheck,
  IconRupee,
  IconSearch,
  IconZap,
} from "../components/Icons";
import { LimeThread } from "../components/LimeThread";
import { MarkerHighlight, PillPopup, TopBadge } from "../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../design";

const FULL_NAME = "Aarav Sharma";

export const Scene5Search: React.FC = () => {
  const frame = useCurrentFrame();

  // Animated typewriter typing into search bar
  const typedCount = Math.floor(
    interpolate(frame, [20, 62], [0, FULL_NAME.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedText = FULL_NAME.slice(0, typedCount);
  const cursorVisible = frame >= 18 && frame < 72 && Math.floor(frame / 8) % 2 === 0;

  // Profile card springs open right after search finishes typing
  const cardOpenFrame = 66;
  const ringScale = 1 + 0.08 * Math.sin(frame / 9);

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop
        theme="light"
        glowX="50%"
        glowY="52%"
        glowColor="rgba(150, 242, 61, 0.36)"
        glowIntensity={1.25}
      />

      {/* Signature lime-green flowing thread leading into profile card */}
      <LimeThread
        path="M -20 1580 C 160 1510, 290 1440, 440 1490 C 660 1560, 880 1440, 1020 1300"
        startFrame={8}
        endFrame={58}
        strokeWidth={6}
        color="#23a529"
        dotEnd={{ x: 1020, y: 1300 }}
      />

      {/* Header */}
      <div
        style={{
          position: "absolute",
          top: 124,
          left: 72,
          right: 72,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 22,
        }}
      >
        <TopBadge text="Instant Student Search" dark={false} startFrame={0} />

        <div
          style={{
            fontSize: 82,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: "-0.035em",
            color: COLORS.lightText,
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
          Student ka naam{" "}
          <MarkerHighlight
            color={COLORS.lime}
            textColor={COLORS.darkBgDeep}
            startFrame={18}
            duration={16}
            paddingX={18}
            radius={18}
          >
            search,
          </MarkerHighlight>
          <br />
          aur details saamne.
        </div>
      </div>

      {/* Prominent Search Bar with pulsing lime highlight ring */}
      <div
        style={{
          position: "absolute",
          left: 64,
          right: 64,
          top: 500,
          opacity: interpolate(frame, [10, 22], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [10, 28], [0.85, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: SPRING_POP,
            output: "perceptual-scale",
          }),
        }}
      >
        {/* Outer soft lime halo */}
        <div
          style={{
            position: "absolute",
            inset: -10,
            borderRadius: 999,
            background: "rgba(150, 242, 61, 0.22)",
            scale: frame >= 18 && frame <= 78 ? ringScale : 1,
            opacity: frame >= 18 && frame <= 95 ? 1 : 0.45,
          }}
        />

        <div
          style={{
            position: "relative",
            background: "#ffffff",
            borderRadius: 999,
            padding: "22px 26px 22px 32px",
            boxShadow: SHADOW.card,
            border: `3.5px solid ${frame >= 20 ? COLORS.green : "rgba(16,47,27,0.12)"}`,
            display: "flex",
            alignItems: "center",
            gap: 20,
          }}
        >
          <div
            style={{
              width: 62,
              height: 62,
              borderRadius: 999,
              background: COLORS.greenDark,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <IconSearch size={30} color={COLORS.lime} strokeWidth={2.8} />
          </div>

          <div
            style={{
              flex: 1,
              fontSize: 40,
              fontWeight: 700,
              color: typedText.length > 0 ? COLORS.lightText : "#94a398",
              display: "flex",
              alignItems: "center",
              letterSpacing: "-0.02em",
            }}
          >
            {typedText.length > 0 ? typedText : "Search student name..."}
            {cursorVisible && (
              <span
                style={{
                  display: "inline-block",
                  width: 4,
                  height: 44,
                  background: COLORS.green,
                  marginLeft: 4,
                  borderRadius: 4,
                }}
              />
            )}
          </div>

          <div
            style={{
              background: COLORS.lime,
              color: COLORS.darkBgDeep,
              fontSize: 24,
              fontWeight: 800,
              padding: "14px 26px",
              borderRadius: 999,
            }}
          >
            Search
          </div>
        </div>
      </div>

      {/* Instant Student Profile Card Popup */}
      <div
        style={{
          position: "absolute",
          left: 64,
          right: 64,
          top: 660,
          background: "#ffffff",
          borderRadius: 36,
          padding: "42px 38px",
          boxShadow: SHADOW.card,
          border: `2px solid rgba(24, 136, 30, 0.14)`,
          display: "flex",
          flexDirection: "column",
          gap: 32,
          opacity: interpolate(frame, [cardOpenFrame, cardOpenFrame + 12], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [cardOpenFrame, cardOpenFrame + 24], [0.78, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: SPRING_POP,
            output: "perceptual-scale",
          }),
          translate: `0px ${interpolate(frame, [cardOpenFrame, cardOpenFrame + 24], [55, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_OUT,
          })}px`,
        }}
      >
        {/* Top Row: Avatar + Student Info */}
        <div style={{ display: "flex", alignItems: "center", gap: 28 }}>
          <div
            style={{
              width: 138,
              height: 138,
              borderRadius: 999,
              overflow: "hidden",
              border: `5px solid ${COLORS.lime}`,
              boxShadow: "0 12px 30px rgba(24,136,30,0.22)",
              flexShrink: 0,
            }}
          >
            <Img
              src={staticFile("student-avatar.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
            <div style={{ fontSize: 48, fontWeight: 800, color: COLORS.lightText, letterSpacing: "-0.025em" }}>
              Aarav Sharma
            </div>
            <div style={{ fontSize: 28, fontWeight: 600, color: COLORS.lightSubtext }}>
              Class 8-A  •  Roll No. #14
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 4 }}>
              <span
                style={{
                  background: COLORS.greenBg,
                  color: COLORS.green,
                  padding: "6px 16px",
                  borderRadius: 999,
                  fontSize: 21,
                  fontWeight: 800,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <IconCheck size={18} color={COLORS.green} />
                Active Student
              </span>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div style={{ height: 2, background: "rgba(16,47,27,0.07)", borderRadius: 2 }} />

        {/* 3 Highlighted Detail Tiles popping in sequentially */}
        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          {[
            {
              label: "Attendance",
              value: "96% Present",
              sub: "22 of 23 days this month",
              bg: COLORS.greenBg,
              color: COLORS.green,
              icon: <IconCalendarCheck size={32} color={COLORS.green} />,
              delay: 82,
            },
            {
              label: "Fees Status",
              value: "Paid ✓",
              sub: "Q3 Fee ₹14,500 cleared",
              bg: COLORS.blueBg,
              color: COLORS.blue,
              icon: <IconRupee size={32} color={COLORS.blue} />,
              delay: 98,
            },
            {
              label: "Latest Result",
              value: "A+ (92%)",
              sub: "Rank #3 in Class 8-A",
              bg: COLORS.amberBg,
              color: COLORS.amber,
              icon: <IconAward size={32} color={COLORS.amber} />,
              delay: 114,
            },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 22,
                background: "#f8fbf7",
                border: "1.5px solid rgba(16,47,27,0.07)",
                borderRadius: 24,
                padding: "20px 26px",
                opacity: interpolate(frame, [item.delay, item.delay + 12], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                translate: `${interpolate(frame, [item.delay, item.delay + 18], [-28, 0], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: EASE_OUT,
                })}px 0px`,
              }}
            >
              <div
                style={{
                  width: 68,
                  height: 68,
                  borderRadius: 20,
                  background: item.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 3, flex: 1 }}>
                <span style={{ fontSize: 22, fontWeight: 600, color: COLORS.lightSubtext }}>
                  {item.label}
                </span>
                <span style={{ fontSize: 21, fontWeight: 500, color: "#6c7f72" }}>
                  {item.sub}
                </span>
              </div>

              <div
                style={{
                  fontSize: 32,
                  fontWeight: 800,
                  color: item.color,
                  background: item.bg,
                  padding: "10px 22px",
                  borderRadius: 999,
                }}
              >
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating speed badge popup */}
      <div style={{ position: "absolute", right: 56, top: 1445 }}>
        <PillPopup
          icon={<IconZap size={26} color={COLORS.darkBgDeep} />}
          iconBg={COLORS.lime}
          text="Found in 0.2s"
          subtext="Zero page flipping"
          startFrame={126}
          tiltDeg={-2.5}
          dark
        />
      </div>
    </AbsoluteFill>
  );
};
