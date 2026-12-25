import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { BrandLogo, IconAlertCircle, IconCheckCircle, IconClock, IconMessageCircle, IconRupee, IconSend, IconShieldCheck } from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { MarkerHighlight, PillPopup, TopBadge, WavyUnderline } from "../../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../../design";
import { useTheme } from "../../theme";
import { HeroMedia } from "../components/HeroMedia";
import { UPDistrictMap } from "../components/IndiaUPMaps";
import { IconGlobe, IconIdCard, IconLink, IconPill, IconQrCode, IconRefresh, IconStore, StylizedQR } from "../components/MedicalIcons";

// S1 Hook (0..372f): "Gupta Ji, dawa ka stock toh roz check karte hain... website banwayi ya nahi?"
export const MS3Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="52%" glowY="62%" />
      <LimeThread path="M -20 1540 C 130 1430, 190 1230, 175 1030 C 160 840, 360 720, 580 710 C 800 700, 940 800, 975 960" startFrame={6} endFrame={52} strokeWidth={6} color={palette.heroThread} dotEnd={{ x: 975, y: 960 }} />
      <HeroMedia src="medical-shop/s1-medical-store.jpg" isHeroScene height={1100} framedHeight={960} framedBottom={72} framedSide={64} objectPosition="center bottom" duration={384} />
      <div style={{ position: "absolute", top: 108, left: 68, right: 68, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18 }}>
        <TopBadge text="Gupta Ji · Zaroori Sawaal" dark startFrame={0} />
        <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.07, letterSpacing: "-0.035em", color: palette.heroText, opacity: interpolate(frame, [2, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), translate: `0px ${interpolate(frame, [2, 20], [32, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT })}px` }}>
          Gupta Ji, stock roz check —<br /><span style={{ color: palette.heroAccentText, position: "relative", display: "inline-block" }}>Website<div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}><WavyUnderline color={palette.heroUnderline} startFrame={42} duration={20} strokeWidth={8} /></div></span> <MarkerHighlight color="#ef4444" textColor="#ffffff" startFrame={112} duration={16} paddingX={18} radius={18}>banwayi?</MarkerHighlight>
        </div>
        <div style={{ fontSize: 31, fontWeight: 600, color: palette.heroSubtext, lineHeight: 1.32, maxWidth: 860, opacity: interpolate(frame, [175, 198], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          Ab sarkar sirf dukaan nahi — <strong style={{ color: palette.heroAccentText }}>online jaankari</strong> bhi maang rahi hai!
        </div>
      </div>
      <div style={{ position: "absolute", left: 54, top: 825 }}><PillPopup icon={<IconPill size={24} color={COLORS.teal} />} iconBg={COLORS.tealBg} text="Stock Check: Daily ✓" startFrame={32} tiltDeg={-3} /></div>
      <div style={{ position: "absolute", right: 54, top: 995 }}><PillPopup icon={<IconGlobe size={24} color={COLORS.red} />} iconBg={COLORS.redBg} text="Website Status: Missing?" startFrame={126} tiltDeg={2.8} /></div>
      <div style={{ position: "absolute", left: 64, top: 1170, display: "inline-flex", alignItems: "center", gap: 12, background: palette.heroStampBg, border: `1.5px solid ${palette.heroStampBorder}`, borderRadius: 20, padding: "14px 24px", backdropFilter: "blur(8px)", opacity: interpolate(frame, [210, 228], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), scale: interpolate(frame, [210, 234], [0.72, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" }) }}>
        <IconAlertCircle size={26} color={palette.heroStampAccent} />
        <span style={{ fontSize: 25, fontWeight: 700, color: palette.heroStampText }}>New Rule · <span style={{ color: palette.heroStampAccent }}>Online Info Mandatory</span></span>
      </div>
    </AbsoluteFill>
  );
};

// S2 UP Map + 1 Nov Mandate (372..672f)
export const MS3Scene2Rule: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="62%" />
      <LimeThread path="M -30 900 C 180 840, 420 940, 680 865 C 880 805, 980 870, 1110 840" startFrame={10} endFrame={52} strokeWidth={4.5} color={palette.lightThread} opacity={0.32} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 150, display: "flex", justifyContent: "center", alignItems: "flex-end" }}>
        <UPDistrictMap startFrame={4} lucknowAlertFrame={22} width={960} height={815} />
      </div>
      <div style={{ position: "absolute", top: 108, left: 68, right: 68, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18 }}>
        <TopBadge text="1 November Se Laagu · Uttar Pradesh" dark={false} startFrame={0} />
        <div style={{ fontSize: 70, fontWeight: 800, lineHeight: 1.07, letterSpacing: "-0.035em", color: palette.lightText }}>
          UP mein ab <span style={{ color: palette.lightAccentText, position: "relative", display: "inline-block" }}>Public Website<div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}><WavyUnderline color={palette.lightUnderline} startFrame={18} duration={18} strokeWidth={8} /></div></span><br />zaroori hai!
        </div>
        <div style={{ fontSize: 29, fontWeight: 600, color: palette.lightSubtext, opacity: interpolate(frame, [160, 182], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          Retail & Hospital Pharmacy dono ke liye mandatory:
        </div>
      </div>
      <div style={{ position: "absolute", left: 56, top: 530 }}><PillPopup icon={<IconStore size={24} color={palette.lightAccentText} />} iconBg={COLORS.iceBg} text="Retail Pharmacy" startFrame={92} tiltDeg={-2.8} /></div>
      <div style={{ position: "absolute", right: 56, top: 615 }}><PillPopup icon={<IconCheckCircle size={24} color={COLORS.teal} />} iconBg={COLORS.tealBg} text="Hospital Pharmacy" startFrame={126} tiltDeg={2.8} /></div>
      <div style={{ position: "absolute", left: 68, top: 735 }}><PillPopup icon={<IconCheckCircle size={22} color="#ffffff" />} iconBg={palette.lightAccentText} text="Public Website Mandatory!" dark startFrame={178} tiltDeg={-1.5} /></div>
    </AbsoluteFill>
  );
};

// S3 Combined Store License + Pharmacist Card (672..906f)
export const MS3Scene3LicensePharm: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="62%" />
      <LimeThread path="M -20 1560 C 160 1440, 220 1200, 180 1020 C 150 860, 420 790, 720 820 C 900 840, 990 920, 1060 980" startFrame={6} endFrame={48} strokeWidth={5.5} color={palette.heroThread} dotEnd={{ x: 1060, y: 980 }} />
      <HeroMedia src="medical-shop/s3-drug-license.jpg" isHeroScene height={820} framedHeight={640} framedBottom={60} framedSide={92} objectPosition="center center" duration={246} />
      <div style={{ position: "absolute", top: 108, left: 68, right: 68, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 16 }}>
        <TopBadge text="Website Requirements · 01 & 02" dark startFrame={0} />
        <div style={{ fontSize: 66, fontWeight: 800, lineHeight: 1.07, letterSpacing: "-0.035em", color: palette.heroText }}>
          License, Holder &<br /><span style={{ color: palette.heroAccentText, position: "relative", display: "inline-block" }}>Pharmacist<div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}><WavyUnderline color={palette.heroUnderline} startFrame={16} duration={18} strokeWidth={8} /></div></span> Details
        </div>
      </div>

      {/* Store License Card */}
      <div style={{ position: "absolute", left: 56, right: 56, top: 382, background: "#ffffff", borderRadius: 26, padding: "20px 26px", boxShadow: SHADOW.card, display: "flex", alignItems: "center", gap: 18, opacity: interpolate(frame, [10, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), scale: interpolate(frame, [10, 30], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" }) }}>
        <div style={{ width: 64, height: 64, borderRadius: 18, background: COLORS.iceBg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}><IconStore size={32} color={palette.lightAccentText} /></div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 29, fontWeight: 800, color: "#0f172a" }}>Gupta Medical Hall</div>
          <div style={{ fontSize: 20, fontWeight: 600, color: "#475569" }}>License: <strong style={{ color: "#0f172a" }}>UP-32-20B-12345</strong> · Rajesh Gupta</div>
        </div>
        <IconCheckCircle size={26} color={palette.lightUnderline} />
      </div>

      {/* Pharmacist Profile Card */}
      <div style={{ position: "absolute", left: 56, right: 56, top: 530, background: "#ffffff", borderRadius: 26, padding: "18px 24px", boxShadow: SHADOW.card, display: "flex", alignItems: "center", gap: 20, opacity: interpolate(frame, [88, 102], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), scale: interpolate(frame, [88, 110], [0.84, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" }) }}>
        <div style={{ width: 92, height: 92, borderRadius: 20, overflow: "hidden", border: `3px solid ${palette.lightUnderline}`, flexShrink: 0, background: "#dff1ff" }}>
          <Img src={staticFile("medical-shop/s4-pharmacist-avatar.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 16, fontWeight: 800, color: palette.lightAccentText }}>REGISTERED PHARMACIST</div>
          <div style={{ fontSize: 28, fontWeight: 800, color: "#0f172a" }}>Dr. Amit Verma</div>
          <div style={{ fontSize: 19, fontWeight: 600, color: "#475569" }}>Reg. No: <strong style={{ color: "#0f172a" }}>UP-45892</strong> · Photo Verified</div>
        </div>
        <IconShieldCheck size={28} color={COLORS.teal} />
      </div>

      <div style={{ position: "absolute", right: 56, top: 695 }}><PillPopup icon={<IconIdCard size={22} color={COLORS.blue} />} iconBg={COLORS.iceBg} text="Holder & Pharmacist Live" startFrame={138} tiltDeg={2.2} /></div>
    </AbsoluteFill>
  );
};

// S4 Weekly Stock (906..1032f)
export const MS3Scene4Stock: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const spinDeg = interpolate(frame, [0, 138], [0, 360]);
  const rows = [
    { name: "Paracetamol 500mg", status: "In Stock", bg: COLORS.iceBg, fg: COLORS.blue, delay: 12 },
    { name: "Amoxicillin 250mg", status: "Available", bg: COLORS.royalBg, fg: COLORS.blueDark, delay: 26 },
    { name: "Vitamin D3 60K", status: "Low Stock", bg: COLORS.amberBg, fg: COLORS.amber, delay: 40 },
  ];
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="62%" />
      <LimeThread path="M -20 905 C 200 845, 480 945, 760 865 C 930 820, 1020 885, 1110 860" startFrame={6} endFrame={44} strokeWidth={4.5} color={palette.lightThread} opacity={0.34} />
      <HeroMedia src="medical-shop/s5-medicine-stock.jpg" isHeroScene={false} height={950} objectPosition="center center" duration={138} />
      <div style={{ position: "absolute", top: 108, left: 68, right: 68, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 16 }}>
        <TopBadge text="Website Requirement · 03" dark={false} startFrame={0} />
        <div style={{ fontSize: 70, fontWeight: 800, lineHeight: 1.07, letterSpacing: "-0.035em", color: palette.lightText }}>
          Medicine Stock —<br /><MarkerHighlight color={palette.lightHighlightBg} textColor={palette.lightHighlightText} startFrame={22} duration={14} paddingX={18} radius={16}>har hafte</MarkerHighlight> update!
        </div>
      </div>
      <div style={{ position: "absolute", left: 56, right: 56, top: 396, background: "#ffffff", borderRadius: 28, padding: "22px 26px", boxShadow: SHADOW.card, border: "2px solid rgba(59,130,246,0.20)", display: "flex", flexDirection: "column", gap: 12, opacity: interpolate(frame, [8, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingBottom: 10, borderBottom: "1.5px solid rgba(15,23,42,0.08)" }}>
          <span style={{ fontSize: 23, fontWeight: 800, color: palette.lightText }}>Live Stock Status</span>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: COLORS.iceBg, color: palette.lightAccentText, padding: "6px 14px", borderRadius: 999, fontSize: 17, fontWeight: 800 }}><div style={{ display: "flex", rotate: `${spinDeg}deg` }}><IconRefresh size={16} color={palette.lightAccentText} strokeWidth={2.6} /></div>Weekly Sync</div>
        </div>
        {rows.map((r) => (
          <div key={r.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 16px", borderRadius: 14, background: "#f4f9ff", opacity: interpolate(frame, [r.delay, r.delay + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
            <span style={{ fontSize: 24, fontWeight: 700, color: "#0f172a" }}>{r.name}</span>
            <span style={{ background: r.bg, color: r.fg, padding: "6px 16px", borderRadius: 999, fontSize: 18, fontWeight: 800 }}>{r.status}</span>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// S5 Counter QR (1032..1146f)
export const MS3Scene5QR: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const scanY = interpolate(frame % 54, [0, 27, 54], [10, 128, 10]);
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="62%" />
      <LimeThread path="M -20 1560 C 160 1440, 220 1200, 180 1020 C 150 860, 420 790, 720 820" startFrame={6} endFrame={44} strokeWidth={5.5} color={palette.heroThread} />
      <HeroMedia src="medical-shop/s6-qr-scan.jpg" isHeroScene height={950} framedHeight={810} framedBottom={68} framedSide={74} objectPosition="center center" duration={126} />
      <div style={{ position: "absolute", top: 108, left: 68, right: 68, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 16 }}>
        <TopBadge text="Website Requirement · 04" dark startFrame={0} />
        <div style={{ fontSize: 70, fontWeight: 800, lineHeight: 1.07, letterSpacing: "-0.035em", color: palette.heroText }}>
          Billing Counter par<br /><span style={{ color: palette.heroAccentText, position: "relative", display: "inline-block" }}>Link & QR Code<div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}><WavyUnderline color={palette.heroUnderline} startFrame={14} duration={16} strokeWidth={8} /></div></span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 416, background: "#ffffff", borderRadius: 28, padding: "22px 26px", boxShadow: SHADOW.card, display: "flex", alignItems: "center", gap: 22, opacity: interpolate(frame, [10, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), scale: interpolate(frame, [10, 28], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" }) }}>
        <div style={{ position: "relative", borderRadius: 18, border: `3px solid ${palette.lightUnderline}`, overflow: "hidden", flexShrink: 0, background: "#f8fbff" }}>
          <StylizedQR size={148} fg="#0f172a" bg="#ffffff" />
          <div style={{ position: "absolute", left: 8, right: 8, top: scanY, height: 4, borderRadius: 99, background: palette.lightUnderline, boxShadow: `0 0 14px ${palette.lightUnderline}` }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 10, flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}><IconLink size={20} color={palette.lightAccentText} /><span style={{ fontSize: 17, fontWeight: 800, color: palette.lightAccentText }}>PUBLIC STORE LINK</span></div>
          <div style={{ background: "#f0f7ff", borderRadius: 14, padding: "12px 16px", fontSize: 27, fontWeight: 800, color: "#0f172a" }}>guptamedical.in</div>
          <div style={{ fontSize: 20, fontWeight: 700, color: COLORS.teal }}>Scan & Verify Instantly</div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// S6 Hospital Pharmacy Purchase & Selling Price (1146..1308f)
export const MS3Scene6HospitalPrice: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="62%" />
      <LimeThread path="M -20 925 C 200 870, 480 960, 760 885 C 940 835, 1020 905, 1110 880" startFrame={6} endFrame={46} strokeWidth={4.5} color={palette.lightThread} opacity={0.34} />
      <HeroMedia src="medical-shop/s2-fsda-rule.jpg" isHeroScene={false} height={950} objectPosition="center bottom" duration={174} />
      <div style={{ position: "absolute", top: 108, left: 68, right: 68, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 16 }}>
        <TopBadge text="Extra Rule · Hospital Pharmacy" dark={false} startFrame={0} />
        <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.07, letterSpacing: "-0.035em", color: palette.lightText }}>
          Khareed & Bikri<br /><span style={{ color: palette.lightAccentText, position: "relative", display: "inline-block" }}>keemat bhi<div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}><WavyUnderline color={palette.lightUnderline} startFrame={16} duration={16} strokeWidth={8} /></div></span> zaroori!
        </div>
      </div>
      <div style={{ position: "absolute", left: 56, right: 56, top: 412, background: "#ffffff", borderRadius: 28, padding: "24px 28px", boxShadow: SHADOW.card, border: "2px solid rgba(59,130,246,0.20)", display: "flex", flexDirection: "column", gap: 16, opacity: interpolate(frame, [10, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), scale: interpolate(frame, [10, 28], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" }) }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: palette.lightText }}>Hospital Pharmacy Price Disclosure</div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div style={{ background: COLORS.royalBg, borderRadius: 18, padding: "18px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div><div style={{ fontSize: 17, fontWeight: 700, color: COLORS.blueDark }}>Khareed Keemat</div><div style={{ fontSize: 34, fontWeight: 800, color: "#0f172a" }}>₹18.00</div></div>
            <IconRupee size={28} color={COLORS.blue} />
          </div>
          <div style={{ background: palette.sidebarBg, borderRadius: 18, padding: "18px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div><div style={{ fontSize: 17, fontWeight: 700, color: palette.brandPillAccent }}>Bikri Keemat</div><div style={{ fontSize: 34, fontWeight: 800, color: "#ffffff" }}>₹24.50</div></div>
            <IconRupee size={28} color={palette.brandPillAccent} />
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", right: 56, top: 690 }}><PillPopup icon={<IconCheckCircle size={22} color={COLORS.teal} />} iconBg={COLORS.tealBg} text="100% Price Transparency" startFrame={72} tiltDeg={2.5} /></div>
    </AbsoluteFill>
  );
};

// S7 Gupta Ji IT Panic (1308..1626f): "Dukaan chalani hai ya IT company kholni hai?"
export const MS3Scene7GuptaPanic: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const alertPulse = 0.24 + 0.12 * Math.sin(frame / 7);
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="58%" glowColor={palette.heroIsDarkText ? "rgba(239, 68, 68, 0.16)" : "rgba(255, 255, 255, 0.24)"} glowIntensity={alertPulse * 2.2} />
      <LimeThread path="M -30 1560 C 130 1380, 190 1120, 290 950 C 440 740, 820 790, 910 1050" startFrame={4} endFrame={52} strokeWidth={5.5} color={palette.heroThread} />
      <HeroMedia src="medical-shop/s7-sharma-ji-stressed.jpg" isHeroScene height={1060} framedHeight={940} framedBottom={72} framedSide={64} objectPosition="center 26%" zoomTo={1.08} duration={330} />
      <div style={{ position: "absolute", top: 108, left: 68, right: 68, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18 }}>
        <TopBadge text="Ab Gupta Ji Pareshaan Hain!" dark startFrame={0} />
        <div style={{ fontSize: 66, fontWeight: 800, lineHeight: 1.09, letterSpacing: "-0.035em", color: palette.heroText }}>
          Dukaan chalani hai ya<br /><MarkerHighlight color="#ef4444" textColor="#ffffff" startFrame={198} duration={16} paddingX={20} radius={18}>IT company</MarkerHighlight> kholni hai?
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, top: 416, background: "#ffffff", borderRadius: "28px 28px 28px 6px", padding: "20px 26px", boxShadow: SHADOW.card, maxWidth: 740, opacity: interpolate(frame, [16, 28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), rotate: "-1.5deg" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
          <IconMessageCircle size={20} color={COLORS.blueDark} />
          <span style={{ fontSize: 20, fontWeight: 700, color: COLORS.blueDark }}>Gupta Ji • Confused!</span>
        </div>
        <div style={{ fontSize: 28, fontWeight: 800, color: "#0f172a" }}>“Website, stock update, QR — sab kahan se laayein?”</div>
      </div>
      <div style={{ position: "absolute", left: 54, top: 820 }}><PillPopup icon={<IconGlobe size={22} color={COLORS.blue} />} iconBg={COLORS.royalBg} text="Kisse website banwayein?" startFrame={56} tiltDeg={-3} /></div>
      <div style={{ position: "absolute", right: 54, top: 965 }}><PillPopup icon={<IconClock size={22} color={COLORS.amber} />} iconBg={COLORS.amberBg} text="Kisse stock update karwayein?" startFrame={106} tiltDeg={2.5} /></div>
      <div style={{ position: "absolute", left: 66, top: 1128 }}><PillPopup icon={<IconQrCode size={22} color={COLORS.red} />} iconBg={COLORS.redBg} text="QR Code kahan se laayein?" startFrame={150} tiltDeg={-2} /></div>
    </AbsoluteFill>
  );
};

// S8 QuantumTech Digital — Your Own Branding Website (1626..1878f)
export const MS3Scene8SolutionBrand: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="58%" />
      <LimeThread path="M -20 925 C 200 870, 480 960, 760 885 C 940 835, 1020 905, 1110 880" startFrame={6} endFrame={48} strokeWidth={4.5} color={palette.lightThread} opacity={0.36} />
      <HeroMedia src="medical-shop/s8-pharmacy-website.jpg" isHeroScene={false} height={950} objectPosition="center bottom" duration={264} />
      <div style={{ position: "absolute", top: 108, left: 68, right: 68, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18 }}>
        <TopBadge text="QuantumTech Digital · Ready to Help" dark={false} startFrame={0} />
        <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.07, letterSpacing: "-0.035em", color: palette.lightText }}>
          Aapki apni <span style={{ color: palette.lightAccentText, position: "relative", display: "inline-block" }}>Branding<div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}><WavyUnderline color={palette.lightUnderline} startFrame={18} duration={18} strokeWidth={8} /></div></span><br />ke saath website!
        </div>
      </div>
      <div style={{ position: "absolute", left: 56, right: 56, top: 400, background: "#ffffff", borderRadius: 30, overflow: "hidden", boxShadow: SHADOW.card, border: "2px solid rgba(59,130,246,0.22)", opacity: interpolate(frame, [16, 30], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), scale: interpolate(frame, [16, 36], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" }) }}>
        <div style={{ background: palette.sidebarBg, padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}><BrandLogo size={38} radius={10} /><div style={{ fontSize: 23, fontWeight: 800, color: "#ffffff" }}>Quantum<span style={{ color: palette.brandPillAccent }}>Tech</span> Digital</div></div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.14)", padding: "7px 16px", borderRadius: 999, fontSize: 18, fontWeight: 700, color: "#e0f2fe" }}><IconGlobe size={18} color="#7dd3fc" />guptamedical.in</div>
        </div>
        <div style={{ padding: "24px 26px", background: "#f8fbff", display: "flex", flexDirection: "column", gap: 14 }}>
          <div style={{ fontSize: 28, fontWeight: 800, color: palette.lightText }}>Gupta Medical Hall — Official Website</div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            {["Custom Branding", "Mobile Ready", "FSDA-Compliant"].map((tag) => (
              <span key={tag} style={{ background: COLORS.iceBg, color: palette.lightAccentText, padding: "8px 16px", borderRadius: 999, fontSize: 19, fontWeight: 800 }}>✓ {tag}</span>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// S9 Single Digital Platform + Tech Setup by Us (1878..2262f)
export const MS3Scene9PlatformSetup: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const features = [
    { label: "License Details", icon: IconShieldCheck, delay: 16 },
    { label: "Pharmacist", icon: IconIdCard, delay: 46 },
    { label: "Medicine Stock", icon: IconPill, delay: 76 },
    { label: "QR Code Ready", icon: IconQrCode, delay: 108 },
  ];
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="62%" />
      <LimeThread path="M -20 1560 C 160 1440, 220 1220, 200 1040 C 180 880, 440 810, 740 830" startFrame={6} endFrame={52} strokeWidth={5.5} color={palette.heroThread} />
      <HeroMedia src="medical-shop/s9-counter-qr-stand.jpg" isHeroScene height={920} framedHeight={770} framedBottom={68} framedSide={72} objectPosition="center center" duration={396} />
      <div style={{ position: "absolute", top: 108, left: 68, right: 68, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18 }}>
        <TopBadge text="One Digital Platform · Zero Tension" dark startFrame={0} />
        <div style={{ fontSize: 66, fontWeight: 800, lineHeight: 1.08, letterSpacing: "-0.035em", color: palette.heroText }}>
          Aap business dekhein,<br /><span style={{ color: palette.heroAccentText, position: "relative", display: "inline-block" }}>tech setup hum!<div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}><WavyUnderline color={palette.heroUnderline} startFrame={22} duration={18} strokeWidth={8} /></div></span>
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 408, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        {features.map((item, idx) => {
          const Icon = item.icon;
          const isHighlight = idx === 3;
          return (
            <div key={item.label} style={{ background: isHighlight ? palette.heroCardHighlightBg : "#ffffff", borderRadius: 24, padding: "22px 24px", boxShadow: SHADOW.card, display: "flex", alignItems: "center", gap: 16, opacity: interpolate(frame, [item.delay, item.delay + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), scale: interpolate(frame, [item.delay, item.delay + 18], [0.76, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" }) }}>
              <div style={{ width: 58, height: 58, borderRadius: 16, background: isHighlight ? palette.heroCardHighlightIconBg : COLORS.iceBg, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon size={28} color={isHighlight ? palette.heroCardHighlightIconColor : palette.lightAccentText} strokeWidth={2.4} /></div>
              <span style={{ fontSize: 26, fontWeight: 800, color: isHighlight ? palette.heroCardHighlightText : "#0f172a", flex: 1 }}>{item.label}</span>
              <IconCheckCircle size={22} color={isHighlight ? "#7dd3fc" : palette.lightUnderline} />
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 60, top: 724 }}><PillPopup icon={<IconCheckCircle size={24} color={COLORS.teal} />} iconBg={COLORS.tealBg} text="Technical Setup by Our Team" subtext="Sab kuch ek hi digital platform par" startFrame={210} tiltDeg={-2} /></div>
    </AbsoluteFill>
  );
};

// S10 CTA — Comment MEDICAL STORE (2262..2676f)
export const MS3Scene10CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const KEYWORD = "MEDICAL STORE";
  const ctaPulse = 1 + 0.035 * Math.sin(frame / 7);
  const typedCount = Math.floor(interpolate(frame, [108, 166], [0, KEYWORD.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const typedWord = KEYWORD.slice(0, typedCount);
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="68%" />
      <LimeThread path="M -20 915 C 160 880, 380 945, 560 905 C 740 865, 920 915, 1100 885" startFrame={6} endFrame={44} strokeWidth={4.5} color={palette.lightThread} opacity={0.42} />
      <HeroMedia src="medical-shop/s10-happy-team.jpg" isHeroScene={false} height={1000} objectPosition="center 14%" duration={414} fadeStart={6} />
      <div style={{ position: "absolute", top: 102, left: 64, right: 64, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 18 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 14, background: palette.brandPillBg, padding: "12px 30px 12px 14px", borderRadius: 999, boxShadow: SHADOW.pill }}>
          <BrandLogo size={54} radius={999} />
          <span style={{ fontSize: 32, fontWeight: 800, color: "#ffffff", letterSpacing: "-0.02em" }}>Quantum<span style={{ color: palette.brandPillAccent }}>Tech</span> Digital</span>
        </div>
        <div style={{ fontSize: 66, fontWeight: 800, lineHeight: 1.08, letterSpacing: "-0.035em", color: palette.lightText }}>
          Aapke business ka<br /><span style={{ color: palette.lightAccentText, position: "relative", display: "inline-block" }}>Digital Saathi!<div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}><WavyUnderline color={palette.lightUnderline} startFrame={16} duration={18} strokeWidth={9} /></div></span>
        </div>
        <div style={{ fontSize: 27, fontWeight: 600, color: palette.lightSubtext }}>Website banwane ke liye abhi comment karein:</div>
        <div style={{ marginTop: 4, background: palette.ctaPillBg, color: palette.ctaPillText, padding: "20px 44px", borderRadius: 999, fontSize: 38, fontWeight: 800, boxShadow: palette.ctaPillShadow, display: "inline-flex", alignItems: "center", gap: 14, scale: interpolate(frame, [78, 94], [0.72, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" }) * ctaPulse, opacity: interpolate(frame, [78, 88], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          <IconMessageCircle size={34} color={palette.ctaPillText} strokeWidth={2.6} />Comment “MEDICAL STORE”
        </div>
        <div style={{ marginTop: 4, width: 780, background: "#ffffff", borderRadius: 999, padding: "14px 16px 14px 32px", boxShadow: SHADOW.card, border: "2.5px solid rgba(59,130,246,0.28)", display: "flex", alignItems: "center", justifyContent: "space-between", opacity: interpolate(frame, [94, 106], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          <div style={{ fontSize: 30, fontWeight: 800, color: typedWord.length > 0 ? palette.brandPillBg : "#94a3b8", letterSpacing: "0.05em", display: "flex", alignItems: "center" }}>
            {typedWord.length > 0 ? typedWord : "Add a comment..."}
            {frame >= 100 && frame < 182 && Math.floor(frame / 7) % 2 === 0 && <span style={{ width: 4, height: 32, background: palette.lightUnderline, marginLeft: 6, borderRadius: 3 }} />}
          </div>
          <div style={{ width: 60, height: 60, borderRadius: 999, background: typedCount === KEYWORD.length ? palette.brandPillBg : "#e2eef9", display: "flex", alignItems: "center", justifyContent: "center" }}><IconSend size={26} color={typedCount === KEYWORD.length ? palette.brandPillAccent : "#758da8"} /></div>
        </div>
        <div style={{ fontSize: 26, fontWeight: 700, color: palette.brandPillBg, opacity: interpolate(frame, [196, 220], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>QuantumTech Digital ki team aapse sampark karegi!</div>
      </div>
    </AbsoluteFill>
  );
};
