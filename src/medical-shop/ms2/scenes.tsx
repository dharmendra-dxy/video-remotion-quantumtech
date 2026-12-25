import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { BrandLogo, IconAlertCircle, IconCheckCircle, IconClock, IconFileText, IconMessageCircle, IconSend, IconShieldCheck, IconUsers } from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { MarkerHighlight, PillPopup, TopBadge, WavyUnderline } from "../../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY, SHADOW, SPRING_POP } from "../../design";
import { useTheme } from "../../theme";
import { HeroMedia } from "../components/HeroMedia";
import { UPDistrictMap } from "../components/IndiaUPMaps";
import { IconGlobe, IconIdCard, IconLink, IconPill, IconQrCode, IconRefresh, IconStore, StylizedQR } from "../components/MedicalIcons";

// S1 Hook (0..318f): "Sirf drug license taangne se kaam nahi chalega!"
export const MS2Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="52%" glowY="62%" />
      <LimeThread
        path="M -20 1540 C 130 1430, 190 1230, 175 1030 C 160 840, 360 720, 580 710 C 800 700, 940 800, 975 960"
        startFrame={6} endFrame={52} strokeWidth={6} color={palette.heroThread} dotEnd={{ x: 975, y: 960 }}
      />
      <HeroMedia src="medical-shop/s1-medical-store.jpg" isHeroScene height={1100} framedHeight={980} framedBottom={72} framedSide={64} objectPosition="center bottom" duration={330} />
      <div style={{ position: "absolute", top: 108, left: 68, right: 68, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18 }}>
        <TopBadge text="UP Medical Store Alert · FSDA Update" dark startFrame={0} />
        <div style={{ display: "flex", flexDirection: "column", gap: 6, opacity: interpolate(frame, [2, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), translate: `0px ${interpolate(frame, [2, 20], [32, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT })}px` }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.07, letterSpacing: "-0.035em", color: palette.heroText }}>
            Sirf{" "}
            <span style={{ color: palette.heroAccentText, position: "relative", display: "inline-block" }}>
              Drug License
              <div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}><WavyUnderline color={palette.heroUnderline} startFrame={18} duration={20} strokeWidth={8} /></div>
            </span>
          </div>
          <div style={{ fontSize: 74, fontWeight: 800, lineHeight: 1.09, letterSpacing: "-0.035em", color: palette.heroText, marginTop: 6 }}>
            taangne se <MarkerHighlight color="#ef4444" textColor="#ffffff" startFrame={192} duration={16} paddingX={20} radius={18}>kaam</MarkerHighlight>
          </div>
          <div style={{ fontSize: 74, fontWeight: 800, lineHeight: 1.08, letterSpacing: "-0.035em", color: palette.heroText }}>nahi chalega!</div>
        </div>
        <div style={{ fontSize: 31, fontWeight: 500, color: palette.heroSubtext, lineHeight: 1.32, maxWidth: 860, opacity: interpolate(frame, [28, 46], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          Dawa bech rahe hain? Kya aapki poori jaankari online hai?
        </div>
      </div>
      <div style={{ position: "absolute", left: 54, top: 825 }}>
        <PillPopup icon={<IconGlobe size={24} color={COLORS.red} />} iconBg={COLORS.redBg} text="Online info missing?" startFrame={74} tiltDeg={-3.5} />
      </div>
      <div style={{ position: "absolute", right: 54, top: 995 }}>
        <PillPopup icon={<IconAlertCircle size={24} color={COLORS.amber} />} iconBg={COLORS.amberBg} text="Wall license ≠ Enough" startFrame={198} tiltDeg={3} />
      </div>
      <div style={{ position: "absolute", left: 64, top: 1170, display: "inline-flex", alignItems: "center", gap: 12, background: palette.heroStampBg, border: `1.5px solid ${palette.heroStampBorder}`, borderRadius: 20, padding: "14px 24px", backdropFilter: "blur(8px)", opacity: interpolate(frame, [242, 260], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), scale: interpolate(frame, [242, 266], [0.72, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" }) }}>
        <IconShieldCheck size={26} color={palette.heroStampAccent} />
        <span style={{ fontSize: 25, fontWeight: 700, color: palette.heroStampText }}>UP FSDA Rule · <span style={{ color: palette.heroStampAccent }}>4 Zaroori Cheezein</span></span>
      </div>
    </AbsoluteFill>
  );
};

// S2 UP FSDA Rule + Official UP Map (318..642f)
export const MS2Scene2Rule: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const chips = [
    { num: "01", label: "Store & License", delay: 210 },
    { num: "02", label: "Pharmacist", delay: 232 },
    { num: "03", label: "Weekly Stock", delay: 254 },
    { num: "04", label: "Link & QR Code", delay: 276 },
  ];
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="62%" />
      <LimeThread path="M -30 890 C 180 830, 420 930, 680 855 C 880 795, 980 860, 1110 830" startFrame={10} endFrame={52} strokeWidth={4.5} color={palette.lightThread} opacity={0.32} />
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 150, display: "flex", justifyContent: "center", alignItems: "flex-end" }}>
        <UPDistrictMap startFrame={4} lucknowAlertFrame={20} width={960} height={815} />
      </div>
      <div style={{ position: "absolute", top: 108, left: 68, right: 68, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18 }}>
        <TopBadge text="New FSDA Directives · Uttar Pradesh" dark={false} startFrame={0} />
        <div style={{ fontSize: 70, fontWeight: 800, lineHeight: 1.07, letterSpacing: "-0.035em", color: palette.lightText, opacity: interpolate(frame, [2, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), translate: `0px ${interpolate(frame, [2, 20], [30, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: EASE_OUT })}px` }}>
          UP mein ab <span style={{ color: palette.lightAccentText, position: "relative", display: "inline-block" }}>Public Website<div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}><WavyUnderline color={palette.lightUnderline} startFrame={18} duration={18} strokeWidth={8} /></div></span><br />zaroori hai!
        </div>
        <div style={{ fontSize: 29, fontWeight: 600, color: palette.lightSubtext, opacity: interpolate(frame, [175, 198], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          Website par yeh <MarkerHighlight color={palette.lightHighlightBg} textColor={palette.lightHighlightText} startFrame={192} duration={14} paddingX={14} radius={12}>4 details</MarkerHighlight> hona zaroori hai:
        </div>
      </div>
      <div style={{ position: "absolute", left: 56, right: 56, top: 530, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
        {chips.map((c) => (
          <div key={c.num} style={{ background: "#ffffff", borderRadius: 22, padding: "18px 20px", boxShadow: SHADOW.card, border: `1.5px solid ${COLORS.cardBorderLight}`, display: "flex", alignItems: "center", justifyContent: "space-between", opacity: interpolate(frame, [c.delay, c.delay + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), scale: interpolate(frame, [c.delay, c.delay + 18], [0.78, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" }) }}>
            <div>
              <div style={{ fontSize: 16, fontWeight: 800, color: palette.lightAccentText }}>POINT {c.num}</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: palette.lightText }}>{c.label}</div>
            </div>
            <IconCheckCircle size={22} color={palette.lightUnderline} />
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// S3 License — Sharma Medical Hall (642..810f)
export const MS2Scene3License: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="62%" />
      <LimeThread path="M -20 1560 C 160 1440, 220 1200, 180 1020 C 150 860, 420 790, 720 820 C 900 840, 990 920, 1060 980" startFrame={6} endFrame={48} strokeWidth={5.5} color={palette.heroThread} dotEnd={{ x: 1060, y: 980 }} />
      <HeroMedia src="medical-shop/s3-drug-license.jpg" isHeroScene height={960} framedHeight={820} framedBottom={68} framedSide={76} objectPosition="center center" duration={180} />
      <div style={{ position: "absolute", top: 108, left: 68, right: 68, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18 }}>
        <TopBadge text="Point 01 of 04 · Mandatory" dark startFrame={0} />
        <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.07, letterSpacing: "-0.035em", color: palette.heroText, opacity: interpolate(frame, [2, 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          Dukaan ka Naam &<br /><span style={{ color: palette.heroAccentText, position: "relative", display: "inline-block" }}>Drug License<div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}><WavyUnderline color={palette.heroUnderline} startFrame={16} duration={18} strokeWidth={8} /></div></span> Info
        </div>
      </div>
      <div style={{ position: "absolute", left: 56, right: 56, top: 410, background: "#ffffff", borderRadius: 30, padding: "28px 30px", boxShadow: SHADOW.card, display: "flex", flexDirection: "column", gap: 18, opacity: interpolate(frame, [12, 26], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), scale: interpolate(frame, [12, 32], [0.84, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" }) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div style={{ width: 68, height: 68, borderRadius: 18, background: COLORS.iceBg, display: "flex", alignItems: "center", justifyContent: "center" }}><IconStore size={34} color={palette.lightAccentText} strokeWidth={2.3} /></div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 17, fontWeight: 700, color: palette.lightAccentText }}>PUBLIC STORE PROFILE</div>
            <div style={{ fontSize: 33, fontWeight: 800, color: "#0f172a" }}>Sharma Medical Hall</div>
          </div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: COLORS.iceBg, color: palette.lightAccentText, padding: "8px 16px", borderRadius: 999, fontSize: 17, fontWeight: 800 }}><IconCheckCircle size={18} color={palette.lightAccentText} />VERIFIED</div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
          <div style={{ background: "#f4f9ff", borderRadius: 16, padding: "14px 18px", border: "1px solid rgba(59,130,246,0.16)" }}><div style={{ fontSize: 16, fontWeight: 700, color: "#475569" }}>Drug License No.</div><div style={{ fontSize: 23, fontWeight: 800, color: "#0f172a", marginTop: 4 }}>UP-32-20B-12345</div></div>
          <div style={{ background: "#f4f9ff", borderRadius: 16, padding: "14px 18px", border: "1px solid rgba(59,130,246,0.16)" }}><div style={{ fontSize: 16, fontWeight: 700, color: "#475569" }}>License Holder</div><div style={{ fontSize: 23, fontWeight: 800, color: "#0f172a", marginTop: 4 }}>Ramesh Sharma</div></div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 56, top: 760 }}><PillPopup icon={<IconFileText size={22} color={COLORS.blue} />} iconBg={COLORS.royalBg} text="License Number" startFrame={54} tiltDeg={-2.5} /></div>
      <div style={{ position: "absolute", right: 56, top: 1125 }}><PillPopup icon={<IconShieldCheck size={22} color={COLORS.teal} />} iconBg={COLORS.tealBg} text="Holder Details" startFrame={98} tiltDeg={2.5} /></div>
    </AbsoluteFill>
  );
};

// S4 Pharmacist (810..954f)
export const MS2Scene4Pharmacist: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="62%" />
      <LimeThread path="M -20 905 C 200 845, 480 945, 760 865 C 930 820, 1020 885, 1110 860" startFrame={6} endFrame={48} strokeWidth={4.5} color={palette.lightThread} opacity={0.36} />
      <HeroMedia src="medical-shop/s4-pharmacist-hero.jpg" isHeroScene={false} height={1010} objectPosition="center 18%" duration={156} />
      <div style={{ position: "absolute", top: 108, left: 68, right: 68, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18 }}>
        <TopBadge text="Point 02 of 04 · Mandatory" dark={false} startFrame={0} />
        <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.07, letterSpacing: "-0.035em", color: palette.lightText }}>
          Registered <span style={{ color: palette.lightAccentText, position: "relative", display: "inline-block" }}>Pharmacist<div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}><WavyUnderline color={palette.lightUnderline} startFrame={16} duration={18} strokeWidth={8} /></div></span><br />ka Naam, No. & Photo
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 412, background: "#ffffff", borderRadius: 30, padding: "26px 28px", boxShadow: SHADOW.card, border: "2px solid rgba(59,130,246,0.22)", display: "flex", alignItems: "center", gap: 24, opacity: interpolate(frame, [14, 28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), scale: interpolate(frame, [14, 34], [0.82, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" }) }}>
        <div style={{ width: 148, height: 148, borderRadius: 26, overflow: "hidden", border: `4px solid ${palette.lightUnderline}`, flexShrink: 0, background: "#dff1ff" }}>
          <Img src={staticFile("medical-shop/s4-pharmacist-avatar.jpg")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center top" }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: palette.lightBadgeBg, color: palette.lightBadgeText, padding: "6px 14px", borderRadius: 999, fontSize: 17, fontWeight: 800, alignSelf: "flex-start" }}><IconCheckCircle size={17} color={palette.lightAccentText} />VERIFIED PHARMACIST</div>
          <div style={{ fontSize: 34, fontWeight: 800, color: palette.lightText }}>Dr. Amit Verma</div>
          <div style={{ fontSize: 22, fontWeight: 600, color: palette.lightSubtext }}>B.Pharm · Reg. No: <span style={{ color: palette.lightText, fontWeight: 800 }}>UP-45892</span></div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 56, top: 695 }}><PillPopup icon={<IconIdCard size={22} color={palette.lightAccentText} />} iconBg={COLORS.iceBg} text="Registration No." startFrame={44} tiltDeg={-2.5} /></div>
      <div style={{ position: "absolute", right: 56, top: 765 }}><PillPopup icon={<IconShieldCheck size={22} color={COLORS.teal} />} iconBg={COLORS.tealBg} text="Clear Photo Live" startFrame={72} tiltDeg={2.5} /></div>
    </AbsoluteFill>
  );
};

// S5 Stock (954..1128f)
export const MS2Scene5Stock: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const spinDeg = interpolate(frame, [0, 186], [0, 360]);
  const rows = [
    { name: "Paracetamol 500mg", status: "In Stock", bg: COLORS.iceBg, fg: COLORS.blue, delay: 18 },
    { name: "Amoxicillin 250mg", status: "Available", bg: COLORS.royalBg, fg: COLORS.blueDark, delay: 34 },
    { name: "Vitamin D3 60K", status: "Low Stock", bg: COLORS.amberBg, fg: COLORS.amber, delay: 50 },
  ];
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="62%" />
      <LimeThread path="M -20 1560 C 160 1440, 260 1220, 220 1040 C 190 900, 440 830, 740 850 C 920 865, 1000 940, 1080 1010" startFrame={6} endFrame={52} strokeWidth={5.5} color={palette.heroThread} dotEnd={{ x: 1080, y: 1010 }} />
      <HeroMedia src="medical-shop/s5-medicine-stock.jpg" isHeroScene height={920} framedHeight={760} framedBottom={68} framedSide={76} objectPosition="center center" duration={186} />
      <div style={{ position: "absolute", top: 108, left: 68, right: 68, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18 }}>
        <TopBadge text="Point 03 of 04 · Mandatory" dark startFrame={0} />
        <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.07, letterSpacing: "-0.035em", color: palette.heroText }}>
          Medicine Stock —<br /><MarkerHighlight color={palette.heroHighlightBg} textColor={palette.heroHighlightText} startFrame={96} duration={16} paddingX={20} radius={18}>har hafte</MarkerHighlight> update!
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 398, background: "#ffffff", borderRadius: 30, padding: "24px 28px", boxShadow: SHADOW.card, display: "flex", flexDirection: "column", gap: 14, opacity: interpolate(frame, [12, 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), scale: interpolate(frame, [12, 32], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" }) }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingBottom: 10, borderBottom: "1.5px solid rgba(15,23,42,0.08)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}><IconPill size={24} color={palette.lightAccentText} /><span style={{ fontSize: 24, fontWeight: 800, color: "#0f172a" }}>Live Medicine Availability</span></div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: COLORS.iceBg, color: palette.lightAccentText, padding: "6px 14px", borderRadius: 999, fontSize: 17, fontWeight: 800 }}><div style={{ display: "flex", rotate: `${spinDeg}deg` }}><IconRefresh size={16} color={palette.lightAccentText} strokeWidth={2.6} /></div>Weekly Sync</div>
        </div>
        {rows.map((r) => (
          <div key={r.name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 18px", borderRadius: 16, background: "#f4f9ff", opacity: interpolate(frame, [r.delay, r.delay + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
            <span style={{ fontSize: 25, fontWeight: 700, color: "#0f172a" }}>{r.name}</span>
            <span style={{ background: r.bg, color: r.fg, padding: "7px 16px", borderRadius: 999, fontSize: 19, fontWeight: 800 }}>{r.status}</span>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", right: 56, top: 778 }}><PillPopup icon={<IconRefresh size={22} color={COLORS.blue} />} iconBg={COLORS.iceBg} text="Updated every week" subtext="Mandatory FSDA rule" startFrame={106} tiltDeg={2.5} /></div>
    </AbsoluteFill>
  );
};

// S6 Link & QR — sharmamedical.in (1128..1308f)
export const MS2Scene6QR: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const scanY = interpolate(frame % 60, [0, 30, 60], [10, 128, 10]);
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="62%" />
      <LimeThread path="M -20 910 C 190 850, 440 935, 700 865 C 900 815, 1010 880, 1110 850" startFrame={6} endFrame={48} strokeWidth={4.5} color={palette.lightThread} opacity={0.36} />
      <HeroMedia src="medical-shop/s6-qr-scan.jpg" isHeroScene={false} height={1010} objectPosition="center center" duration={192} />
      <div style={{ position: "absolute", top: 108, left: 68, right: 68, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18 }}>
        <TopBadge text="Point 04 of 04 · Mandatory" dark={false} startFrame={0} />
        <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.07, letterSpacing: "-0.035em", color: palette.lightText }}>
          Website Link aur<br /><span style={{ color: palette.lightAccentText, position: "relative", display: "inline-block" }}>QR Code<div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}><WavyUnderline color={palette.lightUnderline} startFrame={16} duration={18} strokeWidth={8} /></div></span> live!
        </div>
        <div style={{ fontSize: 29, fontWeight: 600, color: palette.lightSubtext }}>Taaki customer aasani se aapki jaankari dekh sakein.</div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 468, background: "#ffffff", borderRadius: 30, padding: "24px 28px", boxShadow: SHADOW.card, border: "2px solid rgba(59,130,246,0.22)", display: "flex", alignItems: "center", gap: 24, opacity: interpolate(frame, [14, 28], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), scale: interpolate(frame, [14, 34], [0.84, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" }) }}>
        <div style={{ position: "relative", borderRadius: 20, border: `3px solid ${palette.lightUnderline}`, overflow: "hidden", flexShrink: 0, background: "#f8fbff" }}>
          <StylizedQR size={156} fg="#0f172a" bg="#ffffff" />
          <div style={{ position: "absolute", left: 8, right: 8, top: scanY, height: 4, borderRadius: 99, background: palette.lightUnderline, boxShadow: `0 0 14px ${palette.lightUnderline}` }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 12, flex: 1 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}><IconLink size={20} color={palette.lightAccentText} /><span style={{ fontSize: 18, fontWeight: 800, color: palette.lightAccentText }}>PUBLIC STORE WEBSITE</span></div>
          <div style={{ background: "#f0f7ff", borderRadius: 14, padding: "12px 18px", fontSize: 27, fontWeight: 800, color: palette.lightText, border: "1.5px solid rgba(59,130,246,0.18)" }}>sharmamedical.in</div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, fontSize: 21, fontWeight: 700, color: COLORS.teal }}><IconCheckCircle size={20} color={COLORS.teal} />Scan & Verify in 1 sec</div>
        </div>
      </div>
      <div style={{ position: "absolute", right: 56, top: 750 }}><PillPopup icon={<IconQrCode size={22} color={palette.lightAccentText} />} iconBg={COLORS.iceBg} text="Easy for customers" startFrame={82} tiltDeg={2.5} /></div>
    </AbsoluteFill>
  );
};

// S7 Sharma Ji Relatable Problem (1308..1560f)
export const MS2Scene7SharmaJi: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const alertPulse = 0.24 + 0.12 * Math.sin(frame / 7);
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="58%" glowColor={palette.heroIsDarkText ? "rgba(239, 68, 68, 0.16)" : "rgba(255, 255, 255, 0.24)"} glowIntensity={alertPulse * 2.2} />
      <LimeThread path="M -30 1560 C 130 1380, 190 1120, 290 950 C 440 740, 820 790, 910 1050 C 980 1240, 860 1440, 980 1600" startFrame={4} endFrame={52} strokeWidth={5.5} color={palette.heroThread} dotEnd={{ x: 980, y: 1600 }} />
      <HeroMedia src="medical-shop/s7-sharma-ji-stressed.jpg" isHeroScene height={1090} framedHeight={980} framedBottom={76} framedSide={64} objectPosition="center 26%" zoomTo={1.08} duration={264} />
      <div style={{ position: "absolute", top: 108, left: 68, right: 68, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18 }}>
        <TopBadge text="Relatable Problem · Tension" dark startFrame={0} />
        <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.08, letterSpacing: "-0.035em", color: palette.heroText }}>
          Ab Sharma Ji soch rahe:<br /><MarkerHighlight color={palette.heroHighlightBg} textColor={palette.heroHighlightText} startFrame={26} duration={16} paddingX={20} radius={18}>sab akele</MarkerHighlight> kaise karein?
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, top: 418, background: "#ffffff", borderRadius: "28px 28px 28px 6px", padding: "20px 28px", boxShadow: SHADOW.card, maxWidth: 720, opacity: interpolate(frame, [12, 22], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), scale: interpolate(frame, [12, 30], [0.68, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" }), rotate: "-1.8deg" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
          <div style={{ width: 34, height: 34, borderRadius: 999, background: COLORS.iceBg, display: "flex", alignItems: "center", justifyContent: "center" }}><IconMessageCircle size={19} color={COLORS.blueDark} /></div>
          <span style={{ fontSize: 21, fontWeight: 700, color: COLORS.blueDark }}>Sharma Ji • Medical Store Owner</span>
        </div>
        <div style={{ fontSize: 30, fontWeight: 800, color: COLORS.lightText, lineHeight: 1.22 }}>“Dukaan bhi sambhalein, aur har hafte website bhi update karein?”</div>
      </div>
      <div style={{ position: "absolute", left: 54, top: 825 }}><PillPopup icon={<IconStore size={22} color={COLORS.blue} />} iconBg={COLORS.royalBg} text="Dukaan sambhalein?" startFrame={54} tiltDeg={-3} /></div>
      <div style={{ position: "absolute", right: 54, top: 970 }}><PillPopup icon={<IconUsers size={22} color={COLORS.amber} />} iconBg={COLORS.amberBg} text="Grahakon ko dekhein?" startFrame={98} tiltDeg={2.8} /></div>
      <div style={{ position: "absolute", left: 66, top: 1135 }}><PillPopup icon={<IconClock size={22} color={COLORS.red} />} iconBg={COLORS.redBg} text="Weekly website update?" subtext="Time kahan se laayein!" startFrame={164} tiltDeg={-2} /></div>
    </AbsoluteFill>
  );
};

// S8 Solution Website — sharmamedical.in (1560..1812f)
export const MS2Scene8Website: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="58%" />
      <LimeThread path="M -20 925 C 200 870, 480 960, 760 885 C 940 835, 1020 905, 1110 880" startFrame={6} endFrame={48} strokeWidth={4.5} color={palette.lightThread} opacity={0.36} />
      <HeroMedia src="medical-shop/s8-pharmacy-website.jpg" isHeroScene={false} height={970} objectPosition="center bottom" duration={264} />
      <div style={{ position: "absolute", top: 108, left: 68, right: 68, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18 }}>
        <TopBadge text="Tension Mat Lijiye! · The Solution" dark={false} startFrame={0} />
        <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.07, letterSpacing: "-0.035em", color: palette.lightText }}>
          Professional <span style={{ color: palette.lightAccentText, position: "relative", display: "inline-block" }}>Website<div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}><WavyUnderline color={palette.lightUnderline} startFrame={16} duration={18} strokeWidth={8} /></div></span><br />aapke store ke liye!
        </div>
      </div>
      <div style={{ position: "absolute", left: 56, right: 56, top: 400, background: "#ffffff", borderRadius: 30, overflow: "hidden", boxShadow: SHADOW.card, border: "2px solid rgba(59,130,246,0.22)", opacity: interpolate(frame, [26, 42], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), scale: interpolate(frame, [26, 50], [0.85, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" }) }}>
        <div style={{ background: palette.sidebarBg, padding: "16px 24px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}><BrandLogo size={38} radius={10} /><div style={{ fontSize: 23, fontWeight: 800, color: "#ffffff" }}>Quantum<span style={{ color: palette.brandPillAccent }}>Tech</span> Digital</div></div>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.14)", padding: "7px 16px", borderRadius: 999, fontSize: 18, fontWeight: 700, color: "#e0f2fe" }}><IconGlobe size={18} color="#7dd3fc" />sharmamedical.in</div>
        </div>
        <div style={{ padding: "24px 26px", background: "#f8fbff", display: "flex", flexDirection: "column", gap: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div><div style={{ fontSize: 28, fontWeight: 800, color: palette.lightText }}>Sharma Medical Hall</div><div style={{ fontSize: 19, fontWeight: 600, color: palette.lightSubtext }}>FSDA-Ready Public Website · Mobile Friendly</div></div>
            <div style={{ display: "inline-flex", alignItems: "center", gap: 6, background: COLORS.iceBg, color: palette.lightAccentText, padding: "8px 16px", borderRadius: 999, fontSize: 18, fontWeight: 800 }}><IconCheckCircle size={18} color={palette.lightAccentText} />LIVE</div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
            {[{ label: "Fast Setup", val: "Done for You" }, { label: "Mobile View", val: "100% Ready" }, { label: "Updates", val: "Weekly Easy" }].map((stat, idx) => (
              <div key={stat.label} style={{ background: "#ffffff", borderRadius: 18, padding: "16px 16px", border: "1px solid rgba(15,23,42,0.06)", opacity: interpolate(frame, [72 + idx * 24, 88 + idx * 24], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
                <div style={{ fontSize: 17, fontWeight: 600, color: palette.lightSubtext }}>{stat.label}</div>
                <div style={{ fontSize: 23, fontWeight: 800, color: palette.lightAccentText, marginTop: 4 }}>{stat.val}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// S9 All-in-One + Billing Counter QR (1812..2106f)
export const MS2Scene9CounterQR: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const features = [
    { label: "Dukaan Info", icon: IconStore, delay: 18 },
    { label: "Drug License", icon: IconShieldCheck, delay: 44 },
    { label: "Pharmacist", icon: IconIdCard, delay: 70 },
    { label: "Medicine Stock", icon: IconPill, delay: 98 },
  ];
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="50%" glowY="62%" />
      <LimeThread path="M -20 1560 C 160 1440, 220 1220, 200 1040 C 180 880, 440 810, 740 830 C 920 845, 1000 925, 1080 995" startFrame={6} endFrame={52} strokeWidth={5.5} color={palette.heroThread} dotEnd={{ x: 1080, y: 995 }} />
      <HeroMedia src="medical-shop/s9-counter-qr-stand.jpg" isHeroScene height={930} framedHeight={780} framedBottom={68} framedSide={72} objectPosition="center center" duration={306} />
      <div style={{ position: "absolute", top: 108, left: 68, right: 68, display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 18 }}>
        <TopBadge text="All-in-One Solution + Counter QR" dark startFrame={0} />
        <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.07, letterSpacing: "-0.035em", color: palette.heroText }}>
          Sab kuch <span style={{ color: palette.heroAccentText, position: "relative", display: "inline-block" }}>ek hi jagah<div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}><WavyUnderline color={palette.heroUnderline} startFrame={16} duration={18} strokeWidth={8} /></div></span><br />+ Counter QR Code!
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, right: 60, top: 408, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
        {features.map((item, idx) => {
          const Icon = item.icon;
          const isHighlight = idx === 3;
          return (
            <div key={item.label} style={{ background: isHighlight ? palette.heroCardHighlightBg : "#ffffff", borderRadius: 24, padding: "22px 24px", boxShadow: SHADOW.card, display: "flex", alignItems: "center", gap: 16, opacity: interpolate(frame, [item.delay, item.delay + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }), scale: interpolate(frame, [item.delay, item.delay + 18], [0.76, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" }) }}>
              <div style={{ width: 58, height: 58, borderRadius: 16, background: isHighlight ? palette.heroCardHighlightIconBg : COLORS.iceBg, display: "flex", alignItems: "center", justifyContent: "center" }}><Icon size={28} color={isHighlight ? palette.heroCardHighlightIconColor : palette.lightAccentText} strokeWidth={2.4} /></div>
              <span style={{ fontSize: 27, fontWeight: 800, color: isHighlight ? palette.heroCardHighlightText : "#0f172a", flex: 1 }}>{item.label}</span>
              <IconCheckCircle size={22} color={isHighlight ? "#7dd3fc" : palette.lightUnderline} />
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", left: 60, top: 724 }}><PillPopup icon={<IconQrCode size={24} color={COLORS.blue} />} iconBg={COLORS.iceBg} text="Billing Counter QR Ready" subtext="Lagayein aur customer ko dikhayein" startFrame={178} tiltDeg={-2} /></div>
    </AbsoluteFill>
  );
};

// S10 CTA — Comment WEBSITE (2106..2508f)
export const MS2Scene10CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const KEYWORD = "WEBSITE";
  const ctaPulse = 1 + 0.035 * Math.sin(frame / 7);
  const typedCount = Math.floor(interpolate(frame, [140, 178], [0, KEYWORD.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const typedWord = KEYWORD.slice(0, typedCount);
  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="light" glowX="50%" glowY="68%" />
      <LimeThread path="M -20 915 C 160 880, 380 945, 560 905 C 740 865, 920 915, 1100 885" startFrame={6} endFrame={44} strokeWidth={4.5} color={palette.lightThread} opacity={0.42} />
      <HeroMedia src="medical-shop/s10-happy-team.jpg" isHeroScene={false} height={1010} objectPosition="center 14%" duration={402} fadeStart={6} />
      <div style={{ position: "absolute", top: 102, left: 68, right: 68, display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: 20 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 14, background: palette.brandPillBg, padding: "12px 30px 12px 14px", borderRadius: 999, boxShadow: SHADOW.pill }}>
          <BrandLogo size={54} radius={999} />
          <span style={{ fontSize: 32, fontWeight: 800, color: "#ffffff", letterSpacing: "-0.02em" }}>Quantum<span style={{ color: palette.brandPillAccent }}>Tech</span> Digital</span>
        </div>
        <div style={{ fontSize: 70, fontWeight: 800, lineHeight: 1.07, letterSpacing: "-0.035em", color: palette.lightText }}>
          Medical shop ki<br /><span style={{ color: palette.lightAccentText, position: "relative", display: "inline-block" }}>Digital Pehchan<div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}><WavyUnderline color={palette.lightUnderline} startFrame={16} duration={18} strokeWidth={9} /></div></span> banayein!
        </div>
        <div style={{ fontSize: 28, fontWeight: 600, color: palette.lightSubtext }}>Website banwani ho toh comment mein likhiye:</div>
        <div style={{ marginTop: 4, background: palette.ctaPillBg, color: palette.ctaPillText, padding: "22px 52px", borderRadius: 999, fontSize: 42, fontWeight: 800, boxShadow: palette.ctaPillShadow, display: "inline-flex", alignItems: "center", gap: 16, scale: interpolate(frame, [112, 128], [0.72, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: SPRING_POP, output: "perceptual-scale" }) * ctaPulse, opacity: interpolate(frame, [112, 122], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          <IconMessageCircle size={36} color={palette.ctaPillText} strokeWidth={2.6} />Comment “WEBSITE”
        </div>
        <div style={{ marginTop: 4, width: 740, background: "#ffffff", borderRadius: 999, padding: "14px 16px 14px 32px", boxShadow: SHADOW.card, border: "2.5px solid rgba(59,130,246,0.28)", display: "flex", alignItems: "center", justifyContent: "space-between", opacity: interpolate(frame, [128, 140], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
          <div style={{ fontSize: 34, fontWeight: 800, color: typedWord.length > 0 ? palette.brandPillBg : "#94a3b8", letterSpacing: "0.06em", display: "flex", alignItems: "center" }}>
            {typedWord.length > 0 ? typedWord : "Add a comment..."}
            {frame >= 134 && frame < 194 && Math.floor(frame / 7) % 2 === 0 && <span style={{ width: 4, height: 34, background: palette.lightUnderline, marginLeft: 6, borderRadius: 3 }} />}
          </div>
          <div style={{ width: 60, height: 60, borderRadius: 999, background: typedCount === KEYWORD.length ? palette.brandPillBg : "#e2eef9", display: "flex", alignItems: "center", justifyContent: "center" }}><IconSend size={26} color={typedCount === KEYWORD.length ? palette.brandPillAccent : "#758da8"} /></div>
        </div>
        <div style={{ fontSize: 27, fontWeight: 700, color: palette.brandPillBg, opacity: interpolate(frame, [212, 236], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>QuantumTech Digital ki team aapse sampark karegi!</div>
      </div>
    </AbsoluteFill>
  );
};
