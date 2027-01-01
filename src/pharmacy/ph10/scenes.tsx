import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { IconCheckCircle, IconLayers } from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { MarkerHighlight, PillPopup, TopBadge, WavyUnderline } from "../../components/Popups";
import { FONT_FAMILY } from "../../design";
import { useTheme } from "../../theme";
import { BrowserFrame } from "../ph1/BrowserFrame";
import { PharmacyCtaScene } from "../shared/PharmacyCtaScene";
import { PhoneFrame } from "../shared/PhoneFrame";

const PH_FONT = `'Noto Sans Devanagari', 'Plus Jakarta Sans', ${FONT_FAMILY}`;

/* S1 HOOK — "Mujhe Coding Nahi Aati!" */
export const PH10Scene1Hook: React.FC = () => {
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="dark" glowX="50%" glowY="34%" glowIntensity={1.15} />
      <LimeThread path="M -60 1500 C 280 1340, 740 1620, 1020 1430" startFrame={8} endFrame={60} color={palette.heroThread} strokeWidth={6} opacity={0.46} dotEnd={{ x: 1020, y: 1430 }} />
      <div style={{ position: "absolute", top: 96, left: 60 }}><TopBadge text="60-SECOND ADMIN TOUR" dark /></div>
      <div style={{ position: "absolute", top: 164, left: 60, right: 60, color: "#ffffff", fontSize: 55, fontWeight: 800, lineHeight: 1.18 }}>
        “मुझे <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={16} radius={16} paddingX={16}>कोडिंग नहीं आती</MarkerHighlight>…
        <br />
        क्या वेबसाइट संभाल पाऊँगा?”
      </div>
      <div style={{ position: "absolute", top: 386, left: "50%", translate: "-50% 0px", width: 520, height: 540, borderRadius: 34, overflow: "hidden", border: "3px solid rgba(250,204,21,0.8)", background: "#e0f2fe", boxShadow: "0 28px 60px rgba(0,0,0,0.42)" }}>
        <Img src={staticFile("medical-shop/s7-sharma-ji-stressed.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
      </div>
      <PillPopup icon={<IconCheckCircle color="#0a0f0d" size={24} />} iconBg="#facc15" text="Every 2nd Owner Asks This!" startFrame={60} dark style={{ position: "absolute", top: 962, left: "50%", translate: "-50% 0px", zIndex: 20 }} />
    </AbsoluteFill>
  );
};

/* S2 WHATSAPP EASY REASSURANCE */
export const PH10Scene2WhatsappEasy: React.FC = () => {
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="light" glowX="50%" glowY="34%" glowIntensity={1.1} />
      <LimeThread path="M -60 1500 C 310 1350, 760 1640, 1020 1460" startFrame={4} endFrame={52} color={palette.lightThread} strokeWidth={6} opacity={0.34} dotEnd={{ x: 1020, y: 1460 }} />
      <div style={{ position: "absolute", top: 96, left: 60 }}><TopBadge text="ZERO TECH SKILLS NEEDED" dark={false} /></div>
      <div style={{ position: "absolute", top: 164, left: 60, right: 60, color: "#0a0f0d", fontSize: 55, fontWeight: 800, lineHeight: 1.18 }}>
        <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={14} radius={14} paddingX={14}>WhatsApp चला लेते हैं?</MarkerHighlight>
        <br />
        तो ये भी आराम से चलेगा!
      </div>
      <div style={{ position: "absolute", top: 374, left: 46, zIndex: 2 }}>
        <BrowserFrame src="pharmacy/admin-overview.png" url="admin.html · Dashboard" badgeLabel="EASY" width={736} height={486} zoomFrom={1} zoomTo={1.015} panYFrom={0} panYTo={-4} darkRim tiltDeg={-1.5} startFrame={8} />
      </div>
      <div style={{ position: "absolute", top: 356, right: 50, zIndex: 12 }}>
        <PhoneFrame screens={[{ src: "pharmacy/mobile/mob-bento-hero.png", fromFrame: 0 }]} url="guptamedicalstore.in" width={318} height={640} tiltDeg={3} startFrame={18} />
      </div>
      <PillPopup icon={<IconCheckCircle color="#0a0f0d" size={24} />} iconBg="#facc15" text="Full Tour in Under 60 Seconds" startFrame={44} dark style={{ position: "absolute", top: 932, left: 56, zIndex: 20 }} />
    </AbsoluteFill>
  );
};

