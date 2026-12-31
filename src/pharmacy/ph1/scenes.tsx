import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import {
  BrandLogo,
  IconCheckCircle,
  IconShieldCheck,
  IconSearch,
  IconAlertCircle,
  IconClock,
  IconLayers,
  IconSend,
} from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { MarkerHighlight, PillPopup, TopBadge, WavyUnderline } from "../../components/Popups";
import { EASE_OUT, FONT_FAMILY, SPRING_POP } from "../../design";
import { useTheme } from "../../theme";
import { BrowserFrame } from "./BrowserFrame";
import { DEVANAGARI_FONT } from "./config";

const PH_FONT = `${DEVANAGARI_FONT}, ${FONT_FAMILY}`;

/* Mini inline Lucide-style icons */
const QrSvg: React.FC<{ color?: string; size?: number }> = ({ color = "#0a0f0d", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.3} strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="6" height="6" rx="1" />
    <rect x="15" y="3" width="6" height="6" rx="1" />
    <rect x="3" y="15" width="6" height="6" rx="1" />
    <path d="M15 15h3v3h-3zM21 15v6h-3" />
  </svg>
);

const UserCheckSvg: React.FC<{ color?: string; size?: number }> = ({ color = "#0a0f0d", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.3} strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="m16 11 2 2 4-4" />
  </svg>
);

const DownloadSvg: React.FC<{ color?: string; size?: number }> = ({ color = "#0a0f0d", size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.3} strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
    <polyline points="7 10 12 15 17 10" />
    <line x1="12" x2="12" y1="15" y2="3" />
  </svg>
);

/* =========================================================================
 * S1 · HOOK (0.00–8.47s, 266f) — Dark Green + Yellow + Black + White
 * "Lucknow में 9 अस्पताल फार्मेसी के लाइसेंस सस्पेंड!"
 * ========================================================================= */
