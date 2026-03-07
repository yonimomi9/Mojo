import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME, rgba } from "../theme";

export const HeaderCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const plate = spring({
    frame,
    fps,
    durationInFrames: Math.floor(1.35 * fps),
    config: { damping: 200 },
  });
  const content = spring({
    frame: frame - Math.floor(0.14 * fps),
    fps,
    durationInFrames: Math.floor(1.15 * fps),
    config: { damping: 200 },
  });

  const opacity = interpolate(frame, [0, Math.floor(0.72 * fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const driftX = interpolate(plate, [0, 1], [-56, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const driftY = interpolate(plate, [0, 1], [24, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(content, [0, 1], [0.95, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const blur = interpolate(frame, [0, Math.floor(0.65 * fps)], [8, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "relative",
        opacity,
        transform: `translateX(${driftX}px) translateY(${driftY}px)`,
        filter: `blur(${blur}px)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: THEME.radius.header,
          transform: `translateY(${interpolate(plate, [0, 1], [22, 10], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })}px) scale(${interpolate(plate, [0, 1], [0.98, 0.992], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })})`,
          background: rgba("#AAB8E8", 0.16),
          filter: "blur(10px)",
        }}
      />
      <div
        style={{
          position: "relative",
          transform: `scale(${scale})`,
          borderRadius: THEME.radius.header,
          border: `1px solid ${THEME.colors.shellBorder}`,
          background: `linear-gradient(170deg, ${THEME.colors.glassLayerA} 0%, ${THEME.colors.glassLayerB} 100%)`,
          boxShadow: `0 20px 48px ${THEME.colors.shellShadow}`,
          backdropFilter: "blur(12px)",
          padding: "28px 34px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 1,
            borderRadius: THEME.radius.header - 1,
            background: `linear-gradient(180deg, ${rgba("#FFFFFF", 0.34)} 0%, transparent 24%, transparent 100%)`,
          }}
        />
        <div style={{ display: "flex", alignItems: "center", gap: 28, position: "relative", zIndex: 2 }}>
          <div
            style={{
              width: 88,
              height: 88,
              borderRadius: "50%",
              display: "grid",
              placeItems: "center",
              color: "#EAF8FF",
              fontFamily: THEME.font.title,
              fontWeight: 700,
              letterSpacing: 0.6,
              fontSize: 30,
              background: `radial-gradient(circle at 22% 18%, #7FE2FF 0%, ${THEME.colors.accent} 55%, ${THEME.colors.accentStrong} 100%)`,
              boxShadow: `0 20px 44px ${rgba(THEME.colors.accentStrong, 0.35)}`,
            }}
          >
            ojo
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
            <div
              style={{
                fontFamily: THEME.font.title,
                fontWeight: 800,
                fontSize: 60,
                letterSpacing: 1.1,
                color: THEME.colors.accent,
              }}
            >
              BROJO
            </div>
            <div
              style={{
                fontFamily: THEME.font.body,
                fontSize: 24,
                color: THEME.colors.textMuted,
              }}
            >
              Available
            </div>
          </div>
        </div>
        <div
          style={{
            position: "relative",
            zIndex: 2,
            fontFamily: THEME.font.body,
            fontWeight: 700,
            color: rgba(THEME.colors.textMuted, 0.92),
            fontSize: 18,
            letterSpacing: 1,
            padding: "10px 14px",
            borderRadius: 999,
            border: `1px solid ${rgba("#FFFFFF", 0.45)}`,
            background: rgba("#FFFFFF", 0.2),
          }}
        >
          LIVE
        </div>
      </div>
    </div>
  );
};
