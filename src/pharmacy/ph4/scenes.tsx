import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { IconCheckCircle, IconLayers, IconZap } from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { MarkerHighlight, PillPopup, TopBadge, WavyUnderline } from "../../components/Popups";
import { EASE_OUT, FONT_FAMILY, SPRING_POP } from "../../design";
import { useTheme } from "../../theme";
import { BrowserFrame } from "../ph1/BrowserFrame";
import { PharmacyCtaScene } from "../shared/PharmacyCtaScene";
import { PhoneFrame } from "../shared/PhoneFrame";

const PH_FONT = `'Noto Sans Devanagari', 'Plus Jakarta Sans', ${FONT_FAMILY}`;

/* S1 HOOK — Marg ERP vs Website Double Entry */
export const PH4Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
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
        <TopBadge text="FOR MARG ERP / BILLING USERS" dark />
      </div>
      <div
        style={{
          position: "absolute",
          top: 168,
          left: 60,
          right: 60,
          color: "#ffffff",
          fontSize: 58,
          fontWeight: 800,
          lineHeight: 1.16,
        }}
      >
        <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={24} radius={16} paddingX={16}>
          Marg ERP
        </MarkerHighlight>{" "}
        है…
        <br />
        फिर Double Entry क्यों?
      </div>

      {/* Two disconnected boxes + big X connector */}
      <div
        style={{
          position: "absolute",
          top: 432,
          left: 60,
          right: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 18,
        }}
      >
        {[
          { title: "Billing PC", sub: "Marg ERP / GoFrugal", bg: "#ffffff", fg: "#0a0f0d" },
          { title: "Public Website", sub: "Manual Typing?", bg: "#0a0f0d", fg: "#facc15" },
        ].map((box) => (
          <div
            key={box.title}
            style={{
              flex: 1,
              height: 290,
              borderRadius: 30,
              background: box.bg,
              border: "3px solid #facc15",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              padding: 26,
              textAlign: "center",
              boxShadow: "0 26px 56px rgba(0,0,0,0.34)",
            }}
          >
            <div style={{ fontSize: 38, fontWeight: 900, color: box.fg }}>{box.title}</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: box.bg === "#ffffff" ? "#475569" : "#ecfdf5", marginTop: 10 }}>
              {box.sub}
            </div>
          </div>
        ))}

        {/* Broken link badge centered */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: `translate(-50%, -50%) scale(${interpolate(frame, [46, 62], [0.4, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" })})`,
            width: 96,
            height: 96,
            borderRadius: 99,
            background: "#dc2626",
            border: "4px solid #facc15",
            color: "#ffffff",
            fontSize: 48,
            fontWeight: 900,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 18px 40px rgba(0,0,0,0.45)",
          }}
        >
          ✕
        </div>
      </div>

      <PillPopup
        icon={<IconZap color="#0a0f0d" size={24} />}
        iconBg="#facc15"
        text="Same Data Twice = Mistakes + Waste!"
        startFrame={110}
        tiltDeg={-1.4}
        dark
        style={{ position: "absolute", top: 820, left: "50%", translate: "-50% 0px", zIndex: 20 }}
      />
    </AbsoluteFill>
  );
};

