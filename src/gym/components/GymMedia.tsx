import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { EASE_OUT, SHADOW } from "../../design";
import { useTheme } from "../../theme";

type GymMediaProps = {
  /** Path relative to public/, e.g. "gym/s1-gym-hero.png" */
  readonly src: string;
  readonly isHeroScene?: boolean;
  readonly style?: React.CSSProperties;
  readonly imgStyle?: React.CSSProperties;
  readonly objectPosition?: string;
  readonly zoomFrom?: number;
  readonly zoomTo?: number;
  readonly duration?: number;
  readonly fadeStart?: number;
  readonly maskDirection?: "top" | "both" | "top-left" | "top-right";
};

/**
 * Theme-aware 3D illustration framing helper for the Gym reel.
 * On `skyAiry` (and `IceCobalt`): renders seamlessly feathered directly onto the light sky-blue canvas.
 * On `Blue-500` hero scenes: wraps inside a crisp rounded card frame.
 */
export const GymMedia: React.FC<GymMediaProps> = ({
  src,
  isHeroScene = true,
  style,
  imgStyle,
  objectPosition = "center center",
  zoomFrom = 1,
  zoomTo = 1.05,
  duration = 160,
  fadeStart = 2,
  maskDirection = "both",
}) => {
  const frame = useCurrentFrame();
  const palette = useTheme();
  const isFramed = isHeroScene && palette.heroImageSurface === "framed-card";

  const opacity = interpolate(frame, [fadeStart, fadeStart + 18], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const translateY = interpolate(frame, [fadeStart, fadeStart + 24], [42, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_OUT,
  });

  const scale = interpolate(frame, [0, duration], [zoomFrom, zoomTo], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const maskMap: Record<NonNullable<GymMediaProps["maskDirection"]>, string> = {
    both: "linear-gradient(to bottom, transparent 0%, black 14%, black 96%, transparent 100%)",
    top: "linear-gradient(to bottom, transparent 0%, black 18%, black 100%)",
    "top-left":
      "radial-gradient(ellipse 92% 90% at 32% 68%, black 52%, transparent 100%)",
    "top-right":
      "radial-gradient(ellipse 92% 90% at 68% 68%, black 52%, transparent 100%)",
  };

  return (
    <div
      style={{
        position: "absolute",
        overflow: isFramed ? "hidden" : "visible",
        borderRadius: isFramed ? 44 : 0,
        boxShadow: isFramed ? SHADOW.cardDark : "none",
        border: isFramed ? "3px solid rgba(255,255,255,0.48)" : "none",
        opacity,
        translate: `0px ${translateY}px`,
        ...(isFramed
          ? {}
          : {
              WebkitMaskImage: maskMap[maskDirection],
              maskImage: maskMap[maskDirection],
            }),
        ...style,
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
          ...imgStyle,
        }}
      />
    </div>
  );
};
