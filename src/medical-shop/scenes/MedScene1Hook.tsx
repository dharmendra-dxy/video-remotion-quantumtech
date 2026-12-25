import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Backdrop } from "../../components/Backdrop";
import { IconAlertCircle, IconCheckCircle } from "../../components/Icons";
import { LimeThread } from "../../components/LimeThread";
import { MarkerHighlight, PillPopup, TopBadge, WavyUnderline } from "../../components/Popups";
import { COLORS, EASE_OUT, FONT_FAMILY, SPRING_POP } from "../../design";
import { useTheme } from "../../theme";
import { HeroMedia } from "../components/HeroMedia";
import { IconGlobe } from "../components/MedicalIcons";

/**
 * Synced to ms1.mp3 (0.00s – 11.40s -> 0 .. 342 f):
 * 0.0–3.8s  (0–114f):   "Lucknow mein 9 hospital pharmacies ke license suspend!"
 * 3.8–7.2s  (114–216f): "Nakli dawa? Nahi. Expired dawa? Woh bhi nahi."
 * 7.2–11.4s (216–342f): "Unhone dawaon ke daam aur zaroori jaankari public nahi ki thi."
 */
export const MedScene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const palette = useTheme();

  return (
    <AbsoluteFill style={{ fontFamily: FONT_FAMILY }}>
      <Backdrop theme="dark" glowX="52%" glowY="62%" />

      <LimeThread
        path="M -20 1540 C 130 1430, 190 1230, 175 1030 C 160 840, 360 720, 580 710 C 800 700, 940 800, 975 960"
        startFrame={6}
        endFrame={52}
        strokeWidth={6}
        color={palette.heroThread}
        dotEnd={{ x: 975, y: 960 }}
      />

      <HeroMedia
        src="medical-shop/s1-medical-store.jpg"
        isHeroScene
        height={1080}
        framedHeight={940}
        framedBottom={72}
        framedSide={64}
        objectPosition="center bottom"
        duration={354}
      />

      {/* Top safe-area content (strictly above y = 1320px) */}
      <div
        style={{
          position: "absolute",
          top: 108,
          left: 68,
          right: 68,
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-start",
          gap: 18,
        }}
      >
        <TopBadge text="Breaking Update · Lucknow, UP" dark startFrame={0} />

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 6,
            opacity: interpolate(frame, [2, 16], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(frame, [2, 20], [32, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE_OUT,
            })}px`,
          }}
        >
          <div
            style={{
              fontSize: 74,
              fontWeight: 800,
              lineHeight: 1.07,
              letterSpacing: "-0.035em",
              color: palette.heroText,
            }}
          >
            Lucknow mein{" "}
            <span
              style={{
                color: palette.heroAccentText,
                position: "relative",
                display: "inline-block",
              }}
            >
              9 Pharmacies
              <div style={{ position: "absolute", left: 0, right: 0, bottom: -8 }}>
                <WavyUnderline
                  color={palette.heroUnderline}
                  startFrame={18}
                  duration={20}
                  strokeWidth={8}
                />
              </div>
            </span>
          </div>

          <div
            style={{
              fontSize: 74,
              fontWeight: 800,
              lineHeight: 1.09,
              letterSpacing: "-0.035em",
              color: palette.heroText,
              marginTop: 6,
            }}
          >
            ke license{" "}
            <MarkerHighlight
              color="#ef4444"
              textColor="#ffffff"
              startFrame={68}
              duration={16}
              paddingX={22}
              radius={18}
            >
              SUSPEND!
            </MarkerHighlight>
          </div>
        </div>

        <div
          style={{
            fontSize: 31,
            fontWeight: 600,
            color: palette.heroSubtext,
            lineHeight: 1.32,
            maxWidth: 880,
            opacity: interpolate(frame, [224, 244], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            translate: `0px ${interpolate(frame, [224, 244], [18, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: EASE_OUT,
            })}px`,
          }}
        >
          Wajah: Dawaon ke daam aur zaroori jaankari public nahi thi!
        </div>
      </div>

      {/* Synced Myth vs Reality Popups (strictly above y = 1320px!) */}
      <div style={{ position: "absolute", left: 54, top: 690 }}>
        <PillPopup
          icon={<IconCheckCircle size={24} color={COLORS.teal} />}
          iconBg={COLORS.tealBg}
          text="Nakli dawa? Nahi!"
          startFrame={112}
          tiltDeg={-3}
        />
      </div>

      <div style={{ position: "absolute", right: 54, top: 825 }}>
        <PillPopup
          icon={<IconCheckCircle size={24} color={COLORS.teal} />}
          iconBg={COLORS.tealBg}
          text="Expired dawa? Nahi!"
          startFrame={164}
          tiltDeg={2.8}
        />
      </div>

      <div style={{ position: "absolute", left: 58, top: 995 }}>
        <PillPopup
          icon={<IconGlobe size={24} color={COLORS.red} />}
          iconBg={COLORS.redBg}
          text="Online Details Missing!"
          subtext="Prices & license public nahi thay"
          startFrame={228}
          tiltDeg={-2}
        />
      </div>

      {/* Bottom safe-zone alert stamp */}
      <div
        style={{
          position: "absolute",
          left: 64,
          top: 1180,
          display: "inline-flex",
          alignItems: "center",
          gap: 12,
          background: palette.heroStampBg,
          border: `1.5px solid ${palette.heroStampBorder}`,
          borderRadius: 20,
          padding: "14px 24px",
          backdropFilter: "blur(8px)",
          opacity: interpolate(frame, [268, 286], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
          scale: interpolate(frame, [268, 290], [0.74, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: SPRING_POP,
            output: "perceptual-scale",
          }),
        }}
      >
        <IconAlertCircle size={26} color="#f87171" />
        <span style={{ fontSize: 25, fontWeight: 700, color: palette.heroStampText }}>
          UP FSDA Action · <span style={{ color: palette.heroStampAccent }}>9 Hospital Pharmacies</span>
        </span>
      </div>
    </AbsoluteFill>
  );
};
