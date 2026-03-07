import React, {useMemo} from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  random,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {SVG_DATA_URIS} from "../../../../frontend/components/icons/svg-data-uris";
import type {GlassyChatProps} from "./schema";

const TOKENS = {
  primary1: "#4361EE",
  primary2: "#4CC9F0",
  white1: "#F2F5FF",
  white2: "#E6E9F7",
  white3: "#D8DEF7",
  darkGray: "#4A567B",
  lightGray: "#7D87A7",
};

// Mirrors frontend/components/icons/icons.tsx
const ICON_FILES: Record<string, string> = {
  brojo: "brojo.svg",
  ojo: "ojo.svg",
  user: "user.svg",
  calendar: "calendar.svg",
  clock: "clock-1.svg",
  down: "down-icon.svg",
  send: "send-icon.svg",
  study: "study.svg",
  mediumImportant: "medium important.svg",
  highEffort: "high effort.svg",
  list: "list.svg",
  check: "check.svg",
};

const decodeBase64 = (base64: string) => {
  if (typeof atob === "function") {
    return atob(base64);
  }

  const nodeBuffer = (globalThis as {Buffer?: {from: (s: string, e: string) => {toString: (f: string) => string}}})
    .Buffer;
  if (nodeBuffer) {
    return nodeBuffer.from(base64, "base64").toString("utf8");
  }

  return "";
};

const encodeBase64 = (input: string) => {
  if (typeof btoa === "function") {
    return btoa(input);
  }

  const nodeBuffer = (globalThis as {Buffer?: {from: (s: string, e: string) => {toString: (f: string) => string}}})
    .Buffer;
  if (nodeBuffer) {
    return nodeBuffer.from(input, "utf8").toString("base64");
  }

  return "";
};

const getIconDataUri = (iconKey: string, color: string) => {
  const file = ICON_FILES[iconKey];
  if (!file) {
    return undefined;
  }

  const dataUri = SVG_DATA_URIS[file];
  if (!dataUri) {
    return undefined;
  }

  const base64 = dataUri.split(",")[1];
  const svgRaw = decodeBase64(base64);
  if (!svgRaw) {
    return dataUri;
  }

  const colored = svgRaw.replace(/currentColor/g, color);
  const encoded = encodeBase64(colored);
  if (!encoded) {
    return dataUri;
  }

  return `data:image/svg+xml;base64,${encoded}`;
};

const IconSprite: React.FC<{
  name: string;
  size: number;
  color: string;
  glow?: string;
}> = ({name, size, color, glow}) => {
  const src = useMemo(() => getIconDataUri(name, color), [name, color]);

  if (!src) {
    return null;
  }

  return (
    <img
      src={src}
      alt={name}
      style={{
        width: size,
        height: size,
        display: "block",
        filter: glow ? `drop-shadow(0 0 10px ${glow})` : undefined,
      }}
    />
  );
};

const stagedSpring = ({
  frame,
  fps,
  start,
  duration = 24,
}: {
  frame: number;
  fps: number;
  start: number;
  duration?: number;
}) => {
  if (frame < start) {
    return 0;
  }

  return spring({
    fps,
    frame: frame - start,
    durationInFrames: duration,
    config: {
      damping: 18,
      stiffness: 245,
      mass: 0.8,
    },
  });
};

const glass = {
  background: "linear-gradient(145deg, rgba(255,255,255,0.78), rgba(242,245,255,0.52))",
  border: "1px solid rgba(255,255,255,0.78)",
  boxShadow: "0 16px 34px rgba(67, 97, 238, 0.14), inset 0 1px 0 rgba(255,255,255,0.82)",
  backdropFilter: "blur(18px)",
  WebkitBackdropFilter: "blur(18px)",
} as const;

