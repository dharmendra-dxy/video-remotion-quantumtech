import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import {
  BrandLogo,
  IconAlertCircle,
  IconCheckCircle,
  IconSend,
  IconShieldCheck,
} from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { MarkerHighlight, PillPopup, TopBadge, WavyUnderline } from "../../components/Popups";
import { EASE_OUT, FONT_FAMILY, SPRING_POP } from "../../design";
import { useTheme } from "../../theme";
import { BrowserFrame } from "../ph1/BrowserFrame";
import { PhoneFrame } from "../shared/PhoneFrame";
import { DEVANAGARI_FONT } from "./config";

const PH_FONT = `${DEVANAGARI_FONT}, ${FONT_FAMILY}`;

/* Mini QR SVG */
const QrSvg: React.FC<{ color?: string; size?: number }> = ({ color = "#0a0f0d", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.3} strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="6" height="6" rx="1" />
    <rect x="15" y="3" width="6" height="6" rx="1" />
    <rect x="3" y="15" width="6" height="6" rx="1" />
    <path d="M15 15h3v3h-3zM21 15v6h-3" />
  </svg>
);

/* =========================================================================
 * S1 · HOOK (0.00–8.07s, 254f) — Dark Green + Yellow + Black + White
 * "दोपहर की भीड़ में Drug Inspector बोलें — वेबसाइट लिंक & QR code दिखाइए!"
 * ========================================================================= */
export const PH2Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  const quotePop = interpolate(frame, [142, 160], [0.7, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SPRING_POP,
    output: "perceptual-scale",
  });
  const quoteOpacity = interpolate(frame, [142, 150], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="dark" glowX="50%" glowY="34%" glowIntensity={1.15} />
      <LimeThread
        path="M -60 1500 C 280 1340, 740 1620, 1020 1430"
        startFrame={8}
        endFrame={60}
        color={palette.heroThread}
        strokeWidth={6}
        opacity={0.46}
        dotEnd={{ x: 1020, y: 1430 }}
      />

      <div style={{ position: "absolute", top: 96, left: 60 }}>
        <TopBadge text="SURPRISE INSPECTION · UP FSDA" dark />
      </div>

      <div
        style={{
          position: "absolute",
          top: 168,
          left: 60,
          right: 60,
          color: "#ffffff",
          fontSize: 60,
          fontWeight: 800,
          lineHeight: 1.16,
          letterSpacing: "-0.025em",
          opacity: interpolate(frame, [2, 12], [0, 1], { extrapolateRight: "clamp" }),
          translate: `0px ${interpolate(frame, [2, 18], [24, 0], { extrapolateRight: "clamp", easing: EASE_OUT })}px`,
        }}
      >
        <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={28} radius={16} paddingX={16}>
          Drug Inspector
        </MarkerHighlight>
        <br />
        अचानक काउंटर पर आ जाएँ?
      </div>

      {/* Store counter visual card with dramatic inspector quote bubble */}
      <div
        style={{
          position: "absolute",
          top: 392,
          left: 60,
          right: 60,
          height: 556,
          borderRadius: 34,
          overflow: "hidden",
          border: "3px solid rgba(250, 204, 21, 0.78)",
          boxShadow: "0 30px 68px rgba(0, 0, 0, 0.45)",
          background: "#0a0f0d",
          opacity: interpolate(frame, [6, 18], [0, 1], { extrapolateRight: "clamp" }),
          scale: interpolate(frame, [6, 22], [0.92, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: SPRING_POP,
            output: "perceptual-scale",
          }),
        }}
      >
        <Img
          src={staticFile("medical-shop/s1-medical-store.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
            transform: `scale(${interpolate(frame, [0, 250], [1.02, 1.12])})`,
            filter: "brightness(0.70) contrast(1.08)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(5,46,27,0.18) 0%, rgba(10,15,13,0.78) 100%)",
          }}
        />

        {/* Inspector Speech Bubble */}
        <div
          style={{
            position: "absolute",
            left: 34,
            right: 34,
            bottom: 34,
            padding: "24px 28px",
            borderRadius: 26,
            background: "#ffffff",
            border: "3px solid #0a0f0d",
            boxShadow: "0 20px 44px rgba(0,0,0,0.42)",
            opacity: quoteOpacity,
            scale: quotePop,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: 99,
                background: "#ef4444",
                boxShadow: "0 0 10px #ef4444",
              }}
            />
            <span style={{ fontSize: 19, fontWeight: 800, color: "#dc2626", letterSpacing: "0.04em", textTransform: "uppercase" }}>
              Drug Inspector asks:
            </span>
          </div>
          <div style={{ fontSize: 36, fontWeight: 800, color: "#0a0f0d", lineHeight: 1.24 }}>
            “वेबसाइट का लिंक और{" "}
            <span style={{ background: "#facc15", padding: "2px 10px", borderRadius: 10 }}>QR code</span> दिखाइए!”
          </div>
        </div>
      </div>

      {/* Urgency chip above captions */}
      <PillPopup
        icon={<IconAlertCircle color="#0a0f0d" size={24} />}
        iconBg="#facc15"
        text="12:30 PM · Rush Hour Inspection"
        startFrame={48}
        tiltDeg={-1.5}
        dark
        style={{ position: "absolute", top: 988, left: "50%", translate: "-50% 0px", zIndex: 20 }}
      />
    </AbsoluteFill>
  );
};

