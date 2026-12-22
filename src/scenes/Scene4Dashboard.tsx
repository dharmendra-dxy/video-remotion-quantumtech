import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../components/Backdrop";
import {
  BrandMark,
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

export const Scene4Dashboard: React.FC = () => {
  const frame = useCurrentFrame();

  const presentCount = Math.round(
    interpolate(frame, [28, 70], [0, 482], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_OUT,
    })
  );

  const feePercent = Math.round(
    interpolate(frame, [34, 78], [0, 94], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_OUT,
    })
  );

  const avgResult = Math.round(
    interpolate(frame, [40, 82], [0, 91], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: EASE_OUT,
    })
  );

  const chartProgress = interpolate(frame, [32, 92], [0, 1], {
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
      <Backdrop
        theme="light"
        glowX="55%"
        glowY="58%"
        glowColor="rgba(150, 242, 61, 0.34)"
        glowIntensity={1.2}
      />

      {/* Signature flowing lime-green thread guiding into dashboard */}
      <LimeThread
        path="M -20 1640 C 180 1560, 420 1690, 680 1530 C 860 1420, 950 1390, 1020 1400"
        startFrame={6}
        endFrame={48}
        strokeWidth={6}
        color="#23a529"
        dotEnd={{ x: 1020, y: 1400 }}
      />

      {/* Headline */}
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
        <TopBadge text="The Solution · One Dashboard" dark={false} startFrame={0} />

        <div
          style={{
            fontSize: 84,
            fontWeight: 800,
            lineHeight: 1.06,
            letterSpacing: "-0.035em",
            color: COLORS.lightText,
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
          <span style={{ color: COLORS.green, position: "relative", display: "inline-block" }}>
            ek jagah.
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -10 }}>
              <WavyUnderline color={COLORS.green} startFrame={18} duration={18} strokeWidth={8} />
            </div>
          </span>
        </div>

        <div
          style={{
            fontSize: 34,
            fontWeight: 500,
            color: COLORS.lightSubtext,
            lineHeight: 1.32,
            opacity: interpolate(frame, [16, 32], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Hamara school management system — Attendance, Fees & Results live.
        </div>
      </div>

      {/* Elevated School Dashboard Mockup (signature Truetym f_18s.png style!) */}
      <div
        style={{
          position: "absolute",
          left: 56,
          right: 56,
          top: 520,
          height: 850,
          borderRadius: 34,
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
          translate: `0px ${interpolate(frame, [10, 32], [60, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_OUT,
          })}px`,
        }}
      >
        {/* Dark Forest Sidebar */}
        <div
          style={{
            width: 245,
            background: COLORS.greenDark,
            padding: "32px 18px",
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, paddingLeft: 10, marginBottom: 22 }}>
            <BrandMark size={34} dark />
            <span style={{ fontSize: 28, fontWeight: 800, color: "#ffffff", letterSpacing: "-0.02em" }}>
              school<span style={{ color: COLORS.lime }}>OS</span>
            </span>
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
                  padding: "16px 16px",
                  borderRadius: 16,
                  background: item.active ? COLORS.lime : "transparent",
                  color: item.active ? COLORS.darkBgDeep : "rgba(255,255,255,0.78)",
                  fontSize: 22,
                  fontWeight: item.active ? 800 : 600,
                }}
              >
                <Icon size={22} color={item.active ? COLORS.darkBgDeep : "rgba(255,255,255,0.72)"} />
                {item.label}
              </div>
            );
          })}
        </div>

        {/* Main Dashboard Body */}
        <div
          style={{
            flex: 1,
            padding: "34px 30px",
            background: "#f8fbf7",
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          {/* Greeting */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 32, fontWeight: 800, color: COLORS.lightText }}>
                Good morning, Principal
              </div>
              <div style={{ fontSize: 20, fontWeight: 500, color: COLORS.lightSubtext }}>
                Live school snapshot • Updated just now
              </div>
            </div>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 999,
                background: COLORS.greenBg,
                border: `2px solid ${COLORS.lime}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <IconCheckCircle size={26} color={COLORS.green} />
            </div>
          </div>

          {/* 3 Live KPI Cards */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16 }}>
            <div
              style={{
                background: "#ffffff",
                borderRadius: 20,
                padding: "20px 18px",
                boxShadow: "0 8px 24px rgba(10,35,18,0.06)",
                border: "1px solid rgba(16,47,27,0.06)",
              }}
            >
              <div style={{ fontSize: 18, fontWeight: 600, color: COLORS.lightSubtext }}>Present</div>
              <div style={{ fontSize: 44, fontWeight: 800, color: COLORS.green, marginTop: 6 }}>
                {presentCount}
              </div>
            </div>

            <div
              style={{
                background: "#ffffff",
                borderRadius: 20,
                padding: "20px 18px",
                boxShadow: "0 8px 24px rgba(10,35,18,0.06)",
                border: "1px solid rgba(16,47,27,0.06)",
              }}
            >
              <div style={{ fontSize: 18, fontWeight: 600, color: COLORS.lightSubtext }}>Fees Paid</div>
              <div style={{ fontSize: 44, fontWeight: 800, color: COLORS.blue, marginTop: 6 }}>
                {feePercent}%
              </div>
            </div>

            <div
              style={{
                background: "#ffffff",
                borderRadius: 20,
                padding: "20px 18px",
                boxShadow: "0 8px 24px rgba(10,35,18,0.06)",
                border: "1px solid rgba(16,47,27,0.06)",
              }}
            >
              <div style={{ fontSize: 18, fontWeight: 600, color: COLORS.lightSubtext }}>Avg Result</div>
              <div style={{ fontSize: 44, fontWeight: 800, color: COLORS.amber, marginTop: 6 }}>
                {avgResult}%
              </div>
            </div>
          </div>

          {/* Attendance Weekly Bar Chart (matching Truetym f_88s.png!) */}
          <div
            style={{
              background: "#ffffff",
              borderRadius: 24,
              padding: "24px 26px",
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              boxShadow: "0 8px 24px rgba(10,35,18,0.06)",
              border: "1px solid rgba(16,47,27,0.06)",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 24, fontWeight: 800, color: COLORS.lightText }}>
                Attendance this week
              </span>
              <span
                style={{
                  fontSize: 20,
                  fontWeight: 700,
                  color: COLORS.green,
                  background: COLORS.greenBg,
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
                gap: 16,
                height: 390,
                paddingTop: 24,
              }}
            >
              {bars.map((bar, idx) => {
                const isPeak = idx === 3;
                const h = (bar.val / 100) * 340 * chartProgress;
                return (
                  <div
                    key={bar.day}
                    style={{
                      flex: 1,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 12,
                    }}
                  >
                    <div
                      style={{
                        width: "100%",
                        height: Math.max(12, h),
                        borderRadius: "14px 14px 8px 8px",
                        background: isPeak ? COLORS.lime : COLORS.greenDark,
                        boxShadow: isPeak ? "0 10px 24px rgba(150,242,61,0.45)" : "none",
                      }}
                    />
                    <span style={{ fontSize: 19, fontWeight: 600, color: COLORS.lightSubtext }}>
                      {bar.day}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Floating Popups around dashboard */}
      <div style={{ position: "absolute", left: 60, top: 1410 }}>
        <PillPopup
          icon={<IconCalendarCheck size={26} color={COLORS.green} />}
          iconBg={COLORS.greenBg}
          text="Attendance"
          startFrame={50}
          tiltDeg={-2.5}
        />
      </div>

      <div style={{ position: "absolute", left: 375, top: 1475 }}>
        <PillPopup
          icon={<IconRupee size={26} color={COLORS.blue} />}
          iconBg={COLORS.blueBg}
          text="Fees"
          startFrame={64}
          tiltDeg={2.2}
        />
      </div>

      <div style={{ position: "absolute", right: 64, top: 1415 }}>
        <PillPopup
          icon={<IconAward size={26} color={COLORS.amber} />}
          iconBg={COLORS.amberBg}
          text="Results"
          startFrame={78}
          tiltDeg={-1.8}
        />
      </div>

      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 132,
          display: "flex",
          justifyContent: "center",
          opacity: interpolate(frame, [90, 108], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            background: COLORS.greenDark,
            color: "#ffffff",
            fontSize: 28,
            fontWeight: 700,
            padding: "16px 34px",
            borderRadius: 999,
            boxShadow: SHADOW.pill,
          }}
        >
          Sab kuch synced • <span style={{ color: COLORS.lime }}>Zero registers</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};
