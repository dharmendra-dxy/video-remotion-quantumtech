import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_FAMILY, SPRING_POP } from "../../design";
import { MS4_CAPTION_PAGES } from "./captions";
import { MS4_SCENE_MODES } from "./config";

/**
 * Word-synced Hinglish captions capsule styled for the Blue-500 theme.
 * Positioned strictly inside the safe area (bottom: 618px -> ends at y = 1302px),
 * keeping the bottom 30% (y = 1344–1920px) 100% text-free per docs/BLUE_THEME_REEL_GUIDE.md.
 */
export const HinglishCaptions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  // Keep a tiny linger (240ms) only if no next page starts immediately
  const activePage = MS4_CAPTION_PAGES.find((page, idx) => {
    const nextStart = MS4_CAPTION_PAGES[idx + 1]?.startMs ?? page.endMs + 420;
    const holdUntil = Math.min(nextStart - 20, page.endMs + 280);
    return currentMs >= page.startMs - 40 && currentMs <= holdUntil;
  });

  if (!activePage) {
    return null;
  }

  // Determine active scene mode for crisp contrast on hero (blue-500) vs light scenes
  let isHeroDark = true;
  for (const mode of MS4_SCENE_MODES) {
    if (frame >= mode.startFrame) {
      isHeroDark = mode.isHeroDark;
    }
  }

  const pageEnterFrame = (activePage.startMs / 1000) * fps;
  const pageScale = interpolate(frame, [pageEnterFrame - 2, pageEnterFrame + 10], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SPRING_POP,
    output: "perceptual-scale",
  });
  const pageOpacity = interpolate(frame, [pageEnterFrame - 2, pageEnterFrame + 6], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 48,
        right: 48,
        bottom: 618, // bottom edge at y = 1302px (above y = 1320px safe ceiling!)
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        zIndex: 80,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          flexWrap: "wrap",
          justifyContent: "center",
          alignItems: "center",
          gap: "4px 6px",
          maxWidth: 960,
          padding: "16px 30px",
          borderRadius: 28,
          background: isHeroDark
            ? "rgba(15, 23, 42, 0.86)"
            : "rgba(15, 23, 42, 0.90)",
          border: isHeroDark
            ? "2px solid rgba(147, 197, 253, 0.45)"
            : "2px solid rgba(59, 130, 246, 0.48)",
          boxShadow: "0 18px 44px rgba(15, 23, 42, 0.34), 0 4px 12px rgba(0, 0, 0, 0.18)",
          backdropFilter: "blur(10px)",
          fontFamily: FONT_FAMILY,
          opacity: pageOpacity,
          scale: pageScale,
        }}
      >
        {activePage.tokens.map((token, i) => {
          const isActive = currentMs >= token.startMs && currentMs < token.endMs;
          const isPast = currentMs >= token.endMs;
          const wordText = token.text.trim();

          return (
            <span
              key={`${token.startMs}-${i}`}
              style={{
                display: "inline-block",
                padding: isActive ? "3px 12px" : "3px 4px",
                borderRadius: 12,
                fontSize: 38,
                fontWeight: 800,
                lineHeight: 1.22,
                letterSpacing: "-0.02em",
                color: isActive
                  ? "#0f172a"
                  : isPast
                    ? "#ffffff"
                    : "rgba(226, 232, 240, 0.72)",
                background: isActive ? "#7dd3fc" : "transparent",
                boxShadow: isActive ? "0 4px 16px rgba(125, 211, 252, 0.42)" : "none",
                transform: isActive ? "scale(1.06)" : "scale(1)",
              }}
            >
              {wordText}
            </span>
          );
        })}
      </div>
    </div>
  );
};
