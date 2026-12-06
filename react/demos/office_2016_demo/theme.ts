export type OfficeThemeId = "colorful" | "white" | "darkGray";

export interface OfficeTheme {
  id: OfficeThemeId;
  label: string;
  // Title bar & QAT
  titleBarBg: string;
  titleBarText: string;
  titleBarMuted: string;
  titleBarHover: string;
  closeHoverBg: string;
  // Ribbon tabs
  tabBarBg: string;
  fileTabBg: string;
  fileTabText: string;
  tabText: string;
  tabHoverBg: string;
  tabActiveBg: string;
  tabActiveText: string;
  // Ribbon surface
  ribbonBg: string;
  ribbonBorder: string;
  ribbonText: string;
  ribbonGroupLabel: string;
  ribbonDivider: string;
  controlBg: string;
  controlBorder: string;
  galleryBg: string;
  buttonHoverBg: string;
  buttonActiveBg: string;
  buttonActiveBorder: string;
  accentColor: string;
  accentSoftBg: string;
  // Document workspace
  workspaceBg: string;
  rulerBg: string;
  rulerMarginBg: string;
  rulerBorder: string;
  rulerTick: string;
  pageBg: string;
  pageBorder: string;
  pageText: string;
  pageMutedText: string;
  // Status bar
  statusBarBg: string;
  statusBarBorder: string;
  statusBarText: string;
  statusBarHover: string;
  // Backstage (File view)
  backstageNavBg: string;
  backstageNavHover: string;
  backstageNavActive: string;
  backstageNavText: string;
  backstageContentBg: string;
  backstageCardBg: string;
  backstageCardBorder: string;
  backstageText: string;
  backstageMutedText: string;
}

