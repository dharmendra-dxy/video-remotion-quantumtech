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
import { useTheme } from "../theme";

const FULL_NAME = "Aarav Sharma";

export const Scene5Search: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  const typedCount = Math.floor(
    interpolate(frame, [20, 62], [0, FULL_NAME.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedText = FULL_NAME.slice(0, typedCount);
  const cursorVisible = frame >= 18 && frame < 72 && Math.floor(frame / 8) % 2 === 0;

  const cardOpenFrame = 66;
  const ringScale = 1 + 0.06 * Math.sin(frame / 9);

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="48%" />

      {/* Signature flowing thread across bottom visual zone */}
      <LimeThread
        path="M -20 1580 C 180 1470, 320 1620, 560 1460 C 760 1330, 920 1440, 1040 1350"
        startFrame={8}
        endFrame={58}
        strokeWidth={6}
        color={palette.lightThread}
        dotEnd={{ x: 1040, y: 1350 }}
      />

      {/* Header */}
      <div
        style={{
          position: "absolute",
          top: 108,
          left: 72,
          right: 72,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 18,
        }}
      >
        <TopBadge text="Instant Student Search" dark={false} startFrame={0} />

        <div
          style={{
            fontSize: 72,
            fontWeight: 800,
            lineHeight: 1.09,
            letterSpacing: "-0.035em",
            color: palette.lightText,
            opacity: interpolate(frame, [2, 16], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(frame, [2, 20], [28, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE_OUT,
            })}px`,
          }}
        >
          Naam{" "}
          <MarkerHighlight
            color={palette.lightHighlightBg}
            textColor={palette.lightHighlightText}
            startFrame={18}
            duration={16}
            paddingX={16}
            radius={16}
          >
            search
          </MarkerHighlight>{" "}
          kijiye,
          <br />
          details saamne.
        </div>
      </div>

      {/* Prominent Search Bar */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 388,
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
        <div
          style={{
            position: "absolute",
            inset: -10,
            borderRadius: 999,
            background: palette.searchRingColor,
            scale: frame >= 18 && frame <= 78 ? ringScale : 1,
            opacity: frame >= 18 && frame <= 95 ? 1 : 0.45,
          }}
        />

        <div
          style={{
            position: "relative",
            background: "#ffffff",
            borderRadius: 999,
            padding: "16px 20px 16px 24px",
            boxShadow: SHADOW.card,
            border: `3.5px solid ${frame >= 20 ? palette.searchBorderActive : "rgba(15,23,42,0.12)"}`,
            display: "flex",
            alignItems: "center",
            gap: 18,
          }}
        >
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 999,
              background: palette.searchIconBg,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <IconSearch size={28} color={palette.searchIconColor} strokeWidth={2.8} />
          </div>

          <div
            style={{
              flex: 1,
              fontSize: 36,
              fontWeight: 700,
              color: typedText.length > 0 ? palette.lightText : "#94a3b8",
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
                  height: 38,
                  background: palette.searchBorderActive,
                  marginLeft: 4,
                  borderRadius: 4,
                }}
              />
            )}
          </div>

          <div
            style={{
              background: palette.searchBtnBg,
              color: palette.searchBtnText,
              fontSize: 23,
              fontWeight: 800,
              padding: "12px 24px",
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
          left: 60,
          right: 60,
          top: 518,
          background: "#ffffff",
          borderRadius: 34,
          padding: "32px 32px",
          boxShadow: SHADOW.card,
          border: `2px solid rgba(59, 130, 246, 0.16)`,
          display: "flex",
          flexDirection: "column",
          gap: 24,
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
          translate: `0px ${interpolate(frame, [cardOpenFrame, cardOpenFrame + 24], [46, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_OUT,
          })}px`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <div
            style={{
              width: 122,
              height: 122,
              borderRadius: 999,
              overflow: "hidden",
              border: `5px solid ${palette.lightUnderline}`,
              boxShadow: "0 12px 28px rgba(59,130,246,0.24)",
              flexShrink: 0,
            }}
          >
            <Img
              src={staticFile("student-avatar-blue.jpg")}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
              }}
            />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 6, flex: 1 }}>
            <div style={{ fontSize: 44, fontWeight: 800, color: palette.lightText, letterSpacing: "-0.025em" }}>
              Aarav Sharma
            </div>
            <div style={{ fontSize: 25, fontWeight: 600, color: palette.lightSubtext }}>
              Class 8-A  •  Roll No. #14
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 2 }}>
              <span
                style={{
                  background: palette.lightBadgeBg,
                  color: palette.lightBadgeText,
                  padding: "6px 16px",
                  borderRadius: 999,
                  fontSize: 20,
                  fontWeight: 800,
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                }}
              >
                <IconCheck size={17} color={palette.lightBadgeText} />
                Active Student
              </span>
            </div>
          </div>
        </div>

        <div style={{ height: 2, background: "rgba(15,23,42,0.07)", borderRadius: 2 }} />

        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {[
            {
              label: "Attendance",
              value: "96% Present",
              sub: "22 of 23 days this month",
              bg: COLORS.iceBg,
              color: palette.lightAccentText,
              icon: <IconCalendarCheck size={28} color={palette.lightAccentText} />,
              delay: 82,
            },
            {
              label: "Fees Status",
              value: "Paid ✓",
              sub: "Q3 Fee ₹14,500 cleared",
              bg: COLORS.royalBg,
              color: COLORS.blueDark,
              icon: <IconRupee size={28} color={COLORS.blueDark} />,
              delay: 98,
            },
            {
              label: "Latest Result",
              value: "A+ (92%)",
              sub: "Rank #3 in Class 8-A",
              bg: COLORS.amberBg,
              color: COLORS.amber,
              icon: <IconAward size={28} color={COLORS.amber} />,
              delay: 114,
            },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                background: "#f8fbff",
                border: "1.5px solid rgba(15,23,42,0.07)",
                borderRadius: 22,
                padding: "16px 22px",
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
                  width: 60,
                  height: 60,
                  borderRadius: 18,
                  background: item.bg,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 2, flex: 1 }}>
                <span style={{ fontSize: 21, fontWeight: 700, color: palette.lightText }}>
                  {item.label}
                </span>
                <span style={{ fontSize: 19, fontWeight: 500, color: palette.lightSubtext }}>
                  {item.sub}
                </span>
              </div>

              <div
                style={{
                  fontSize: 28,
                  fontWeight: 800,
                  color: item.color,
                  background: item.bg,
                  padding: "9px 20px",
                  borderRadius: 999,
                }}
              >
                {item.value}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating speed badge popup — safely above y = 1320px */}
      <div style={{ position: "absolute", right: 60, top: 1170 }}>
        <PillPopup
          icon={<IconZap size={24} color="#0f172a" />}
          iconBg="#38bdf8"
          text="Found in 0.2s"
          subtext="Zero page flipping"
          startFrame={126}
          tiltDeg={-2.2}
          dark={palette.speedBadgeDark}
        />
      </div>
    </AbsoluteFill>
  );
};
