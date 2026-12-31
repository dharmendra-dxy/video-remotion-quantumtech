import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { IconAlertCircle, IconCheckCircle, IconShieldCheck } from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { MarkerHighlight, PillPopup, TopBadge, WavyUnderline } from "../../components/Popups";
import { FONT_FAMILY, SPRING_POP } from "../../design";
import { useTheme } from "../../theme";
import { BrowserFrame } from "../ph1/BrowserFrame";
import { PharmacyCtaScene } from "../shared/PharmacyCtaScene";
import { PhoneFrame } from "../shared/PhoneFrame";

const PH_FONT = `'Noto Sans Devanagari', 'Plus Jakarta Sans', ${FONT_FAMILY}`;

/* S1 HOOK — Retail vs Hospital Rules Are NOT The Same */
export const PH5Scene1Hook: React.FC = () => {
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
        <TopBadge text="CRITICAL COMPLIANCE DIFFERENCE" dark />
      </div>
      <div
        style={{
          position: "absolute",
          top: 166,
          left: 60,
          right: 60,
          color: "#ffffff",
          fontSize: 56,
          fontWeight: 800,
          lineHeight: 1.18,
        }}
      >
        रिटेल vs{" "}
        <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={16} radius={16} paddingX={16}>
          अस्पताल फार्मेसी
        </MarkerHighlight>
        <br />
        दोनों के नियम अलग हैं!
      </div>

      <div
        style={{
          position: "absolute",
          top: 416,
          left: 56,
          right: 56,
          display: "flex",
          gap: 24,
        }}
      >
        <div
          style={{
            flex: 1,
            height: 360,
            borderRadius: 30,
            background: "#ffffff",
            border: "3px solid #0a0f0d",
            padding: 30,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            boxShadow: "0 24px 54px rgba(0,0,0,0.34)",
          }}
        >
          <span style={{ alignSelf: "flex-start", background: "#dcfce7", color: "#087443", padding: "8px 16px", borderRadius: 99, fontSize: 20, fontWeight: 800 }}>
            RETAIL STORE
          </span>
          <div>
            <div style={{ fontSize: 34, fontWeight: 900, color: "#0a0f0d" }}>Medical Store</div>
            <div style={{ fontSize: 22, fontWeight: 600, color: "#475569", marginTop: 8 }}>
              MRP &amp; Stock visible — Purchase rate hidden
            </div>
          </div>
        </div>

        <div
          style={{
            flex: 1,
            height: 360,
            borderRadius: 30,
            background: "#0a0f0d",
            border: "3px solid #facc15",
            padding: 30,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            boxShadow: "0 24px 54px rgba(0,0,0,0.4)",
          }}
        >
          <span style={{ alignSelf: "flex-start", background: "#facc15", color: "#0a0f0d", padding: "8px 16px", borderRadius: 99, fontSize: 20, fontWeight: 800 }}>
            HOSPITAL PHARMACY
          </span>
          <div>
            <div style={{ fontSize: 34, fontWeight: 900, color: "#ffffff" }}>Extra Disclosures</div>
            <div style={{ fontSize: 22, fontWeight: 600, color: "#facc15", marginTop: 8 }}>
              Company • Generic • PTR • Selling Rate
            </div>
          </div>
        </div>
      </div>

      <PillPopup
        icon={<IconShieldCheck color="#0a0f0d" size={24} />}
        iconBg="#facc15"
        text="This 1 Difference Saves Your License!"
        startFrame={Math.min(frame, 130)}
        dark
        style={{ position: "absolute", top: 860, left: "50%", translate: "-50% 0px", zIndex: 20 }}
      />
    </AbsoluteFill>
  );
};

