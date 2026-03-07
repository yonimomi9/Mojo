import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME, rgba } from "../theme";

const UserIcon: React.FC = () => {
  return (
    <div
      style={{
        width: 58,
        height: 58,
        position: "relative",
        opacity: 0.92,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 17,
          width: 24,
          height: 24,
          borderRadius: "50%",
          border: `6px solid ${THEME.colors.navIcon}`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 2,
          left: 6,
          width: 46,
          height: 26,
          borderTopLeftRadius: 28,
          borderTopRightRadius: 28,
          borderTop: `6px solid ${THEME.colors.navIcon}`,
        }}
      />
    </div>
  );
};

const CalendarIcon: React.FC = () => {
  return (
    <div
      style={{
        width: 56,
        height: 56,
        position: "relative",
        borderRadius: 14,
        border: `6px solid ${THEME.colors.navIcon}`,
        opacity: 0.92,
        boxSizing: "border-box",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 14,
          left: -6,
          right: -6,
          height: 0,
          borderTop: `6px solid ${THEME.colors.navIcon}`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: -10,
          left: 10,
          width: 8,
          height: 18,
          borderRadius: 99,
          background: THEME.colors.navIcon,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: -10,
          right: 10,
          width: 8,
          height: 18,
          borderRadius: 99,
          background: THEME.colors.navIcon,
        }}
      />
    </div>
  );
};

export const BottomNav: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const shell = spring({
    frame,
    fps,
    durationInFrames: Math.floor(1.15 * fps),
    config: { damping: 200 },
  });
  const centerMark = spring({
    frame: frame - Math.floor(0.14 * fps),
    fps,
    durationInFrames: Math.floor(1.1 * fps),
    config: { damping: 200 },
  });

  const opacity = interpolate(frame, [0, Math.floor(0.6 * fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const rise = interpolate(shell, [0, 1], [78, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const centerScale = interpolate(centerMark, [0, 1], [0.84, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const blur = interpolate(frame, [0, Math.floor(0.55 * fps)], [8, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "relative",
        opacity,
        transform: `translateY(${rise}px)`,
        filter: `blur(${blur}px)`,
        borderRadius: 30,
        marginTop: 12,
        border: `1px solid ${THEME.colors.shellBorder}`,
        background: `linear-gradient(180deg, ${THEME.colors.glassLayerA} 0%, ${THEME.colors.glassLayerB} 100%)`,
        boxShadow: `0 16px 28px ${THEME.colors.shellShadow}`,
        padding: "16px 58px 22px",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 1,
          borderRadius: 29,
          background: `linear-gradient(180deg, ${rgba("#FFFFFF", 0.28)} 0%, transparent 24%, transparent 100%)`,
        }}
      />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          width: "100%",
          position: "relative",
          zIndex: 2,
        }}
      >
        <UserIcon />
        <div
          style={{
            fontFamily: THEME.font.title,
            fontSize: 70,
            fontWeight: 900,
            letterSpacing: 1.6,
            lineHeight: "72px",
            color: THEME.colors.accentStrong,
            textShadow: `0 10px 24px ${rgba(THEME.colors.accentStrong, 0.25)}`,
            transform: `scale(${centerScale})`,
          }}
        >
          ojo
        </div>
        <CalendarIcon />
      </div>
    </div>
  );
};
