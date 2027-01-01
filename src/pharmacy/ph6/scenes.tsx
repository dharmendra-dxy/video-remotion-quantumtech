import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { IconCheckCircle } from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { MarkerHighlight, PillPopup, TopBadge, WavyUnderline } from "../../components/Popups";
import { FONT_FAMILY } from "../../design";
import { useTheme } from "../../theme";
import { BrowserFrame } from "../ph1/BrowserFrame";
import { PharmacyCtaScene } from "../shared/PharmacyCtaScene";
import { PhoneFrame } from "../shared/PhoneFrame";

const PH_FONT = `'Noto Sans Devanagari', 'Plus Jakarta Sans', ${FONT_FAMILY}`;

/* S1 HOOK — Dual Realistic Phones: Classic UI vs Modern Bento UI */
export const PH6Scene1Hook: React.FC = () => {
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="dark" glowX="50%" glowY="34%" glowIntensity={1.15} />
      <LimeThread path="M -60 1500 C 280 1340, 740 1620, 1020 1430" startFrame={8} endFrame={60} color={palette.heroThread} strokeWidth={6} opacity={0.46} dotEnd={{ x: 1020, y: 1430 }} />
      <div style={{ position: "absolute", top: 96, left: 60 }}>
        <TopBadge text="DESIGN SHOWDOWN · 1 STORE" dark />
      </div>
      <div style={{ position: "absolute", top: 164, left: 60, right: 60, color: "#ffffff", fontSize: 56, fontWeight: 800, lineHeight: 1.16 }}>
        <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={16} radius={16} paddingX={16}>
          Classic vs Bento
        </MarkerHighlight>
        <br />
        कौन-सा डिज़ाइन चुनेंगे?
      </div>

      <div style={{ position: "absolute", top: 376, left: "50%", translate: "-50% 0px", display: "flex", alignItems: "center", gap: 38 }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
          <PhoneFrame screens={[{ src: "pharmacy/mobile/mob-index-hero.png", fromFrame: 0 }]} url="index.html" width={310} height={616} tiltDeg={-4} startFrame={8} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
          <PhoneFrame screens={[{ src: "pharmacy/mobile/mob-bento-hero.png", fromFrame: 0 }]} url="bento-ui.html" width={310} height={616} tiltDeg={4} startFrame={22} />
        </div>
      </div>

      <div style={{ position: "absolute", top: 626, left: "50%", translate: "-50% 0px", width: 84, height: 84, borderRadius: 99, background: "#facc15", border: "4px solid #0a0f0d", color: "#0a0f0d", fontSize: 32, fontWeight: 900, display: "flex", alignItems: "center", justifyContent: "center", zIndex: 25, boxShadow: "0 18px 36px rgba(0,0,0,0.4)" }}>
        VS
      </div>
    </AbsoluteFill>
  );
};