/* =========================================================================
 * S2 · PANIC & RISK (8.07–21.03s, 401f) — Light Mint + 3D Stressed Chemist
 * "दिल बैठ जाता है ना? … 7-day notice & license suspension risk!"
 * ========================================================================= */
export const PH2Scene2Panic: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  const noticeScale = interpolate(frame, [175, 190], [2.0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SPRING_POP,
    output: "perceptual-scale",
  });

  const fails = [
    { label: "Website Not Ready", start: 46 },
    { label: "No Pharmacist Photo", start: 94 },
    { label: "Outdated Stock List", start: 132 },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="light" glowX="50%" glowY="34%" glowIntensity={1.08} />
      <LimeThread
        path="M -60 1500 C 310 1350, 760 1640, 1020 1460"
        startFrame={4}
        endFrame={52}
        color={palette.lightThread}
        strokeWidth={6}
        opacity={0.34}
        dotEnd={{ x: 1020, y: 1460 }}
      />

      <div style={{ position: "absolute", top: 96, left: 60 }}>
        <TopBadge text="The Real Pharmacy Owner Fear" dark={false} />
      </div>

      <div
        style={{
          position: "absolute",
          top: 164,
          left: 60,
          right: 60,
          color: "#0a0f0d",
          fontSize: 55,
          fontWeight: 800,
          lineHeight: 1.18,
          letterSpacing: "-0.025em",
        }}
      >
        अधूरा सेटअप ={" "}
        <span style={{ color: "#dc2626" }}>सीधा नोटिस</span>
        <br />
        और{" "}
        <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={170} radius={14} paddingX={14}>
          सस्पेंशन का खतरा!
        </MarkerHighlight>
      </div>

      {/* Left: Framed 3D stressed chemist (s7-sharma-ji-stressed.jpg) */}
      <div
        style={{
          position: "absolute",
          top: 374,
          left: 56,
          width: 472,
          height: 586,
          borderRadius: 34,
          overflow: "hidden",
          border: "3px solid #0a0f0d",
          background: "#e0f2fe",
          boxShadow: "0 26px 56px rgba(5,46,27,0.22)",
          opacity: interpolate(frame, [6, 18], [0, 1], { extrapolateRight: "clamp" }),
          scale: interpolate(frame, [6, 24], [0.9, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: SPRING_POP,
            output: "perceptual-scale",
          }),
        }}
      >
        <Img
          src={staticFile("medical-shop/s7-sharma-ji-stressed.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center top",
            transform: `scale(${interpolate(frame, [0, 390], [1.03, 1.12])})`,
          }}
        />
        {/* Slammed License Suspension Warning Stamp */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            bottom: 30,
            transform: `translateX(-50%) rotate(-5deg) scale(${noticeScale})`,
            opacity: interpolate(frame, [175, 182], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            background: "#dc2626",
            color: "#ffffff",
            border: "4px solid #facc15",
            borderRadius: 16,
            padding: "12px 26px",
            fontSize: 28,
            fontWeight: 900,
            letterSpacing: "0.05em",
            whiteSpace: "nowrap",
            boxShadow: "0 16px 36px rgba(0,0,0,0.42)",
          }}
        >
          7-DAY NOTICE
        </div>
      </div>

      {/* Right: 3 stacked violation cards */}
      <div
        style={{
          position: "absolute",
          top: 400,
          right: 56,
          width: 468,
          display: "flex",
          flexDirection: "column",
          gap: 20,
        }}
      >
        {fails.map((item) => (
          <div
            key={item.label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: "22px 24px",
              borderRadius: 24,
              background: "#ffffff",
              border: "2.5px solid #0a0f0d",
              boxShadow: "0 16px 34px rgba(5,46,27,0.14)",
              opacity: interpolate(frame, [item.start, item.start + 10], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              translate: `${interpolate(frame, [item.start, item.start + 16], [36, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: EASE_OUT,
              })}px 0px`,
            }}
          >
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 99,
                background: "#dc2626",
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 24,
                fontWeight: 900,
                flexShrink: 0,
              }}
            >
              ✕
            </div>
            <div style={{ fontSize: 28, fontWeight: 800, color: "#0a0f0d", lineHeight: 1.18 }}>
              {item.label}
            </div>
          </div>
        ))}

        {/* Stress sigh summary card */}
        <div
          style={{
            marginTop: 10,
            padding: "20px 24px",
            borderRadius: 24,
            background: "#0a0f0d",
            border: "2px solid #facc15",
            color: "#facc15",
            fontSize: 26,
            fontWeight: 800,
            textAlign: "center",
            boxShadow: "0 18px 36px rgba(0,0,0,0.22)",
            opacity: interpolate(frame, [260, 274], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          Last-Minute Panic = Nuksaan!
        </div>
      </div>

      {/* Bottom accent pill strictly above captions */}
      <PillPopup
        icon={<IconAlertCircle color="#0a0f0d" size={22} />}
        iconBg="#facc15"
        text="Prevention Costs Less Than Suspension"
        startFrame={296}
        dark
        style={{ position: "absolute", top: 998, left: "50%", translate: "-50% 0px", zIndex: 20 }}
      />
    </AbsoluteFill>
  );
};

/* =========================================================================
 * S3 · SOLUTION REVEAL (21.03–25.40s, 143f) — Dark Green Hero
 * "QuantumTech Digital का रेडी फार्मेसी पोर्टल!" — Desktop + Realistic Mobile!
 * ========================================================================= */
export const PH2Scene3Solution: React.FC = () => {
  const palette = useTheme();

  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="dark" glowX="52%" glowY="34%" glowIntensity={1.15} />
      <LimeThread
        path="M -60 1500 C 310 1350, 760 1630, 1020 1440"
        startFrame={4}
        endFrame={48}
        color={palette.heroThread}
        strokeWidth={6}
        opacity={0.46}
        dotEnd={{ x: 1020, y: 1440 }}
      />

      <div style={{ position: "absolute", top: 96, left: 60 }}>
        <TopBadge text="THE SMART SOLUTION" dark />
      </div>

      <div
        style={{
          position: "absolute",
          top: 164,
          left: 60,
          right: 60,
          color: "#ffffff",
          fontSize: 55,
          fontWeight: 800,
          lineHeight: 1.18,
          letterSpacing: "-0.025em",
        }}
      >
        <span style={{ color: "#facc15" }}>QuantumTech Digital</span>
        <br />
        का रेडी फार्मेसी{" "}
        <span style={{ display: "inline-block", position: "relative" }}>
          पोर्टल!
          <WavyUnderline color="#facc15" startFrame={20} strokeWidth={5} />
        </span>
      </div>

      {/* Left/Back: Desktop Bento Screenshot */}
      <div style={{ position: "absolute", top: 382, left: 48, zIndex: 2 }}>
        <BrowserFrame
          src="pharmacy/bento-hero.png"
          url="guptamedicalstore.in"
          badgeLabel="DESKTOP"
          width={740}
          height={478}
          tiltDeg={-2}
          startFrame={8}
        />
      </div>

      {/* Right/Front Overlapping: REALISTIC Mobile PhoneFrame */}
      <div style={{ position: "absolute", top: 368, right: 54, zIndex: 12 }}>
        <PhoneFrame
          screens={[{ src: "pharmacy/mobile/mob-bento-hero.png", fromFrame: 0 }]}
          url="guptamedicalstore.in"
          width={318}
          height={640}
          tiltDeg={3}
          startFrame={20}
        />
      </div>

      <PillPopup
        icon={<IconCheckCircle color="#0a0f0d" size={24} />}
        iconBg="#facc15"
        text="Desktop + Mobile Ready"
        subtext="UP FSDA Compliance Portal"
        startFrame={36}
        tiltDeg={-1.5}
        style={{ position: "absolute", top: 924, left: 60, zIndex: 20 }}
      />
    </AbsoluteFill>
  );
};

