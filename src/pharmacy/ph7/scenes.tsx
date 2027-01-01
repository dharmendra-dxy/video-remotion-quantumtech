import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { IconCheckCircle, IconShieldCheck } from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { MarkerHighlight, PillPopup, TopBadge, WavyUnderline } from "../../components/Popups";
import { FONT_FAMILY, SPRING_POP } from "../../design";
import { useTheme } from "../../theme";
import { BrowserFrame } from "../ph1/BrowserFrame";
import { PharmacyCtaScene } from "../shared/PharmacyCtaScene";
import { PhoneFrame } from "../shared/PhoneFrame";

const PH_FONT = `'Noto Sans Devanagari', 'Plus Jakarta Sans', ${FONT_FAMILY}`;

/* S1 HOOK — Drive PDF Shortcut Trap */
export const PH7Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const stampScale = interpolate(frame, [130, 144], [2.2, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" });
  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="dark" glowX="50%" glowY="34%" glowIntensity={1.15} />
      <LimeThread path="M -60 1500 C 280 1340, 740 1620, 1020 1430" startFrame={8} endFrame={60} color={palette.heroThread} strokeWidth={6} opacity={0.46} dotEnd={{ x: 1020, y: 1430 }} />
      <div style={{ position: "absolute", top: 96, left: 60 }}><TopBadge text="DON'T DO THIS JUGAAD" dark /></div>
      <div style={{ position: "absolute", top: 164, left: 60, right: 60, color: "#ffffff", fontSize: 56, fontWeight: 800, lineHeight: 1.16 }}>
        <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={22} radius={16} paddingX={16}>Google Drive PDF</MarkerHighlight>
        <br />
        वाला QR लगाया है?
      </div>

      {/* Mock crooked blurry PDF sheet */}
      <div style={{ position: "absolute", top: 410, left: "50%", translate: "-50% 0px", width: 640, height: 470, borderRadius: 28, background: "#f1f5f9", border: "3px solid #0a0f0d", padding: 36, rotate: "-3deg", boxShadow: "0 28px 60px rgba(0,0,0,0.4)", display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ fontSize: 28, fontWeight: 900, color: "#475569" }}>scan_medicine_list_FINAL_v4.pdf</div>
        {[92, 78, 88, 62, 85, 70, 54].map((w, i) => (
          <div key={i} style={{ height: 18, width: `${w}%`, borderRadius: 8, background: "#cbd5e1", filter: "blur(1.5px)" }} />
        ))}
        <div style={{ marginTop: "auto", fontSize: 22, fontWeight: 700, color: "#64748b" }}>Page 1 of 15 · Blurry Scan · Not Searchable</div>

        <div style={{ position: "absolute", left: "50%", top: "48%", transform: `translate(-50%, -50%) rotate(-10deg) scale(${stampScale})`, opacity: interpolate(frame, [130, 136], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), background: "#dc2626", color: "#fff", border: "5px solid #facc15", borderRadius: 18, padding: "16px 38px", fontSize: 44, fontWeight: 900, whiteSpace: "nowrap", boxShadow: "0 18px 40px rgba(0,0,0,0.45)" }}>
          JUGAAD FAIL ✕
        </div>
      </div>
    </AbsoluteFill>
  );
};