const Bubble: React.FC<{
  align: "left" | "right";
  text: string;
  progress: number;
  ui: number;
}> = ({align, text, progress, ui}) => {
  const xFrom = align === "right" ? 42 * ui : -42 * ui;
  const x = interpolate(progress, [0, 1], [xFrom, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const y = interpolate(progress, [0, 1], [16 * ui, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const opacity = interpolate(progress, [0, 0.72, 1], [0, 0.86, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(progress, [0, 0.7, 1], [0.9, 1.02, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        alignSelf: align === "right" ? "flex-end" : "flex-start",
        maxWidth: "84%",
        transform: `translate3d(${x}px, ${y}px, 0) scale(${scale})`,
        opacity,
      }}
    >
      <div
        style={{
          fontSize: Math.round(20 * ui),
          lineHeight: 1.26,
          fontFamily: '"Avenir Next", "Segoe UI", "Helvetica Neue", sans-serif',
          borderRadius: 26 * ui,
          padding: `${11 * ui}px ${16 * ui}px`,
          color: align === "right" ? TOKENS.white1 : "#1A1D2A",
          background:
            align === "right"
              ? "linear-gradient(125deg, #4C66F8 0%, #3C59EC 55%, #314CDF 100%)"
              : "linear-gradient(145deg, rgba(255,255,255,0.86), rgba(242,245,255,0.64))",
          border: align === "right" ? "none" : "1px solid rgba(255,255,255,0.74)",
          boxShadow:
            align === "right"
              ? "0 10px 18px rgba(67, 97, 238, 0.24)"
              : "0 9px 14px rgba(67, 97, 238, 0.09), inset 0 1px 0 rgba(255,255,255,0.74)",
          letterSpacing: 0.15,
        }}
      >
        {text}
      </div>
    </div>
  );
};

const getRowIconName = (label: string) => {
  const l = label.toLowerCase();
  if (l.includes("due")) {
    return "calendar";
  }

  if (l.includes("duration") || l.includes("session")) {
    return "clock";
  }

  if (l.includes("progress")) {
    return "check";
  }

  return "list";
};

const tagIconByIndex = ["study", undefined, "mediumImportant", "highEffort"] as const;

const WidgetCard: React.FC<{
  title: string;
  tags: GlassyChatProps["widget"]["tags"];
  rows: GlassyChatProps["widget"]["rows"];
  frame: number;
  fps: number;
  startFrame: number;
  ui: number;
}> = ({title, tags, rows, frame, fps, startFrame, ui}) => {
  const shellIn = stagedSpring({frame, fps, start: startFrame, duration: 30});
  const innerIn = stagedSpring({frame, fps, start: startFrame + 6, duration: 24});
  const titleIn = stagedSpring({frame, fps, start: startFrame + 10, duration: 20});

  const shellY = interpolate(shellIn, [0, 1], [30 * ui, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shellScale = interpolate(shellIn, [0, 0.7, 1], [0.9, 1.02, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shellRotate = interpolate(shellIn, [0, 1], [8, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const innerClip = interpolate(innerIn, [0, 1], [100, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        ...glass,
        borderRadius: 26 * ui,
        padding: 14 * ui,
        opacity: shellIn,
        transform: `perspective(1300px) translate3d(0, ${shellY}px, 0) rotateX(${shellRotate}deg) scale(${shellScale})`,
      }}
    >
      <div
        style={{
          borderRadius: 20 * ui,
          padding: `${15 * ui}px ${18 * ui}px`,
          background: "linear-gradient(160deg, rgba(232,238,255,0.92), rgba(220,229,253,0.66))",
          border: "1px solid rgba(255,255,255,0.66)",
          boxShadow: "inset 0 1px 0 rgba(255,255,255,0.74)",
          clipPath: `inset(${innerClip}% 0 0 0 round ${20 * ui}px)`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10 * ui,
            marginBottom: 12 * ui,
            opacity: titleIn,
            transform: `translate3d(0, ${interpolate(titleIn, [0, 1], [8 * ui, 0])}px, 0)`,
          }}
        >
          <div
            style={{
              width: 34 * ui,
              height: 34 * ui,
              borderRadius: 11 * ui,
              background: "rgba(67, 97, 238, 0.20)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <IconSprite name="study" size={22 * ui} color={TOKENS.primary1} />
          </div>
          <div
            style={{
              fontFamily: '"Avenir Next", "Segoe UI", "Helvetica Neue", sans-serif',
              fontSize: Math.round(25 * ui),
              letterSpacing: 0.1,
              fontWeight: 700,
              color: "#1A1D2A",
            }}
          >
            {title}
          </div>
        </div>

        <div style={{display: "flex", flexWrap: "wrap", gap: 8 * ui, marginBottom: 12 * ui}}>
          {tags.map((tag, index) => {
            const inTag = stagedSpring({
              frame,
              fps,
              start: startFrame + 14 + index * 3,
              duration: 18,
            });
            const iconName = tagIconByIndex[index];

            return (
              <div
                key={`${tag.text}-${index}`}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6 * ui,
                  fontFamily: '"Avenir Next", "Segoe UI", "Helvetica Neue", sans-serif',
                  fontSize: Math.round(15 * ui),
                  letterSpacing: 0.1,
                  borderRadius: 999,
                  padding: `${7 * ui}px ${12 * ui}px`,
                  background: tag.bg,
                  color: tag.fg,
                  opacity: inTag,
                  transform: `translate3d(0, ${interpolate(inTag, [0, 1], [8 * ui, 0])}px, 0)`,
                }}
              >
                {iconName ? <IconSprite name={iconName} size={14 * ui} color={tag.fg} /> : null}
                <span>{tag.text}</span>
              </div>
            );
          })}
        </div>

        <div style={{display: "grid", gridTemplateColumns: "1fr 1fr", rowGap: 10 * ui, columnGap: 12 * ui}}>
          {rows.map((row, index) => {
            const inRow = stagedSpring({
              frame,
              fps,
              start: startFrame + 24 + index * 4,
              duration: 20,
            });
            const rowIcon = getRowIconName(row.label);

            return (
              <div
                key={`${row.label}-${index}`}
                style={{
                  opacity: inRow,
                  transform: `translate3d(0, ${interpolate(inRow, [0, 1], [8 * ui, 0])}px, 0)`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 5 * ui,
                    fontFamily: '"Avenir Next", "Segoe UI", "Helvetica Neue", sans-serif',
                    fontSize: Math.round(14 * ui),
                    color: TOKENS.lightGray,
                  }}
                >
                  <IconSprite name={rowIcon} size={12 * ui} color={TOKENS.lightGray} />
                  <span>{row.label}:</span>
                </div>
                <div
                  style={{
                    fontFamily: '"Avenir Next", "Segoe UI", "Helvetica Neue", sans-serif',
                    fontSize: Math.round(16 * ui),
                    fontWeight: 600,
                    color: "#1A1D2A",
                    marginTop: 2 * ui,
                  }}
                >
                  {row.value}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const GlassyChatScene: React.FC<GlassyChatProps> = ({
  assistantName,
  assistantStatus,
  messages,
  widget,
  composerPlaceholder,
}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();

  const phoneHeight = Math.min(height * 0.93, 1000);
  const phoneWidth = Math.min(phoneHeight * 0.463, width * 0.34);
  const ui = phoneWidth / 460;

  const dockHeight = 206 * ui;
  const dockBottomInset = 10 * ui;
  const headerInset = 6 * ui;

  const bgIn = stagedSpring({frame, fps, start: 0, duration: 30});
  const headerIn = stagedSpring({frame, fps, start: 4, duration: 24});
  const dockIn = stagedSpring({frame, fps, start: 10, duration: 24});
  const bubble1In = stagedSpring({frame, fps, start: 30, duration: 20});
  const bubble2In = stagedSpring({frame, fps, start: 42, duration: 20});
  const bubble3In = stagedSpring({frame, fps, start: 54, duration: 20});
  const scrollBtnIn = stagedSpring({frame, fps, start: 84, duration: 18});

  const headerY = interpolate(headerIn, [0, 1], [-64 * ui, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const headerRotate = interpolate(headerIn, [0, 1], [16, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const headerScale = interpolate(headerIn, [0, 0.72, 1], [0.9, 1.02, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const headerStickerTilt = interpolate(headerIn, [0, 1], [-2.4, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const dockY = interpolate(dockIn, [0, 1], [76 * ui, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dockRotate = interpolate(dockIn, [0, 1], [-14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dockScale = interpolate(dockIn, [0, 0.68, 1], [0.9, 1.02, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const dockStickerTilt = interpolate(dockIn, [0, 1], [2.1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const hoverDrift = Math.sin(frame / 24) * 0.9 * ui;

  return (
    <AbsoluteFill
      style={{
        justifyContent: "center",
        alignItems: "center",
        background: "radial-gradient(120% 120% at 20% 0%, #E7EDFF 0%, #DCE4FF 42%, #D7DFFB 100%)",
      }}
    >
      <AbsoluteFill
        style={{
          opacity: interpolate(bgIn, [0, 1], [0.2, 1]),
          background:
            "linear-gradient(165deg, rgba(76, 201, 240, 0.16) 0%, rgba(67,97,238,0.08) 38%, rgba(67,97,238,0.02) 100%)",
        }}
      />

      {Array.from({length: 12}).map((_, index) => {
        const seed = random(`blob-${index}`);
        const size = 90 + seed * 250;
        const left = seed * (width - size);
        const top = random(`blob-top-${index}`) * (height * 0.92);
        const driftX = Math.sin(frame / 36 + index) * 24;
        const driftY = Math.cos(frame / 54 + index) * 14;
        const blobOpacity = 0.08 + random(`blob-opacity-${index}`) * 0.18;

        return (
          <div
            key={`glow-${index}`}
            style={{
              position: "absolute",
              width: size,
              height: size,
              borderRadius: size,
              left,
              top,
              opacity: blobOpacity * bgIn,
              transform: `translate3d(${driftX}px, ${driftY}px, 0)`,
              background:
                index % 2 === 0
                  ? "radial-gradient(circle at 30% 30%, rgba(76,201,240,0.85), rgba(76,201,240,0))"
                  : "radial-gradient(circle at 30% 30%, rgba(67,97,238,0.80), rgba(67,97,238,0))",
              filter: "blur(18px)",
            }}
          />
        );
      })}

      <div
        style={{
          position: "relative",
          width: phoneWidth,
          height: phoneHeight,
          borderRadius: 72 * ui,
          padding: 10 * ui,
          background:
            "linear-gradient(132deg, #f7faff 0%, #d6dff8 14%, #eef3ff 48%, #ccd7f3 84%, #f3f7ff 100%)",
          boxShadow:
            "0 48px 116px rgba(17, 30, 88, 0.38), inset 0 1px 0 rgba(255,255,255,0.84), inset 0 0 0 1px rgba(168,184,236,0.62), 0 0 0 1px rgba(130,146,198,0.48)",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 18 * ui,
            bottom: 18 * ui,
            left: 3 * ui,
            width: 2 * ui,
            borderRadius: 999,
            background: "linear-gradient(180deg, rgba(255,255,255,0.72), rgba(255,255,255,0.08))",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: 18 * ui,
            bottom: 18 * ui,
            right: 3 * ui,
            width: 2 * ui,
            borderRadius: 999,
            background: "linear-gradient(180deg, rgba(72,90,145,0.18), rgba(72,90,145,0.02))",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -5 * ui,
            top: 180 * ui,
            width: 5 * ui,
            height: 86 * ui,
            borderRadius: 999,
            background: "linear-gradient(180deg, #B9C5EB, #AAB7E0)",
            boxShadow: "0 4px 8px rgba(40,58,130,0.18)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -5 * ui,
            top: 290 * ui,
            width: 5 * ui,
            height: 50 * ui,
            borderRadius: 999,
            background: "linear-gradient(180deg, #B9C5EB, #AAB7E0)",
          }}
        />

        <div
          style={{
            width: "100%",
            height: "100%",
            position: "relative",
            borderRadius: 62 * ui,
            overflow: "hidden",
            background: "radial-gradient(120% 120% at 20% 0%, #E7EDFF 0%, #DCE4FF 42%, #D7DFFB 100%)",
            boxShadow: "inset 0 1px 0 rgba(255,255,255,0.82), inset 0 0 0 1px rgba(27,40,88,0.24)",
          }}
        >
          <div
            style={{
              position: "absolute",
              top: -120 * ui,
              left: -40 * ui,
              width: 320 * ui,
              height: 220 * ui,
              background: "linear-gradient(155deg, rgba(255,255,255,0.35), rgba(255,255,255,0))",
              transform: "rotate(-14deg)",
              pointerEvents: "none",
              zIndex: 4,
            }}
          />

          <div
            style={{
              position: "absolute",
              top: 10 * ui,
              left: 20 * ui,
              right: 20 * ui,
              height: 24 * ui,
              zIndex: 40,
              display: "flex",
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              color: "#5F6988",
              fontFamily: '"Avenir Next", "Segoe UI", "Helvetica Neue", sans-serif',
              fontSize: Math.round(14 * ui),
              fontWeight: 600,
            }}
          >
            <span>13:34</span>
            <div style={{display: "flex", flexDirection: "row", alignItems: "center", gap: 6 * ui}}>
              <div style={{display: "flex", alignItems: "flex-end", gap: 2 * ui, flexDirection: "row"}}>
                {[7, 10, 13, 16].map((h, i) => (
                  <div
                    key={`sig-${i}`}
                    style={{
                      width: 2 * ui,
                      height: h * ui,
                      borderRadius: 2 * ui,
                      background: "#6A7493",
                    }}
                  />
                ))}
              </div>
              <div
                style={{
                  minWidth: 34 * ui,
                  height: 20 * ui,
                  borderRadius: 999,
                  border: `${1.5 * ui}px solid #6A7493`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  padding: `0 ${6 * ui}px`,
                  fontSize: Math.round(11 * ui),
                  color: "#596281",
                }}
              >
                68
              </div>
            </div>
          </div>

          <div
            style={{
              position: "absolute",
              top: 12 * ui,
              left: "50%",
              transform: "translateX(-50%)",
              width: 126 * ui,
              height: 22 * ui,
              borderRadius: 999,
              background: "rgba(70,84,132,0.24)",
              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.45)",
              zIndex: 40,
            }}
          />

          <div
            style={{
              position: "relative",
              width: "100%",
              height: "100%",
              padding: `${42 * ui}px ${8 * ui}px ${16 * ui}px`,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                ...glass,
                margin: `${4 * ui}px ${headerInset}px 0`,
                borderRadius: `${26 * ui}px`,
                minHeight: 102 * ui,
                padding: `${12 * ui}px ${16 * ui}px`,
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                gap: 12 * ui,
                opacity: headerIn,
                boxShadow:
                  "0 20px 34px rgba(45,66,140,0.24), 0 8px 10px rgba(44,64,131,0.10), inset 0 1px 0 rgba(255,255,255,0.90), inset 0 -8px 14px rgba(88,109,175,0.07)",
                transform: `perspective(1400px) translate3d(0, ${headerY + hoverDrift}px, 0) rotateX(${headerRotate}deg) rotateZ(${headerStickerTilt}deg) scale(${headerScale})`,
              }}
            >
              <div
                style={{
                  width: 64 * ui,
                  height: 64 * ui,
                  borderRadius: 999,
                  background: "linear-gradient(140deg, #4CC9F0, #35B0E8)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "inset 0 1px 0 rgba(255,255,255,0.62), 0 8px 16px rgba(53,176,232,0.30)",
                }}
              >
                <IconSprite name="brojo" size={39 * ui} color={TOKENS.white1} glow="rgba(255,255,255,0.34)" />
              </div>
              <div style={{display: "flex", flexDirection: "column", gap: 2 * ui}}>
                <div
                  style={{
                    fontFamily: '"Avenir Next", "Segoe UI", "Helvetica Neue", sans-serif',
                    fontSize: Math.round(34 * ui),
                    lineHeight: 1,
                    letterSpacing: 0.8 * ui,
                    fontWeight: 700,
                    color: "#4ABFE9",
                    textTransform: "uppercase",
                    textShadow: "0 0 12px rgba(76,201,240,0.26)",
                  }}
                >
                  {assistantName}
                </div>
                <div
                  style={{
                    fontFamily: '"Avenir Next", "Segoe UI", "Helvetica Neue", sans-serif',
                    fontSize: Math.round(15 * ui),
                    color: TOKENS.darkGray,
                  }}
                >
                  {assistantStatus}
                </div>
              </div>
            </div>

            <div
              style={{
                marginTop: 14 * ui,
                display: "flex",
                flexDirection: "column",
                gap: 10 * ui,
                padding: `0 ${5 * ui}px`,
              }}
            >
              <Bubble align="right" text={messages[0].text} progress={bubble1In} ui={ui} />
              <Bubble align="left" text={messages[1].text} progress={bubble2In} ui={ui} />
              <Bubble align="right" text={messages[2].text} progress={bubble3In} ui={ui} />
            </div>

            <div style={{marginTop: 10 * ui, padding: `0 ${5 * ui}px`}}>
              <WidgetCard
                title={widget.title}
                tags={widget.tags}
                rows={widget.rows}
                frame={frame}
                fps={fps}
                startFrame={66}
                ui={ui}
              />
            </div>

            <div
              style={{
                position: "absolute",
                right: 14 * ui,
                bottom: dockHeight + dockBottomInset + 12 * ui,
                width: 46 * ui,
                height: 46 * ui,
                borderRadius: 999,
                ...glass,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                boxShadow: "0 10px 16px rgba(67,97,238,0.18), inset 0 1px 0 rgba(255,255,255,0.88)",
                opacity: scrollBtnIn,
                transform: `translate3d(0, ${interpolate(scrollBtnIn, [0, 1], [10 * ui, 0])}px, 0)`,
              }}
            >
              <IconSprite name="down" size={20 * ui} color={TOKENS.primary1} />
            </div>

            <div
              style={{
                ...glass,
                position: "absolute",
                left: headerInset,
                right: headerInset,
                bottom: dockBottomInset,
                height: dockHeight,
                borderRadius: `${34 * ui}px ${34 * ui}px ${30 * ui}px ${30 * ui}px`,
                padding: `${11 * ui}px ${14 * ui}px`,
                display: "flex",
                flexDirection: "column",
                gap: 10 * ui,
                opacity: dockIn,
                boxShadow:
                  "0 24px 44px rgba(40,59,125,0.32), 0 10px 16px rgba(40,59,125,0.11), inset 0 1px 0 rgba(255,255,255,0.92), inset 0 -8px 14px rgba(88,109,175,0.07)",
                transform: `perspective(1300px) translate3d(0, ${dockY - hoverDrift * 0.7}px, 0) rotateX(${dockRotate}deg) rotateZ(${dockStickerTilt}deg) scale(${dockScale})`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  gap: 8 * ui,
                }}
              >
                <div
                  style={{
                    flex: 1,
                    borderRadius: 22 * ui,
                    border: `${1.5 * ui}px solid rgba(67,97,238,0.70)`,
                    background: "rgba(242,245,255,0.68)",
                    color: TOKENS.lightGray,
                    fontFamily: '"Avenir Next", "Segoe UI", "Helvetica Neue", sans-serif',
                    fontSize: Math.round(15 * ui),
                    padding: `${12 * ui}px ${16 * ui}px`,
                  }}
                >
                  {composerPlaceholder}
                </div>
                <div
                  style={{
                    width: 52 * ui,
                    height: 52 * ui,
                    borderRadius: 16 * ui,
                    background: "linear-gradient(132deg, #97A6C7, #7D88AA)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    boxShadow: "0 9px 14px rgba(93,109,149,0.34), inset 0 1px 0 rgba(255,255,255,0.36)",
                  }}
                >
                  <IconSprite name="send" size={20 * ui} color={TOKENS.white1} />
                </div>
              </div>

              <div
                style={{
                  height: 1,
                  background:
                    "linear-gradient(90deg, rgba(67,97,238,0) 0%, rgba(67,97,238,0.22) 50%, rgba(67,97,238,0) 100%)",
                }}
              />

              <div
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-around",
                }}
              >
                <IconSprite name="user" size={40 * ui} color={TOKENS.lightGray} />
                <IconSprite name="ojo" size={66 * ui} color={TOKENS.primary1} glow="rgba(67,97,238,0.35)" />
                <IconSprite name="calendar" size={40 * ui} color={TOKENS.lightGray} />
              </div>
            </div>

            <div
              style={{
                position: "absolute",
                left: "50%",
                bottom: 3 * ui,
                transform: "translateX(-50%)",
                width: 106 * ui,
                height: 5 * ui,
                borderRadius: 999,
                background: "rgba(77,91,138,0.36)",
                boxShadow: "0 1px 0 rgba(255,255,255,0.48)",
              }}
            />
          </div>
        </div>
      </div>

      <AbsoluteFill
        style={{
          pointerEvents: "none",
          background:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.0) 0px, rgba(255,255,255,0.0) 3px, rgba(255,255,255,0.035) 4px)",
          mixBlendMode: "soft-light",
          opacity: interpolate(frame, [0, 48, 130], [0, 0.28, 0.18], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.quad),
          }),
        }}
      />
    </AbsoluteFill>
  );
};