export const OFFICE_THEMES: Record<OfficeThemeId, OfficeTheme> = {
  colorful: {
    id: "colorful",
    label: "Colorful",
    titleBarBg: "#2B579A",
    titleBarText: "#FFFFFF",
    titleBarMuted: "#C8D8F0",
    titleBarHover: "#3B68AD",
    closeHoverBg: "#E81123",
    tabBarBg: "#2B579A",
    fileTabBg: "#2B579A",
    fileTabText: "#FFFFFF",
    tabText: "#E5ECF7",
    tabHoverBg: "#3B68AD",
    tabActiveBg: "#F1F1F1",
    tabActiveText: "#2B579A",
    ribbonBg: "#F1F1F1",
    ribbonBorder: "#D2D2D2",
    ribbonText: "#262626",
    ribbonGroupLabel: "#666666",
    ribbonDivider: "#D6D6D6",
    controlBg: "#FFFFFF",
    controlBorder: "#C8C8C8",
    galleryBg: "#FFFFFF",
    buttonHoverBg: "#DCE6F4",
    buttonActiveBg: "#C5D8F1",
    buttonActiveBorder: "#8AB0E2",
    accentColor: "#2B579A",
    accentSoftBg: "#E8EFF9",
    workspaceBg: "#E6E6E6",
    rulerBg: "#F3F3F3",
    rulerMarginBg: "#DCDCDC",
    rulerBorder: "#D4D4D4",
    rulerTick: "#787878",
    pageBg: "#FFFFFF",
    pageBorder: "#C6C6C6",
    pageText: "#262626",
    pageMutedText: "#595959",
    statusBarBg: "#2B579A",
    statusBarBorder: "#234982",
    statusBarText: "#FFFFFF",
    statusBarHover: "#3B68AD",
    backstageNavBg: "#2B579A",
    backstageNavHover: "#3B68AD",
    backstageNavActive: "#1F4278",
    backstageNavText: "#FFFFFF",
    backstageContentBg: "#F3F3F3",
    backstageCardBg: "#FFFFFF",
    backstageCardBorder: "#DCDCDC",
    backstageText: "#262626",
    backstageMutedText: "#666666",
  },
  white: {
    id: "white",
    label: "White",
    titleBarBg: "#FFFFFF",
    titleBarText: "#333333",
    titleBarMuted: "#666666",
    titleBarHover: "#EAEAEA",
    closeHoverBg: "#E81123",
    tabBarBg: "#FFFFFF",
    fileTabBg: "#2B579A",
    fileTabText: "#FFFFFF",
    tabText: "#444444",
    tabHoverBg: "#F0F0F0",
    tabActiveBg: "#FFFFFF",
    tabActiveText: "#2B579A",
    ribbonBg: "#FFFFFF",
    ribbonBorder: "#DCDCDC",
    ribbonText: "#262626",
    ribbonGroupLabel: "#737373",
    ribbonDivider: "#E2E2E2",
    controlBg: "#FFFFFF",
    controlBorder: "#CCCCCC",
    galleryBg: "#FFFFFF",
    buttonHoverBg: "#EAF1FB",
    buttonActiveBg: "#D2E2F7",
    buttonActiveBorder: "#8AB0E2",
    accentColor: "#2B579A",
    accentSoftBg: "#EDF3FB",
    workspaceBg: "#F3F3F3",
    rulerBg: "#FAFAFA",
    rulerMarginBg: "#E6E6E6",
    rulerBorder: "#DCDCDC",
    rulerTick: "#8C8C8C",
    pageBg: "#FFFFFF",
    pageBorder: "#CCCCCC",
    pageText: "#262626",
    pageMutedText: "#595959",
    statusBarBg: "#F3F3F3",
    statusBarBorder: "#DCDCDC",
    statusBarText: "#444444",
    statusBarHover: "#E2E2E2",
    backstageNavBg: "#2B579A",
    backstageNavHover: "#3B68AD",
    backstageNavActive: "#1F4278",
    backstageNavText: "#FFFFFF",
    backstageContentBg: "#F7F7F7",
    backstageCardBg: "#FFFFFF",
    backstageCardBorder: "#E0E0E0",
    backstageText: "#262626",
    backstageMutedText: "#666666",
  },
  darkGray: {
    id: "darkGray",
    label: "Dark Gray",
    titleBarBg: "#444444",
    titleBarText: "#F2F2F2",
    titleBarMuted: "#B8B8B8",
    titleBarHover: "#565656",
    closeHoverBg: "#E81123",
    tabBarBg: "#444444",
    fileTabBg: "#2B579A",
    fileTabText: "#FFFFFF",
    tabText: "#E0E0E0",
    tabHoverBg: "#555555",
    tabActiveBg: "#666666",
    tabActiveText: "#FFFFFF",
    ribbonBg: "#666666",
    ribbonBorder: "#3A3A3A",
    ribbonText: "#F5F5F5",
    ribbonGroupLabel: "#D0D0D0",
    ribbonDivider: "#525252",
    controlBg: "#555555",
    controlBorder: "#3D3D3D",
    galleryBg: "#545454",
    buttonHoverBg: "#757575",
    buttonActiveBg: "#4B6A9C",
    buttonActiveBorder: "#8AB0E2",
    accentColor: "#6B9BF2",
    accentSoftBg: "#495B75",
    workspaceBg: "#383838",
    rulerBg: "#525252",
    rulerMarginBg: "#424242",
    rulerBorder: "#3B3B3B",
    rulerTick: "#C4C4C4",
    pageBg: "#FFFFFF",
    pageBorder: "#262626",
    pageText: "#262626",
    pageMutedText: "#595959",
    statusBarBg: "#444444",
    statusBarBorder: "#343434",
    statusBarText: "#EAEAEA",
    statusBarHover: "#5A5A5A",
    backstageNavBg: "#333333",
    backstageNavHover: "#484848",
    backstageNavActive: "#2B579A",
    backstageNavText: "#FFFFFF",
    backstageContentBg: "#4A4A4A",
    backstageCardBg: "#565656",
    backstageCardBorder: "#3A3A3A",
    backstageText: "#F3F3F3",
    backstageMutedText: "#CCCCCC",
  },
};

export type QuickStyleId = "normal" | "noSpacing" | "heading1" | "heading2" | "title";

export interface QuickStylePreset {
  id: QuickStyleId;
  label: string;
  previewText: string;
  fontSize: number;
  bold: boolean;
  italic: boolean;
  color: string;
  lineSpacing: number;
}

export const QUICK_STYLES: QuickStylePreset[] = [
  {
    id: "normal",
    label: "Normal",
    previewText: "AaBbCc",
    fontSize: 12,
    bold: false,
    italic: false,
    color: "#262626",
    lineSpacing: 1.15,
  },
  {
    id: "noSpacing",
    label: "No Space",
    previewText: "AaBbCc",
    fontSize: 12,
    bold: false,
    italic: false,
    color: "#262626",
    lineSpacing: 1.0,
  },
  {
    id: "heading1",
    label: "Heading 1",
    previewText: "AaBbCc",
    fontSize: 17,
    bold: false,
    italic: false,
    color: "#2F5496",
    lineSpacing: 1.15,
  },
  {
    id: "heading2",
    label: "Heading 2",
    previewText: "AaBbCc",
    fontSize: 14,
    bold: false,
    italic: false,
    color: "#2F5496",
    lineSpacing: 1.15,
  },
  {
    id: "title",
    label: "Title",
    previewText: "AaBbCc",
    fontSize: 22,
    bold: false,
    italic: false,
    color: "#1F3864",
    lineSpacing: 1.0,
  },
];
