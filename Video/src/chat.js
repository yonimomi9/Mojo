import React from "react";
import { AbsoluteFill, Easing, Sequence, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BottomNav, ComposerBar, HeaderCard, MessageBubble } from "./Widgets";
import { THEME, rgba } from "./theme";

const messages = [
  { side: "right", text: "מה הולך?", wide: false, rtl: true, top: 274, from: 74 },
  {
    side: "left",
    text: "היי אופק! הכל טוב פה, מוכן לעזור לך\nלכבוש את היום. מה איתך? יש משהו\nשאתה צריך לעשות ואני יכול לעזור לך\nלארגן?",
    wide: true,
    rtl: true,
    top: 408,
    from: 104,
  },
  { side: "right", text: 'היי" מה נשמע?', wide: false, rtl: true, top: 706, from: 152 },
  {
    side: "left",
    text: "היי אופק! הכל מצוין, תודה ששאלת. אני\nכאן כדי לעזור לך עם כל מה שקשור\nלמשימות שלך. איך אוכל לעזור לך היום?\nיש משהו שאתה רוצה לתכנן, לבדוק או\nלעדכן?",
    wide: true,
    rtl: true,
    top: 836,
    from: 186,
  },
  { side: "right", text: "היי", wide: false, rtl: true, top: 1282, from: 246 },
  {
    side: "left",
    text: "מה קורה אופק? איך אני יכול לעזור לך\nהיום, אחי?",
    wide: true,
    rtl: true,
    top: 1416,
    from: 282,
  },
];