/* =========================================================================
 * S4 · REALISTIC MOBILE QR SCAN (25.40–35.10s, 303f) — Light Mint Showcase
 * Synced word-for-word: QR scan -> License -> Pharmacist -> Live Stock!
 * ========================================================================= */
export const PH2Scene4MobileScan: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  const items = [
    { label: "1. Drug License & Holder", sub: "UP-DRUG-2026-001234", at: 46 },
    { label: "2. Pharmacist Photo & UPPC", sub: "UPPC/2014/48291", at: 136 },
    { label: "3. Live Medicine Stock", sub: "Last Updated Date Visible", at: 206 },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="light" glowX="34%" glowY="40%" glowIntensity={1.12} />
      <LimeThread
        path="M -60 1500 C 310 1350, 760 1640, 1020 1460"
        startFrame={4}
        endFrame={52}
        color={palette.lightThread}
        strokeWidth={6}
        opacity={0.34}
        dotEnd={{ x: 1020, y: 1460 }}
      />

      <div style={{ position: "absolute", top: 96, left: 60 }}>
        <TopBadge text="ONE QR SCAN · LIVE MOBILE VIEW" dark={false} />
      </div>

      <div
        style={{
          position: "absolute",
          top: 162,
          left: 60,
          right: 60,
          color: "#0a0f0d",
          fontSize: 54,
          fontWeight: 800,
          lineHeight: 1.16,
          letterSpacing: "-0.025em",
        }}
      >
        एक{" "}
        <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={10} radius={14} paddingX={16}>
          QR Scan
        </MarkerHighlight>{" "}
        और फोन पर सब हाज़िर!
      </div>

      {/* Left Hero: BIG Realistic iPhone swapping through 4 REAL mobile pages! */}
      <div style={{ position: "absolute", top: 294, left: 62, zIndex: 12 }}>
        <PhoneFrame
          screens={[
            { src: "pharmacy/mobile/mob-bento-qr.png", cropTop: 150, fromFrame: 0 },
            { src: "pharmacy/mobile/mob-bento-license.png", cropTop: 145, fromFrame: 52 },
            { src: "pharmacy/mobile/mob-bento-pharmacist.png", cropTop: 130, fromFrame: 136 },
            { src: "pharmacy/mobile/mob-bento-inventory.png", cropTop: 120, fromFrame: 204 },
          ]}
          url="guptamedicalstore.in"
          width={396}
          height={792}
          tiltDeg={-2}
          startFrame={4}
          showScanLine
          scanUntilFrame={48}
        />
      </div>

      {/* Right column: 3D QR scan mini card + synced checklist */}
      <div
        style={{
          position: "absolute",
          top: 318,
          right: 54,
          width: 492,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        {/* 3D QR Scan inset */}
        <div
          style={{
            height: 224,
            borderRadius: 28,
            overflow: "hidden",
            border: "3px solid #0a0f0d",
            background: "#e0f2fe",
            boxShadow: "0 18px 38px rgba(5,46,27,0.16)",
            opacity: interpolate(frame, [6, 16], [0, 1], { extrapolateRight: "clamp" }),
          }}
        >
          <Img
            src={staticFile("medical-shop/s6-qr-scan.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 78%" }}
          />
        </div>

        {/* 3 live synced check cards */}
        {items.map((item) => {
          const active = frame >= item.at;
          const enter = interpolate(frame, [item.at, item.at + 14], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: EASE_OUT,
          });
          return (
            <div
              key={item.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "18px 22px",
                borderRadius: 24,
                background: active ? "#0a0f0d" : "#ffffff",
                border: active ? "2.5px solid #facc15" : "2px solid rgba(10,15,13,0.14)",
                boxShadow: active
                  ? "0 18px 36px rgba(5,46,27,0.24)"
                  : "0 10px 24px rgba(5,46,27,0.08)",
                opacity: active ? 0.25 + enter * 0.75 : 0.45,
                scale: active
                  ? interpolate(frame, [item.at, item.at + 14], [0.94, 1], {
                      extrapolateLeft: "clamp",
                      extrapolateRight: "clamp",
                      easing: SPRING_POP,
                      output: "perceptual-scale",
                    })
                  : 0.96,
              }}
            >
              <div
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 99,
                  background: active ? "#facc15" : "#e2e8f0",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <IconCheckCircle color="#0a0f0d" size={24} />
              </div>
              <div>
                <div style={{ fontSize: 24, fontWeight: 800, color: active ? "#ffffff" : "#0a0f0d" }}>
                  {item.label}
                </div>
                <div style={{ fontSize: 18, fontWeight: 600, color: active ? "#facc15" : "#64748b", marginTop: 2 }}>
                  {item.sub}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/* =========================================================================
 * S5 · COUNTER MATTE STANDEE (35.10–39.67s, 149f) — Dark Green Hero
 * "काउंटर पर मैट लैमिनेशन कराकर प्रिंट लगाइए — बिना डर के इंस्पेक्शन!"
 * ========================================================================= */
export const PH2Scene5Standee: React.FC = () => {
  const palette = useTheme();

  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="dark" glowX="50%" glowY="34%" glowIntensity={1.12} />
      <LimeThread
        path="M -60 1500 C 310 1350, 740 1630, 1020 1440"
        startFrame={4}
        endFrame={48}
        color={palette.heroThread}
        strokeWidth={6}
        opacity={0.44}
        dotEnd={{ x: 1020, y: 1440 }}
      />

      <div style={{ position: "absolute", top: 96, left: 60 }}>
        <TopBadge text="BILLING COUNTER READY" dark />
      </div>

      <div
        style={{
          position: "absolute",
          top: 164,
          left: 60,
          right: 60,
          color: "#ffffff",
          fontSize: 55,
          fontWeight: 800,
          lineHeight: 1.18,
          letterSpacing: "-0.025em",
        }}
      >
        काउंटर पर <span style={{ color: "#facc15" }}>मैट QR प्रिंट</span>
        <br />
        लगाइए, डर खत्म!
      </div>

      <div style={{ position: "absolute", top: 356, left: "50%", translate: "-50% 0px" }}>
        <BrowserFrame
          src="pharmacy/bento-qr.png"
          secondarySrc="pharmacy/index-qr.png"
          swapFrame={72}
          url="guptamedicalstore.in/#qr-code"
          badgeLabel="PRINT"
          width={956}
          height={596}
          startFrame={6}
        />
      </div>

      <PillPopup
        icon={<QrSvg color="#0a0f0d" size={24} />}
        iconBg="#facc15"
        text="A5 / A6 Matte Laminated"
        subtext="Zero Glare at Counter"
        startFrame={20}
        tiltDeg={-1.6}
        style={{ position: "absolute", top: 994, left: 54, zIndex: 20 }}
      />
      <PillPopup
        icon={<IconShieldCheck color="#0a0f0d" size={24} />}
        iconBg="#86efac"
        text="Inspection Ready 24×7"
        subtext="No Panic · Full Proof"
        startFrame={64}
        tiltDeg={1.8}
        dark
        style={{ position: "absolute", top: 998, right: 54, zIndex: 20 }}
      />
    </AbsoluteFill>
  );
};

/* =========================================================================
 * S6 · SAFE CTA (39.67–47.20s, 226f) — Light Mint + 3D Happy Team
 * "अपने मेडिकल स्टोर को सेफ रखने के लिए कमेंट में SAFE लिखिए!"
 * ========================================================================= */
export const PH2Scene6CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  const target = "SAFE";
  const typedCount = Math.floor(
    interpolate(frame, [104, 138], [0, target.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedText = target.slice(0, typedCount);
  const showCursor = frame >= 98 && frame < 170 && Math.floor(frame / 10) % 2 === 0;
  const ctaPulse = 1 + 0.03 * Math.sin((frame - 48) / 8);

  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="light" glowX="50%" glowY="38%" glowIntensity={1.15} />
      <LimeThread
        path="M -60 1540 C 280 1380, 760 1660, 1020 1440"
        startFrame={4}
        endFrame={56}
        color={palette.lightThread}
        strokeWidth={6}
        opacity={0.36}
        dotEnd={{ x: 1020, y: 1440 }}
      />

      {/* Brand Logo Pill */}
      <div
        style={{
          position: "absolute",
          top: 100,
          left: "50%",
          translate: "-50% 0px",
          display: "inline-flex",
          alignItems: "center",
          gap: 16,
          background: "#0a0f0d",
          border: "2px solid #087443",
          padding: "13px 28px 13px 15px",
          borderRadius: 999,
          boxShadow: "0 18px 42px rgba(5,46,27,0.22)",
        }}
      >
        <div
          style={{
            width: 54,
            height: 54,
            borderRadius: 999,
            overflow: "hidden",
            border: "2px solid #facc15",
            flexShrink: 0,
            background: "#fff",
          }}
        >
          <BrandLogo size={54} />
        </div>
        <div style={{ fontSize: 30, fontWeight: 800, color: "#ffffff", letterSpacing: "-0.02em" }}>
          QuantumTech <span style={{ color: "#facc15" }}>Digital</span>
        </div>
      </div>

      {/* Headline */}
      <div
        style={{
          position: "absolute",
          top: 210,
          left: 60,
          right: 60,
          textAlign: "center",
          color: "#0a0f0d",
          fontSize: 58,
          fontWeight: 800,
          lineHeight: 1.16,
          letterSpacing: "-0.025em",
        }}
      >
        अपना मेडिकल स्टोर{" "}
        <span style={{ color: "#087443" }}>100% सेफ</span> रखें!
      </div>

      {/* Framed 3D Happy Team + Mini Phone Preview */}
      <div
        style={{
          position: "absolute",
          top: 332,
          left: "50%",
          translate: "-50% 0px",
          display: "flex",
          alignItems: "center",
          gap: 28,
        }}
      >
        <div
          style={{
            width: 390,
            height: 368,
            borderRadius: 32,
            overflow: "hidden",
            border: "3px solid #0a0f0d",
            background: "#e0f2fe",
            boxShadow: "0 22px 48px rgba(5,46,27,0.18)",
          }}
        >
          <Img
            src={staticFile("medical-shop/s10-happy-team.jpg")}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
          />
        </div>

        <PhoneFrame
          screens={[{ src: "pharmacy/mobile/mob-bento-license.png", cropTop: 145, fromFrame: 0 }]}
          url="guptamedicalstore.in"
          width={214}
          height={378}
          tiltDeg={4}
          startFrame={14}
        />
      </div>

      {/* Pulsing Yellow CTA Pill */}
      <div
        style={{
          position: "absolute",
          top: 766,
          left: "50%",
          translate: "-50% 0px",
          scale: interpolate(frame, [46, 62], [0.76, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: SPRING_POP,
            output: "perceptual-scale",
          }) * ctaPulse,
          background: "#facc15",
          color: "#0a0f0d",
          border: "3px solid #0a0f0d",
          borderRadius: 999,
          padding: "22px 54px",
          fontSize: 38,
          fontWeight: 900,
          whiteSpace: "nowrap",
          boxShadow: "0 20px 50px rgba(250, 204, 21, 0.46), 0 6px 16px rgba(10, 15, 13, 0.16)",
        }}
      >
        Tension-Free Setup 👇
      </div>

      {/* Animated Comment Box (ends cleanly at y = 984, above captions!) */}
      <div
        style={{
          position: "absolute",
          top: 892,
          left: 110,
          right: 110,
          height: 92,
          borderRadius: 999,
          background: "#ffffff",
          border: "3px solid #0a0f0d",
          boxShadow: "0 18px 42px rgba(5,46,27,0.16)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 14px 0 36px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 34, fontWeight: 800 }}>
          <span style={{ color: "#64748b", fontWeight: 600 }}>Comment:</span>
          <span style={{ color: "#0a0f0d", letterSpacing: "0.06em" }}>
            {typedText}
            {showCursor && <span style={{ color: "#087443" }}>|</span>}
          </span>
        </div>
        <div
          style={{
            width: 66,
            height: 66,
            borderRadius: 999,
            background: typedCount === target.length ? "#087443" : "#facc15",
            border: "2px solid #0a0f0d",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            scale: frame >= 146 && frame <= 160 ? 0.9 : 1,
          }}
        >
          <IconSend color={typedCount === target.length ? "#ffffff" : "#0a0f0d"} size={26} />
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 1020,
          left: "50%",
          translate: "-50% 0px",
          padding: "10px 26px",
          borderRadius: 999,
          background: "#0a0f0d",
          color: "#ecfdf5",
          fontSize: 22,
          fontWeight: 700,
          whiteSpace: "nowrap",
        }}
      >
        Mobile + Desktop • QR Standee • <span style={{ color: "#facc15" }}>FSDA Ready</span>
      </div>
    </AbsoluteFill>
  );
};
