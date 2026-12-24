import React from "react";
import { Audio } from "@remotion/media";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import {
  AbsoluteFill,
  Img,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Backdrop } from "../components/Backdrop";
import {
  BrandLogo,
  IconCalendarX,
  IconCheck,
  IconCheckCircle,
  IconShieldCheck,
} from "../components/Icons";
import { LimeThread } from "../components/LimeThread";
import {
  MarkerHighlight,
  PillPopup,
  TopBadge,
  WavyUnderline,
} from "../components/Popups";
import { ReelCTAScene } from "../components/ReelCTAScene";
import { IconScanFace, IconUserCheck, IconUserX } from "../components/ReelIcons";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW } from "../design";
import { ThemeProvider, useTheme } from "../theme";

const S3_TRANSITION = 12;
const S3_DURS = [156, 192, 230, 192, 112, 138] as const;
export const S3_TOTAL_FRAMES =
  S3_DURS.reduce((a, b) => a + b, 0) - 5 * S3_TRANSITION; // 960f = 32.0s

const S3Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="62%" />
      <LimeThread
        path="M -20 1560 C 180 1440, 260 1180, 210 960 C 160 760, 420 680, 680 720 C 900 755, 960 920, 1020 1080"
        startFrame={6}
        endFrame={48}
        strokeWidth={5.5}
        color={palette.heroThread}
      />

      {/* Framed 3D card for Blue-500 vibrant theme */}
      <div
        style={{
          position: "absolute",
          left: 72,
          right: 72,
          bottom: 84,
          height: 1100,
          borderRadius: 44,
          overflow: "hidden",
          boxShadow: SHADOW.cardDark,
          border: "3px solid rgba(255,255,255,0.45)",
          opacity: interpolate(frame, [4, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <Img
          src={staticFile("s3-face-scan.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center 24%",
            scale: interpolate(frame, [0, 150], [1.0, 1.06], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        />
      </div>

      <div style={{ position: "absolute", top: 116, left: 72, right: 72, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 22 }}>
        <TopBadge text="Face scan → Present · No proxy" dark startFrame={0} />
        <div
          style={{
            fontSize: 82,
            fontWeight: 800,
            lineHeight: 1.06,
            letterSpacing: "-0.035em",
            color: palette.heroText,
            opacity: interpolate(frame, [4, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          Card bhool gaya?
          <br />
          <span style={{ color: palette.heroAccentText, position: "relative", display: "inline-block" }}>
            Chehra
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}>
              <WavyUnderline color={palette.heroUnderline} startFrame={16} duration={18} strokeWidth={8} />
            </div>
          </span>{" "}
          toh saath hai.
        </div>
      </div>

      <div style={{ position: "absolute", left: 56, top: 690 }}>
        <PillPopup icon={<IconScanFace size={24} color={palette.lightAccentText} />} iconBg={COLORS.iceBg} text="Face Attendance" startFrame={32} tiltDeg={-3} />
      </div>
      <div style={{ position: "absolute", right: 60, top: 615 }}>
        <PillPopup icon={<IconCheckCircle size={24} color="#ffffff" />} iconBg="#3b82f6" text="No card needed" startFrame={62} tiltDeg={2.8} dark />
      </div>
    </AbsoluteFill>
  );
};

const S3NoProxy: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const items = [
    { label: "Na Register", sub: "No paper roll calls", icon: IconCalendarX, delay: 18 },
    { label: "Na Signature", sub: "No manual staff sign-in", icon: IconUserX, delay: 56 },
    { label: "Na Proxy Present", sub: "100% genuine verification", icon: IconShieldCheck, delay: 94 },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="50%" />
      <LimeThread path="M -20 1600 C 200 1440, 440 1660, 740 1480 C 900 1370, 980 1280, 1080 1220" startFrame={8} endFrame={62} strokeWidth={5.5} color={palette.heroThread} />
      <div style={{ position: "absolute", top: 118, left: 72, right: 72, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 22 }}>
        <TopBadge text="Zero Proxy · Zero Hassle" dark startFrame={0} />
        <div style={{ fontSize: 80, fontWeight: 800, color: palette.heroText, lineHeight: 1.07, letterSpacing: "-0.035em" }}>
          Purane jhanjhat ko
          <br />
          <MarkerHighlight color={palette.heroHighlightBg} textColor={palette.heroHighlightText} startFrame={16} duration={16} paddingX={20} radius={18}>
            hamesha bye.
          </MarkerHighlight>
        </div>
      </div>

      <div style={{ position: "absolute", left: 60, right: 60, top: 480, display: "flex", flexDirection: "column", gap: 26 }}>
        {items.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.label}
              style={{
                background: "#ffffff",
                borderRadius: 28,
                padding: "30px 32px",
                boxShadow: SHADOW.card,
                display: "flex",
                alignItems: "center",
                gap: 24,
                opacity: interpolate(frame, [item.delay, item.delay + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                translate: `${interpolate(frame, [item.delay, item.delay + 20], [-50, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT })}px 0px`,
              }}
            >
              <div style={{ width: 76, height: 76, borderRadius: 22, background: COLORS.redBg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon size={36} color={COLORS.red} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 42, fontWeight: 800, color: "#0f172a" }}>{item.label}</div>
                <div style={{ fontSize: 24, fontWeight: 600, color: "#475569" }}>{item.sub}</div>
              </div>
              <div style={{ background: COLORS.redBg, color: COLORS.red, fontSize: 24, fontWeight: 800, padding: "10px 18px", borderRadius: 999 }}>
                ✘
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const S3ScanDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const matched = frame >= 92;
  const laserY = interpolate((frame % 54), [0, 27, 54], [20, 290, 20], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="50%" />
      <LimeThread path="M -20 1580 C 180 1470, 420 1620, 680 1460 C 860 1350, 960 1400, 1040 1330" startFrame={6} endFrame={54} strokeWidth={5.5} color={palette.lightThread} dotEnd={{ x: 1040, y: 1330 }} />

      <div style={{ position: "absolute", top: 112, left: 72, right: 72, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18 }}>
        <TopBadge text="AI Face Recognition" dark={false} startFrame={0} />
        <div style={{ fontSize: 78, fontWeight: 800, color: palette.lightText, lineHeight: 1.07, letterSpacing: "-0.035em" }}>
          Camera ke saamne aao,{" "}
          <span style={{ color: palette.lightAccentText }}>turant mark.</span>
        </div>
      </div>

      {/* Scanner Frame Card */}
      <div
        style={{
          position: "absolute",
          left: 110,
          right: 110,
          top: 430,
          background: "#ffffff",
          borderRadius: 38,
          padding: 40,
          boxShadow: SHADOW.card,
          border: `3px solid ${matched ? "#3b82f6" : "rgba(59,130,246,0.22)"}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 30,
        }}
      >
        <div style={{ position: "relative", width: 320, height: 320, borderRadius: 36, overflow: "hidden", border: `5px solid ${matched ? "#3b82f6" : "#93c5fd"}` }}>
          <Img src={staticFile("student-avatar-blue.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          {/* Moving scan laser */}
          {!matched && (
            <div
              style={{
                position: "absolute",
                left: 0,
                right: 0,
                top: laserY,
                height: 6,
                background: "#38bdf8",
                boxShadow: "0 0 24px 8px rgba(56,189,248,0.65)",
              }}
            />
          )}
          {matched && (
            <div style={{ position: "absolute", right: 16, top: 16, width: 64, height: 64, borderRadius: 999, background: "#3b82f6", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: SHADOW.card }}>
              <IconCheck size={36} color="#ffffff" strokeWidth={3.2} />
            </div>
          )}
        </div>

        <div
          style={{
            width: "100%",
            background: matched ? "#eff6ff" : "#f8fafc",
            borderRadius: 22,
            padding: "20px 26px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            border: `2px solid ${matched ? "#3b82f6" : "rgba(15,23,42,0.06)"}`,
          }}
        >
          <div>
            <div style={{ fontSize: 30, fontWeight: 800, color: "#0f172a" }}>{matched ? "Aarav Sharma · Present ✓" : "Scanning face..."}</div>
            <div style={{ fontSize: 20, fontWeight: 600, color: "#475569" }}>{matched ? "Match 99.8% · Staff & Students" : "Hold still for 0.5 sec"}</div>
          </div>
          <div style={{ background: matched ? "#3b82f6" : "#dbeafe", color: matched ? "#ffffff" : "#1d4ed8", fontSize: 21, fontWeight: 800, padding: "10px 18px", borderRadius: 999 }}>
            {matched ? "VERIFIED" : "LIVE"}
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", right: 64, top: 1125 }}>
        <PillPopup icon={<IconUserCheck size={24} color="#0f172a" />} iconBg="#38bdf8" text="Zero proxy" startFrame={112} tiltDeg={-2} dark />
      </div>
    </AbsoluteFill>
  );
};

const S3OfficeSummary: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const stu = Math.round(interpolate(frame, [16, 68], [0, 496], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT }));
  const staff = Math.round(interpolate(frame, [20, 68], [0, 38], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT }));

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="48%" />
      <LimeThread path="M -20 1560 C 200 1440, 440 1600, 740 1440 C 900 1350, 980 1380, 1080 1340" startFrame={6} endFrame={46} strokeWidth={5.5} color={palette.lightThread} />

      <div style={{ position: "absolute", top: 112, left: 72, right: 72, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18 }}>
        <TopBadge text="Month-End Solved" dark={false} startFrame={0} />
        <div style={{ fontSize: 78, fontWeight: 800, color: palette.lightText, lineHeight: 1.07, letterSpacing: "-0.035em" }}>
          Record turant office mein,{" "}
          <span style={{ color: palette.lightAccentText }}>ginti khatam.</span>
        </div>
      </div>

      <div style={{ position: "absolute", left: 60, right: 60, top: 470, background: "#ffffff", borderRadius: 34, padding: 36, boxShadow: SHADOW.card, display: "flex", flexDirection: "column", gap: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <BrandLogo size={44} radius={12} />
          <span style={{ fontSize: 28, fontWeight: 800, color: "#0f172a" }}>Monthly Attendance Report</span>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }}>
          <div style={{ background: "#eff6ff", borderRadius: 24, padding: 26 }}>
            <div style={{ fontSize: 21, fontWeight: 600, color: "#475569" }}>Students Present</div>
            <div style={{ fontSize: 64, fontWeight: 800, color: "#2563eb" }}>{stu}</div>
          </div>
          <div style={{ background: "#f0f9ff", borderRadius: 24, padding: 26 }}>
            <div style={{ fontSize: 21, fontWeight: 600, color: "#475569" }}>Staff Present</div>
            <div style={{ fontSize: 64, fontWeight: 800, color: "#0284c7" }}>{staff}</div>
          </div>
        </div>
        <div style={{ background: "#1e3a8a", color: "#ffffff", borderRadius: 22, padding: "22px 26px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 26, fontWeight: 700 }}>Auto Month-End Export</span>
          <span style={{ fontSize: 24, fontWeight: 800, color: "#7dd3fc" }}>READY ✓</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const S3QuickRecap: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="50%" />
      <div style={{ position: "absolute", top: 150, left: 72, right: 72, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 28 }}>
        <TopBadge text="Fast · Secure · Modern" dark startFrame={0} />
        <div style={{ fontSize: 84, fontWeight: 800, color: "#ffffff", lineHeight: 1.08 }}>
          Student ya staff,
          <br />
          <span style={{ color: "#dbeafe" }}>ek second mein present.</span>
        </div>
        <div style={{ display: "flex", gap: 22, marginTop: 40, opacity: interpolate(frame, [16, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          {["Contactless", "No Proxy", "Auto Log"].map((t) => (
            <div key={t} style={{ background: "#0f172a", color: "#7dd3fc", fontSize: 28, fontWeight: 800, padding: "20px 30px", borderRadius: 999, boxShadow: SHADOW.cardDark }}>
              ✓ {t}
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const ReelS3Face: React.FC = () => (
  <ThemeProvider variant="blue500">
    <AbsoluteFill>
      <Audio
        name="Background music"
        src={staticFile("audio/bg-music.wav")}
        durationInFrames={S3_TOTAL_FRAMES}
        volume={(f) => interpolate(f, [0, 26, S3_TOTAL_FRAMES - 54, S3_TOTAL_FRAMES], [0, 0.14, 0.14, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
      />
      <Audio name="S1->S2 whoosh" src={staticFile("audio/whoosh.wav")} from={144} durationInFrames={24} volume={0.34} />
      <Audio name="S2->S3 whip" src={staticFile("audio/whip.wav")} from={324} durationInFrames={20} volume={0.28} />
      <Audio name="S3->S4 whoosh" src={staticFile("audio/whoosh.wav")} from={542} durationInFrames={24} volume={0.36} />
      <Audio name="S4->S5 whoosh" src={staticFile("audio/whoosh.wav")} from={722} durationInFrames={24} volume={0.32} />
      <Audio name="S5->S6 whoosh" src={staticFile("audio/whoosh.wav")} from={822} durationInFrames={24} volume={0.36} />
      <Audio name="Scan matched ding" src={staticFile("audio/ding.wav")} from={416} durationInFrames={36} volume={0.36} />
      <Audio name="No proxy ping" src={staticFile("audio/ping.wav")} from={436} durationInFrames={20} volume={0.26} />
      <Audio name="CTA pop" src={staticFile("audio/oe-button-thunk.wav")} from={846} durationInFrames={20} volume={0.42} />
      <Audio name="CTA click" src={staticFile("audio/click.wav")} from={900} durationInFrames={16} volume={0.42} />
      <Audio name="CTA chime" src={staticFile("audio/ding.wav")} from={906} durationInFrames={38} volume={0.30} />

      <TransitionSeries>
        <TransitionSeries.Sequence name="S3.1 Hook" durationInFrames={S3_DURS[0]}>
          <S3Hook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: S3_TRANSITION })} />
        <TransitionSeries.Sequence name="S3.2 No Proxy" durationInFrames={S3_DURS[1]}>
          <S3NoProxy />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: S3_TRANSITION })} />
        <TransitionSeries.Sequence name="S3.3 Face Scan Demo" durationInFrames={S3_DURS[2]}>
          <S3ScanDemo />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: S3_TRANSITION })} />
        <TransitionSeries.Sequence name="S3.4 Office Summary" durationInFrames={S3_DURS[3]}>
          <S3OfficeSummary />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: S3_TRANSITION })} />
        <TransitionSeries.Sequence name="S3.5 Quick Recap" durationInFrames={S3_DURS[4]}>
          <S3QuickRecap />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: S3_TRANSITION })} />
        <TransitionSeries.Sequence name="S3.6 CTA" durationInFrames={S3_DURS[5]}>
          <ReelCTAScene
            headlineTop="Apne school mein"
            highlightWord="Face Demo"
            headlineEnd="chahiye?"
            subtext="Face scan → Present · No proxy register"
            actionVerb="DM"
            keyword="FACE"
            footerLine="Hum aapse contact karenge!"
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  </ThemeProvider>
);