const StatusBar = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, Math.floor(0.7 * fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const travelY = interpolate(frame, [0, Math.floor(0.9 * fps)], [-18, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 18,
        left: 34,
        right: 34,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        fontFamily: THEME.font.body,
        opacity,
        transform: `translateY(${travelY}px)`,
        color: rgba("#243055", 0.82),
        zIndex: 10,
      }}
    >
      <div style={{ fontSize: 28, fontWeight: 700, letterSpacing: 0.4 }}>13:34</div>
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <div style={{ display: "flex", alignItems: "flex-end", gap: 4, height: 20 }}>
          {[8, 12, 16, 20].map((height, index) => (
            <div
              key={height}
              style={{
                width: 4,
                height,
                borderRadius: 99,
                background: index === 3 ? rgba("#243055", 0.82) : rgba("#243055", 0.52),
              }}
            />
          ))}
        </div>
        <div style={{ fontSize: 17, fontWeight: 700, letterSpacing: 0.7 }}>5G</div>
        <div
          style={{
            width: 54,
            height: 28,
            borderRadius: 999,
            border: `1px solid ${rgba("#243055", 0.28)}`,
            padding: 3,
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            background: rgba("#F6F8FF", 0.52),
          }}
        >
          <div
            style={{
              width: 28,
              height: "100%",
              borderRadius: 999,
              background: `linear-gradient(180deg, ${rgba("#1D2A4D", 0.88)} 0%, ${rgba("#46557D", 0.88)} 100%)`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

const Timestamp = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const opacity = interpolate(frame, [0, Math.floor(0.55 * fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const driftY = interpolate(frame, [0, Math.floor(0.8 * fps)], [22, 0], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: "100%",
        textAlign: "center",
        fontFamily: THEME.font.body,
        color: rgba(THEME.colors.textMuted, 0.88),
        fontSize: 30,
        letterSpacing: 0.4,
        opacity,
        transform: `translateY(${driftY}px)`,
      }}
    >
      05/03/2026, 15:39:13
    </div>
  );
};

const HomeIndicator = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const opacity = interpolate(frame, [0, Math.floor(0.45 * fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const scale = interpolate(frame, [0, Math.floor(0.7 * fps)], [0.82, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: 220,
        height: 8,
        margin: "0 auto",
        borderRadius: 999,
        background: rgba("#5A6187", 0.52),
        opacity,
        transform: `scaleX(${scale})`,
        boxShadow: `0 5px 12px ${rgba("#6E7AAD", 0.18)}`,
      }}
    />
  );
};

const ShellPlane = ({ inset, opacity, y, scale, blur }) => {
  return (
    <div
      style={{
        position: "absolute",
        inset,
        borderRadius: THEME.radius.shell + 8,
        border: `1px solid ${rgba("#FFFFFF", 0.48)}`,
        background: `linear-gradient(180deg, ${rgba("#FFFFFF", opacity)} 0%, ${rgba("#DDE5FF", opacity * 0.76)} 100%)`,
        transform: `translateY(${y}px) scale(${scale})`,
        filter: `blur(${blur}px)`,
      }}
    />
  );
};

const ShellChrome = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const layerA = spring({
    frame,
    fps,
    durationInFrames: Math.floor(1.4 * fps),
    config: { damping: 200 },
  });
  const layerB = spring({
    frame: frame - Math.floor(0.18 * fps),
    fps,
    durationInFrames: Math.floor(1.4 * fps),
    config: { damping: 200 },
  });
  const layerC = spring({
    frame: frame - Math.floor(0.34 * fps),
    fps,
    durationInFrames: Math.floor(1.3 * fps),
    config: { damping: 200 },
  });

  return (
    <>
      <ShellPlane
        inset={24}
        opacity={interpolate(layerA, [0, 1], [0.16, 0.24], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
        y={interpolate(layerA, [0, 1], [84, 38], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
        scale={interpolate(layerA, [0, 1], [1.03, 1.015], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
        blur={interpolate(layerA, [0, 1], [0, 2], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
      />
      <ShellPlane
        inset={12}
        opacity={interpolate(layerB, [0, 1], [0.18, 0.3], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })}
        y={interpolate(layerB, [0, 1], [56, 18], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
        scale={interpolate(layerB, [0, 1], [1.018, 1.008], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
        blur={interpolate(layerB, [0, 1], [0, 1.5], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          borderRadius: THEME.radius.shell,
          pointerEvents: "none",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 1,
            borderRadius: THEME.radius.shell - 1,
            background: `linear-gradient(180deg, ${rgba("#FFFFFF", 0.24)} 0%, transparent 18%, transparent 100%)`,
          }}
        />
        <div
          style={{
            position: "absolute",
            top: -60,
            left: -80,
            width: 520,
            height: 260,
            transform: `rotate(-12deg) translateY(${interpolate(layerC, [0, 1], [18, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            })}px)`,
            background: `linear-gradient(180deg, ${rgba("#FFFFFF", 0.22)} 0%, transparent 100%)`,
            filter: "blur(8px)",
          }}
        />
      </div>
    </>
  );
};

export const ChatLayerBuild = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const shellBuild = spring({
    frame,
    fps,
    durationInFrames: Math.floor(1.8 * fps),
    config: { damping: 200 },
  });
  const shellScale = interpolate(shellBuild, [0, 1], [0.92, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shellOpacity = interpolate(frame, [0, Math.floor(1.1 * fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const shellRise = interpolate(shellBuild, [0, 1], [180, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const ambientFloat = interpolate(frame, [0, 15 * fps], [0, 1], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "extend",
  });
  const orbX = interpolate(ambientFloat, [0, 1], [0, 115], {
    extrapolateLeft: "clamp",
    extrapolateRight: "extend",
  });
  const orbY = interpolate(ambientFloat, [0, 1], [0, -110], {
    extrapolateLeft: "clamp",
    extrapolateRight: "extend",
  });
  const shellDrift = interpolate(frame, [0, 14 * fps], [0, -16], {
    easing: Easing.inOut(Easing.sin),
    extrapolateLeft: "clamp",
    extrapolateRight: "extend",
  });

  return (
    <AbsoluteFill
      style={{
        fontFamily: THEME.font.body,
        background: `linear-gradient(180deg, ${THEME.colors.backgroundTop} 0%, ${THEME.colors.backgroundBottom} 100%)`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          width: 920,
          height: 920,
          borderRadius: "50%",
          left: -210 + orbX,
          top: 210 + orbY,
          background: `radial-gradient(circle at 28% 24%, ${rgba("#D5F0FF", 0.82)} 0%, ${rgba("#9CC8FF", 0.28)} 56%, transparent 100%)`,
          filter: "blur(8px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 820,
          height: 820,
          borderRadius: "50%",
          right: -260 - orbX * 0.34,
          top: 930 - orbY * 0.32,
          background: `radial-gradient(circle at 60% 45%, ${rgba("#A6B2FF", 0.34)} 0%, transparent 72%)`,
          filter: "blur(18px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(180deg, ${rgba("#FFFFFF", 0.12)} 0%, transparent 26%, transparent 78%, ${rgba("#FFFFFF", 0.08)} 100%)`,
        }}
      />

      <AbsoluteFill style={{ display: "grid", placeItems: "center", padding: "54px 42px 36px" }}>
        <div
          style={{
            width: 960,
            height: 1820,
            position: "relative",
            transform: `translateY(${shellRise + shellDrift}px) scale(${shellScale})`,
            opacity: shellOpacity,
          }}
        >
          <ShellChrome />
          <div
            style={{
              inset: 0,
              position: "absolute",
              borderRadius: THEME.radius.shell,
              border: `1px solid ${THEME.colors.shellBorder}`,
              background: `linear-gradient(160deg, ${THEME.colors.shell} 0%, ${THEME.colors.glassLayerB} 65%, ${THEME.colors.glassLayerC} 100%)`,
              boxShadow: `0 40px 110px ${THEME.colors.shellShadow}`,
              backdropFilter: "blur(18px)",
              padding: "26px 22px 24px",
              overflow: "hidden",
            }}
          >
            <Sequence from={6} durationInFrames={440} premountFor={fps} layout="none">
              <StatusBar />
            </Sequence>

            <Sequence from={18} durationInFrames={430} premountFor={fps} layout="none">
              <div style={{ position: "absolute", left: 28, right: 28, top: 86 }}>
                <HeaderCard />
              </div>
            </Sequence>

            {messages.map((message, index) => {
              return (
                <Sequence
                  key={`${message.side}-${index}`}
                  from={message.from}
                  durationInFrames={320}
                  premountFor={fps}
                  layout="none"
                >
                  <div style={{ position: "absolute", top: message.top, left: 28, right: 28 }}>
                    <MessageBubble side={message.side} text={message.text} wide={message.wide} rtl={message.rtl} />
                  </div>
                </Sequence>
              );
            })}

            <Sequence from={232} durationInFrames={180} premountFor={fps} layout="none">
              <div style={{ position: "absolute", top: 1190, left: 0, right: 0 }}>
                <Timestamp />
              </div>
            </Sequence>

            <Sequence from={320} durationInFrames={168} premountFor={fps} layout="none">
              <div style={{ position: "absolute", left: 28, right: 28, top: 1610 }}>
                <ComposerBar />
              </div>
            </Sequence>

            <Sequence from={342} durationInFrames={148} premountFor={fps} layout="none">
              <div style={{ position: "absolute", left: 28, right: 28, top: 1726 }}>
                <BottomNav />
              </div>
            </Sequence>
          </div>

          <Sequence from={356} durationInFrames={120} premountFor={fps} layout="none">
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 18 }}>
              <HomeIndicator />
            </div>
          </Sequence>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
