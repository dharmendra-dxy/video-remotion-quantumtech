import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { IconAlertCircle, IconCheckCircle, IconClock, IconLayers } from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { MarkerHighlight, PillPopup, TopBadge, WavyUnderline } from "../../components/Popups";
import { FONT_FAMILY } from "../../design";
import { useTheme } from "../../theme";
import { BrowserFrame } from "../ph1/BrowserFrame";
import { PharmacyCtaScene } from "../shared/PharmacyCtaScene";
import { PhoneFrame } from "../shared/PhoneFrame";

const PH_FONT = `'Noto Sans Devanagari', 'Plus Jakarta Sans', ${FONT_FAMILY}`;

/* S1 HOOK — Ticking medicine count + 3D stressed chemist */
export const PH3Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const medCount = Math.round(
    interpolate(frame, [40, 220], [500, 4200], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })
  );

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
        <TopBadge text="WEEKLY STOCK HEADACHE" dark />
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
          letterSpacing: "-0.025em",
        }}
      >
        दुकान संभालें… या{" "}
        <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={22} radius={16} paddingX={16}>
          हज़ारों दवाइयाँ
        </MarkerHighlight>
        <br />
        वेबसाइट पर टाइप करें?
      </div>

      {/* Framed 3D stressed chemist */}
      <div
        style={{
          position: "absolute",
          top: 386,
          left: 60,
          width: 470,
          height: 560,
          borderRadius: 34,
          overflow: "hidden",
          border: "3px solid rgba(250,204,21,0.8)",
          background: "#e0f2fe",
          boxShadow: "0 28px 60px rgba(0,0,0,0.4)",
        }}
      >
        <Img
          src={staticFile("medical-shop/s7-sharma-ji-stressed.jpg")}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center top",
            transform: `scale(${interpolate(frame, [0, 310], [1.02, 1.12])})`,
          }}
        />
      </div>

      {/* Right: Ticking live counter + daily tasks */}
      <div
        style={{
          position: "absolute",
          top: 398,
          right: 58,
          width: 470,
          display: "flex",
          flexDirection: "column",
          gap: 18,
        }}
      >
        <div
          style={{
            background: "#0a0f0d",
            border: "3px solid #facc15",
            borderRadius: 28,
            padding: "24px 28px",
            boxShadow: "0 20px 44px rgba(0,0,0,0.34)",
          }}
        >
          <div style={{ fontSize: 20, fontWeight: 700, color: "#86efac", letterSpacing: "0.04em" }}>
            MANUAL TYPING LOAD
          </div>
          <div style={{ fontSize: 64, fontWeight: 900, color: "#facc15", lineHeight: 1.1, marginTop: 6 }}>
            {medCount.toLocaleString("en-IN")}+
          </div>
          <div style={{ fontSize: 24, fontWeight: 700, color: "#ffffff", marginTop: 4 }}>
            Medicines to update weekly!
          </div>
        </div>

        {["Grahak & Billing", "Expiry Checking", "Supplier Follow-up"].map((lbl, idx) => (
          <div
            key={lbl}
            style={{
              background: "#ffffff",
              border: "2.5px solid #0a0f0d",
              borderRadius: 22,
              padding: "18px 24px",
              fontSize: 26,
              fontWeight: 800,
              color: "#0a0f0d",
              display: "flex",
              alignItems: "center",
              gap: 14,
              opacity: interpolate(frame, [26 + idx * 34, 38 + idx * 34], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            <IconClock color="#dc2626" size={26} />
            {lbl}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* S2 PROBLEM — Manual typing kills your entire Sunday */
export const PH3Scene2Problem: React.FC = () => {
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
        <TopBadge text="UP FSDA RULE VS REALITY" dark={false} />
      </div>
      <div
        style={{
          position: "absolute",
          top: 164,
          left: 60,
          right: 60,
          color: "#0a0f0d",
          fontSize: 56,
          fontWeight: 800,
          lineHeight: 1.18,
          letterSpacing: "-0.025em",
        }}
      >
        एक-एक दवाई अपडेट?
        <br />
        <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={24} radius={14} paddingX={14}>
          पूरा दिन चला जाता है!
        </MarkerHighlight>
      </div>

      <div style={{ position: "absolute", top: 360, left: "50%", translate: "-50% 0px" }}>
        <BrowserFrame
          src="pharmacy/index-inventory.png"
          url="guptamedicalstore.in/#medicines"
          badgeLabel="RULE"
          width={956}
          height={576}
          darkRim
          startFrame={8}
        />
      </div>

      <PillPopup
        icon={<IconAlertCircle color="#ffffff" size={24} />}
        iconBg="#dc2626"
        text="1 Week Missed = Notice Tension!"
        startFrame={Math.min(frame, 195)}
        tiltDeg={-1.4}
        dark
        style={{ position: "absolute", top: 978, left: "50%", translate: "-50% 0px", zIndex: 20 }}
      />
    </AbsoluteFill>
  );
};

/* S3 SOLUTION — Bulk CSV / Excel Upload + Mobile Live Sync */
export const PH3Scene3BulkCsv: React.FC = () => {
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="dark" glowX="48%" glowY="34%" glowIntensity={1.15} />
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
        <TopBadge text="BULK CSV / EXCEL SYNC" dark />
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
        }}
      >
        <span style={{ color: "#facc15" }}>1 Sheet Upload</span> और
        <br />
        सेकंड में{" "}
        <span style={{ display: "inline-block", position: "relative" }}>
          पूरा स्टॉक लाइव!
          <WavyUnderline color="#facc15" startFrame={22} strokeWidth={5} />
        </span>
      </div>

      {/* Desktop Bulk CSV */}
      <div style={{ position: "absolute", top: 374, left: 46, zIndex: 2 }}>
        <BrowserFrame
          src="pharmacy/admin-bulk.png"
          secondarySrc="pharmacy/index-inventory.png"
          swapFrame={190}
          url="admin.html → Bulk CSV"
          badgeLabel="CSV"
          width={740}
          height={492}
          tiltDeg={-1.5}
          startFrame={8}
        />
      </div>

      {/* Realistic Mobile showing updated stock live */}
      <div style={{ position: "absolute", top: 356, right: 50, zIndex: 12 }}>
        <PhoneFrame
          screens={[{ src: "pharmacy/mobile/mob-bento-inventory.png", cropTop: 120, fromFrame: 0 }]}
          url="guptamedicalstore.in"
          width={318}
          height={640}
          tiltDeg={3}
          startFrame={36}
        />
      </div>

      <PillPopup
        icon={<IconCheckCircle color="#0a0f0d" size={24} />}
        iconBg="#facc15"
        text="Auto Last Updated Date"
        subtext="Excel / CSV → Live Site"
        startFrame={110}
        tiltDeg={-1.5}
        style={{ position: "absolute", top: 930, left: 56, zIndex: 20 }}
      />
    </AbsoluteFill>
  );
};

/* S4 OVERVIEW KPI ALERTS */
export const PH3Scene4Overview: React.FC = () => {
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
        <TopBadge text="SMART ADMIN ALERTS" dark={false} />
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
        <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={16} radius={14} paddingX={14}>
          Low-Stock &amp; Out-of-Stock
        </MarkerHighlight>
        <br />
        डैशबोर्ड खुद बताता है!
      </div>

      <div style={{ position: "absolute", top: 364, left: "50%", translate: "-50% 0px" }}>
        <BrowserFrame
          src="pharmacy/admin-overview.png"
          url="guptamedicalstore.in/admin.html"
          badgeLabel="KPI"
          width={956}
          height={590}
          darkRim
          startFrame={8}
        />
      </div>

      <PillPopup
        icon={<IconLayers color="#0a0f0d" size={24} />}
        iconBg="#facc15"
        text="Save Hours Every Week"
        startFrame={44}
        tiltDeg={-1.6}
        dark
        style={{ position: "absolute", top: 992, left: 56, zIndex: 20 }}
      />
      <PillPopup
        icon={<IconCheckCircle color="#0a0f0d" size={24} />}
        iconBg="#86efac"
        text="Rule 100% Updated"
        startFrame={92}
        tiltDeg={1.8}
        style={{ position: "absolute", top: 996, right: 56, zIndex: 20 }}
      />
    </AbsoluteFill>
  );
};

export const PH3Scene5CTA: React.FC = () => (
  <PharmacyCtaScene
    headlineTop="समय बचाएँ,"
    headlineAccent="स्टॉक ऑटो अपडेट करें!"
    ctaLabel="Bulk CSV Demo के लिए 👇"
    keyword="UPDATE"
    footerText="CSV Import • KPI Alerts • Live Sync"
    phoneSrc="pharmacy/mobile/mob-bento-inventory.png"
    phoneCropTop={120}
    typeStartFrame={76}
    typeEndFrame={120}
  />
);
