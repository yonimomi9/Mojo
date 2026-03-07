export const THEME = {
  colors: {
    backgroundTop: "#D8DCF1",
    backgroundBottom: "#D3D9F1",
    shell: "rgba(238, 242, 255, 0.66)",
    shellBorder: "rgba(255, 255, 255, 0.8)",
    shellShadow: "rgba(47, 69, 142, 0.17)",
    glassLayerA: "rgba(255, 255, 255, 0.67)",
    glassLayerB: "rgba(255, 255, 255, 0.36)",
    glassLayerC: "rgba(126, 151, 229, 0.12)",
    messageLeft: "rgba(244, 246, 255, 0.95)",
    messageRightA: "#3D61F5",
    messageRightB: "#4E75FF",
    messageRightText: "#F7F9FF",
    textPrimary: "#182441",
    textMuted: "#7987B4",
    accent: "#50C7ED",
    accentStrong: "#3D61F5",
    navIcon: "#7D8CB4",
  },
  radius: {
    shell: 56,
    header: 38,
    bubble: 34,
    composer: 34,
    pill: 26,
  },
  font: {
    title: '"Avenir Next", "Segoe UI", "Trebuchet MS", sans-serif',
    body: '"Avenir Next", "Segoe UI", "Helvetica Neue", sans-serif',
  },
};

export const rgba = (hex: string, alpha: number) => {
  const value = hex.replace("#", "");
  const normalized =
    value.length === 3
      ? value
          .split("")
          .map((c) => c + c)
          .join("")
      : value;
  const r = parseInt(normalized.slice(0, 2), 16);
  const g = parseInt(normalized.slice(2, 4), 16);
  const b = parseInt(normalized.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};
