import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { EASE_OUT, SHADOW } from "../../design";
import { useTheme } from "../../theme";

type HeroMediaProps = {
  /** Path relative to public/, e.g. "medical-shop/s1-medical-store.jpg" */
  readonly src: string;
  /** Whether the scene uses dark/hero palette (framed card on Blue-500, feathered on skyAiry/IceCobalt) */
  readonly isHeroScene?: boolean;
  readonly height?: number;
  readonly framedHeight?: number;
  readonly framedBottom?: number;
  readonly framedSide?: number;
  readonly objectPosition?: string;
  readonly zoomFrom?: number;
  readonly zoomTo?: number;
  readonly duration?: number;
  readonly fadeStart?: number;
};

/**
 * Theme-aware 3D illustration framing helper following docs/BLUE_THEME_REEL_GUIDE.md:
 * - On Blue-500 hero scenes: crisp framed rounded card (borderRadius: 44, 3px white border)
 * - On skyAiry / IceCobalt hero scenes & all light scenes: seamless feathered edge onto sky-blue wash
 */
export const HeroMedia: React.FC<HeroMediaProps> = ({
  src,
  isHeroScene = true,
  height = 1040,
  framedHeight = 960,
  framedBottom = 72,
  framedSide = 68,
  objectPosition = "center center",
  zoomFrom = 1.0,
  zoomTo = 1.06,
  duration = 160,
  fadeStart = 2,
}) => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const isFramed = isHeroScene && palette.heroImageSurface === "framed-card";

  const opacity = interpolate(frame, [fadeStart, fadeStart + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const translateY = interpolate(frame, [fadeStart, fadeStart + 24], [48, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  const scale = interpolate(frame, [0, duration], [zoomFrom, zoomTo], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        left: isFramed ? framedSide : 0,
        right: isFramed ? framedSide : 0,
        bottom: isFramed ? framedBottom : 0,
        height: isFramed ? framedHeight : height,
        borderRadius: isFramed ? 44 : 0,
        overflow: isFramed ? "hidden" : "visible",
        boxShadow: isFramed ? SHADOW.cardDark : "none",
        border: isFramed ? "3px solid rgba(255,255,255,0.48)" : "none",
        display: "flex",
        justifyContent: "center",
        alignItems: "flex-end",
        opacity,
        translate: `0px ${translateY}px`,
        ...(isFramed
          ? {}
          : {
              WebkitMaskImage:
                "linear-gradient(to bottom, transparent 0%, black 14%, black 96%, transparent 100%)",
              maskImage:
                "linear-gradient(to bottom, transparent 0%, black 14%, black 96%, transparent 100%)",
            }),
      }}
    >
      <Img
        src={staticFile(src)}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition,
          scale,
        }}
      />
    </div>
  );
};