export const PH1Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  const stampScale = interpolate(frame, [46, 58], [2.4, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SPRING_POP,
    output: "perceptual-scale",
  });
  const stampOpacity = interpolate(frame, [46, 52], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const checklist = [
    { label: "No Public Website", start: 132 },
    { label: "No Pharmacist Photo", start: 158 },
    { label: "No Counter QR Code", start: 184 },
  ];

  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="dark" glowX="52%" glowY="34%" glowIntensity={1.15} />
      <LimeThread
        path="M -60 1480 C 260 1320, 740 1620, 1020 1420"
        startFrame={10}
        endFrame={64}
        color={palette.heroThread}
        strokeWidth={6}
        opacity={0.5}
        dotEnd={{ x: 1020, y: 1420 }}
      />

      {/* Top breaking badge */}
      <div style={{ position: "absolute", top: 96, left: 60 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "11px 24px",
            borderRadius: 999,
            background: "#0a0f0d",
            border: "2px solid #facc15",
            fontSize: 22,
            fontWeight: 800,
            color: "#ffffff",
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            boxShadow: "0 10px 28px rgba(0,0,0,0.34)",
            opacity: interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" }),
          }}
        >
          <span
            style={{
              width: 12,
              height: 12,
              borderRadius: 99,
              background: "#ef4444",
              boxShadow: "0 0 12px #ef4444",
            }}
          />
          BREAKING · LUCKNOW · UP FSDA
        </div>
      </div>

      {/* Main Headline */}
      <div
        style={{
          position: "absolute",
          top: 170,
          left: 60,
          right: 60,
          color: "#ffffff",
          fontSize: 66,
          fontWeight: 800,
          lineHeight: 1.15,
          letterSpacing: "-0.025em",
          opacity: interpolate(frame, [2, 14], [0, 1], { extrapolateRight: "clamp" }),
          translate: `0px ${interpolate(frame, [2, 18], [26, 0], { extrapolateRight: "clamp", easing: EASE_OUT })}px`,
        }}
      >
        लखनऊ में{" "}
        <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={16} radius={16} paddingX={18}>
          9 फार्मेसी
        </MarkerHighlight>
        <br />
        के लाइसेंस{" "}
        <span style={{ color: "#facc15" }}>
          सस्पेंड!
          <div style={{ display: "inline-block", position: "relative", top: -6 }} />
        </span>
      </div>

      {/* Dramatic framed Lucknow pharmacy counter photo card */}
      <div
        style={{
          position: "absolute",
          top: 398,
          left: 60,
          right: 60,
          height: 510,
          borderRadius: 34,
          overflow: "hidden",
          border: "3px solid rgba(250, 204, 21, 0.72)",
          boxShadow: "0 30px 68px rgba(0,0,0,0.45)",
          background: "#0a0f0d",
          opacity: interpolate(frame, [8, 22], [0, 1], { extrapolateRight: "clamp" }),
          scale: interpolate(frame, [8, 26], [0.92, 1], {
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
            transform: `scale(${interpolate(frame, [0, 260], [1.02, 1.12])})`,
            filter: "brightness(0.72) contrast(1.08)",
          }}
        />
        {/* Subtle dark gradient vignette */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(180deg, rgba(10,15,13,0.18) 0%, rgba(10,15,13,0.72) 100%)",
          }}
        />

        {/* Slammed SUSPENDED stamp */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: `translate(-50%, -50%) rotate(-10deg) scale(${stampScale})`,
            opacity: stampOpacity,
            padding: "18px 46px",
            borderRadius: 20,
            border: "6px solid #facc15",
            background: "rgba(220, 38, 38, 0.92)",
            color: "#ffffff",
            fontSize: 54,
            fontWeight: 900,
            letterSpacing: "0.08em",
            boxShadow: "0 20px 50px rgba(0,0,0,0.55)",
          }}
        >
          SUSPENDED
        </div>

        {/* Bottom label inside photo */}
        <div
          style={{
            position: "absolute",
            left: 28,
            bottom: 24,
            right: 28,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span
            style={{
              background: "#0a0f0d",
              border: "1.5px solid #facc15",
              color: "#facc15",
              padding: "8px 18px",
              borderRadius: 999,
              fontSize: 20,
              fontWeight: 700,
            }}
          >
            Reason: Non-Compliance
          </span>
          <span
            style={{
              background: "rgba(255,255,255,0.92)",
              color: "#0a0f0d",
              padding: "8px 18px",
              borderRadius: 999,
              fontSize: 20,
              fontWeight: 800,
            }}
          >
            UP FSDA Drive
          </span>
        </div>
      </div>

      {/* 3 crisp failure pills (strictly above y = 1140) */}
      <div
        style={{
          position: "absolute",
          top: 944,
          left: 60,
          right: 60,
          display: "flex",
          flexWrap: "wrap",
          gap: 14,
          justifyContent: "center",
        }}
      >
        {checklist.map((item) => (
          <div
            key={item.label}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "13px 22px",
              borderRadius: 999,
              background: "#ffffff",
              border: "2px solid #0a0f0d",
              color: "#0a0f0d",
              fontSize: 24,
              fontWeight: 800,
              boxShadow: "0 12px 28px rgba(0,0,0,0.28)",
              opacity: interpolate(frame, [item.start, item.start + 8], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              scale: interpolate(frame, [item.start, item.start + 16], [0.6, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: SPRING_POP,
                output: "perceptual-scale",
              }),
            }}
          >
            <span
              style={{
                width: 30,
                height: 30,
                borderRadius: 99,
                background: "#dc2626",
                color: "#fff",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
                fontWeight: 900,
              }}
            >
              ✕
            </span>
            {item.label}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

/* =========================================================================
 * S2 · REDESIGN TEASE (8.47–13.00s, 148f) — Light Mint + White + Dark Green + Yellow
 * "अगर मैं आज आपकी वेबसाइट डिज़ाइन करता… तो ऐसे बनाता!"
 * ========================================================================= */
export const PH1Scene2Tease: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="light" glowX="50%" glowY="36%" glowIntensity={1.1} />
      <LimeThread
        path="M -40 1520 C 300 1380, 760 1650, 1020 1450"
        startFrame={6}
        endFrame={52}
        color={palette.lightThread}
        strokeWidth={6}
        opacity={0.35}
        dotEnd={{ x: 1020, y: 1450 }}
      />

      <div style={{ position: "absolute", top: 96, left: 60 }}>
        <TopBadge text="QuantumTech Digital · Redesign" dark={false} />
      </div>

      <div
        style={{
          position: "absolute",
          top: 168,
          left: 60,
          right: 60,
          color: "#0a0f0d",
          fontSize: 58,
          fontWeight: 800,
          lineHeight: 1.18,
          letterSpacing: "-0.025em",
          opacity: interpolate(frame, [2, 12], [0, 1], { extrapolateRight: "clamp" }),
        }}
      >
        अगर मैं आपकी वेबसाइट
        <br />
        <span style={{ display: "inline-block", position: "relative" }}>
          <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={16} radius={14} paddingX={16}>
            डिज़ाइन करता
          </MarkerHighlight>
        </span>{" "}
        तो ऐसे बनाता!
      </div>

      {/* 3-page stacked real screenshot fan */}
      <div style={{ position: "absolute", top: 382, left: 0, right: 0, height: 610 }}>
        {/* Back Left: Classic UI */}
        <div
          style={{
            position: "absolute",
            left: 36,
            top: 48,
            transformOrigin: "center",
            opacity: interpolate(frame, [10, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            scale: interpolate(frame, [10, 26], [0.76, 0.88], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: SPRING_POP,
              output: "perceptual-scale",
            }),
            rotate: "-7deg",
          }}
        >
          <BrowserFrame src="pharmacy/index-hero.png" url="index.html · Classic" width={620} height={410} darkRim startFrame={0} />
        </div>

        {/* Back Right: Admin Portal */}
        <div
          style={{
            position: "absolute",
            right: 34,
            top: 66,
            opacity: interpolate(frame, [22, 34], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            scale: interpolate(frame, [22, 38], [0.76, 0.88], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: SPRING_POP,
              output: "perceptual-scale",
            }),
            rotate: "7deg",
          }}
        >
          <BrowserFrame src="pharmacy/admin-overview.png" url="admin.html · Admin" width={620} height={410} darkRim startFrame={0} />
        </div>

        {/* Center Front Hero: Modern Bento UI */}
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: 122,
            translate: "-50% 0px",
            zIndex: 10,
          }}
        >
          <BrowserFrame
            src="pharmacy/bento-hero.png"
            url="bento-ui.html · Modern Bento"
            badgeLabel="LIVE DEMO"
            width={790}
            height={480}
            startFrame={32}
          />
        </div>
      </div>

      {/* Subtle demo disclaimer pill above captions */}
      <PillPopup
        icon={<IconShieldCheck color="#0a0f0d" size={24} />}
        iconBg="#facc15"
        text="3 Ready Pages · 1 Compliance Portal"
        subtext="Sample Demo: Gupta Medical Store, Lucknow"
        startFrame={46}
        dark
        style={{ position: "absolute", top: 996, left: "50%", translate: "-50% 0px", zIndex: 20 }}
      />
    </AbsoluteFill>
  );
};

/* =========================================================================
 * S3 · HOMEPAGE & LICENSE (13.00–20.23s, 229f) — Dark Green Hero
 * "सबसे पहले — Drug License, पता, और License Holder!"
 * ========================================================================= */
export const PH1Scene3License: React.FC = () => {
  const palette = useTheme();

  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="dark" glowX="48%" glowY="34%" glowIntensity={1.1} />
      <LimeThread
        path="M -60 1500 C 340 1350, 740 1620, 1020 1440"
        startFrame={4}
        endFrame={52}
        color={palette.heroThread}
        strokeWidth={6}
        opacity={0.44}
        dotEnd={{ x: 1020, y: 1440 }}
      />

      <div style={{ position: "absolute", top: 96, left: 60 }}>
        <TopBadge text="Section 01 · Public Compliance" dark />
      </div>

      <div
        style={{
          position: "absolute",
          top: 164,
          left: 60,
          right: 60,
          color: "#ffffff",
          fontSize: 56,
          fontWeight: 800,
          lineHeight: 1.18,
          letterSpacing: "-0.025em",
        }}
      >
        <span style={{ color: "#facc15" }}>Drug License,</span> पता और
        <br />
        License Holder{" "}
        <span style={{ display: "inline-block", position: "relative" }}>
          एक नज़र में!
          <WavyUnderline color="#facc15" startFrame={24} strokeWidth={5} />
        </span>
      </div>

      {/* Browser Frame: bento-hero -> swaps to bento-license spotlight! */}
      <div style={{ position: "absolute", top: 356, left: "50%", translate: "-50% 0px" }}>
        <BrowserFrame
          src="pharmacy/bento-hero.png"
          secondarySrc="pharmacy/bento-license.png"
          swapFrame={62}
          url="guptamedicalstore.in/#license"
          badgeLabel="DEMO"
          width={956}
          height={596}
          startFrame={8}
        />
      </div>

      {/* Two floating verification pills above captions */}
      <PillPopup
        icon={<IconCheckCircle color="#0a0f0d" size={24} />}
        iconBg="#facc15"
        text="UP-DRUG-2026-001234"
        subtext="Top Strip + Compliance Card"
        startFrame={78}
        tiltDeg={-2}
        style={{ position: "absolute", top: 992, left: 56, zIndex: 20 }}
      />
      <PillPopup
        icon={<IconShieldCheck color="#0a0f0d" size={24} />}
        iconBg="#86efac"
        text="Holder & Address"
        subtext="Validity + GST Displayed"
        startFrame={116}
        tiltDeg={2}
        style={{ position: "absolute", top: 996, right: 56, zIndex: 20 }}
      />
    </AbsoluteFill>
  );
};

/* =========================================================================
 * S4 · PHARMACIST (20.23–26.17s, 190f) — Light Mint + White + Dark Green + Yellow
 * "Registered Pharmacist की फोटो, UPPC नंबर & ड्यूटी टाइमिंग"
 * ========================================================================= */
export const PH1Scene4Pharmacist: React.FC = () => {
  const palette = useTheme();

  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="light" glowX="55%" glowY="34%" glowIntensity={1.08} />
      <LimeThread
        path="M -60 1480 C 310 1320, 760 1640, 1020 1460"
        startFrame={4}
        endFrame={52}
        color={palette.lightThread}
        strokeWidth={6}
        opacity={0.34}
        dotEnd={{ x: 1020, y: 1460 }}
      />

      <div style={{ position: "absolute", top: 96, left: 60 }}>
        <TopBadge text="Section 02 · Qualified Supervision" dark={false} />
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
        Registered{" "}
        <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={16} radius={14} paddingX={14}>
          Pharmacist
        </MarkerHighlight>
        <br />
        फोटो, UPPC नंबर &amp; टाइमिंग
      </div>

      {/* Real screenshot of bento-pharmacist */}
      <div style={{ position: "absolute", top: 356, left: "50%", translate: "-50% 0px" }}>
        <BrowserFrame
          src="pharmacy/bento-pharmacist.png"
          secondarySrc="pharmacy/index-pharmacist.png"
          swapFrame={115}
          url="guptamedicalstore.in/#pharmacist"
          badgeLabel="UPPC"
          width={956}
          height={596}
          darkRim
          startFrame={8}
        />
      </div>

      <PillPopup
        icon={<UserCheckSvg color="#0a0f0d" size={24} />}
        iconBg="#facc15"
        text="UPPC/2014/48291"
        subtext="M.Pharm · 12+ Yrs Exp."
        startFrame={56}
        tiltDeg={-1.8}
        dark
        style={{ position: "absolute", top: 994, left: 56, zIndex: 20 }}
      />
      <PillPopup
        icon={<IconClock color="#0a0f0d" size={24} />}
        iconBg="#86efac"
        text="Duty Hours Visible"
        subtext="Mon–Sat 9 AM – 8:30 PM"
        startFrame={92}
        tiltDeg={2}
        style={{ position: "absolute", top: 998, right: 56, zIndex: 20 }}
      />
    </AbsoluteFill>
  );
};

