import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME, rgba } from "../theme";

export const ComposerBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const shell = spring({
    frame,
    fps,
    durationInFrames: Math.floor(1.3 * fps),
    config: { damping: 200 },
  });
  const content = spring({
    frame: frame - Math.floor(0.18 * fps),
    fps,
    durationInFrames: Math.floor(1.1 * fps),
    config: { damping: 200 },
  });

  const opacity = interpolate(frame, [0, Math.floor(0.65 * fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rise = interpolate(shell, [0, 1], [108, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(content, [0, 1], [0.95, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const sendScale = interpolate(content, [0, 1], [0.7, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const blur = interpolate(frame, [0, Math.floor(0.65 * fps)], [10, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const caretOpacity = interpolate(Math.sin(frame / 6), [-1, 1], [0.25, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "relative",
        opacity,
        transform: `translateY(${rise}px) scale(${scale})`,
        filter: `blur(${blur}px)`,
        borderRadius: THEME.radius.composer,
        padding: "18px 20px",
        border: `1px solid ${THEME.colors.shellBorder}`,
        background: `linear-gradient(180deg, ${THEME.colors.glassLayerA} 0%, ${THEME.colors.glassLayerB} 100%)`,
        boxShadow: `0 18px 36px ${THEME.colors.shellShadow}`,
        backdropFilter: "blur(14px)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 1,
          borderRadius: THEME.radius.composer - 1,
          background: `linear-gradient(180deg, ${rgba("#FFFFFF", 0.28)} 0%, transparent 26%, transparent 100%)`,
        }}
      />
      <div
        style={{
          borderRadius: THEME.radius.pill,
          border: `1px solid ${rgba("#C8D4FF", 0.9)}`,
          background: "rgba(247, 249, 255, 0.94)",
          height: 68,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 10px 0 22px",
          gap: 16,
          position: "relative",
          zIndex: 2,
        }}
      >
        <div
          style={{
            fontFamily: THEME.font.body,
            color: "#A4AFCF",
            fontSize: 24,
            width: "100%",
            display: "flex",
            alignItems: "center",
            gap: 6,
          }}
        >
          <span>Type a message...</span>
          <span style={{ opacity: caretOpacity, color: rgba("#7E8DB6", 0.82) }}>|</span>
        </div>
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 18,
            display: "grid",
            placeItems: "center",
            color: "white",
            fontFamily: THEME.font.title,
            fontWeight: 800,
            fontSize: 28,
            background: `linear-gradient(145deg, #7A8CC8 0%, #5F74B6 100%)`,
            boxShadow: `0 12px 24px ${rgba("#5E73B6", 0.35)}`,
            transform: `scale(${sendScale})`,
          }}
        >
          {">"}
        </div>
      </div>
    </div>
  );
};
