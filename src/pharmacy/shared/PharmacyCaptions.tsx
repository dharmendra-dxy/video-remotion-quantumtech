import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { FONT_FAMILY, SPRING_POP } from "../../design";

export type CaptionToken = {
  readonly text: string;
  readonly startMs: number;
  readonly endMs: number;
};

export type CaptionPage = {
  readonly startMs: number;
  readonly endMs: number;
  readonly tokens: readonly CaptionToken[];
};

export type SceneToneMode = {
  readonly startFrame: number;
  readonly isHeroDark: boolean;
};

type PhraseSpec = {
  readonly startMs: number;
  readonly endMs: number;
  readonly words: readonly string[];
};

export const buildCaptionPages = (phrases: readonly PhraseSpec[]): readonly CaptionPage[] =>
  phrases.map(({ startMs, endMs, words }) => {
    const weights = words.map((w) => Math.max(2.2, w.replace(/[.,…!?—]/g, "").length + 0.8));
    const totalWeight = weights.reduce((a, b) => a + b, 0);
    const duration = endMs - startMs;

    let cursor = startMs;
    const tokens = words.map((word, idx) => {
      const isLast = idx === words.length - 1;
      const slice = (weights[idx] / totalWeight) * duration;
      const wStart = Math.round(cursor);
      const wEnd = isLast ? Math.round(endMs) : Math.round(cursor + slice);
      cursor += slice;
      return { text: word, startMs: wStart, endMs: wEnd };
    });

    return { startMs, endMs, tokens };
  });

/**
 * Shared PharmaEmerald word-synced captions pill.
 * Bottom edge ends strictly at y = 1302px (keeping bottom 30% y = 1344–1920px text-free).
 */
export const PharmacyCaptions: React.FC<{
  readonly pages: readonly CaptionPage[];
  readonly sceneModes: readonly SceneToneMode[];
}> = ({ pages, sceneModes }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentMs = (frame / fps) * 1000;

  const activePage = pages.find((page, idx) => {
    const nextStart = pages[idx + 1]?.startMs ?? page.endMs + 420;
    const holdUntil = Math.min(nextStart - 16, page.endMs + 260);
    return currentMs >= page.startMs - 30 && currentMs <= holdUntil;
  });

  if (!activePage) return null;

  let isHeroDark = true;
  for (const mode of sceneModes) {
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
        bottom: 618,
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
