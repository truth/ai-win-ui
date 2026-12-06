import { QuickStyleId } from "../theme.ts";

export type RibbonTabId = "home" | "insert" | "design" | "layout" | "view";
export type DocAlign = "left" | "center" | "right";
export type ViewModeId = "read" | "print" | "web";
export type MarginPresetId = "normal" | "narrow" | "wide";

export interface DocParagraph {
  id: string;
  text: string;
  styleId: QuickStyleId;
  fontFamily: string;
  fontSize: number;
  bold: boolean;
  italic: boolean;
  underline: boolean;
  color: string;
  align: DocAlign;
  bulleted: boolean;
  lineSpacing: number;
  kind?: "paragraph" | "callout" | "table";
}

export interface RibbonTabInfo {
  id: RibbonTabId;
  label: string;
}

export const RIBBON_TABS: RibbonTabInfo[] = [
  { id: "home", label: "Home" },
  { id: "insert", label: "Insert" },
  { id: "design", label: "Design" },
  { id: "layout", label: "Layout" },
  { id: "view", label: "View" },
];

export const FONT_FAMILIES = ["Calibri", "Segoe UI", "Georgia", "Consolas"];
export const FONT_SIZES = [11, 12, 14, 18, 22];
export const FONT_COLORS = [
  { label: "Automatic", value: "#262626" },
  { label: "Word Blue", value: "#2F5496" },
  { label: "Accent Red", value: "#C00000" },
  { label: "Forest Green", value: "#217346" },
];

export const INITIAL_PARAGRAPHS: DocParagraph[] = [
  {
    id: "p1",
    text: "2026 Product Architecture & UI Design Brief",
    styleId: "title",
    fontFamily: "Calibri",
    fontSize: 22,
    bold: false,
    italic: false,
    underline: false,
    color: "#1F3864",
    align: "left",
    bulleted: false,
    lineSpacing: 1.0,
  },
  {
    id: "p2",
    text: "1. Executive Summary",
    styleId: "heading1",
    fontFamily: "Calibri",
    fontSize: 17,
    bold: false,
    italic: false,
    underline: false,
    color: "#2F5496",
    align: "left",
    bulleted: false,
    lineSpacing: 1.15,
  },
  {
    id: "p3",
    text: "Office 2016 introduced the Colorful theme language with crisp flat ribbon surfaces, subtle 1px structural dividers, and clear visual hierarchy between the top command chrome and the white document canvas.",
    styleId: "normal",
    fontFamily: "Calibri",
    fontSize: 12,
    bold: false,
    italic: false,
    underline: false,
    color: "#262626",
    align: "left",
    bulleted: false,
    lineSpacing: 1.15,
  },
  {
    id: "p4",
    text: "2. Key Ribbon & Workspace Capabilities",
    styleId: "heading2",
    fontFamily: "Calibri",
    fontSize: 14,
    bold: false,
    italic: false,
    underline: false,
    color: "#2F5496",
    align: "left",
    bulleted: false,
    lineSpacing: 1.15,
  },
  {
    id: "p5",
    text: "Quick Access Toolbar (QAT) with instant Save, Undo, and Redo state tracking.",
    styleId: "normal",
    fontFamily: "Calibri",
    fontSize: 12,
    bold: false,
    italic: false,
    underline: false,
    color: "#262626",
    align: "left",
    bulleted: true,
    lineSpacing: 1.15,
  },
  {
    id: "p6",
    text: "Live Quick Styles gallery, Font formatting (Bold, Italic, Underline, Size, Color), and Paragraph alignment.",
    styleId: "normal",
    fontFamily: "Calibri",
    fontSize: 12,
    bold: false,
    italic: false,
    underline: false,
    color: "#262626",
    align: "left",
    bulleted: true,
    lineSpacing: 1.15,
  },
  {
    id: "p7",
    text: "Click any paragraph on this page to select it, then use the Home Ribbon controls or switch Office Themes (Colorful, White, Dark Gray) from the top-right title bar or File > Account.",
    styleId: "normal",
    fontFamily: "Calibri",
    fontSize: 12,
    bold: false,
    italic: true,
    underline: false,
    color: "#595959",
    align: "left",
    bulleted: false,
    lineSpacing: 1.15,
    kind: "callout",
  },
];

export const BACKSTAGE_MENU = [
  { id: "info", label: "Info" },
  { id: "new", label: "New" },
  { id: "open", label: "Open" },
  { id: "save", label: "Save" },
  { id: "print", label: "Print" },
  { id: "account", label: "Account" },
];

export const DOCUMENT_TEMPLATES = [
  {
    id: "blank",
    title: "Blank document",
    subtitle: "Clean Word 2016 A4 canvas",
    accent: "#2B579A",
  },
  {
    id: "report",
    title: "Modern Design Brief",
    subtitle: "Structured headings & summary",
    accent: "#2F5496",
  },
  {
    id: "memo",
    title: "Executive Memo",
    subtitle: "Concise team announcement",
    accent: "#217346",
  },
];

