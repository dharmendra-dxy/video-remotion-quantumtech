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
  IconCheckCircle,
  IconClock,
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
import {
  IconBell,
  IconHeart,
  IconPhoneOff,
  IconSmartphone,
} from "../components/ReelIcons";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../design";
import { ThemeProvider, useTheme } from "../theme";

const S4_TRANSITION = 12;
// Synced to s4.mp3 (24.53s = 736f):
// Hook 0–162f | Problem 162–306f | AlertFlow 306–438f | Trust 438–567f | Identity 567–663f | CTA 663–768f
const S4_DURS = [174, 156, 144, 141, 108, 105] as const;
export const S4_TOTAL_FRAMES =
  S4_DURS.reduce((a, b) => a + b, 0) - 5 * S4_TRANSITION; // 768f = 25.60s

const S4Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const buzz = frame >= 36 && frame <= 78 ? Math.sin(frame * 1.4) * 4 : 0;

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="55%" />
      <LimeThread
        path="M -20 1560 C 180 1440, 260 1200, 210 980 C 160 760, 420 680, 680 720 C 900 755, 960 920, 1020 1080"
        startFrame={6}
        endFrame={48}
        strokeWidth={5.5}
        color={palette.heroThread}
      />

      <div style={{ position: "absolute", top: 116, left: 72, right: 72, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 22 }}>
        <TopBadge text="Absent → Parent ko message" dark startFrame={0} />
        <div
          style={{
            fontSize: 82,
            fontWeight: 800,
            lineHeight: 1.07,
            letterSpacing: "-0.035em",
            color: palette.heroText,
            opacity: interpolate(frame, [4, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          }}
        >
          Bachcha school
          <br />
          <span style={{ color: palette.heroAccentText, position: "relative", display: "inline-block" }}>
            pahuncha
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}>
              <WavyUnderline color={palette.heroUnderline} startFrame={16} duration={18} strokeWidth={8} />
            </div>
          </span>{" "}
          ya nahi?
        </div>
      </div>

      {/* Hero Phone Mockup with Buzzing Notification (strictly above y=1260!) */}
      <div
        style={{
          position: "absolute",
          left: "50%",
          top: 500,
          marginLeft: -250,
          width: 500,
          height: 690,
          borderRadius: 56,
          background: "#1e293b",
          padding: 18,
          boxShadow: SHADOW.cardDark,
          translate: `${buzz}px 0px`,
          opacity: interpolate(frame, [8, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          scale: interpolate(frame, [8, 28], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" }),
        }}
      >
        <div
          style={{
            width: "100%",
            height: "100%",
            borderRadius: 42,
            background: "linear-gradient(180deg, #eff6ff 0%, #dbeafe 100%)",
            padding: "46px 26px 26px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 28,
            position: "relative",
          }}
        >
          {/* Notch */}
          <div style={{ position: "absolute", top: 14, width: 130, height: 22, borderRadius: 999, background: "#1e293b" }} />

          <div style={{ textAlign: "center", marginTop: 18 }}>
            <div style={{ fontSize: 64, fontWeight: 800, color: "#0f172a", letterSpacing: "-0.03em" }}>08:15</div>
            <div style={{ fontSize: 22, fontWeight: 600, color: "#475569" }}>Parent Phone · Live Alert</div>
          </div>

          {/* Notification Bubble */}
          <div
            style={{
              width: "100%",
              background: "#ffffff",
              borderRadius: 26,
              padding: 22,
              boxShadow: SHADOW.card,
              border: "2px solid #93c5fd",
              display: "flex",
              flexDirection: "column",
              gap: 12,
              opacity: interpolate(frame, [32, 42], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              scale: interpolate(frame, [32, 50], [0.7, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" }),
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <BrandLogo size={38} radius={10} />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: "#1d4ed8" }}>School Safety Alert</div>
                <div style={{ fontSize: 16, fontWeight: 500, color: "#64748b" }}>Just now</div>
              </div>
              <IconBell size={24} color="#dc3545" />
            </div>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#0f172a", lineHeight: 1.3 }}>
              Aarav Sharma aaj school mein absent mark hue hain. Kripya confirm karein.
            </div>
          </div>

          {/* Student chip */}
          <div style={{ display: "flex", alignItems: "center", gap: 14, background: "#ffffff", padding: "14px 20px", borderRadius: 999, boxShadow: SHADOW.pill }}>
            <Img src={staticFile("student-avatar-blue.jpg")} style={{ width: 48, height: 48, borderRadius: 999, objectFit: "cover" }} />
            <span style={{ fontSize: 22, fontWeight: 700, color: "#0f172a" }}>Class 8-A · Roll #14</span>
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 56, top: 1190 }}>
        <PillPopup icon={<IconHeart size={24} color={COLORS.red} />} iconBg={COLORS.redBg} text="Har parent ki chinta" startFrame={46} tiltDeg={-2.5} />
      </div>
      <div style={{ position: "absolute", right: 56, top: 1205 }}>
        <PillPopup icon={<IconBell size={24} color="#ffffff" />} iconBg="#1d4ed8" text="Instant alert" startFrame={72} tiltDeg={2.5} dark />
      </div>
    </AbsoluteFill>
  );
};

const S4Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const steps = [
    { time: "08:00 AM", title: "Bachcha school nahi aaya", sub: "Absent marked in class", bg: COLORS.amberBg, color: COLORS.amber, d: 10 },
    { time: "02:30 PM", title: "Chhutti ke time pata chala", sub: "6+ ghante ki deri!", bg: COLORS.redBg, color: COLORS.red, d: 44 },
    { time: "PROBLEM", title: "Der ho sakti hai", sub: "Parents panic & trust toot ta hai", bg: COLORS.redBg, color: COLORS.red, d: 78 },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="50%" />
      <LimeThread path="M -20 1580 C 200 1440, 440 1640, 740 1460 C 900 1370, 980 1280, 1080 1240" startFrame={8} endFrame={62} strokeWidth={5.5} color={palette.heroThread} />
      <div style={{ position: "absolute", top: 118, left: 72, right: 72, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 22 }}>
        <TopBadge text="Late Information Risk" dark startFrame={0} />
        <div style={{ fontSize: 78, fontWeight: 800, color: palette.heroText, lineHeight: 1.07, letterSpacing: "-0.035em" }}>
          Shaam ko pata chale,
          <br />
          toh{" "}
          <MarkerHighlight color="#ef4444" textColor="#ffffff" startFrame={16} duration={16} paddingX={20} radius={18}>
            der ho sakti
          </MarkerHighlight>{" "}
          hai.
        </div>
      </div>

      <div style={{ position: "absolute", left: 60, right: 60, top: 470, display: "flex", flexDirection: "column", gap: 28 }}>
        {steps.map((s) => (
          <div
            key={s.time}
            style={{
              background: "#ffffff",
              borderRadius: 28,
              padding: "30px 32px",
              boxShadow: SHADOW.card,
              display: "flex",
              alignItems: "center",
              gap: 24,
              opacity: interpolate(frame, [s.d, s.d + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              translate: `${interpolate(frame, [s.d, s.d + 20], [-48, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT })}px 0px`,
            }}
          >
            <div style={{ minWidth: 150, background: s.bg, color: s.color, padding: "14px 18px", borderRadius: 18, textAlign: "center", fontSize: 22, fontWeight: 800 }}>
              {s.time}
            </div>
            <div>
              <div style={{ fontSize: 36, fontWeight: 800, color: "#0f172a" }}>{s.title}</div>
              <div style={{ fontSize: 23, fontWeight: 600, color: "#475569", marginTop: 4 }}>{s.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const S4AlertFlow: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const sent = frame >= 56;

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="50%" />
      <LimeThread path="M -20 1580 C 180 1470, 420 1620, 680 1460 C 860 1350, 960 1400, 1040 1330" startFrame={6} endFrame={54} strokeWidth={5.5} color={palette.lightThread} dotEnd={{ x: 1040, y: 1330 }} />

      <div style={{ position: "absolute", top: 112, left: 72, right: 72, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18 }}>
        <TopBadge text="Instant Parent Alert" dark={false} startFrame={0} />
        <div style={{ fontSize: 76, fontWeight: 800, color: palette.lightText, lineHeight: 1.08, letterSpacing: "-0.035em" }}>
          Attendance ke saath{" "}
          <span style={{ color: palette.lightAccentText }}>parent alert.</span>
        </div>
      </div>

      {/* Step 1: School Marks Absent */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 410,
          background: "#ffffff",
          borderRadius: 30,
          padding: "28px 32px",
          boxShadow: SHADOW.card,
          border: "2px solid rgba(29,78,216,0.16)",
          display: "flex",
          alignItems: "center",
          gap: 22,
          opacity: interpolate(frame, [10, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <Img src={staticFile("student-avatar-blue.jpg")} style={{ width: 92, height: 92, borderRadius: 999, objectFit: "cover", border: "4px solid #bfdbfe" }} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 34, fontWeight: 800, color: "#0f172a" }}>Rohan Verma</div>
          <div style={{ fontSize: 22, fontWeight: 600, color: "#475569" }}>Class 6-B · 08:10 AM</div>
        </div>
        <div style={{ background: COLORS.redBg, color: COLORS.red, fontSize: 24, fontWeight: 800, padding: "12px 22px", borderRadius: 999 }}>
          ABSENT
        </div>
      </div>

      {/* Flow Arrow Indicator */}
      <div style={{ position: "absolute", left: "50%", top: 580, marginLeft: -130, width: 260, textAlign: "center", opacity: interpolate(frame, [44, 58], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
        <div style={{ fontSize: 44, fontWeight: 800, color: palette.lightAccentText }}>↓</div>
        <div style={{ background: palette.lightBadgeBg, color: palette.lightBadgeText, fontSize: 21, fontWeight: 800, padding: "8px 18px", borderRadius: 999, display: "inline-block" }}>
          Auto Alert Triggered
        </div>
      </div>

      {/* Step 2: Parent Phone Receives Message */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 720,
          background: "#1e3a8a",
          borderRadius: 34,
          padding: "32px 34px",
          boxShadow: SHADOW.card,
          display: "flex",
          flexDirection: "column",
          gap: 18,
          opacity: interpolate(frame, [48, 60], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          scale: interpolate(frame, [48, 68], [0.8, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" }),
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 52, height: 52, borderRadius: 16, background: "#3b82f6", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <IconSmartphone size={28} color="#ffffff" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 26, fontWeight: 800, color: "#ffffff" }}>Parent Message Delivered</div>
            <div style={{ fontSize: 19, fontWeight: 500, color: "#bfdbfe" }}>SMS / WhatsApp · 08:11 AM</div>
          </div>
          <span style={{ background: sent ? "#38bdf8" : "#93c5fd", color: "#0f172a", fontSize: 20, fontWeight: 800, padding: "8px 16px", borderRadius: 999 }}>
            SENT ✓
          </span>
        </div>
        <div style={{ background: "#ffffff", borderRadius: 22, padding: "22px 26px", fontSize: 26, fontWeight: 700, color: "#0f172a", lineHeight: 1.35 }}>
          “Namaste! Aapka bachcha Rohan Verma aaj school mein absent hai. Agar chhutti nahi li hai, toh kripya school office se sampark karein.”
        </div>
      </div>

      <div style={{ position: "absolute", right: 64, top: 1140 }}>
        <PillPopup icon={<IconClock size={24} color="#1d4ed8" />} iconBg={COLORS.royalBg} text="Within 1 minute" startFrame={82} tiltDeg={-2} />
      </div>
    </AbsoluteFill>
  );
};

const S4Trust: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="48%" />
      <LimeThread path="M -20 1560 C 200 1440, 440 1600, 740 1440 C 900 1350, 980 1380, 1080 1340" startFrame={6} endFrame={46} strokeWidth={5.5} color={palette.lightThread} />

      <div style={{ position: "absolute", top: 118, left: 72, right: 72, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 20 }}>
        <TopBadge text="Trust Builds Reputation" dark={false} startFrame={0} />
        <div style={{ fontSize: 80, fontWeight: 800, color: palette.lightText, lineHeight: 1.07, letterSpacing: "-0.035em" }}>
          Phone calls{" "}
          <span style={{ color: palette.lightAccentText }}>kam,</span>
          <br />
          parents ka{" "}
          <span style={{ color: palette.lightAccentText }}>bharosa zyada.</span>
        </div>
      </div>

      <div style={{ position: "absolute", left: 60, right: 60, top: 490, display: "flex", flexDirection: "column", gap: 26 }}>
        {[
          { icon: IconPhoneOff, title: "Kam manual phone calls", sub: "Office staff ka daily stress khatam", d: 10 },
          { icon: IconCheckCircle, title: "Instant transparency", sub: "Parents stay informed on time", d: 36 },
          { icon: IconShieldCheck, title: "Stronger school identity", sub: "Modern, caring & reliable school", d: 62, highlight: true },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              style={{
                background: item.highlight ? palette.heroHighlightBg : "#ffffff",
                color: item.highlight ? "#ffffff" : "#0f172a",
                borderRadius: 28,
                padding: "32px 34px",
                boxShadow: SHADOW.card,
                display: "flex",
                alignItems: "center",
                gap: 24,
                opacity: interpolate(frame, [item.d, item.d + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                scale: interpolate(frame, [item.d, item.d + 20], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" }),
              }}
            >
              <div style={{ width: 76, height: 76, borderRadius: 22, background: item.highlight ? "rgba(255,255,255,0.22)" : COLORS.iceBg, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon size={36} color={item.highlight ? "#ffffff" : palette.lightAccentText} />
              </div>
              <div>
                <div style={{ fontSize: 38, fontWeight: 800 }}>{item.title}</div>
                <div style={{ fontSize: 23, fontWeight: 600, opacity: 0.82 }}>{item.sub}</div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const S4Identity: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="50%" />
      <div style={{ position: "absolute", top: 200, left: 72, right: 72, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 30 }}>
        <div style={{ width: 120, height: 120, borderRadius: 36, background: "#1e3a8a", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: SHADOW.card }}>
          <IconHeart size={60} color="#60a5fa" />
        </div>
        <div style={{ fontSize: 80, fontWeight: 800, color: palette.heroText, lineHeight: 1.09, opacity: interpolate(frame, [6, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          Yahi bharosa aapke school ki{" "}
          <span style={{ color: palette.heroAccentText }}>pehchaan</span> banta hai.
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const ReelS4Alert: React.FC = () => (
  <ThemeProvider variant="iceCobalt">
    <AbsoluteFill>
      {/* Primary Voiceover s4.mp3 (24.53s = 736 frames) */}
      <Audio
        name="Voiceover (s4.mp3)"
        src={staticFile("audio/reels/s4.mp3")}
        durationInFrames={736}
        volume={1}
      />
      <Audio
        name="Background music"
        src={staticFile("audio/bg-music.wav")}
        durationInFrames={S4_TOTAL_FRAMES}
        volume={(f) => interpolate(f, [0, 24, S4_TOTAL_FRAMES - 48, S4_TOTAL_FRAMES], [0, 0.07, 0.07, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
      />
      {/* Transitions synced to cut frames */}
      <Audio name="S1->S2 whoosh" src={staticFile("audio/whoosh.wav")} from={162} durationInFrames={22} volume={0.22} />
      <Audio name="S2->S3 whip" src={staticFile("audio/whip.wav")} from={306} durationInFrames={18} volume={0.18} />
      <Audio name="S3->S4 whoosh" src={staticFile("audio/whoosh.wav")} from={438} durationInFrames={22} volume={0.24} />
      <Audio name="S4->S5 whoosh" src={staticFile("audio/whoosh.wav")} from={567} durationInFrames={22} volume={0.22} />
      <Audio name="S5->S6 whoosh" src={staticFile("audio/whoosh.wav")} from={663} durationInFrames={22} volume={0.24} />
      {/* Action SFX */}
      <Audio name="Phone buzz ping" src={staticFile("audio/ping.wav")} from={36} durationInFrames={20} volume={0.18} />
      <Audio name="Alert sent ding" src={staticFile("audio/ding.wav")} from={362} durationInFrames={34} volume={0.24} />
      <Audio name="Trust punch" src={staticFile("audio/oe-button-thunk.wav")} from={500} durationInFrames={18} volume={0.22} />
      <Audio name="CTA pop" src={staticFile("audio/oe-button-thunk.wav")} from={679} durationInFrames={18} volume={0.24} />
      <Audio name="Comment typing" src={staticFile("audio/fd-keyboard-clatter.wav")} from={691} durationInFrames={26} volume={0.14} />
      <Audio name="CTA click" src={staticFile("audio/click.wav")} from={721} durationInFrames={16} volume={0.26} />
      <Audio name="CTA chime" src={staticFile("audio/ding.wav")} from={727} durationInFrames={34} volume={0.20} />

      <TransitionSeries>
        <TransitionSeries.Sequence name="S4.1 Hook" durationInFrames={S4_DURS[0]}>
          <S4Hook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: S4_TRANSITION })} />
        <TransitionSeries.Sequence name="S4.2 Problem" durationInFrames={S4_DURS[1]}>
          <S4Problem />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: S4_TRANSITION })} />
        <TransitionSeries.Sequence name="S4.3 Alert Flow" durationInFrames={S4_DURS[2]}>
          <S4AlertFlow />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: S4_TRANSITION })} />
        <TransitionSeries.Sequence name="S4.4 Trust Impact" durationInFrames={S4_DURS[3]}>
          <S4Trust />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: S4_TRANSITION })} />
        <TransitionSeries.Sequence name="S4.5 Identity" durationInFrames={S4_DURS[4]}>
          <S4Identity />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: S4_TRANSITION })} />
        <TransitionSeries.Sequence name="S4.6 CTA" durationInFrames={S4_DURS[5]}>
          <ReelCTAScene
            headlineTop="Absent alert"
            highlightWord="demo chahiye"
            headlineEnd="aapko?"
            subtext="Absent → Parent ko message"
            actionVerb="Comment"
            keyword="ALERT"
            footerLine="Hum aapse contact karenge!"
            ctaPopFrame={16}
            typeStartFrame={28}
            typeEndFrame={54}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  </ThemeProvider>
);
