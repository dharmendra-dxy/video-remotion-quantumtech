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
  IconCheck,
  IconCheckCircle,
  IconRupee,
  IconSend,
  IconZap,
} from "../components/Icons";
import { LimeThread } from "../components/LimeThread";
import {
  MarkerHighlight,
  PillPopup,
  TopBadge,
  WavyUnderline,
} from "../components/Popups";
import { ReelCTAScene } from "../components/ReelCTAScene";
import { IconBell, IconPhoneOff } from "../components/ReelIcons";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../design";
import { ThemeProvider, useTheme } from "../theme";

const S5_TRANSITION = 12;
// Synced to s5.mp3 (26.67s = 800f):
// Hook 0–102f | Problem 102–348f | DueList 348–540f | Benefits 540–618f | Stats 618–720f | CTA 720–834f
const S5_DURS = [114, 258, 204, 90, 114, 114] as const;
export const S5_TOTAL_FRAMES =
  S5_DURS.reduce((a, b) => a + b, 0) - 5 * S5_TRANSITION; // 834f = 27.80s

const S5Hook: React.FC = () => {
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

      {/* Real 3D Calm Office Accountant visual in framed card for Blue-500 theme */}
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
          src={staticFile("s5-fees-office.jpg")}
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
        <TopBadge text="Due list · Auto reminder" dark startFrame={0} />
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
          Fees maangne mein
          <br />
          <span style={{ color: palette.heroAccentText, position: "relative", display: "inline-block" }}>
            jhijhak
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}>
              <WavyUnderline color={palette.heroUnderline} startFrame={16} duration={18} strokeWidth={8} />
            </div>
          </span>{" "}
          hoti hai?
        </div>
      </div>

      <div style={{ position: "absolute", left: 56, top: 760 }}>
        <PillPopup icon={<IconPhoneOff size={24} color={COLORS.red} />} iconBg={COLORS.redBg} text="No awkward calls" startFrame={34} tiltDeg={-3} />
      </div>
      <div style={{ position: "absolute", right: 60, top: 885 }}>
        <PillPopup icon={<IconBell size={24} color="#ffffff" />} iconBg="#3b82f6" text="Auto reminder" startFrame={62} tiltDeg={2.8} dark />
      </div>
    </AbsoluteFill>
  );
};