/* =========================================================================
 * S5 · LIVE INVENTORY (26.17–32.77s, 210f) — Dark Green Hero
 * "लाइव दवाई इन्वेंटरी — ब्रांड, जेनेरिक, स्टॉक & Last Updated डेट"
 * ========================================================================= */
export const PH1Scene5Inventory: React.FC = () => {
  const palette = useTheme();

  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="dark" glowX="50%" glowY="34%" glowIntensity={1.12} />
      <LimeThread
        path="M -60 1500 C 300 1350, 740 1630, 1020 1440"
        startFrame={4}
        endFrame={52}
        color={palette.heroThread}
        strokeWidth={6}
        opacity={0.44}
        dotEnd={{ x: 1020, y: 1440 }}
      />

      <div style={{ position: "absolute", top: 96, left: 60 }}>
        <TopBadge text="Section 03 · Live Catalogue" dark />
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
        लाइव{" "}
        <span style={{ color: "#facc15" }}>दवाई इन्वेंटरी</span>
        <br />
        स्टॉक &amp; Last Updated डेट
      </div>

      <div style={{ position: "absolute", top: 356, left: "50%", translate: "-50% 0px" }}>
        <BrowserFrame
          src="pharmacy/index-inventory.png"
          url="guptamedicalstore.in/#medicines"
          badgeLabel="LIVE"
          width={956}
          height={596}
          zoomFrom={1}
          zoomTo={1.09}
          panYFrom={0}
          panYTo={-16}
          startFrame={8}
        />
      </div>

      {/* 3 crisp compact pills above captions */}
      <PillPopup
        icon={<IconSearch color="#0a0f0d" size={21} />}
        iconBg="#facc15"
        text="Brand & Generic"
        startFrame={60}
        tiltDeg={-1.6}
        style={{ position: "absolute", top: 998, left: 48, zIndex: 20, padding: "11px 18px 11px 11px" }}
      />
      <PillPopup
        icon={<IconAlertCircle color="#0a0f0d" size={21} />}
        iconBg="#86efac"
        text="In / Low Stock"
        startFrame={90}
        tiltDeg={1.2}
        style={{ position: "absolute", top: 1002, left: "50%", translate: "-50% 0px", zIndex: 20, padding: "11px 18px 11px 11px" }}
      />
      <PillPopup
        icon={<IconClock color="#0a0f0d" size={21} />}
        iconBg="#facc15"
        text="Updated Date"
        startFrame={122}
        tiltDeg={-1}
        dark
        style={{ position: "absolute", top: 998, right: 48, zIndex: 20, padding: "11px 18px 11px 11px" }}
      />
    </AbsoluteFill>
  );
};

