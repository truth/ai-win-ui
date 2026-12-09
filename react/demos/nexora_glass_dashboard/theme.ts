export type GlassMode = "fluid" | "acrylic";

export interface NexoraGlassTheme {
  mode: GlassMode;
  modeLabel: string;
  // Shell & Sidebar
  shellOverlayBg: string;
  shellBorder: string;
  sidebarBg: string;
  sidebarBorder: string;
  navActiveBg: string;
  navActiveBorder: string;
  navActiveText: string;
  navText: string;
  navMutedText: string;
  // Glass Cards
  cardBg: string;
  cardInnerBg: string;
  cardBorder: string;
  cardShadow: string;
  cardBlur: number;
  sidebarBlur: number;
  // Controls & Inputs
  pillBg: string;
  pillBorder: string;
  controlBg: string;
  controlBorder: string;
  // Typography
  titleText: string;
  bodyText: string;
  mutedText: string;
  subtleText: string;
  // Accents
  brandBlue: string;
  brandCyan: string;
  brandPurple: string;
  brandOrange: string;
  chartGrid: string;
  chartAxis: string;
  tooltipBg: string;
}

export const NEXORA_GLASS_THEMES: Record<GlassMode, NexoraGlassTheme> = {
  fluid: {
    mode: "fluid",
    modeLabel: "流光毛玻璃",
    shellOverlayBg: "#F4F8FF36",
    shellBorder: "#FFFFFFCC",
    sidebarBg: "#FFFFFFA4",
    sidebarBorder: "#FFFFFFC8",
    navActiveBg: "#FFFFFFD4",
    navActiveBorder: "#FFFFFFEE",
    navActiveText: "#1E293B",
    navText: "#475569",
    navMutedText: "#64748B",
    cardBg: "#FFFFFFAC",
    cardInnerBg: "#FFFFFF78",
    cardBorder: "#FFFFFFD8",
    cardShadow: "#64748B22",
    cardBlur: 18,
    sidebarBlur: 22,
    pillBg: "#FFFFFFBA",
    pillBorder: "#FFFFFFE0",
    controlBg: "#FFFFFFA8",
    controlBorder: "#FFFFFFCC",
    titleText: "#0F172A",
    bodyText: "#1E293B",
    mutedText: "#64748B",
    subtleText: "#94A3B8",
    brandBlue: "#4B7CF5",
    brandCyan: "#38D0C2",
    brandPurple: "#9F6CF7",
    brandOrange: "#F77E5E",
    chartGrid: "#CBD5E199",
    chartAxis: "#94A3B8AA",
    tooltipBg: "#FFFFFFF2",
  },
  acrylic: {
    mode: "acrylic",
    modeLabel: "桌面透视",
    shellOverlayBg: "#EBF3FF42",
    shellBorder: "#FFFFFFD4",
    sidebarBg: "#FFFFFF9E",
    sidebarBorder: "#FFFFFFC4",
    navActiveBg: "#FFFFFFCC",
    navActiveBorder: "#FFFFFFEA",
    navActiveText: "#0F172A",
    navText: "#334155",
    navMutedText: "#475569",
    cardBg: "#FFFFFFA6",
    cardInnerBg: "#FFFFFF6C",
    cardBorder: "#FFFFFFD2",
    cardShadow: "#3341551C",
    cardBlur: 16,
    sidebarBlur: 20,
    pillBg: "#FFFFFFB0",
    pillBorder: "#FFFFFFDC",
    controlBg: "#FFFFFF9C",
    controlBorder: "#FFFFFFC8",
    titleText: "#0F172A",
    bodyText: "#1E293B",
    mutedText: "#475569",
    subtleText: "#64748B",
    brandBlue: "#4B7CF5",
    brandCyan: "#38D0C2",
    brandPurple: "#9F6CF7",
    brandOrange: "#F77E5E",
    chartGrid: "#94A3B866",
    chartAxis: "#64748B88",
    tooltipBg: "#FFFFFFF4",
  },
};

