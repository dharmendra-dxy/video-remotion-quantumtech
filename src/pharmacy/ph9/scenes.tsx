import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { IconCheckCircle, IconClock, IconShieldCheck } from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { MarkerHighlight, PillPopup, TopBadge, WavyUnderline } from "../../components/Popups";
import { FONT_FAMILY } from "../../design";
import { useTheme } from "../../theme";
import { BrowserFrame } from "../ph1/BrowserFrame";
import { PharmacyCtaScene } from "../shared/PharmacyCtaScene";
import { PhoneFrame } from "../shared/PhoneFrame";

const PH_FONT = `'Noto Sans Devanagari', 'Plus Jakarta Sans', ${FONT_FAMILY}`;

/* S1 HOOK — Certificate on Wall vs Missing On Phone */
export const PH9Scene1Hook: React.FC = () => {
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="dark" glowX="50%" glowY="34%" glowIntensity={1.15} />
      <LimeThread path="M -60 1500 C 280 1340, 740 1620, 1020 1430" startFrame={8} endFrame={60} color={palette.heroThread} strokeWidth={6} opacity={0.46} dotEnd={{ x: 1020, y: 1430 }} />
      <div style={{ position: "absolute", top: 96, left: 60 }}><TopBadge text="THE SECTION EVERYONE FORGETS" dark /></div>
      <div style={{ position: "absolute", top: 164, left: 60, right: 60, color: "#ffffff", fontSize: 54, fontWeight: 800, lineHeight: 1.18 }}>
        दीवार पर सर्टिफिकेट है…
        <br />
        क्या <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={22} radius={16} paddingX={16}>फोन पर दिखता है?</MarkerHighlight>
      </div>
      <div style={{ position: "absolute", top: 386, left: 56, right: 56, display: "flex", gap: 24, alignItems: "center" }}>
        <div style={{ flex: 1, height: 470, borderRadius: 32, overflow: "hidden", border: "3px solid rgba(250,204,21,0.78)", background: "#e0f2fe", boxShadow: "0 26px 56px rgba(0,0,0,0.4)" }}>
          <Img src={staticFile("medical-shop/s3-drug-license.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center" }} />
        </div>
        <div style={{ flex: 1, height: 470, borderRadius: 32, background: "#0a0f0d", border: "3px solid #facc15", padding: 34, display: "flex", flexDirection: "column", justifyContent: "space-between", boxShadow: "0 26px 56px rgba(0,0,0,0.4)" }}>
          <span style={{ alignSelf: "flex-start", background: "#dc2626", color: "#fff", padding: "8px 18px", borderRadius: 99, fontSize: 20, fontWeight: 800 }}>FSDA CHECK</span>
          <div style={{ fontSize: 34, fontWeight: 900, color: "#ffffff", lineHeight: 1.24 }}>
            Inspector asks for{" "}
            <span style={{ color: "#facc15" }}>online pharmacist proof!</span>
          </div>
          <div style={{ fontSize: 22, fontWeight: 700, color: "#86efac" }}>
            Photo • UPPC No. • Duty Hours
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* S2 MISSING DETAILS */
export const PH9Scene2Missing: React.FC = () => {
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="light" glowX="50%" glowY="34%" glowIntensity={1.08} />
      <LimeThread path="M -60 1500 C 310 1350, 760 1640, 1020 1460" startFrame={4} endFrame={52} color={palette.lightThread} strokeWidth={6} opacity={0.34} dotEnd={{ x: 1020, y: 1460 }} />
      <div style={{ position: "absolute", top: 96, left: 60 }}><TopBadge text="WHY NOTICES HAPPEN" dark={false} /></div>
      <div style={{ position: "absolute", top: 164, left: 60, right: 60, color: "#0a0f0d", fontSize: 55, fontWeight: 800, lineHeight: 1.18 }}>
        अधूरी जानकारी =
        <br />
        <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={18} radius={14} paddingX={14}>सीधा FSDA नोटिस!</MarkerHighlight>
      </div>
      <div style={{ position: "absolute", top: 376, left: 56, width: 472, height: 554, borderRadius: 34, overflow: "hidden", border: "3px solid #0a0f0d", background: "#e0f2fe", boxShadow: "0 24px 52px rgba(5,46,27,0.2)" }}>
        <Img src={staticFile("medical-shop/s7-sharma-ji-stressed.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
      </div>
      <div style={{ position: "absolute", top: 416, right: 56, width: 468, display: "flex", flexDirection: "column", gap: 22 }}>
        {["Pharmacist Photo Missing", "No UPPC Reg. Number", "Duty Timing Missing"].map((t) => (
          <div key={t} style={{ background: "#ffffff", border: "2.5px solid #0a0f0d", borderRadius: 24, padding: "24px 26px", fontSize: 27, fontWeight: 800, color: "#0a0f0d", display: "flex", alignItems: "center", gap: 14, boxShadow: "0 14px 30px rgba(5,46,27,0.12)" }}>
            <span style={{ width: 40, height: 40, borderRadius: 99, background: "#dc2626", color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>✕</span>
            {t}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* S3 PHARMACIST SPOTLIGHT */
export const PH9Scene3Spotlight: React.FC = () => {
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="dark" glowX="50%" glowY="34%" glowIntensity={1.15} />
      <LimeThread path="M -60 1500 C 310 1350, 740 1630, 1020 1440" startFrame={4} endFrame={52} color={palette.heroThread} strokeWidth={6} opacity={0.44} dotEnd={{ x: 1020, y: 1440 }} />
      <div style={{ position: "absolute", top: 96, left: 60 }}><TopBadge text="PHARMACIST SPOTLIGHT" dark /></div>
      <div style={{ position: "absolute", top: 164, left: 60, right: 60, color: "#ffffff", fontSize: 54, fontWeight: 800, lineHeight: 1.18 }}>
        फोटो, <span style={{ color: "#facc15" }}>UPPC नंबर</span> &amp; टाइमिंग
        <br />
        <span style={{ display: "inline-block", position: "relative" }}>क्रिस्टल क्लियर!<WavyUnderline color="#facc15" startFrame={22} strokeWidth={5} /></span>
      </div>
      <div style={{ position: "absolute", top: 374, left: 46, zIndex: 2 }}>
        <BrowserFrame src="pharmacy/bento-pharmacist.png" secondarySrc="pharmacy/index-pharmacist.png" swapFrame={195} url="guptamedicalstore.in/#pharmacist" badgeLabel="UPPC" width={736} height={486} tiltDeg={-1.5} startFrame={8} />
      </div>
      <div style={{ position: "absolute", top: 356, right: 50, zIndex: 12 }}>
        <PhoneFrame screens={[{ src: "pharmacy/mobile/mob-bento-pharmacist.png", cropTop: 130, fromFrame: 0 }]} url="guptamedicalstore.in" width={318} height={640} tiltDeg={3} startFrame={18} />
      </div>
      <PillPopup icon={<IconShieldCheck color="#0a0f0d" size={24} />} iconBg="#facc15" text="UPPC/2014/48291 · Verified" startFrame={46} style={{ position: "absolute", top: 932, left: 56, zIndex: 20 }} />
    </AbsoluteFill>
  );
};

/* S4 ADMIN 30-SECOND UPDATE */
export const PH9Scene4AdminEdit: React.FC = () => {
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="light" glowX="50%" glowY="34%" glowIntensity={1.1} />
      <LimeThread path="M -60 1500 C 310 1350, 760 1640, 1020 1460" startFrame={4} endFrame={52} color={palette.lightThread} strokeWidth={6} opacity={0.34} dotEnd={{ x: 1020, y: 1460 }} />
      <div style={{ position: "absolute", top: 96, left: 60 }}><TopBadge text="ADMIN → PHARMACIST TAB" dark={false} /></div>
      <div style={{ position: "absolute", top: 164, left: 60, right: 60, color: "#0a0f0d", fontSize: 54, fontWeight: 800, lineHeight: 1.18 }}>
        फार्मासिस्ट बदलें?
        <br />
        <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={14} radius={14} paddingX={14}>30 सेकंड में अपडेट!</MarkerHighlight>
      </div>
      <div style={{ position: "absolute", top: 360, left: "50%", translate: "-50% 0px" }}>
        <BrowserFrame src="pharmacy/admin-pharmacist.png" url="admin.html → Pharmacist" badgeLabel="EDIT" width={956} height={592} zoomFrom={1} zoomTo={1.015} panYFrom={0} panYTo={-4} darkRim startFrame={8} />
      </div>
      <PillPopup icon={<IconClock color="#0a0f0d" size={24} />} iconBg="#facc15" text="Instant Public Sync" startFrame={42} dark style={{ position: "absolute", top: 992, left: 56, zIndex: 20 }} />
      <PillPopup icon={<IconCheckCircle color="#0a0f0d" size={24} />} iconBg="#86efac" text="No Developer Needed" startFrame={76} style={{ position: "absolute", top: 996, right: 56, zIndex: 20 }} />
    </AbsoluteFill>
  );
};

export const PH9Scene5CTA: React.FC = () => (
  <PharmacyCtaScene
    headlineTop="पूरा भरोसेमंद"
    headlineAccent="फार्मासिस्ट सेटअप!"
    ctaLabel="Live Demo के लिए 👇"
    keyword="PHARMACIST"
    footerText="Photo • UPPC No. • Duty Hours"
    phoneSrc="pharmacy/mobile/mob-bento-pharmacist.png"
    phoneCropTop={130}
    typeStartFrame={40}
    typeEndFrame={106}
  />
);