const S5Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const items = [
    { label: "Kiska kitna baaki?", sub: "Register dhoondhna roz ka kaam", d: 18, bg: COLORS.amberBg, color: COLORS.amber },
    { label: "Ek-ek ko phone call", sub: "Office ka poora din waste", d: 88, bg: COLORS.redBg, color: COLORS.red },
    { label: "Awkward conversation", sub: "Bhool-chook aur jhijhak", d: 158, bg: COLORS.royalBg, color: COLORS.blue },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="50%" />
      <LimeThread path="M -20 1600 C 200 1440, 440 1660, 740 1480 C 900 1370, 980 1280, 1080 1220" startFrame={8} endFrame={62} strokeWidth={5.5} color={palette.heroThread} />
      <div style={{ position: "absolute", top: 118, left: 72, right: 72, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 22 }}>
        <TopBadge text="Office Bottleneck" dark startFrame={0} />
        <div style={{ fontSize: 78, fontWeight: 800, color: palette.heroText, lineHeight: 1.07, letterSpacing: "-0.035em" }}>
          Poora din sirf{" "}
          <MarkerHighlight color={palette.heroHighlightBg} textColor={palette.heroHighlightText} startFrame={16} duration={16} paddingX={20} radius={18}>
            follow-up
          </MarkerHighlight>{" "}
          mein!
        </div>
      </div>

      <div style={{ position: "absolute", left: 60, right: 60, top: 470, display: "flex", flexDirection: "column", gap: 26 }}>
        {items.map((item) => (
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
              opacity: interpolate(frame, [item.d, item.d + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              translate: `${interpolate(frame, [item.d, item.d + 20], [-50, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT })}px 0px`,
            }}
          >
            <div style={{ width: 76, height: 76, borderRadius: 22, background: item.bg, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <IconRupee size={36} color={item.color} />
            </div>
            <div>
              <div style={{ fontSize: 38, fontWeight: 800, color: "#0f172a" }}>{item.label}</div>
              <div style={{ fontSize: 23, fontWeight: 600, color: "#475569", marginTop: 4 }}>{item.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const S5DueListDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const sent = frame >= 122;
  const students = [
    { name: "Aarav Mehta", cls: "Class 7-A", amt: "₹4,500", d: 20 },
    { name: "Priya Singh", cls: "Class 9-B", amt: "₹6,200", d: 38 },
    { name: "Kabir Verma", cls: "Class 5-A", amt: "₹3,800", d: 56 },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="50%" />
      <LimeThread path="M -20 1580 C 180 1470, 420 1620, 680 1460 C 860 1350, 960 1400, 1040 1330" startFrame={6} endFrame={54} strokeWidth={5.5} color={palette.lightThread} dotEnd={{ x: 1040, y: 1330 }} />

      <div style={{ position: "absolute", top: 112, left: 72, right: 72, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18 }}>
        <TopBadge text="1-Click Pending List" dark={false} startFrame={0} />
        <div style={{ fontSize: 76, fontWeight: 800, color: palette.lightText, lineHeight: 1.08, letterSpacing: "-0.035em" }}>
          Due list{" "}
          <MarkerHighlight color={palette.lightHighlightBg} textColor={palette.lightHighlightText} startFrame={12} duration={16} paddingX={18} radius={18}>
            ek click
          </MarkerHighlight>{" "}
          par,
          <br />
          reminder auto send.
        </div>
      </div>

      {/* Pending Fees UI Card */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 430,
          background: "#ffffff",
          borderRadius: 34,
          padding: 34,
          boxShadow: SHADOW.card,
          border: `2px solid ${sent ? "#3b82f6" : "rgba(15,23,42,0.08)"}`,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <BrandLogo size={42} radius={10} />
            <span style={{ fontSize: 28, fontWeight: 800, color: "#0f172a" }}>Pending Fees · Q3</span>
          </div>
          <span style={{ background: sent ? "#dbeafe" : COLORS.amberBg, color: sent ? "#1d4ed8" : COLORS.amber, fontSize: 19, fontWeight: 800, padding: "8px 16px", borderRadius: 999 }}>
            {sent ? "3 Reminders Sent" : "3 Pending"}
          </span>
        </div>

        {students.map((s) => (
          <div
            key={s.name}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: "#f8fbff",
              borderRadius: 20,
              padding: "20px 24px",
              border: "1.5px solid rgba(15,23,42,0.06)",
              opacity: interpolate(frame, [s.d, s.d + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              translate: `${interpolate(frame, [s.d, s.d + 16], [-24, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT })}px 0px`,
            }}
          >
            <div>
              <div style={{ fontSize: 28, fontWeight: 800, color: "#0f172a" }}>{s.name}</div>
              <div style={{ fontSize: 20, fontWeight: 500, color: "#64748b" }}>{s.cls}</div>
            </div>
            <div style={{ fontSize: 30, fontWeight: 800, color: "#1e3a8a" }}>{s.amt}</div>
            <div
              style={{
                background: sent ? "#dbeafe" : COLORS.redBg,
                color: sent ? "#1d4ed8" : COLORS.red,
                padding: "8px 18px",
                borderRadius: 999,
                fontSize: 20,
                fontWeight: 800,
              }}
            >
              {sent ? "Sent ✓" : "Due"}
            </div>
          </div>
        ))}

        {/* Action Button */}
        <div
          style={{
            marginTop: 8,
            background: sent ? "#1e3a8a" : "#3b82f6",
            color: "#ffffff",
            borderRadius: 999,
            padding: "22px 32px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            fontSize: 30,
            fontWeight: 800,
            boxShadow: SHADOW.card,
            scale:
              frame >= 110 && frame <= 122
                ? interpolate(frame, [110, 116, 122], [1, 0.94, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
                : 1,
          }}
        >
          {sent ? <IconCheck size={30} color="#7dd3fc" /> : <IconSend size={26} color="#ffffff" />}
          {sent ? "All Reminders Sent to Parents!" : "Send Auto Reminder to All"}
        </div>
      </div>

      <div style={{ position: "absolute", right: 60, top: 1140 }}>
        <PillPopup icon={<IconZap size={24} color="#0f172a" />} iconBg="#38bdf8" text="1-click action" startFrame={140} tiltDeg={-2} dark />
      </div>
    </AbsoluteFill>
  );
};

const S5Benefits: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="50%" />
      <div style={{ position: "absolute", top: 124, left: 72, right: 72, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 20 }}>
        <TopBadge text="Peaceful Fee Office" dark startFrame={0} />
        <div style={{ fontSize: 80, fontWeight: 800, color: "#ffffff", lineHeight: 1.07 }}>
          Staff ka dhyan{" "}
          <span style={{ color: "#dbeafe" }}>zaroori kaam</span> par.
        </div>
      </div>

      <div style={{ position: "absolute", left: 60, right: 60, top: 490, display: "flex", flexDirection: "column", gap: 26 }}>
        {[
          { title: "Na bhool-chook", sub: "Automatic due tracking", d: 8 },
          { title: "Na awkward phone call", sub: "Polite message straight to parents", d: 28 },
          { title: "Faster fee collection", sub: "Clear records & reminders", d: 48, hi: true },
        ].map((c) => (
          <div
            key={c.title}
            style={{
              background: c.hi ? "#0f172a" : "#ffffff",
              color: c.hi ? "#ffffff" : "#0f172a",
              borderRadius: 28,
              padding: "30px 34px",
              boxShadow: SHADOW.card,
              display: "flex",
              alignItems: "center",
              gap: 22,
              opacity: interpolate(frame, [c.d, c.d + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              scale: interpolate(frame, [c.d, c.d + 20], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" }),
            }}
          >
            <div style={{ width: 68, height: 68, borderRadius: 20, background: c.hi ? "#3b82f6" : COLORS.iceBg, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <IconCheckCircle size={34} color={c.hi ? "#ffffff" : palette.lightAccentText} />
            </div>
            <div>
              <div style={{ fontSize: 40, fontWeight: 800 }}>{c.title}</div>
              <div style={{ fontSize: 23, fontWeight: 600, opacity: 0.8 }}>{c.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const S5Stats: React.FC = () => {
  const frame = useCurrentFrame();
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="48%" />
      <div style={{ position: "absolute", top: 180, left: 72, right: 72, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 36 }}>
        <TopBadge text="Real Office Impact" dark={false} startFrame={0} />
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28, width: "100%", marginTop: 24 }}>
          {[
            { num: "80%", label: "Time Saved", sub: "No manual calling" },
            { num: "+35%", label: "On-time Fees", sub: "Gentle reminders" },
          ].map((s) => (
            <div
              key={s.label}
              style={{
                background: "#ffffff",
                borderRadius: 34,
                padding: "46px 26px",
                boxShadow: SHADOW.card,
                opacity: interpolate(frame, [10, 26], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                scale: interpolate(frame, [10, 30], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" }),
              }}
            >
              <div style={{ fontSize: 84, fontWeight: 800, color: "#2563eb" }}>{s.num}</div>
              <div style={{ fontSize: 32, fontWeight: 800, color: "#0f172a", marginTop: 8 }}>{s.label}</div>
              <div style={{ fontSize: 22, fontWeight: 600, color: "#475569", marginTop: 4 }}>{s.sub}</div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const ReelS5Fees: React.FC = () => (
  <ThemeProvider variant="blue500">
    <AbsoluteFill>
      {/* Primary Voiceover s5.mp3 (26.67s = 800 frames) */}
      <Audio
        name="Voiceover (s5.mp3)"
        src={staticFile("audio/reels/s5.mp3")}
        durationInFrames={800}
        volume={1}
      />
      <Audio
        name="Background music"
        src={staticFile("audio/bg-music.wav")}
        durationInFrames={S5_TOTAL_FRAMES}
        volume={(f) => interpolate(f, [0, 24, S5_TOTAL_FRAMES - 48, S5_TOTAL_FRAMES], [0, 0.07, 0.07, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
      />
      {/* Transitions synced to cut frames */}
      <Audio name="S1->S2 whoosh" src={staticFile("audio/whoosh.wav")} from={102} durationInFrames={22} volume={0.22} />
      <Audio name="S2->S3 whip" src={staticFile("audio/whip.wav")} from={348} durationInFrames={18} volume={0.18} />
      <Audio name="S3->S4 whoosh" src={staticFile("audio/whoosh.wav")} from={540} durationInFrames={22} volume={0.24} />
      <Audio name="S4->S5 whoosh" src={staticFile("audio/whoosh.wav")} from={618} durationInFrames={22} volume={0.22} />
      <Audio name="S5->S6 whoosh" src={staticFile("audio/whoosh.wav")} from={720} durationInFrames={22} volume={0.24} />
      {/* Action SFX */}
      <Audio name="No awkward calls ping" src={staticFile("audio/ping.wav")} from={34} durationInFrames={18} volume={0.16} />
      <Audio name="Send reminder click" src={staticFile("audio/click.wav")} from={464} durationInFrames={16} volume={0.28} />
      <Audio name="All sent ding" src={staticFile("audio/ding.wav")} from={470} durationInFrames={34} volume={0.24} />
      <Audio name="CTA pop" src={staticFile("audio/oe-button-thunk.wav")} from={740} durationInFrames={18} volume={0.24} />
      <Audio name="DM typing" src={staticFile("audio/fd-keyboard-clatter.wav")} from={754} durationInFrames={26} volume={0.14} />
      <Audio name="CTA click" src={staticFile("audio/click.wav")} from={784} durationInFrames={16} volume={0.26} />
      <Audio name="CTA chime" src={staticFile("audio/ding.wav")} from={790} durationInFrames={34} volume={0.20} />

      <TransitionSeries>
        <TransitionSeries.Sequence name="S5.1 Hook" durationInFrames={S5_DURS[0]}>
          <S5Hook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: S5_TRANSITION })} />
        <TransitionSeries.Sequence name="S5.2 Problem" durationInFrames={S5_DURS[1]}>
          <S5Problem />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: S5_TRANSITION })} />
        <TransitionSeries.Sequence name="S5.3 Due List Demo" durationInFrames={S5_DURS[2]}>
          <S5DueListDemo />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: S5_TRANSITION })} />
        <TransitionSeries.Sequence name="S5.4 Benefits" durationInFrames={S5_DURS[3]}>
          <S5Benefits />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: S5_TRANSITION })} />
        <TransitionSeries.Sequence name="S5.5 Stats" durationInFrames={S5_DURS[4]}>
          <S5Stats />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: S5_TRANSITION })} />
        <TransitionSeries.Sequence name="S5.6 CTA" durationInFrames={S5_DURS[5]}>
          <ReelCTAScene
            headlineTop="Fee reminders"
            highlightWord="demo dekhna"
            headlineEnd="hai?"
            subtext="Due list · Auto reminder"
            actionVerb="DM"
            keyword="FEES"
            footerLine="Hum aapse contact karenge!"
            ctaPopFrame={20}
            typeStartFrame={34}
            typeEndFrame={60}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  </ThemeProvider>
);
