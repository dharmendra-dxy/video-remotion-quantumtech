import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { IconCheckCircle, IconSearch, IconZap } from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { MarkerHighlight, PillPopup, TopBadge, WavyUnderline } from "../../components/Popups";
import { FONT_FAMILY } from "../../design";
import { useTheme } from "../../theme";
import { BrowserFrame } from "../ph1/BrowserFrame";
import { PharmacyCtaScene } from "../shared/PharmacyCtaScene";
import { PhoneFrame } from "../shared/PhoneFrame";

const PH_FONT = `'Noto Sans Devanagari', 'Plus Jakarta Sans', ${FONT_FAMILY}`;

/* S1 HOOK — Expense vs Growth Asset */
export const PH8Scene1Hook: React.FC = () => {
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="dark" glowX="50%" glowY="34%" glowIntensity={1.15} />
      <LimeThread path="M -60 1500 C 280 1340, 740 1620, 1020 1430" startFrame={8} endFrame={60} color={palette.heroThread} strokeWidth={6} opacity={0.46} dotEnd={{ x: 1020, y: 1430 }} />
      <div style={{ position: "absolute", top: 96, left: 60 }}><TopBadge text="BUSINESS MINDSET SHIFT" dark /></div>
      <div style={{ position: "absolute", top: 164, left: 60, right: 60, color: "#ffffff", fontSize: 56, fontWeight: 800, lineHeight: 1.16 }}>
        वेबसाइट सिर्फ <span style={{ color: "#facc15" }}>खर्चा</span> नहीं…
        <br />
        आपकी <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={24} radius={16} paddingX={16}>सबसे बड़ी ताकत!</MarkerHighlight>
      </div>

      <div style={{ position: "absolute", top: 418, left: 56, right: 56, display: "flex", gap: 24 }}>
        <div style={{ flex: 1, height: 320, borderRadius: 30, background: "#ffffff", border: "3px solid #0a0f0d", padding: 30, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <span style={{ alignSelf: "flex-start", background: "#fee2e2", color: "#dc2626", padding: "8px 16px", borderRadius: 99, fontSize: 20, fontWeight: 800 }}>OLD THINKING ✕</span>
          <div style={{ fontSize: 34, fontWeight: 900, color: "#0a0f0d" }}>“Sirf Sarkari Kharcha”</div>
        </div>
        <div style={{ flex: 1, height: 320, borderRadius: 30, background: "#0a0f0d", border: "3px solid #facc15", padding: 30, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <span style={{ alignSelf: "flex-start", background: "#facc15", color: "#0a0f0d", padding: "8px 16px", borderRadius: 99, fontSize: 20, fontWeight: 800 }}>GROWTH ASSET ✓</span>
          <div style={{ fontSize: 34, fontWeight: 900, color: "#ffffff" }}>Direct Calls + Local Trust</div>
        </div>
      </div>

      <PillPopup icon={<IconZap color="#0a0f0d" size={24} />} iconBg="#facc15" text="Compliance + Local Customers" startFrame={95} dark style={{ position: "absolute", top: 824, left: "50%", translate: "-50% 0px", zIndex: 20 }} />
    </AbsoluteFill>
  );
};

/* S2 LOST PATIENT */
export const PH8Scene2LostPatient: React.FC = () => {
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="light" glowX="50%" glowY="34%" glowIntensity={1.08} />
      <LimeThread path="M -60 1500 C 310 1350, 760 1640, 1020 1460" startFrame={4} endFrame={52} color={palette.lightThread} strokeWidth={6} opacity={0.34} dotEnd={{ x: 1020, y: 1460 }} />
      <div style={{ position: "absolute", top: 96, left: 60 }}><TopBadge text="WHERE LOCAL PATIENTS GO" dark={false} /></div>
      <div style={{ position: "absolute", top: 164, left: 60, right: 60, color: "#0a0f0d", fontSize: 55, fontWeight: 800, lineHeight: 1.18 }}>
        ऑनलाइन नहीं दिखे तो
        <br />
        ग्राहक <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={22} radius={14} paddingX={14}>बड़ी चेन</MarkerHighlight> चला जाता है!
      </div>
      <div style={{ position: "absolute", top: 376, left: 56, width: 472, height: 554, borderRadius: 34, overflow: "hidden", border: "3px solid #0a0f0d", background: "#e0f2fe", boxShadow: "0 24px 52px rgba(5,46,27,0.2)" }}>
        <Img src={staticFile("medical-shop/s7-sharma-ji-stressed.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
      </div>
      <div style={{ position: "absolute", top: 416, right: 56, width: 468, display: "flex", flexDirection: "column", gap: 22 }}>
        {["Checks Stock On Phone", "No Website Found", "Goes To Chain Pharmacy"].map((t, i) => (
          <div key={t} style={{ background: i === 2 ? "#0a0f0d" : "#ffffff", border: `2.5px solid ${i === 2 ? "#facc15" : "#0a0f0d"}`, borderRadius: 24, padding: "24px 26px", fontSize: 27, fontWeight: 800, color: i === 2 ? "#facc15" : "#0a0f0d", boxShadow: "0 14px 30px rgba(5,46,27,0.12)" }}>
            {i + 1}. {t}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* S3 BRAND/GENERIC SEARCH */
export const PH8Scene3Search: React.FC = () => {
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="dark" glowX="50%" glowY="34%" glowIntensity={1.15} />
      <LimeThread path="M -60 1500 C 310 1350, 740 1630, 1020 1440" startFrame={4} endFrame={52} color={palette.heroThread} strokeWidth={6} opacity={0.44} dotEnd={{ x: 1020, y: 1440 }} />
      <div style={{ position: "absolute", top: 96, left: 60 }}><TopBadge text="TRANSPARENCY ONLY · LEGAL" dark /></div>
      <div style={{ position: "absolute", top: 164, left: 60, right: 60, color: "#ffffff", fontSize: 55, fontWeight: 800, lineHeight: 1.18 }}>
        दवाई <span style={{ color: "#facc15" }}>सर्च करें, रेट देखें</span>
        <br />
        <span style={{ display: "inline-block", position: "relative" }}>सीधे काउंटर आएँ!<WavyUnderline color="#facc15" startFrame={20} strokeWidth={5} /></span>
      </div>
      <div style={{ position: "absolute", top: 374, left: 46, zIndex: 2 }}>
        <BrowserFrame src="pharmacy/bento-medicines.png" url="bento-ui.html#medicines" badgeLabel="SEARCH" width={736} height={486} tiltDeg={-1.5} startFrame={8} />
      </div>
      <div style={{ position: "absolute", top: 356, right: 50, zIndex: 12 }}>
        <PhoneFrame screens={[{ src: "pharmacy/mobile/mob-bento-meds.png", cropTop: 120, fromFrame: 0 }]} url="guptamedicalstore.in" width={318} height={640} tiltDeg={3} startFrame={18} />
      </div>
      <PillPopup icon={<IconSearch color="#0a0f0d" size={24} />} iconBg="#facc15" text="No Illegal Online Rx Sale" startFrame={44} style={{ position: "absolute", top: 932, left: 56, zIndex: 20 }} />
    </AbsoluteFill>
  );
};

/* S4 CALL / WHATSAPP / MAPS */
export const PH8Scene4Contact: React.FC = () => {
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="light" glowX="50%" glowY="34%" glowIntensity={1.1} />
      <LimeThread path="M -60 1500 C 310 1350, 760 1640, 1020 1460" startFrame={4} endFrame={52} color={palette.lightThread} strokeWidth={6} opacity={0.34} dotEnd={{ x: 1020, y: 1460 }} />
      <div style={{ position: "absolute", top: 96, left: 60 }}><TopBadge text="DIRECT LOCAL CONVERSION" dark={false} /></div>
      <div style={{ position: "absolute", top: 164, left: 60, right: 60, color: "#0a0f0d", fontSize: 55, fontWeight: 800, lineHeight: 1.18 }}>
        1-Click <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={14} radius={14} paddingX={14}>Call, WhatsApp</MarkerHighlight>
        <br />
        &amp; Google Maps डायरेक्शन!
      </div>
      <div style={{ position: "absolute", top: 374, left: 46, zIndex: 2 }}>
        <BrowserFrame src="pharmacy/bento-qr.png" url="bento-ui.html#qr-contact" badgeLabel="GROW" width={736} height={486} darkRim tiltDeg={-1.5} startFrame={8} />
      </div>
      <div style={{ position: "absolute", top: 356, right: 50, zIndex: 12 }}>
        <PhoneFrame screens={[{ src: "pharmacy/mobile/mob-bento-contact.png", cropTop: 120, fromFrame: 0 }]} url="guptamedicalstore.in" width={318} height={640} tiltDeg={3} startFrame={18} />
      </div>
      <PillPopup icon={<IconCheckCircle color="#0a0f0d" size={24} />} iconBg="#facc15" text="Rule ✓ · Trust ✓ · Calls ✓" startFrame={46} dark style={{ position: "absolute", top: 932, left: 56, zIndex: 20 }} />
    </AbsoluteFill>
  );
};

export const PH8Scene5CTA: React.FC = () => (
  <PharmacyCtaScene
    headlineTop="अपने स्टोर की"
    headlineAccent="ग्रोथ शुरू करें!"
    ctaLabel="Growth Demo के लिए 👇"
    keyword="GROW"
    footerText="Call • WhatsApp • Google Maps"
    phoneSrc="pharmacy/mobile/mob-bento-contact.png"
    phoneCropTop={120}
    typeStartFrame={24}
    typeEndFrame={64}
  />
);
