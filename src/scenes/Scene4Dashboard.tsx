import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../components/Backdrop";
import {
  BrandLogo,
  IconAward,
  IconCalendarCheck,
  IconCheckCircle,
  IconDashboard,
  IconRupee,
  IconUsers,
} from "../components/Icons";
import { LimeThread } from "../components/LimeThread";
import { PillPopup, TopBadge, WavyUnderline } from "../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../design";
import { useTheme } from "../theme";

export const Scene4Dashboard: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  const presentCount = Math.round(
    interpolate(frame, [18, 56], [0, 482], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_OUT,
    })
  );

  const feePercent = Math.round(
    interpolate(frame, [22, 62], [0, 94], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_OUT,
    })
  );

  const avgResult = Math.round(
    interpolate(frame, [26, 66], [0, 91], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_OUT,
    })
  );

  const chartProgress = interpolate(frame, [20, 74], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  const navItems = [
    { label: "Dashboard", icon: IconDashboard, active: true },
    { label: "Students", icon: IconUsers, active: false },
    { label: "Attendance", icon: IconCalendarCheck, active: false },
    { label: "Fees", icon: IconRupee, active: false },
    { label: "Results", icon: IconAward, active: false },
  ];

  const bars = [
    { day: "Mon", val: 68 },
    { day: "Tue", val: 82 },
    { day: "Wed", val: 76 },
    { day: "Thu", val: 94 },
    { day: "Fri", val: 88 },
    { day: "Sat", val: 79 },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="55%" glowY="48%" />

      {/* Signature flowing thread across bottom visual zone */}
      <LimeThread
        path="M -20 1620 C 180 1520, 420 1670, 680 1500 C 860 1390, 950 1360, 1020 1380"
        startFrame={6}
        endFrame={48}
        strokeWidth={6}
        color={palette.lightThread}
        dotEnd={{ x: 1020, y: 1380 }}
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
        <TopBadge text="The Solution · One Dashboard" dark={false} startFrame={0} />

        <div
          style={{
            fontSize: 80,
            fontWeight: 800,
            lineHeight: 1.06,
            letterSpacing: "-0.035em",
            color: palette.lightText,
            opacity: interpolate(frame, [2, 16], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(frame, [2, 20], [32, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE_OUT,
            })}px`,
          }}
        >
          Yeh sab{" "}
          <span
            style={{
              color: palette.lightAccentText,
              position: "relative",
              display: "inline-block",
            }}
          >
            ek jagah.
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}>
              <WavyUnderline
                color={palette.lightUnderline}
                startFrame={18}
                duration={18}
                strokeWidth={9}
              />
            </div>
          </span>
        </div>

        <div
          style={{
            fontSize: 31,
            fontWeight: 500,
            color: palette.lightSubtext,
            lineHeight: 1.3,
            opacity: interpolate(frame, [16, 32], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          QuantumTech Digital — Attendance, Fees & Results live.
        </div>
      </div>

      {/* Elevated School Dashboard Mockup (strictly inside y=405..1090!) */}
      <div
        style={{
          position: "absolute",
          left: 52,
          right: 52,
          top: 405,
          height: 685,
          borderRadius: 32,
          background: COLORS.cardWhite,
          boxShadow: SHADOW.card,
          border: `1.5px solid ${COLORS.cardBorderLight}`,
          display: "flex",
          overflow: "hidden",
          opacity: interpolate(frame, [10, 24], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [10, 34], [0.88, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: SPRING_POP,
            output: "perceptual-scale",
          }),
          translate: `0px ${interpolate(frame, [10, 32], [50, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_OUT,
          })}px`,
        }}
      >
        {/* Sidebar with QuantumTech Digital logo */}
        <div
          style={{
            width: 248,
            background: palette.sidebarBg,
            padding: "28px 16px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, paddingLeft: 6, marginBottom: 18 }}>
            <BrandLogo size={38} radius={10} />
            <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.08 }}>
              <span style={{ fontSize: 21, fontWeight: 800, color: "#ffffff", letterSpacing: "-0.02em" }}>
                Quantum<span style={{ color: palette.brandPillAccent }}>Tech</span>
              </span>
              <span style={{ fontSize: 13, fontWeight: 600, color: "rgba(219,234,254,0.78)", letterSpacing: "0.06em" }}>
                DIGITAL
              </span>
            </div>
          </div>

          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 12,
                  padding: "14px 14px",
                  borderRadius: 14,
                  background: item.active ? palette.sidebarActiveBg : "transparent",
                  color: item.active ? palette.sidebarActiveText : "rgba(224,242,254,0.85)",
                  fontSize: 21,
                  fontWeight: item.active ? 800 : 600,
                }}
              >
                <Icon
                  size={21}
                  color={item.active ? palette.sidebarActiveText : "rgba(219,234,254,0.8)"}
                />
                {item.label}
              </div>
            );
          })}
        </div>

        {/* Main Dashboard Body */}
        <div
          style={{
            flex: 1,
            padding: "28px 26px",
            background: "#f8fbff",
            display: "flex",
            flexDirection: "column",
            gap: 20,
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 29, fontWeight: 800, color: palette.lightText }}>
                Good morning, Principal
              </div>
              <div style={{ fontSize: 18, fontWeight: 500, color: palette.lightSubtext }}>
                Live school snapshot • Updated just now
              </div>
            </div>
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: 999,
                background: COLORS.iceBg,
                border: `2px solid ${palette.lightUnderline}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <IconCheckCircle size={24} color={palette.lightAccentText} />
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
            <div
              style={{
                background: "#ffffff",
                borderRadius: 18,
                padding: "16px 16px",
                boxShadow: "0 8px 22px rgba(8,28,78,0.06)",
                border: "1px solid rgba(15,23,42,0.06)",
              }}
            >
              <div style={{ fontSize: 17, fontWeight: 600, color: palette.lightSubtext }}>Present</div>
              <div style={{ fontSize: 40, fontWeight: 800, color: palette.lightAccentText, marginTop: 4 }}>
                {presentCount}
              </div>
            </div>

            <div
              style={{
                background: "#ffffff",
                borderRadius: 18,
                padding: "16px 16px",
                boxShadow: "0 8px 22px rgba(8,28,78,0.06)",
                border: "1px solid rgba(15,23,42,0.06)",
              }}
            >
              <div style={{ fontSize: 17, fontWeight: 600, color: palette.lightSubtext }}>Fees Paid</div>
              <div style={{ fontSize: 40, fontWeight: 800, color: COLORS.teal, marginTop: 4 }}>
                {feePercent}%
              </div>
            </div>

            <div
              style={{
                background: "#ffffff",
                borderRadius: 18,
                padding: "16px 16px",
                boxShadow: "0 8px 22px rgba(8,28,78,0.06)",
                border: "1px solid rgba(15,23,42,0.06)",
              }}
            >
              <div style={{ fontSize: 17, fontWeight: 600, color: palette.lightSubtext }}>Avg Result</div>
              <div style={{ fontSize: 40, fontWeight: 800, color: palette.lightText, marginTop: 4 }}>
                {avgResult}%
              </div>
            </div>
          </div>

          <div
            style={{
              background: "#ffffff",
              borderRadius: 22,
              padding: "20px 22px",
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxShadow: "0 8px 22px rgba(8,28,78,0.06)",
              border: "1px solid rgba(15,23,42,0.06)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 22, fontWeight: 800, color: palette.lightText }}>
                Attendance this week
              </span>
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 700,
                  color: palette.lightBadgeText,
                  background: palette.lightBadgeBg,
                  padding: "6px 14px",
                  borderRadius: 999,
                }}
              >
                +12% vs last month
              </span>
            </div>

            <div
              style={{
                display: "flex",
                alignItems: "flex-end",
                justifyContent: "space-between",
                gap: 14,
                height: 290,
                paddingTop: 14,
              }}
            >
              {bars.map((bar, idx) => {
                const isPeak = idx === 3;
                const h = (bar.val / 100) * 245 * chartProgress;
                return (
                  <div
                    key={bar.day}
                    style={{
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        width: "100%",
                        height: Math.max(12, h),
                        borderRadius: "12px 12px 7px 7px",
                        background: isPeak ? palette.chartBarPeak : palette.chartBarDefault,
                        boxShadow: isPeak ? "0 10px 24px rgba(59,130,246,0.38)" : "none",
                      }}
                    />
                    <span style={{ fontSize: 18, fontWeight: 600, color: palette.lightSubtext }}>
                      {bar.day}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* 3 Floating Popups — strictly above y = 1320px! */}
      <div style={{ position: "absolute", left: 56, top: 1135 }}>
        <PillPopup
          icon={<IconCalendarCheck size={24} color={palette.lightAccentText} />}
          iconBg={COLORS.iceBg}
          text="Attendance"
          startFrame={36}
          tiltDeg={-2.5}
        />
      </div>

      <div style={{ position: "absolute", left: 390, top: 1200 }}>
        <PillPopup
          icon={<IconRupee size={24} color={COLORS.teal} />}
          iconBg={COLORS.tealBg}
          text="Fees"
          startFrame={50}
          tiltDeg={2.2}
        />
      </div>

      <div style={{ position: "absolute", right: 56, top: 1135 }}>
        <PillPopup
          icon={<IconAward size={24} color={COLORS.blueDark} />}
          iconBg={COLORS.royalBg}
          text="Results"
          startFrame={64}
          tiltDeg={-1.8}
        />
      </div>
    </AbsoluteFill>
  );
};