/* S2 PROBLEM — 3 pain points */
export const PH7Scene2Problem: React.FC = () => {
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="light" glowX="50%" glowY="34%" glowIntensity={1.08} />
      <LimeThread path="M -60 1500 C 310 1350, 760 1640, 1020 1460" startFrame={4} endFrame={52} color={palette.lightThread} strokeWidth={6} opacity={0.34} dotEnd={{ x: 1020, y: 1460 }} />
      <div style={{ position: "absolute", top: 96, left: 60 }}><TopBadge text="WHY PDF QR FAILS" dark={false} /></div>
      <div style={{ position: "absolute", top: 164, left: 60, right: 60, color: "#0a0f0d", fontSize: 55, fontWeight: 800, lineHeight: 1.18 }}>
        15 पेज की <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={16} radius={14} paddingX={14}>धुँधली PDF</MarkerHighlight>
        <br />
        ग्राहक &amp; इंस्पेक्टर दोनों परेशान!
      </div>
      <div style={{ position: "absolute", top: 376, left: 56, width: 472, height: 554, borderRadius: 34, overflow: "hidden", border: "3px solid #0a0f0d", background: "#e0f2fe", boxShadow: "0 24px 52px rgba(5,46,27,0.2)" }}>
        <Img src={staticFile("medical-shop/s7-sharma-ji-stressed.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
      </div>
      <div style={{ position: "absolute", top: 416, right: 56, width: 468, display: "flex", flexDirection: "column", gap: 22 }}>
        {["Can't Search Medicines", "Zero Live Stock Status", "Reprint QR Every Update"].map((t) => (
          <div key={t} style={{ background: "#ffffff", border: "2.5px solid #0a0f0d", borderRadius: 24, padding: "24px 26px", fontSize: 27, fontWeight: 800, color: "#0a0f0d", display: "flex", alignItems: "center", gap: 14, boxShadow: "0 14px 30px rgba(5,46,27,0.12)" }}>
            <span style={{ width: 40, height: 40, borderRadius: 99, background: "#dc2626", color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>✕</span>
            {t}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* S3 PRO QR STANDEE */
export const PH7Scene3Standee: React.FC = () => {
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="dark" glowX="50%" glowY="34%" glowIntensity={1.15} />
      <LimeThread path="M -60 1500 C 310 1350, 740 1630, 1020 1440" startFrame={4} endFrame={52} color={palette.heroThread} strokeWidth={6} opacity={0.44} dotEnd={{ x: 1020, y: 1440 }} />
      <div style={{ position: "absolute", top: 96, left: 60 }}><TopBadge text="THE PROFESSIONAL WAY" dark /></div>
      <div style={{ position: "absolute", top: 164, left: 60, right: 60, color: "#ffffff", fontSize: 55, fontWeight: 800, lineHeight: 1.18 }}>
        असली <span style={{ color: "#facc15" }}>QR Counter Standee</span>
        <br />
        PNG डाउनलोड &amp; <span style={{ display: "inline-block", position: "relative" }}>प्रिंट करें!<WavyUnderline color="#facc15" startFrame={22} strokeWidth={5} /></span>
      </div>
      <div style={{ position: "absolute", top: 358, left: "50%", translate: "-50% 0px" }}>
        <BrowserFrame src="pharmacy/bento-qr.png" secondarySrc="pharmacy/index-qr.png" swapFrame={190} url="guptamedicalstore.in/#qr-code" badgeLabel="PRO QR" width={956} height={592} startFrame={8} />
      </div>
      <PillPopup icon={<IconShieldCheck color="#0a0f0d" size={24} />} iconBg="#facc15" text="A5 / A6 Matte Laminated" startFrame={46} tiltDeg={-1.5} style={{ position: "absolute", top: 992, left: 56, zIndex: 20 }} />
      <PillPopup icon={<IconCheckCircle color="#0a0f0d" size={24} />} iconBg="#86efac" text="1 Permanent QR Link" startFrame={120} tiltDeg={1.8} dark style={{ position: "absolute", top: 996, right: 56, zIndex: 20 }} />
    </AbsoluteFill>
  );
};

/* S4 LIVE SCAN DEMO */
export const PH7Scene4LiveScan: React.FC = () => {
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="light" glowX="34%" glowY="40%" glowIntensity={1.12} />
      <LimeThread path="M -60 1500 C 310 1350, 760 1640, 1020 1460" startFrame={4} endFrame={52} color={palette.lightThread} strokeWidth={6} opacity={0.34} dotEnd={{ x: 1020, y: 1460 }} />
      <div style={{ position: "absolute", top: 96, left: 60 }}><TopBadge text="SCAN → LIVE WEBSITE" dark={false} /></div>
      <div style={{ position: "absolute", top: 162, left: 60, right: 60, color: "#0a0f0d", fontSize: 54, fontWeight: 800, lineHeight: 1.16 }}>
        एक स्कैन, <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={12} radius={14} paddingX={16}>लाइव सर्च!</MarkerHighlight>
      </div>
      <div style={{ position: "absolute", top: 294, left: 62, zIndex: 12 }}>
        <PhoneFrame
          screens={[
            { src: "pharmacy/mobile/mob-bento-qr.png", cropTop: 150, fromFrame: 0 },
            { src: "pharmacy/mobile/mob-bento-license.png", cropTop: 145, fromFrame: 88 },
            { src: "pharmacy/mobile/mob-bento-inventory.png", cropTop: 120, fromFrame: 175 },
          ]}
          url="guptamedicalstore.in"
          width={396}
          height={792}
          tiltDeg={-2}
          startFrame={4}
          showScanLine
          scanUntilFrame={68}
        />
      </div>
      <div style={{ position: "absolute", top: 320, right: 54, width: 492, display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ height: 240, borderRadius: 28, overflow: "hidden", border: "3px solid #0a0f0d", background: "#e0f2fe", boxShadow: "0 18px 38px rgba(5,46,27,0.16)" }}>
          <Img src={staticFile("medical-shop/s6-qr-scan.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center 78%" }} />
        </div>
        {["Live Pharmacy Name & License", "Pharmacist Photo & UPPC No.", "Instant Medicine Search"].map((lbl) => (
          <div key={lbl} style={{ display: "flex", alignItems: "center", gap: 14, padding: "20px 22px", borderRadius: 22, background: "#0a0f0d", border: "2.5px solid #facc15", color: "#ffffff", fontSize: 24, fontWeight: 800 }}>
            <IconCheckCircle color="#facc15" size={26} />
            {lbl}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

export const PH7Scene5CTA: React.FC = () => (
  <PharmacyCtaScene
    headlineTop="जुगाड़ बंद,"
    headlineAccent="Pro QR शुरू!"
    ctaLabel="Pro QR Standee के लिए 👇"
    keyword="QR"
    footerText="High-Res PNG • Live Portal"
    phoneSrc="pharmacy/mobile/mob-bento-qr.png"
    phoneCropTop={150}
    typeStartFrame={34}
    typeEndFrame={64}
  />
);