/* S3 OVERVIEW -> ADD NEW MEDICINE MODAL */
export const PH10Scene3OverviewAdd: React.FC = () => {
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="dark" glowX="50%" glowY="34%" glowIntensity={1.15} />
      <LimeThread path="M -60 1500 C 310 1350, 740 1630, 1020 1440" startFrame={4} endFrame={52} color={palette.heroThread} strokeWidth={6} opacity={0.44} dotEnd={{ x: 1020, y: 1440 }} />
      <div style={{ position: "absolute", top: 96, left: 60 }}><TopBadge text="STEP 1 · OVERVIEW & ADD MEDICINE" dark /></div>
      <div style={{ position: "absolute", top: 164, left: 60, right: 60, color: "#ffffff", fontSize: 54, fontWeight: 800, lineHeight: 1.18 }}>
        सिंपल फॉर्म: <span style={{ color: "#facc15" }}>नाम, MRP,</span>
        <br />
        स्टॉक &amp; <span style={{ display: "inline-block", position: "relative" }}>Rx बटन → SAVE!<WavyUnderline color="#facc15" startFrame={22} strokeWidth={5} /></span>
      </div>
      <div style={{ position: "absolute", top: 360, left: "50%", translate: "-50% 0px" }}>
        <BrowserFrame
          src="pharmacy/admin-overview.png"
          secondarySrc="pharmacy/admin-add-med.png"
          swapFrame={190}
          url="admin.html → Add Medicine"
          badgeLabel="SAVE"
          width={956}
          height={592}
          zoomFrom={1}
          zoomTo={1.015}
          panYFrom={0}
          panYTo={-4}
          startFrame={8}
        />
      </div>
      <PillPopup icon={<IconLayers color="#0a0f0d" size={24} />} iconBg="#facc15" text="In / Low / Out-of-Stock KPIs" startFrame={44} tiltDeg={-1.5} style={{ position: "absolute", top: 992, left: 54, zIndex: 20 }} />
      <PillPopup icon={<IconCheckCircle color="#0a0f0d" size={24} />} iconBg="#86efac" text="1-Click Rx Toggle Switch" startFrame={220} tiltDeg={1.8} dark style={{ position: "absolute", top: 996, right: 54, zIndex: 20 }} />
    </AbsoluteFill>
  );
};

/* S4 RAPID TOUR (Profile -> Pharmacist -> Bulk CSV -> QR Settings) */
export const PH10Scene4RapidTour: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const tabs = [
    { label: "License", src: "pharmacy/admin-profile.png" },
    { label: "Pharmacist", src: "pharmacy/admin-pharmacist.png" },
    { label: "Bulk CSV", src: "pharmacy/admin-bulk.png" },
    { label: "QR Download", src: "pharmacy/admin-settings.png" },
  ];
  const activeIdx = Math.min(3, Math.floor(interpolate(frame, [0, 320], [0, 4], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })));
  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="light" glowX="50%" glowY="34%" glowIntensity={1.1} />
      <LimeThread path="M -60 1500 C 310 1350, 760 1640, 1020 1460" startFrame={4} endFrame={52} color={palette.lightThread} strokeWidth={6} opacity={0.34} dotEnd={{ x: 1020, y: 1460 }} />
      <div style={{ position: "absolute", top: 96, left: 60 }}><TopBadge text="STEP 2 · EVERYTHING IN 1 PLACE" dark={false} /></div>
      <div style={{ position: "absolute", top: 164, left: 60, right: 60, color: "#0a0f0d", fontSize: 54, fontWeight: 800, lineHeight: 1.18 }}>
        Save होते ही{" "}
        <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={12} radius={14} paddingX={14}>वेबसाइट लाइव!</MarkerHighlight>
      </div>

      {/* Animated tab switcher pills */}
      <div style={{ position: "absolute", top: 288, left: 60, right: 60, display: "flex", gap: 12, justifyContent: "center" }}>
        {tabs.map((t, i) => (
          <div key={t.label} style={{ padding: "10px 22px", borderRadius: 999, background: i === activeIdx ? "#0a0f0d" : "#ffffff", border: `2px solid ${i === activeIdx ? "#facc15" : "#cbd5e1"}`, color: i === activeIdx ? "#facc15" : "#475569", fontSize: 22, fontWeight: 800 }}>
            {t.label}
          </div>
        ))}
      </div>

      <div style={{ position: "absolute", top: 368, left: "50%", translate: "-50% 0px" }}>
        <BrowserFrame
          src={tabs[activeIdx].src}
          url={`admin.html → ${tabs[activeIdx].label}`}
          badgeLabel="LIVE"
          width={956}
          height={588}
          zoomFrom={1}
          zoomTo={1.01}
          panYFrom={0}
          panYTo={0}
          darkRim
          startFrame={0}
        />
      </div>

      <PillPopup icon={<IconCheckCircle color="#0a0f0d" size={24} />} iconBg="#facc15" text="Full Setup & Team Training Included!" startFrame={140} dark style={{ position: "absolute", top: 994, left: "50%", translate: "-50% 0px", zIndex: 20 }} />
    </AbsoluteFill>
  );
};

export const PH10Scene5CTA: React.FC = () => (
  <PharmacyCtaScene
    headlineTop="खुद चलाकर"
    headlineAccent="देखिए लाइव डेमो!"
    ctaLabel="Full Admin Demo 👇"
    keyword="DEMO"
    footerText="Setup • Training • Support Included"
    phoneSrc="pharmacy/mobile/mob-bento-hero.png"
    phoneCropTop={0}
    typeStartFrame={78}
    typeEndFrame={122}
  />
);