/* S2 PROBLEM — Why chemists delay making a website */
export const PH4Scene2Problem: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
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
        <TopBadge text="THE #1 CHEMIST OBJECTION" dark={false} />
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
        }}
      >
        “दो जगह स्टॉक कैसे संभालें?”
        <br />
        <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={22} radius={14} paddingX={14}>
          चूक हुई तो दिक्कत!
        </MarkerHighlight>
      </div>

      <div
        style={{
          position: "absolute",
          top: 382,
          left: 56,
          width: 468,
          height: 556,
          borderRadius: 34,
          overflow: "hidden",
          border: "3px solid #0a0f0d",
          background: "#e0f2fe",
          boxShadow: "0 24px 52px rgba(5,46,27,0.2)",
        }}
      >
        <Img
          src={staticFile("medical-shop/s7-sharma-ji-stressed.jpg")}
          style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }}
        />
      </div>

      <div style={{ position: "absolute", top: 416, right: 56, width: 472, display: "flex", flexDirection: "column", gap: 22 }}>
        {[
          { t: "Bill Cut in Software", s: "Stock changes every minute", at: 40 },
          { t: "Separate Website Work", s: "Hours lost re-entering data", at: 108 },
          { t: "Stock Mismatch Risk", s: "Unhappy customers & inspector", at: 176 },
        ].map((c) => (
          <div
            key={c.t}
            style={{
              background: "#ffffff",
              border: "2.5px solid #0a0f0d",
              borderRadius: 24,
              padding: "22px 26px",
              boxShadow: "0 14px 30px rgba(5,46,27,0.12)",
              opacity: interpolate(frame, [c.at, c.at + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              translate: `${interpolate(frame, [c.at, c.at + 16], [30, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT })}px 0px`,
            }}
          >
            <div style={{ fontSize: 27, fontWeight: 800, color: "#0a0f0d" }}>{c.t}</div>
            <div style={{ fontSize: 20, fontWeight: 600, color: "#64748b", marginTop: 4 }}>{c.s}</div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* S3 ERP INTEGRATION SCREENSHOT */
export const PH4Scene3Integration: React.FC = () => {
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="dark" glowX="50%" glowY="34%" glowIntensity={1.15} />
      <LimeThread
        path="M -60 1500 C 310 1350, 740 1630, 1020 1440"
        startFrame={4}
        endFrame={52}
        color={palette.heroThread}
        strokeWidth={6}
        opacity={0.44}
        dotEnd={{ x: 1020, y: 1440 }}
      />
      <div style={{ position: "absolute", top: 96, left: 60 }}>
        <TopBadge text="ERP-READY ARCHITECTURE" dark />
      </div>
      <div
        style={{
          position: "absolute",
          top: 164,
          left: 60,
          right: 60,
          color: "#ffffff",
          fontSize: 54,
          fontWeight: 800,
          lineHeight: 1.18,
        }}
      >
        <span style={{ color: "#facc15" }}>Software Integration</span>
        <br />
        CSV Sync +{" "}
        <span style={{ display: "inline-block", position: "relative" }}>
          API / Webhook Ready!
          <WavyUnderline color="#facc15" startFrame={24} strokeWidth={5} />
        </span>
      </div>

      <div style={{ position: "absolute", top: 360, left: "50%", translate: "-50% 0px" }}>
        <BrowserFrame
          src="pharmacy/admin-integration.png"
          secondarySrc="pharmacy/admin-bulk.png"
          swapFrame={210}
          url="admin.html → Software Integration"
          badgeLabel="ERP"
          width={956}
          height={592}
          zoomFrom={1}
          zoomTo={1.015}
          panYFrom={0}
          panYTo={-4}
          startFrame={8}
        />
      </div>

      <PillPopup
        icon={<IconLayers color="#0a0f0d" size={24} />}
        iconBg="#facc15"
        text="Marg ERP 9+ · GoFrugal"
        subtext="MedCorders & Custom API"
        startFrame={48}
        tiltDeg={-1.6}
        style={{ position: "absolute", top: 992, left: 54, zIndex: 20 }}
      />
      <PillPopup
        icon={<IconCheckCircle color="#0a0f0d" size={24} />}
        iconBg="#86efac"
        text="CSV First · API Ready"
        subtext="Zero Double Entry"
        startFrame={190}
        tiltDeg={1.8}
        dark
        style={{ position: "absolute", top: 996, right: 54, zIndex: 20 }}
      />
    </AbsoluteFill>
  );
};

/* S4 SYNCED DUAL VIEW (Desktop + Mobile) */
export const PH4Scene4Synced: React.FC = () => {
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="light" glowX="50%" glowY="34%" glowIntensity={1.1} />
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
        <TopBadge text="ALWAYS SYNCED · PUBLIC PORTAL" dark={false} />
      </div>
      <div
        style={{
          position: "absolute",
          top: 164,
          left: 60,
          right: 60,
          color: "#0a0f0d",
          fontSize: 54,
          fontWeight: 800,
          lineHeight: 1.18,
        }}
      >
        काम वही, सिस्टम वही —
        <br />
        <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={14} radius={14} paddingX={14}>
          वेबसाइट हमेशा अपडेटेड!
        </MarkerHighlight>
      </div>

      <div style={{ position: "absolute", top: 374, left: 46, zIndex: 2 }}>
        <BrowserFrame
          src="pharmacy/bento-hero.png"
          url="guptamedicalstore.in"
          badgeLabel="SYNCED"
          width={736}
          height={480}
          darkRim
          tiltDeg={-1.5}
          startFrame={8}
        />
      </div>

      <div style={{ position: "absolute", top: 356, right: 50, zIndex: 12 }}>
        <PhoneFrame
          screens={[{ src: "pharmacy/mobile/mob-bento-meds.png", cropTop: 120, fromFrame: 0 }]}
          url="guptamedicalstore.in"
          width={318}
          height={640}
          tiltDeg={3}
          startFrame={18}
        />
      </div>

      <PillPopup
        icon={<IconCheckCircle color="#0a0f0d" size={24} />}
        iconBg="#facc15"
        text="FSDA Ready 24×7"
        startFrame={42}
        dark
        style={{ position: "absolute", top: 932, left: 60, zIndex: 20 }}
      />
    </AbsoluteFill>
  );
};

export const PH4Scene5CTA: React.FC = () => (
  <PharmacyCtaScene
    headlineTop="पुराना सॉफ्टवेयर,"
    headlineAccent="स्मार्ट वेबसाइट सिंक!"
    ctaLabel="ERP Setup के लिए 👇"
    keyword="ERP"
    footerText="Marg ERP • CSV Sync • API Ready"
    phoneSrc="pharmacy/mobile/mob-bento-meds.png"
    phoneCropTop={120}
    typeStartFrame={84}
    typeEndFrame={118}
  />
);