/* S2 PROBLEM — Ugly PDF-style sites lose trust in 2 seconds */
export const PH6Scene2Problem: React.FC = () => {
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="light" glowX="50%" glowY="34%" glowIntensity={1.08} />
      <LimeThread path="M -60 1500 C 310 1350, 760 1640, 1020 1460" startFrame={4} endFrame={52} color={palette.lightThread} strokeWidth={6} opacity={0.34} dotEnd={{ x: 1020, y: 1460 }} />
      <div style={{ position: "absolute", top: 96, left: 60 }}><TopBadge text="WHY DESIGN MATTERS" dark={false} /></div>
      <div style={{ position: "absolute", top: 164, left: 60, right: 60, color: "#0a0f0d", fontSize: 55, fontWeight: 800, lineHeight: 1.18 }}>
        उलझी हुई वेबसाइट =
        <br />
        <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={16} radius={14} paddingX={14}>2 सेकंड में Close!</MarkerHighlight>
      </div>
      <div style={{ position: "absolute", top: 376, left: 56, width: 472, height: 554, borderRadius: 34, overflow: "hidden", border: "3px solid #0a0f0d", background: "#e0f2fe", boxShadow: "0 24px 52px rgba(5,46,27,0.2)" }}>
        <Img src={staticFile("medical-shop/s7-sharma-ji-stressed.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
      </div>
      <div style={{ position: "absolute", top: 416, right: 56, width: 468, display: "flex", flexDirection: "column", gap: 22 }}>
        {["Ugly Copy-Paste Template", "Hard To Read On Phone", "Customers Lose Trust"].map((t) => (
          <div key={t} style={{ background: "#ffffff", border: "2.5px solid #0a0f0d", borderRadius: 24, padding: "24px 26px", fontSize: 28, fontWeight: 800, color: "#0a0f0d", display: "flex", alignItems: "center", gap: 14, boxShadow: "0 14px 30px rgba(5,46,27,0.12)" }}>
            <span style={{ width: 40, height: 40, borderRadius: 99, background: "#dc2626", color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>✕</span>
            {t}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* S3 CLASSIC UI */
export const PH6Scene3Classic: React.FC = () => {
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="dark" glowX="50%" glowY="34%" glowIntensity={1.15} />
      <LimeThread path="M -60 1500 C 310 1350, 740 1630, 1020 1440" startFrame={4} endFrame={52} color={palette.heroThread} strokeWidth={6} opacity={0.44} dotEnd={{ x: 1020, y: 1440 }} />
      <div style={{ position: "absolute", top: 96, left: 60 }}><TopBadge text="OPTION 01 · CLASSIC UI" dark /></div>
      <div style={{ position: "absolute", top: 164, left: 60, right: 60, color: "#ffffff", fontSize: 55, fontWeight: 800, lineHeight: 1.18 }}>
        1. <span style={{ color: "#facc15" }}>Classic Clinical</span> Trust
        <br />
        साफ टेबल &amp; <span style={{ display: "inline-block", position: "relative" }}>सीधी जानकारी<WavyUnderline color="#facc15" startFrame={22} strokeWidth={5} /></span>
      </div>
      <div style={{ position: "absolute", top: 374, left: 46, zIndex: 2 }}>
        <BrowserFrame src="pharmacy/index-hero.png" secondarySrc="pharmacy/index-inventory.png" swapFrame={190} url="index.html · Classic UI" badgeLabel="CLASSIC" width={736} height={486} tiltDeg={-1.5} startFrame={8} />
      </div>
      <div style={{ position: "absolute", top: 356, right: 50, zIndex: 12 }}>
        <PhoneFrame screens={[{ src: "pharmacy/mobile/mob-index-hero.png", fromFrame: 0 }]} url="index.html" width={318} height={640} tiltDeg={3} startFrame={20} />
      </div>
      <PillPopup icon={<IconCheckCircle color="#0a0f0d" size={24} />} iconBg="#facc15" text="Easy For Every Age Group" startFrame={46} style={{ position: "absolute", top: 932, left: 56, zIndex: 20 }} />
    </AbsoluteFill>
  );
};

/* S4 MODERN BENTO UI */
export const PH6Scene4Bento: React.FC = () => {
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="light" glowX="50%" glowY="34%" glowIntensity={1.1} />
      <LimeThread path="M -60 1500 C 310 1350, 760 1640, 1020 1460" startFrame={4} endFrame={52} color={palette.lightThread} strokeWidth={6} opacity={0.34} dotEnd={{ x: 1020, y: 1460 }} />
      <div style={{ position: "absolute", top: 96, left: 60 }}><TopBadge text="OPTION 02 · MODERN BENTO UI" dark={false} /></div>
      <div style={{ position: "absolute", top: 164, left: 60, right: 60, color: "#0a0f0d", fontSize: 55, fontWeight: 800, lineHeight: 1.18 }}>
        2. <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={16} radius={14} paddingX={14}>Modern Bento UI</MarkerHighlight>
        <br />
        ग्लास नैव, सर्च &amp; स्मार्ट कार्ड!
      </div>
      <div style={{ position: "absolute", top: 374, left: 46, zIndex: 2 }}>
        <BrowserFrame src="pharmacy/bento-hero.png" secondarySrc="pharmacy/bento-license.png" swapFrame={190} url="bento-ui.html · Modern Bento" badgeLabel="BENTO" width={736} height={486} darkRim tiltDeg={-1.5} startFrame={8} />
      </div>
      <div style={{ position: "absolute", top: 356, right: 50, zIndex: 12 }}>
        <PhoneFrame screens={[{ src: "pharmacy/mobile/mob-bento-hero.png", fromFrame: 0 }, { src: "pharmacy/mobile/mob-bento-license.png", cropTop: 145, fromFrame: 210 }]} url="bento-ui.html" width={318} height={640} tiltDeg={3} startFrame={18} />
      </div>
      <PillPopup icon={<IconCheckCircle color="#0a0f0d" size={24} />} iconBg="#facc15" text="Grid / Table View Toggle" startFrame={48} dark style={{ position: "absolute", top: 932, left: 56, zIndex: 20 }} />
    </AbsoluteFill>
  );
};

export const PH6Scene5CTA: React.FC = () => (
  <PharmacyCtaScene
    headlineTop="दोनों एक ही"
    headlineAccent="Admin Panel से!"
    ctaLabel="CLASSIC या BENTO? 👇"
    keyword="BENTO"
    footerText="Comment CLASSIC or BENTO"
    phoneSrc="pharmacy/mobile/mob-bento-hero.png"
    phoneCropTop={0}
    typeStartFrame={120}
    typeEndFrame={175}
  />
);
