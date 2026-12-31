import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_FAMILY, SPRING_POP } from "../../design";
import { PH1_CAPTION_PAGES } from "./captions";
import { PH1_SCENE_MODES } from "./config";

/**
 * Word-synced Hinglish captions styled in PharmaEmerald (black pill, yellow active word, crisp white text).
 * Strictly positioned at bottom: 618px -> bottom edge at y = 1302px,
 * keeping the bottom 30% (y = 1344–1920px) 100% text-free per docs/BLUE_THEME_REEL_GUIDE.md.
 */
export const Ph1Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  const activePage = PH1_CAPTION_PAGES.find((page, idx) => {
    const nextStart = PH1_CAPTION_PAGES[idx + 1]?.startMs ?? page.endMs + 420;
    const holdUntil = Math.min(nextStart - 16, page.endMs + 260);
    return currentMs >= page.startMs - 30 && currentMs <= holdUntil;
  });

  if (!activePage) return null;

  let isHeroDark = true;
  for (const mode of PH1_SCENE_MODES) {
    if (frame >= mode.startFrame) isHeroDark = mode.isHeroDark;
  }

  const pageEnterFrame = (activePage.startMs / 1000) * fps;
  const pageScale = interpolate(frame, [pageEnterFrame - 2, pageEnterFrame + 10], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: SPRING_POP,
    output: "perceptual-scale",
  });
  const pageOpacity = interpolate(frame, [pageEnterFrame - 2, pageEnterFrame + 5], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: 44,
        right: 44,
        bottom: 618, // ends at y = 1302px (above y = 1320px safe ceiling)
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
          maxWidth: 968,
          padding: "14px 28px",
          borderRadius: 26,
          background: isHeroDark
            ? "rgba(10, 15, 13, 0.88)"
            : "rgba(5, 46, 27, 0.94)",
          border: isHeroDark
            ? "2px solid rgba(250, 204, 21, 0.62)"
            : "2px solid rgba(22, 163, 74, 0.58)",
          boxShadow: "0 18px 42px rgba(10, 15, 13, 0.36), 0 4px 12px rgba(0, 0, 0, 0.22)",
          backdropFilter: "blur(10px)",
          fontFamily: FONT_FAMILY,
          opacity: pageOpacity,
          scale: pageScale,
        }}
      >
        {activePage.tokens.map((token, i) => {
          const isActive = currentMs >= token.startMs && currentMs < token.endMs;
          const isPast = currentMs >= token.endMs;

          return (
            <span
              key={`${token.startMs}-${i}`}
              style={{
                display: "inline-block",
                padding: isActive ? "3px 12px" : "3px 4px",
                borderRadius: 12,
                fontSize: 36,
                fontWeight: 800,
                lineHeight: 1.2,
                letterSpacing: "-0.02em",
                color: isActive
                  ? "#0a0f0d"
                  : isPast
                    ? "#ffffff"
                    : "rgba(236, 253, 245, 0.72)",
                background: isActive ? "#facc15" : "transparent",
                boxShadow: isActive ? "0 4px 16px rgba(250, 204, 21, 0.45)" : "none",
                transform: isActive ? "scale(1.06)" : "scale(1)",
              }}
            >
              {token.text}
            </span>
          );
        })}
      </div>
    </div>
  );
};
