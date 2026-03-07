import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { THEME, rgba } from "../theme";

type MessageBubbleProps = {
  side: "left" | "right";
  text: string;
  wide?: boolean;
  rtl?: boolean;
};

export const MessageBubble: React.FC<MessageBubbleProps> = ({ side, text, wide = false, rtl = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const isRight = side === "right";

  const plateBuild = spring({
    frame,
    fps,
    durationInFrames: Math.floor(1.25 * fps),
    config: { damping: 200 },
  });
  const contentBuild = spring({
    frame: frame - Math.floor(0.12 * fps),
    fps,
    durationInFrames: Math.floor(1.15 * fps),
    config: { damping: 200 },
  });
  const layerOne = spring({
    frame: frame - Math.floor(0.08 * fps),
    fps,
    durationInFrames: Math.floor(1.2 * fps),
    config: { damping: 200 },
  });
  const layerTwo = spring({
    frame: frame - Math.floor(0.18 * fps),
    fps,
    durationInFrames: Math.floor(1.15 * fps),
    config: { damping: 200 },
  });

  const opacity = interpolate(frame, [0, Math.floor(0.62 * fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const depth = interpolate(plateBuild, [0, 1], [26, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const travelX = interpolate(plateBuild, [0, 1], [isRight ? 92 : -92, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(contentBuild, [0, 1], [0.9, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const blur = interpolate(frame, [0, Math.floor(0.6 * fps)], [10, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const baseBackground = isRight
    ? `linear-gradient(145deg, ${THEME.colors.messageRightB} 0%, ${THEME.colors.messageRightA} 100%)`
    : THEME.colors.messageLeft;
  const textColor = isRight ? THEME.colors.messageRightText : THEME.colors.textPrimary;
  const width = wide ? "87%" : isRight ? "44%" : "50%";

  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        justifyContent: isRight ? "flex-end" : "flex-start",
        opacity,
        transform: `translateX(${travelX}px) translateY(${depth}px)`,
      }}
    >
      <div
        style={{
          position: "relative",
          width,
          minWidth: isRight ? 180 : 280,
          maxWidth: 700,
          borderRadius: THEME.radius.bubble,
          filter: `blur(${blur}px)`,
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: THEME.radius.bubble,
            opacity: interpolate(layerOne, [0, 1], [0.08, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `translate(${interpolate(layerOne, [0, 1], [isRight ? -22 : 22, isRight ? -7 : 7], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}px, ${interpolate(layerOne, [0, 1], [22, 8], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}px) scale(${interpolate(layerOne, [0, 1], [0.95, 0.992], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })})`,
            background: isRight ? rgba("#476BFF", 0.18) : rgba("#9FB4F5", 0.13),
            filter: "blur(5px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            borderRadius: THEME.radius.bubble,
            opacity: interpolate(layerTwo, [0, 1], [0.04, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `translate(${interpolate(layerTwo, [0, 1], [isRight ? -32 : 32, isRight ? -12 : 12], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}px, ${interpolate(layerTwo, [0, 1], [34, 16], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}px) scale(${interpolate(layerTwo, [0, 1], [0.93, 0.976], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })})`,
            background: isRight ? rgba("#3458F0", 0.14) : rgba("#BFC9F1", 0.18),
            filter: "blur(10px)",
          }}
        />
        <div
          style={{
            position: "relative",
            borderRadius: THEME.radius.bubble,
            border: `1px solid ${isRight ? rgba("#6E90FF", 0.6) : rgba("#FDFEFF", 0.85)}`,
            background: baseBackground,
            color: textColor,
            boxShadow: isRight
              ? `0 18px 36px ${rgba("#2F55E8", 0.28)}`
              : `0 18px 34px ${rgba("#7E8FBF", 0.18)}`,
            padding: wide ? "24px 30px" : "20px 26px",
            fontFamily: THEME.font.body,
            fontSize: wide ? 26 : 28,
            lineHeight: 1.32,
            letterSpacing: 0.2,
            whiteSpace: "pre-wrap",
            direction: rtl ? "rtl" : "ltr",
            textAlign: rtl ? "right" : "left",
            transform: `scale(${scale})`,
            transformOrigin: isRight ? "right center" : "left center",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 1,
              borderRadius: THEME.radius.bubble - 1,
              background: isRight
                ? `linear-gradient(180deg, ${rgba("#FFFFFF", 0.16)} 0%, transparent 42%, transparent 100%)`
                : `linear-gradient(180deg, ${rgba("#FFFFFF", 0.42)} 0%, transparent 40%, transparent 100%)`,
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: 0,
              bottom: 0,
              width: 2,
              [isRight ? "right" : "left"]: 18,
              background: isRight ? rgba("#8FA8FF", 0.22) : rgba("#D9E3FF", 0.8),
              opacity: wide && !isRight ? 0.6 : isRight ? 0.45 : 0,
              borderRadius: 99,
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "relative",
              zIndex: 2,
              textShadow: isRight ? `0 1px 0 ${rgba("#2746C9", 0.22)}` : "none",
            }}
          >
            {text}
          </div>
        </div>
      </div>
    </div>
  );
};