/* =========================================================================
 * S6 · COUNTER QR STANDEE (32.77–37.93s, 167f) — Light Mint + White
 * "रेडी QR code standee — यहीं से PNG डाउनलोड करके प्रिंट कराइए"
 * ========================================================================= */
export const PH1Scene6QR: React.FC = () => {
  const palette = useTheme();

  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="light" glowX="46%" glowY="36%" glowIntensity={1.1} />
      <LimeThread
        path="M -60 1500 C 310 1350, 760 1630, 1020 1460"
        startFrame={4}
        endFrame={52}
        color={palette.lightThread}
        strokeWidth={6}
        opacity={0.34}
        dotEnd={{ x: 1020, y: 1460 }}
      />

      <div style={{ position: "absolute", top: 96, left: 60 }}>
        <TopBadge text="Section 04 · Billing Counter Ready" dark={false} />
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
        रेडी{" "}
        <MarkerHighlight color="#facc15" textColor="#0a0f0d" startFrame={12} radius={14} paddingX={16}>
          QR Standee
        </MarkerHighlight>
        <br />
        PNG डाउनलोड &amp; प्रिंट करें!
      </div>

      {/* Swaps from dark emerald QR card to Classic 4-step print guide */}
      <div style={{ position: "absolute", top: 356, left: "50%", translate: "-50% 0px" }}>
        <BrowserFrame
          src="pharmacy/bento-qr.png"
          secondarySrc="pharmacy/index-qr.png"
          swapFrame={82}
          url="guptamedicalstore.in/#qr-code"
          badgeLabel="PRINT"
          width={956}
          height={596}
          darkRim
          startFrame={8}
        />
      </div>

      <PillPopup
        icon={<QrSvg color="#0a0f0d" size={24} />}
        iconBg="#facc15"
        text="Billing Counter Ready"
        subtext="A5 / A6 Lamination Guide"
        startFrame={40}
        tiltDeg={-1.8}
        dark
        style={{ position: "absolute", top: 994, left: 56, zIndex: 20 }}
      />
      <PillPopup
        icon={<DownloadSvg color="#0a0f0d" size={24} />}
        iconBg="#86efac"
        text="1-Click PNG Poster"
        subtext="Download & Print Instantly"
        startFrame={88}
        tiltDeg={2}
        style={{ position: "absolute", top: 998, right: 56, zIndex: 20 }}
      />
    </AbsoluteFill>
  );
};