/* S2 PTR/PTC TRAP */
export const PH5Scene2Trap: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const chips = [
    { label: "Company / Manufacturer", at: 40 },
    { label: "Brand & Generic Name", at: 95 },
    { label: "Purchase Price (PTR)", at: 155 },
    { label: "Selling Price (PTC / MRP)", at: 215 },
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
        <TopBadge text="THE HIDDEN PTR / PTC TRAP" dark={false} />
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
        गलत टेम्पलेट ={" "}
        <span style={{ color: "#dc2626" }}>सीधे नोटिस!</span>
        <br />
        अस्पताल फार्मेसी के लिए ये ज़रूरी:
      </div>

      <div
        style={{
          position: "absolute",
          top: 382,
          left: 72,
          right: 72,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 22,
        }}
      >
        {chips.map((c) => (
          <div
            key={c.label}
            style={{
              background: "#0a0f0d",
              border: "3px solid #facc15",
              borderRadius: 26,
              padding: "30px 26px",
              boxShadow: "0 20px 42px rgba(5,46,27,0.18)",
              opacity: interpolate(frame, [c.at, c.at + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
              scale: interpolate(frame, [c.at, c.at + 18], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" }),
            }}
          >
            <div style={{ width: 44, height: 44, borderRadius: 99, background: "#facc15", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
              <IconCheckCircle color="#0a0f0d" size={24} />
            </div>
            <div style={{ fontSize: 28, fontWeight: 800, color: "#ffffff", lineHeight: 1.24 }}>
              {c.label}
            </div>
          </div>
        ))}
      </div>

      <PillPopup
        icon={<IconAlertCircle color="#ffffff" size={24} />}
        iconBg="#dc2626"
        text="Retail Stores Don't Want PTR Public!"
        startFrame={315}
        tiltDeg={-1.4}
        style={{ position: "absolute", top: 924, left: "50%", translate: "-50% 0px", zIndex: 20 }}
      />
    </AbsoluteFill>
  );
};

/* S3 HOSPITAL PRICING TABLE (Desktop + Realistic Mobile) */
export const PH5Scene3Table: React.FC = () => {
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
        <TopBadge text="DEDICATED INSTITUTIONAL TABLE" dark />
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
        अलग <span style={{ color: "#facc15" }}>Hospital Pricing</span>
        <br />
        खरीद, बिक्री &amp;{" "}
        <span style={{ display: "inline-block", position: "relative" }}>
          मार्जिन साफ!
          <WavyUnderline color="#facc15" startFrame={20} strokeWidth={5} />
        </span>
      </div>

      <div style={{ position: "absolute", top: 374, left: 46, zIndex: 2 }}>
        <BrowserFrame
          src="pharmacy/index-hospital.png"
          url="index.html#hospital-pricing"
          badgeLabel="PTR/PTC"
          width={742}
          height={492}
          tiltDeg={-1.5}
          startFrame={8}
        />
      </div>

      <div style={{ position: "absolute", top: 356, right: 50, zIndex: 12 }}>
        <PhoneFrame
          screens={[{ src: "pharmacy/mobile/mob-bento-hospital.png", cropTop: 125, fromFrame: 0 }]}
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
        text="Company • Brand • Margin"
        startFrame={50}
        style={{ position: "absolute", top: 932, left: 58, zIndex: 20 }}
      />
    </AbsoluteFill>
  );
};

/* S4 ADMIN SETTINGS 1-CLICK TOGGLE */
export const PH5Scene4Toggle: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const isHospitalOn = frame < 175;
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
        <TopBadge text="ADMIN → WEBSITE SETTINGS" dark={false} />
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
        बस{" "}
        <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={12} radius={14} paddingX={14}>
          1-Click Toggle
        </MarkerHighlight>
        <br />
        Hospital ON · Retail HIDE!
      </div>

      <div style={{ position: "absolute", top: 360, left: "50%", translate: "-50% 0px" }}>
        <BrowserFrame
          src="pharmacy/admin-settings.png"
          url="admin.html → Website Settings"
          badgeLabel="TOGGLE"
          width={956}
          height={590}
          zoomFrom={1}
          zoomTo={1.015}
          panYFrom={0}
          panYTo={-4}
          darkRim
          startFrame={8}
        />
      </div>

      {/* Live interactive status pill switching Hospital ON -> Retail OFF */}
      <div
        style={{
          position: "absolute",
          top: 988,
          left: "50%",
          translate: "-50% 0px",
          display: "inline-flex",
          alignItems: "center",
          gap: 18,
          background: "#0a0f0d",
          border: `3px solid ${isHospitalOn ? "#22c55e" : "#facc15"}`,
          borderRadius: 999,
          padding: "16px 32px",
          whiteSpace: "nowrap",
          boxShadow: "0 18px 40px rgba(5,46,27,0.28)",
        }}
      >
        <span style={{ fontSize: 27, fontWeight: 800, color: "#ffffff", whiteSpace: "nowrap" }}>
          Hospital Pricing:
        </span>
        <span
          style={{
            background: isHospitalOn ? "#22c55e" : "#facc15",
            color: "#0a0f0d",
            borderRadius: 999,
            padding: "6px 20px",
            fontSize: 23,
            fontWeight: 900,
            whiteSpace: "nowrap",
          }}
        >
          {isHospitalOn ? "ON ✓" : "HIDDEN · RETAIL"}
        </span>
      </div>
    </AbsoluteFill>
  );
};

export const PH5Scene5CTA: React.FC = () => (
  <PharmacyCtaScene
    headlineTop="Retail हो या"
    headlineAccent="Hospital Pharmacy!"
    ctaLabel="Hospital Demo के लिए 👇"
    keyword="HOSPITAL"
    footerText="1-Click Toggle • PTR/PTC Ready"
    phoneSrc="pharmacy/mobile/mob-bento-hospital.png"
    phoneCropTop={125}
    typeStartFrame={24}
    typeEndFrame={74}
  />
);
