import { QuickStyleId } from "../theme.ts";

export type RibbonTabId =
  | "home"
  | "insert"
  | "design"
  | "layout"
  | "references"
  | "review"
  | "view";
export type DocAlign = "left" | "center" | "right" | "justify";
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
  strikethrough?: boolean;
  highlight?: boolean;
  color: string;
  align: DocAlign;
  bulleted: boolean;
  numbered?: boolean;
  lineSpacing: number;
  kind?: "paragraph" | "callout" | "table";
  tableRows?: string[][];
}

export interface RibbonTabInfo {
  id: RibbonTabId;
  label: string;
  width: number;
}

export const RIBBON_TABS: RibbonTabInfo[] = [
  { id: "home", label: "Home", width: 58 },
  { id: "insert", label: "Insert", width: 56 },
  { id: "design", label: "Design", width: 60 },
  { id: "layout", label: "Layout", width: 58 },
  { id: "references", label: "References", width: 78 },
  { id: "review", label: "Review", width: 58 },
  { id: "view", label: "View", width: 52 },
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
    text: "Live Quick Styles gallery, Font formatting (Bold, Italic, Underline, Color, Highlight), and Paragraph alignment.",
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
    text: "3. Milestone Deliverables",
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
    id: "p8",
    text: "Workstream Summary Table",
    styleId: "normal",
    fontFamily: "Calibri",
    fontSize: 11,
    bold: false,
    italic: false,
    underline: false,
    color: "#262626",
    align: "left",
    bulleted: false,
    lineSpacing: 1.15,
    kind: "table",
    tableRows: [
      ["Workstream", "Owner", "Status"],
      ["Ribbon Command Chrome", "UI Architecture", "Completed"],
      ["Skia Subpixel Text & Layout", "Rendering Team", "Verified"],
    ],
  },
  {
    id: "p9",
    text: "Tip: Select any paragraph below to inspect styles, test Undo/Redo, or switch Office Themes (Colorful, White, Dark Gray).",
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