/* =========================================================================
 * S7 · ADMIN DASHBOARD (37.93–42.70s, 155f) — Dark Green Hero
 * "पीछे सिंपल Admin Dashboard — 1 क्लिक में पूरा स्टॉक अपडेट"
 * ========================================================================= */
export const PH1Scene7Admin: React.FC = () => {
  const palette = useTheme();

  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="dark" glowX="50%" glowY="34%" glowIntensity={1.12} />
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
        <TopBadge text="Section 05 · Staff Admin Control" dark />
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
          letterSpacing: "-0.025em",
        }}
      >
        सिंपल <span style={{ color: "#facc15" }}>Admin Dashboard</span>
        <br />
        1 क्लिक में पूरा स्टॉक अपडेट
      </div>

      <div style={{ position: "absolute", top: 356, left: "50%", translate: "-50% 0px" }}>
        <BrowserFrame
          src="pharmacy/admin-overview.png"
          secondarySrc="pharmacy/admin-bulk.png"
          swapFrame={82}
          url="guptamedicalstore.in/admin.html"
          badgeLabel="ADMIN"
          width={956}
          height={596}
          startFrame={8}
        />
      </div>

      <PillPopup
        icon={<IconLayers color="#0a0f0d" size={24} />}
        iconBg="#facc15"
        text="Low-Stock KPI Alerts"
        subtext="Live Public Site Sync"
        startFrame={32}
        tiltDeg={-1.8}
        style={{ position: "absolute", top: 994, left: 56, zIndex: 20 }}
      />
      <PillPopup
        icon={<IconCheckCircle color="#0a0f0d" size={24} />}
        iconBg="#86efac"
        text="Bulk CSV / Excel Sync"
        subtext="Update 100s in Seconds"
        startFrame={86}
        tiltDeg={2}
        dark
        style={{ position: "absolute", top: 998, right: 56, zIndex: 20 }}
      />
    </AbsoluteFill>
  );
};

