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
  IconClock,
  IconLayers,
  IconUsers,
} from "../components/Icons";
import { LimeThread } from "../components/LimeThread";
import {
  MarkerHighlight,
  PillPopup,
  TopBadge,
  WavyUnderline,
} from "../components/Popups";
import { ReelCTAScene } from "../components/ReelCTAScene";
import { IconCreditCard, IconWifi } from "../components/ReelIcons";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../design";
import { ThemeProvider, useTheme } from "../theme";

const S2_TRANSITION = 12;
// Synced to s2.mp3 (25.39s = 762f):
// Hook 0–96f | Problem 96–306f | TapDemo 306–480f | Benefit 480–552f | Office 552–666f | CTA 666–792f
const S2_DURS = [108, 222, 186, 84, 126, 126] as const;
export const S2_TOTAL_FRAMES =
  S2_DURS.reduce((a, b) => a + b, 0) - 5 * S2_TRANSITION; // 792f = 26.40s

const S2Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="62%" />
      <LimeThread
        path="M -20 1560 C 160 1440, 240 1200, 190 980 C 140 760, 380 680, 620 710 C 860 740, 960 880, 1020 1040"
        startFrame={6}
        endFrame={48}
        strokeWidth={5.5}
        color={palette.heroThread}
        dotEnd={{ x: 1020, y: 1040 }}
      />

      {/* Animated Smart RFID Gate Terminal + Student ID Card (no external image needed!) */}
      <div
        style={{
          position: "absolute",
          left: 84,
          right: 84,
          top: 470,
          height: 610,
          borderRadius: 42,
          background: "#ffffff",
          boxShadow: SHADOW.card,
          border: "2px solid rgba(14,165,233,0.22)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 36,
          padding: 36,
          opacity: interpolate(frame, [4, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          scale: interpolate(frame, [4, 26], [0.88, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" }),
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 40, width: "100%" }}>
          {/* Student ID card sliding right to tap scanner */}
          <div
            style={{
              width: 340,
              height: 224,
              borderRadius: 26,
              background: "linear-gradient(135deg, #0f172a 0%, #0284c7 100%)",
              boxShadow: SHADOW.card,
              padding: 24,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              translate: `${interpolate(frame, [18, 56], [-48, 8], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT })}px 0px`,
              rotate: "-3deg",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <BrandLogo size={38} radius={10} />
              <IconWifi size={28} color="#7dd3fc" />
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <Img
                src={staticFile("student-avatar-blue.jpg")}
                style={{ width: 64, height: 64, borderRadius: 16, objectFit: "cover", border: "2px solid #7dd3fc" }}
              />
              <div>
                <div style={{ fontSize: 25, fontWeight: 800, color: "#ffffff" }}>Aarav Sharma</div>
                <div style={{ fontSize: 17, fontWeight: 600, color: "#bae6fd" }}>Class 8-A · RFID</div>
              </div>
            </div>
          </div>

          {/* Pulsing Scanner Terminal */}
          <div style={{ position: "relative", width: 200, height: 200, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {frame >= 54 && (
              <div
                style={{
                  position: "absolute",
                  inset: -12,
                  borderRadius: 48,
                  border: "5px solid #38bdf8",
                  scale: interpolate(frame, [54, 96], [0.85, 1.35], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                  opacity: interpolate(frame, [54, 96], [0.9, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                }}
              />
            )}
            <div
              style={{
                width: 186,
                height: 186,
                borderRadius: 36,
                background: frame >= 54 ? "#0284c7" : "#f0f9ff",
                border: "4px solid #38bdf8",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 8,
              }}
            >
              {frame >= 54 ? (
                <IconCheck size={68} color="#ffffff" strokeWidth={3.2} />
              ) : (
                <IconWifi size={60} color="#0284c7" />
              )}
              <span style={{ fontSize: 20, fontWeight: 800, color: frame >= 54 ? "#ffffff" : "#0284c7" }}>
                {frame >= 54 ? "PRESENT" : "SCAN"}
              </span>
            </div>
          </div>
        </div>

        <div
          style={{
            width: "100%",
            background: "#f0f9ff",
            borderRadius: 22,
            padding: "20px 26px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            border: "2px solid rgba(14,165,233,0.28)",
          }}
        >
          <span style={{ fontSize: 26, fontWeight: 800, color: "#0f172a" }}>School Gate #1 · Live RFID</span>
          <span style={{ fontSize: 22, fontWeight: 800, color: "#0284c7" }}>08:02 AM</span>
        </div>
      </div>

      <div style={{ position: "absolute", top: 116, left: 72, right: 72, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 22 }}>
        <TopBadge text="Card → Entry → Marked" dark startFrame={0} />
        <div
          style={{
            fontSize: 82,
            fontWeight: 800,
            lineHeight: 1.06,
            letterSpacing: "-0.035em",
            color: palette.heroText,
            opacity: interpolate(frame, [4, 18], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            translate: `0px ${interpolate(frame, [4, 20], [32, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT })}px`,
          }}
        >
          Bachcha gate se andar,
          <br />
          attendance{" "}
          <span style={{ color: palette.heroAccentText, position: "relative", display: "inline-block" }}>
            apne aap.
            <div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}>
              <WavyUnderline color={palette.heroUnderline} startFrame={18} duration={18} strokeWidth={8} />
            </div>
          </span>
        </div>
      </div>

      <div style={{ position: "absolute", left: 60, top: 1130 }}>
        <PillPopup icon={<IconCreditCard size={24} color={palette.lightAccentText} />} iconBg={COLORS.iceBg} text="Tap RFID card" startFrame={32} tiltDeg={-2.5} />
      </div>
      <div style={{ position: "absolute", right: 60, top: 1190 }}>
        <PillPopup icon={<IconCheckCircle size={24} color="#0284c7" />} iconBg={COLORS.tealBg} text="Auto marked ✓" startFrame={58} tiltDeg={2.5} dark />
      </div>
    </AbsoluteFill>
  );
};

const S2Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const items = [
    { label: "Roz subah roll call", sub: "Har class mein naam pukaarna", delay: 32, color: COLORS.red, bg: COLORS.redBg },
    { label: "Register bharna", sub: "Manual tick & total karna", delay: 84, color: COLORS.amber, bg: COLORS.amberBg },
    { label: "Padhai ka time waste", sub: "Roz 15+ minute sirf attendance", delay: 136, color: COLORS.blue, bg: COLORS.royalBg },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="50%" />
      <LimeThread path="M -20 1600 C 200 1440, 420 1650, 720 1480 C 900 1370, 980 1280, 1080 1240" startFrame={8} endFrame={62} strokeWidth={5.5} color={palette.heroThread} />

      <div style={{ position: "absolute", top: 118, left: 72, right: 72, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 22 }}>
        <TopBadge text="Class Time Lost" dark startFrame={0} />
        <div style={{ fontSize: 80, fontWeight: 800, color: palette.heroText, lineHeight: 1.07, letterSpacing: "-0.035em" }}>
          Ismein padhai ka
          <br />
          <MarkerHighlight color={palette.heroHighlightBg} textColor={palette.heroHighlightText} startFrame={16} duration={16} paddingX={20} radius={18}>
            kitna time
          </MarkerHighlight>{" "}
          jaata hai?
        </div>
      </div>

      <div style={{ position: "absolute", left: 60, right: 60, top: 470, display: "flex", flexDirection: "column", gap: 26 }}>
        {items.map((item) => (
          <div
            key={item.label}
            style={{
              background: "#ffffff",
              borderRadius: 28,
              padding: "32px 32px",
              boxShadow: SHADOW.card,
              display: "flex",
              alignItems: "center",
              gap: 24,
              opacity: interpolate(frame, [item.delay, item.delay + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              translate: `${interpolate(frame, [item.delay, item.delay + 20], [-50, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT })}px 0px`,
            }}
          >
            <div style={{ width: 76, height: 76, borderRadius: 22, background: item.bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <IconClock size={36} color={item.color} />
            </div>
            <div>
              <div style={{ fontSize: 40, fontWeight: 800, color: "#0f172a" }}>{item.label}</div>
              <div style={{ fontSize: 24, fontWeight: 600, color: "#475569", marginTop: 4 }}>{item.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const S2TapDemo: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const cardSlide = interpolate(frame, [16, 62], [-340, -10], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT });
  const tapped = frame >= 64;
  const ringPulse = interpolate(frame, [64, 100], [0.4, 1.9], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const ringOpacity = interpolate(frame, [64, 100], [0.9, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="50%" />
      <LimeThread path="M -20 1580 C 180 1470, 420 1620, 680 1460 C 860 1350, 960 1400, 1040 1330" startFrame={6} endFrame={54} strokeWidth={5.5} color={palette.lightThread} dotEnd={{ x: 1040, y: 1330 }} />

      <div style={{ position: "absolute", top: 112, left: 72, right: 72, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18 }}>
        <TopBadge text="Smart RFID Entry" dark={false} startFrame={0} />
        <div style={{ fontSize: 78, fontWeight: 800, color: palette.lightText, lineHeight: 1.07, letterSpacing: "-0.035em" }}>
          Card{" "}
          <MarkerHighlight color={palette.lightHighlightBg} textColor={palette.lightHighlightText} startFrame={12} duration={16} paddingX={18} radius={18}>
            tap
          </MarkerHighlight>{" "}
          kijiye,
          <br />
          system record ready.
        </div>
      </div>

      {/* Main Interactive Tap Card Stage (strictly above y=1260) */}
      <div
        style={{
          position: "absolute",
          left: 60,
          right: 60,
          top: 430,
          height: 620,
          background: "#ffffff",
          borderRadius: 36,
          boxShadow: SHADOW.card,
          border: `2px solid ${tapped ? palette.lightUnderline : "rgba(15,23,42,0.08)"}`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 36,
          padding: 36,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 36, position: "relative", width: "100%" }}>
          {/* Animated RFID Card */}
          <div
            style={{
              width: 310,
              height: 196,
              borderRadius: 24,
              background: `linear-gradient(135deg, ${palette.brandPillBg}, ${palette.lightAccentText})`,
              boxShadow: SHADOW.card,
              padding: 24,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              translate: `${cardSlide}px 0px`,
              rotate: "-4deg",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <BrandLogo size={38} radius={10} />
              <IconWifi size={28} color="#bae6fd" />
            </div>
            <div>
              <div style={{ fontSize: 28, fontWeight: 800, color: "#ffffff" }}>Aarav Sharma</div>
              <div style={{ fontSize: 18, fontWeight: 600, color: "#dbeafe" }}>Class 8-A · ID #2048</div>
            </div>
          </div>

          {/* Scanner Terminal */}
          <div style={{ position: "relative", width: 220, height: 220, display: "flex", alignItems: "center", justifyContent: "center" }}>
            {tapped && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: 999,
                  border: `6px solid ${palette.lightUnderline}`,
                  scale: ringPulse,
                  opacity: ringOpacity,
                }}
              />
            )}
            <div
              style={{
                width: 196,
                height: 196,
                borderRadius: 36,
                background: tapped ? palette.lightAccentText : "#f0f9ff",
                border: `4px solid ${palette.lightUnderline}`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
              }}
            >
              {tapped ? (
                <IconCheck size={72} color="#ffffff" strokeWidth={3.2} />
              ) : (
                <IconWifi size={64} color={palette.lightAccentText} />
              )}
              <span style={{ fontSize: 22, fontWeight: 800, color: tapped ? "#ffffff" : palette.lightAccentText }}>
                {tapped ? "MARKED" : "TAP HERE"}
              </span>
            </div>
          </div>
        </div>

        {/* Instant Confirmation Row */}
        <div
          style={{
            width: "100%",
            background: "#f0f9ff",
            borderRadius: 24,
            padding: "22px 28px",
            border: `2px solid ${palette.lightUnderline}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: interpolate(frame, [66, 78], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            scale: interpolate(frame, [66, 86], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" }),
          }}
        >
          <div>
            <div style={{ fontSize: 30, fontWeight: 800, color: "#0f172a" }}>Aarav Sharma · Present ✓</div>
            <div style={{ fontSize: 21, fontWeight: 600, color: "#475569" }}>Gate 1 · 08:02 AM · Recorded live</div>
          </div>
          <div style={{ background: palette.ctaPillBg, color: "#ffffff", fontSize: 22, fontWeight: 800, padding: "10px 20px", borderRadius: 999 }}>
            0.1s
          </div>
        </div>
      </div>

      <div style={{ position: "absolute", right: 64, top: 1125 }}>
        <PillPopup icon={<IconCheckCircle size={24} color="#0f172a" />} iconBg="#38bdf8" text="Zero roll call" startFrame={96} tiltDeg={-2.5} dark />
      </div>
    </AbsoluteFill>
  );
};

const S2OfficeScreen: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const present = Math.round(interpolate(frame, [16, 68], [0, 482], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT }));

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="46%" />
      <LimeThread path="M -20 1560 C 200 1440, 440 1600, 740 1440 C 900 1350, 980 1380, 1080 1340" startFrame={6} endFrame={46} strokeWidth={5.5} color={palette.lightThread} />

      <div style={{ position: "absolute", top: 112, left: 72, right: 72, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18 }}>
        <TopBadge text="Office Live View" dark={false} startFrame={0} />
        <div style={{ fontSize: 78, fontWeight: 800, color: palette.lightText, lineHeight: 1.07, letterSpacing: "-0.035em" }}>
          Poore school ki attendance{" "}
          <span style={{ color: palette.lightAccentText }}>ek screen par.</span>
        </div>
      </div>

      <div style={{ position: "absolute", left: 60, right: 60, top: 450, background: "#ffffff", borderRadius: 34, padding: 34, boxShadow: SHADOW.card, border: "1.5px solid rgba(15,23,42,0.07)", display: "flex", flexDirection: "column", gap: 22 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <BrandLogo size={44} radius={12} />
            <span style={{ fontSize: 28, fontWeight: 800, color: "#0f172a" }}>Live Gate Attendance</span>
          </div>
          <span style={{ background: palette.lightBadgeBg, color: palette.lightBadgeText, fontSize: 20, fontWeight: 800, padding: "8px 18px", borderRadius: 999 }}>
            ● LIVE
          </span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
          <div style={{ background: "#f0f9ff", borderRadius: 24, padding: 24 }}>
            <div style={{ fontSize: 21, fontWeight: 600, color: "#475569" }}>Present Today</div>
            <div style={{ fontSize: 64, fontWeight: 800, color: palette.lightAccentText, marginTop: 4 }}>{present}</div>
          </div>
          <div style={{ background: "#f8fafc", borderRadius: 24, padding: 24 }}>
            <div style={{ fontSize: 21, fontWeight: 600, color: "#475569" }}>Absent Today</div>
            <div style={{ fontSize: 64, fontWeight: 800, color: COLORS.red, marginTop: 4 }}>18</div>
          </div>
        </div>

        {[
          { cls: "Class 6-A", count: "38 / 40", pct: "95%", delay: 42 },
          { cls: "Class 8-A", count: "42 / 43", pct: "98%", delay: 58 },
          { cls: "Class 10-B", count: "36 / 39", pct: "92%", delay: 74 },
        ].map((r) => (
          <div
            key={r.cls}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              background: "#f8fbff",
              borderRadius: 18,
              padding: "18px 24px",
              opacity: interpolate(frame, [r.delay, r.delay + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              translate: `${interpolate(frame, [r.delay, r.delay + 16], [-24, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT })}px 0px`,
            }}
          >
            <span style={{ fontSize: 28, fontWeight: 800, color: "#0f172a" }}>{r.cls}</span>
            <span style={{ fontSize: 24, fontWeight: 600, color: "#475569" }}>{r.count} students</span>
            <span style={{ fontSize: 26, fontWeight: 800, color: palette.lightAccentText, background: palette.lightBadgeBg, padding: "6px 16px", borderRadius: 999 }}>{r.pct}</span>
          </div>
        ))}
      </div>

      <div style={{ position: "absolute", left: 60, top: 1150 }}>
        <PillPopup icon={<IconUsers size={24} color="#0284c7" />} iconBg={COLORS.iceBg} text="Synced automatically" startFrame={92} tiltDeg={-2} />
      </div>
    </AbsoluteFill>
  );
};

const S2Benefit: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="50%" />
      <LimeThread path="M -20 1580 C 200 1460, 420 1640, 740 1460 C 900 1370, 980 1240, 1080 1160" startFrame={6} endFrame={52} strokeWidth={6} color={palette.heroThread} />
      <div style={{ position: "absolute", top: 124, left: 72, right: 72, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 20 }}>
        <TopBadge text="Better Classrooms" dark startFrame={0} />
        <div style={{ fontSize: 82, fontWeight: 800, color: palette.heroText, lineHeight: 1.07, letterSpacing: "-0.035em" }}>
          Teacher seedha{" "}
          <span style={{ color: palette.heroAccentText }}>padhana shuru</span> kar sakte hain.
        </div>
      </div>

      <div style={{ position: "absolute", left: 60, right: 60, top: 530, display: "flex", flexDirection: "column", gap: 24 }}>
        {[
          { title: "No roll call delay", sub: "Save 15+ minutes every morning", highlight: false, d: 8 },
          { title: "100% accurate log", sub: "Timestamped digital gate entries", highlight: false, d: 24 },
          { title: "Live office visibility", sub: "Every class on one screen", highlight: true, d: 40 },
        ].map((c) => (
          <div
            key={c.title}
            style={{
              background: c.highlight ? palette.heroCardHighlightBg : "#ffffff",
              color: c.highlight ? palette.heroCardHighlightText : "#0f172a",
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
            <div style={{ width: 68, height: 68, borderRadius: 20, background: c.highlight ? palette.heroCardHighlightIconBg : COLORS.iceBg, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <IconLayers size={34} color={c.highlight ? palette.heroCardHighlightIconColor : palette.lightAccentText} />
            </div>
            <div>
              <div style={{ fontSize: 40, fontWeight: 800 }}>{c.title}</div>
              <div style={{ fontSize: 23, fontWeight: 600, opacity: 0.78 }}>{c.sub}</div>
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const ReelS2RFID: React.FC = () => (
  <ThemeProvider variant="skyAiry">
    <AbsoluteFill>
      {/* Primary Voiceover s2.mp3 (25.39s = 762 frames) */}
      <Audio
        name="Voiceover (s2.mp3)"
        src={staticFile("audio/reels/s2.mp3")}
        durationInFrames={762}
        volume={1}
      />
      <Audio
        name="Background music"
        src={staticFile("audio/bg-music.wav")}
        durationInFrames={S2_TOTAL_FRAMES}
        volume={(f) => interpolate(f, [0, 24, S2_TOTAL_FRAMES - 48, S2_TOTAL_FRAMES], [0, 0.07, 0.07, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
      />
      {/* Transitions synced to cut frames */}
      <Audio name="S1->S2 whoosh" src={staticFile("audio/whoosh.wav")} from={96} durationInFrames={22} volume={0.22} />
      <Audio name="S2->S3 whip" src={staticFile("audio/whip.wav")} from={306} durationInFrames={18} volume={0.18} />
      <Audio name="S3->S4 whoosh" src={staticFile("audio/whoosh.wav")} from={480} durationInFrames={22} volume={0.24} />
      <Audio name="S4->S5 whoosh" src={staticFile("audio/whoosh.wav")} from={552} durationInFrames={22} volume={0.22} />
      <Audio name="S5->S6 whoosh" src={staticFile("audio/whoosh.wav")} from={666} durationInFrames={22} volume={0.24} />
      {/* Action SFX */}
      <Audio name="Card tap ping" src={staticFile("audio/ping.wav")} from={32} durationInFrames={18} volume={0.16} />
      <Audio name="RFID tap ding" src={staticFile("audio/ding.wav")} from={370} durationInFrames={34} volume={0.24} />
      <Audio name="Benefit punch" src={staticFile("audio/oe-button-thunk.wav")} from={520} durationInFrames={18} volume={0.24} />
      <Audio name="CTA pop" src={staticFile("audio/oe-button-thunk.wav")} from={696} durationInFrames={18} volume={0.24} />
      <Audio name="Comment typing" src={staticFile("audio/fd-keyboard-clatter.wav")} from={708} durationInFrames={26} volume={0.14} />
      <Audio name="CTA click" src={staticFile("audio/click.wav")} from={738} durationInFrames={16} volume={0.26} />
      <Audio name="CTA chime" src={staticFile("audio/ding.wav")} from={744} durationInFrames={34} volume={0.20} />

      <TransitionSeries>
        <TransitionSeries.Sequence name="S2.1 Hook" durationInFrames={S2_DURS[0]}>
          <S2Hook />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={linearTiming({ durationInFrames: S2_TRANSITION })} />
        <TransitionSeries.Sequence name="S2.2 Problem" durationInFrames={S2_DURS[1]}>
          <S2Problem />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: S2_TRANSITION })} />
        <TransitionSeries.Sequence name="S2.3 Card Tap Demo" durationInFrames={S2_DURS[2]}>
          <S2TapDemo />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: S2_TRANSITION })} />
        <TransitionSeries.Sequence name="S2.4 Benefits" durationInFrames={S2_DURS[3]}>
          <S2Benefit />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={linearTiming({ durationInFrames: S2_TRANSITION })} />
        <TransitionSeries.Sequence name="S2.5 Office Screen" durationInFrames={S2_DURS[4]}>
          <S2OfficeScreen />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-bottom" })} timing={linearTiming({ durationInFrames: S2_TRANSITION })} />
        <TransitionSeries.Sequence name="S2.6 CTA" durationInFrames={S2_DURS[5]}>
          <ReelCTAScene
            headlineTop="RFID attendance"
            highlightWord="live dekhna"
            headlineEnd="hai?"
            subtext="Card → Entry → Marked"
            actionVerb="Comment"
            keyword="RFID"
            footerLine="Hum aapse contact karenge!"
            ctaPopFrame={30}
            typeStartFrame={42}
            typeEndFrame={68}
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  </ThemeProvider>
);