/* =========================================================================
 * S8 · CTA CLOSER (42.70–49.60s, 207f) — Light Mint + White + Black + Yellow
 * "QuantumTech Digital ये आपके स्टोर के नाम से बना सकता है — Comment DESIGN!"
 * ========================================================================= */
export const PH1Scene8CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  const target = "DESIGN";
  const typedCount = Math.floor(
    interpolate(frame, [96, 134], [0, target.length], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    })
  );
  const typedText = target.slice(0, typedCount);
  const showCursor = frame >= 92 && frame < 162 && Math.floor(frame / 10) % 2 === 0;
  const ctaPulse = 1 + 0.03 * Math.sin((frame - 45) / 8);

  return (
    <AbsoluteFill style={{ fontFamily: PH_FONT }}>
      <Backdrop theme="light" glowX="50%" glowY="40%" glowIntensity={1.15} />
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
          top: 108,
          left: "50%",
          translate: "-50% 0px",
          display: "inline-flex",
          alignItems: "center",
          gap: 16,
          background: "#0a0f0d",
          border: "2px solid #087443",
          padding: "14px 30px 14px 16px",
          borderRadius: 999,
          boxShadow: "0 18px 42px rgba(5,46,27,0.22)",
          opacity: interpolate(frame, [0, 12], [0, 1], { extrapolateRight: "clamp" }),
          scale: interpolate(frame, [0, 18], [0.85, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: SPRING_POP,
            output: "perceptual-scale",
          }),
        }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: 999,
            overflow: "hidden",
            border: "2px solid #facc15",
            flexShrink: 0,
            background: "#fff",
          }}
        >
          <BrandLogo size={56} />
        </div>
        <div style={{ fontSize: 30, fontWeight: 800, color: "#ffffff", letterSpacing: "-0.02em" }}>
          QuantumTech <span style={{ color: "#facc15" }}>Digital</span>
        </div>
      </div>

      {/* Headline */}
      <div
        style={{
          position: "absolute",
          top: 230,
          left: 60,
          right: 60,
          textAlign: "center",
          color: "#0a0f0d",
          fontSize: 60,
          fontWeight: 800,
          lineHeight: 1.18,
          letterSpacing: "-0.025em",
          opacity: interpolate(frame, [10, 22], [0, 1], { extrapolateRight: "clamp" }),
        }}
      >
        आपके मेडिकल स्टोर के
        <br />
        <span style={{ color: "#087443" }}>नाम &amp; लाइसेंस</span> के साथ!
      </div>

      {/* Mini 3-screen strip */}
      <div
        style={{
          position: "absolute",
          top: 432,
          left: 56,
          right: 56,
          display: "flex",
          gap: 16,
          justifyContent: "center",
        }}
      >
        {[
          { src: "pharmacy/index-hero.png", label: "Classic UI", start: 22 },
          { src: "pharmacy/bento-hero.png", label: "Bento UI", start: 30 },
          { src: "pharmacy/admin-overview.png", label: "Admin Panel", start: 38 },
        ].map((card) => (
          <div
            key={card.label}
            style={{
              width: 308,
              borderRadius: 20,
              overflow: "hidden",
              background: "#0a0f0d",
              border: "2.5px solid #087443",
              boxShadow: "0 18px 36px rgba(5,46,27,0.18)",
              opacity: interpolate(frame, [card.start, card.start + 10], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
              scale: interpolate(frame, [card.start, card.start + 18], [0.84, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: SPRING_POP,
                output: "perceptual-scale",
              }),
            }}
          >
            <Img
              src={staticFile(card.src)}
              style={{ width: "100%", height: 196, objectFit: "cover", objectPosition: "top center" }}
            />
            <div
              style={{
                padding: "9px 0",
                textAlign: "center",
                fontSize: 18,
                fontWeight: 800,
                color: "#facc15",
                letterSpacing: "0.02em",
              }}
            >
              {card.label}
            </div>
          </div>
        ))}
      </div>

      {/* Primary Yellow Pulsing CTA Pill */}
      <div
        style={{
          position: "absolute",
          top: 742,
          left: "50%",
          translate: "-50% 0px",
          scale: interpolate(frame, [46, 62], [0.75, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: SPRING_POP,
            output: "perceptual-scale",
          }) * ctaPulse,
          opacity: interpolate(frame, [46, 56], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
          background: "#facc15",
          color: "#0a0f0d",
          border: "3px solid #0a0f0d",
          borderRadius: 999,
          padding: "24px 56px",
          fontSize: 40,
          fontWeight: 900,
          letterSpacing: "0.02em",
          whiteSpace: "nowrap",
          boxShadow: "0 22px 54px rgba(250, 204, 21, 0.48), 0 6px 16px rgba(10, 15, 13, 0.16)",
        }}
      >
        Live Demo के लिए 👇
      </div>

      {/* Animated Comment Input Box (ends cleanly at y = 986, well above captions & bottom 30%!) */}
      <div
        style={{
          position: "absolute",
          top: 890,
          left: 110,
          right: 110,
          height: 94,
          borderRadius: 999,
          background: "#ffffff",
          border: "3px solid #0a0f0d",
          boxShadow: "0 18px 42px rgba(5,46,27,0.16)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 14px 0 36px",
          opacity: interpolate(frame, [72, 84], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 34, fontWeight: 800 }}>
          <span style={{ color: "#64748b", fontWeight: 600 }}>Comment:</span>
          <span style={{ color: "#0a0f0d", letterSpacing: "0.04em" }}>
            {typedText}
            {showCursor && <span style={{ color: "#087443" }}>|</span>}
          </span>
        </div>
        <div
          style={{
            width: 68,
            height: 68,
            borderRadius: 999,
            background: typedCount === target.length ? "#087443" : "#facc15",
            border: "2px solid #0a0f0d",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            scale: frame >= 142 && frame <= 156 ? 0.9 : 1,
          }}
        >
          <IconSend color={typedCount === target.length ? "#ffffff" : "#0a0f0d"} size={28} />
        </div>
      </div>

      {/* Subtle emerald footer badge (strictly above captions!) */}
      <div
        style={{
          position: "absolute",
          top: 1024,
          left: "50%",
          translate: "-50% 0px",
          padding: "10px 26px",
          borderRadius: 999,
          background: "#0a0f0d",
          color: "#ecfdf5",
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: "0.01em",
          whiteSpace: "nowrap",
          opacity: interpolate(frame, [104, 118], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      >
        Classic UI • Bento UI • Admin Panel • <span style={{ color: "#facc15" }}>QR Ready</span>
      </div>
    </AbsoluteFill>
  );
};
