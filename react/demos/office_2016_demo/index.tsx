import {
  createElement,
  useState,
  useMemo,
  render,
  setWindowTitle,
} from "../../runtime/index.ts";
import { Panel } from "../../runtime/index.ts";

import {
  OFFICE_THEMES,
  OfficeThemeId,
  QUICK_STYLES,
  QuickStyleId,
} from "./theme.ts";
import {
  DocAlign,
  DocParagraph,
  FONT_COLORS,
  FONT_FAMILIES,
  FONT_SIZES,
  INITIAL_PARAGRAPHS,
  MarginPresetId,
  RibbonTabId,
  ViewModeId,
} from "./data/documentData.ts";
import { TitleBar } from "./components/TitleBar.tsx";
import { RibbonBar } from "./components/RibbonBar.tsx";
import { BackstageView } from "./components/BackstageView.tsx";
import { DocumentWorkspace } from "./components/DocumentWorkspace.tsx";
import { StatusBar } from "./components/StatusBar.tsx";

const THEME_ORDER: OfficeThemeId[] = ["colorful", "white", "darkGray"];

export function Office2016DemoApp() {
  const [themeId, setThemeId] = useState<OfficeThemeId>("colorful");
  const [documentTitle, setDocumentTitle] = useState("Document1");
  const [paragraphs, setParagraphs] = useState<DocParagraph[]>(INITIAL_PARAGRAPHS);
  const [past, setPast] = useState<DocParagraph[][]>([]);
  const [future, setFuture] = useState<DocParagraph[][]>([]);
  const [selectedId, setSelectedId] = useState("p3");
  const [dirty, setDirty] = useState(false);

  const [activeTab, setActiveTab] = useState<RibbonTabId>("home");
  const [ribbonCollapsed, setRibbonCollapsed] = useState(false);
  const [backstageOpen, setBackstageOpen] = useState(false);
  const [backstageSection, setBackstageSection] = useState("info");

  const [clipboard, setClipboard] = useState<DocParagraph | null>(null);
  const [showRuler, setShowRuler] = useState(true);
  const [showNavPane, setShowNavPane] = useState(false);
  const [showParagraphMarks, setShowParagraphMarks] = useState(false);
  const [marginPreset, setMarginPreset] = useState<MarginPresetId>("normal");
  const [viewMode, setViewMode] = useState<ViewModeId>("print");
  const [zoomPercent, setZoomPercent] = useState(100);
  const [highlightKeyword, setHighlightKeyword] = useState("");
  const [statusMessage, setStatusMessage] = useState("Ready");

  const theme = OFFICE_THEMES[themeId];

  const selectedParagraph = useMemo(() => {
    return paragraphs.find((p) => p.id === selectedId) || paragraphs[0];
  }, [paragraphs, selectedId]);

  const wordCount = useMemo(() => {
    return paragraphs.reduce((acc, p) => {
      const words = p.text.trim().split(/\s+/).filter(Boolean);
      return acc + words.length;
    }, 0);
  }, [paragraphs]);

  const selectedStyleLabel = useMemo(() => {
    const preset = QUICK_STYLES.find((s) => s.id === selectedParagraph.styleId);
    return preset ? preset.label : "Normal";
  }, [selectedParagraph]);

  const commitParagraphs = (next: DocParagraph[], msg?: string) => {
    setPast((prev) => [...prev.slice(-19), paragraphs]);
    setFuture([]);
    setParagraphs(next);
    setDirty(true);
    if (msg) setStatusMessage(msg);
  };

  const updateSelected = (
    updater: (p: DocParagraph) => DocParagraph,
    msg?: string
  ) => {
    const next = paragraphs.map((p) => (p.id === selectedParagraph.id ? updater(p) : p));
    commitParagraphs(next, msg);
  };

  const handleUndo = () => {
    if (past.length === 0) return;
    const prev = past[past.length - 1];
    setPast(past.slice(0, -1));
    setFuture((f) => [paragraphs, ...f]);
    setParagraphs(prev);
    setStatusMessage("Undid last action");
  };

  const handleRedo = () => {
    if (future.length === 0) return;
    const next = future[0];
    setFuture(future.slice(1));
    setPast((p) => [...p, paragraphs]);
    setParagraphs(next);
    setStatusMessage("Redid action");
  };

  const handleCycleTheme = () => {
    const idx = THEME_ORDER.indexOf(themeId);
    const nextId = THEME_ORDER[(idx + 1) % THEME_ORDER.length];
    setThemeId(nextId);
    setStatusMessage(`Office Theme: ${OFFICE_THEMES[nextId].label}`);
  };

  const handleSave = () => {
    setDirty(false);
    setStatusMessage(`Saved ${documentTitle}.docx`);
  };

  const handleApplyQuickStyle = (styleId: QuickStyleId) => {
    const preset = QUICK_STYLES.find((s) => s.id === styleId);
    if (!preset) return;
    updateSelected(
      (p) => ({
        ...p,
        styleId: preset.id,
        fontSize: preset.fontSize,
        bold: preset.bold,
        italic: preset.italic,
        underline: false,
        strikethrough: false,
        color: preset.color,
        lineSpacing: preset.lineSpacing,
      }),
      `Applied style: ${preset.label}`
    );
  };

  const handleStepFontSize = (delta: number) => {
    const nextSize = Math.max(9, Math.min(32, selectedParagraph.fontSize + delta * 2));
    updateSelected((p) => ({ ...p, fontSize: nextSize }), `Font size: ${nextSize}pt`);
  };

  const handleNewFromTemplate = (templateId: string) => {
    if (templateId === "blank") {
      setDocumentTitle("Document2");
      setParagraphs([
        {
          id: "b1",
          text: "Untitled Document",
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
          id: "b2",
          text: "Start writing your content here. Use the Home ribbon to change fonts, colors, alignment, or Quick Styles.",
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
      ]);
      setSelectedId("b2");
    } else if (templateId === "memo") {
      setDocumentTitle("TeamMemo");
      setParagraphs([
        {
          id: "m1",
          text: "Executive Team Memo",
          styleId: "title",
          fontFamily: "Calibri",
          fontSize: 22,
          bold: false,
          italic: false,
          underline: false,
          color: "#217346",
          align: "left",
          bulleted: false,
          lineSpacing: 1.0,
        },
        {
          id: "m2",
          text: "To: Engineering & Design Leads | Date: Dec 2026",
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
          id: "m3",
          text: "All Q4 desktop UI milestones are on track using the native Skia + React JSX pipeline.",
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
      ]);
      setSelectedId("m3");
    } else {
      setDocumentTitle("Document1");
      setParagraphs(INITIAL_PARAGRAPHS);
      setSelectedId("p3");
    }
    setPast([]);
    setFuture([]);
    setDirty(false);
    setBackstageOpen(false);
    setStatusMessage(`Created from ${templateId} template`);
  };

  return (
    <Panel
      direction="column"
      flexGrow={1}
      flexBasis={0}
      windowChrome="custom"
      padding={0}
      spacing={0}
      alignItems="stretch"
      background={theme.workspaceBg}
    >
      <TitleBar
        theme={theme}
        documentTitle={documentTitle}
        dirty={dirty}
        canUndo={past.length > 0}
        canRedo={future.length > 0}
        ribbonCollapsed={ribbonCollapsed}
        onSave={handleSave}
        onUndo={handleUndo}
        onRedo={handleRedo}
        onCycleTheme={handleCycleTheme}
        onToggleRibbon={() => setRibbonCollapsed((c) => !c)}
      />

      {backstageOpen ? (
        <BackstageView
          theme={theme}
          activeSection={backstageSection}
          documentTitle={documentTitle}
          wordCount={wordCount}
          paragraphCount={paragraphs.length}
          dirty={dirty}
          onSelectSection={setBackstageSection}
          onSelectTheme={(tid) => {
            setThemeId(tid);
            setStatusMessage(`Office Theme: ${OFFICE_THEMES[tid].label}`);
          }}
          onNewFromTemplate={handleNewFromTemplate}
          onSave={handleSave}
          onCloseBackstage={() => setBackstageOpen(false)}
        />
      ) : (
        <Panel direction="column" flexGrow={1} flexBasis={0} padding={0} spacing={0} alignItems="stretch">
          <RibbonBar
            theme={theme}
            activeTab={activeTab}
            collapsed={ribbonCollapsed}
            selectedParagraph={selectedParagraph}
            hasClipboard={clipboard !== null}
            showRuler={showRuler}
            showNavPane={showNavPane}
            showParagraphMarks={showParagraphMarks}
            marginPreset={marginPreset}
            highlightKeyword={highlightKeyword}
            onOpenFileBackstage={() => {
              setBackstageSection("info");
              setBackstageOpen(true);
            }}
            onSelectTab={(tab) => {
              setActiveTab(tab);
              setRibbonCollapsed(false);
            }}
            onCopyParagraph={() => {
              setClipboard({ ...selectedParagraph });
              setStatusMessage("Copied paragraph to clipboard");
            }}
            onCutParagraph={() => {
              if (paragraphs.length <= 1) {
                setStatusMessage("Cannot cut the only paragraph");
                return;
              }
              setClipboard({ ...selectedParagraph });
              const remaining = paragraphs.filter((p) => p.id !== selectedParagraph.id);
              setSelectedId(remaining[0].id);
              commitParagraphs(remaining, "Cut paragraph to clipboard");
            }}
            onPasteParagraph={() => {
              if (!clipboard) {
                setStatusMessage("Clipboard empty (Copy a paragraph first)");
                return;
              }
              const newId = `p_${Date.now()}`;
              const copy: DocParagraph = { ...clipboard, id: newId };
              const idx = paragraphs.findIndex((p) => p.id === selectedParagraph.id);
              const next = [
                ...paragraphs.slice(0, idx + 1),
                copy,
                ...paragraphs.slice(idx + 1),
              ];
              setSelectedId(newId);
              commitParagraphs(next, "Pasted paragraph");
            }}
            onFormatPainterReset={() => handleApplyQuickStyle("normal")}
            onCycleFontFamily={() => {
              const idx = FONT_FAMILIES.indexOf(selectedParagraph.fontFamily);
              const nextFont = FONT_FAMILIES[(idx + 1) % FONT_FAMILIES.length];
              updateSelected((p) => ({ ...p, fontFamily: nextFont }), `Font: ${nextFont}`);
            }}
            onCycleFontSize={() => {
              const idx = FONT_SIZES.indexOf(selectedParagraph.fontSize);
              const nextSize = FONT_SIZES[(idx + 1) % FONT_SIZES.length];
              updateSelected((p) => ({ ...p, fontSize: nextSize }), `Font size: ${nextSize}pt`);
            }}
            onStepFontSize={handleStepFontSize}
            onToggleBold={() =>
              updateSelected((p) => ({ ...p, bold: !p.bold }), "Toggled Bold")
            }
            onToggleItalic={() =>
              updateSelected((p) => ({ ...p, italic: !p.italic }), "Toggled Italic")
            }
            onToggleUnderline={() =>
              updateSelected((p) => ({ ...p, underline: !p.underline }), "Toggled Underline")
            }
            onToggleStrikethrough={() =>
              updateSelected(
                (p) => ({ ...p, strikethrough: !p.strikethrough }),
                "Toggled Strikethrough"
              )
            }
            onCycleFontColor={() => {
              const idx = FONT_COLORS.findIndex((c) => c.value === selectedParagraph.color);
              const nextColor = FONT_COLORS[(idx + 1) % FONT_COLORS.length];
              updateSelected(
                (p) => ({ ...p, color: nextColor.value }),
                `Font color: ${nextColor.label}`
              );
            }}
            onToggleTextHighlight={() =>
              updateSelected(
                (p) => ({ ...p, highlight: !p.highlight }),
                "Toggled Text Highlight"
              )
            }
            onSetAlign={(align: DocAlign) =>
              updateSelected((p) => ({ ...p, align }), `Aligned ${align}`)
            }
            onToggleBullet={() =>
              updateSelected(
                (p) => ({ ...p, bulleted: !p.bulleted, numbered: false }),
                "Toggled Bullets"
              )
            }
            onToggleNumbered={() =>
              updateSelected(
                (p) => ({ ...p, numbered: !p.numbered, bulleted: false }),
                "Toggled Numbering"
              )
            }
            onCycleLineSpacing={() => {
              const nextSpacing =
                selectedParagraph.lineSpacing === 1.0
                  ? 1.15
                  : selectedParagraph.lineSpacing === 1.15
                  ? 1.5
                  : 1.0;
              updateSelected(
                (p) => ({ ...p, lineSpacing: nextSpacing }),
                `Line spacing: ${nextSpacing}x`
              );
            }}
            onToggleParagraphMarks={() => {
              setShowParagraphMarks((m) => !m);
              setStatusMessage(
                showParagraphMarks ? "Hid formatting marks" : "Showing ¶ formatting marks"
              );
            }}
            onApplyQuickStyle={handleApplyQuickStyle}
            onToggleFindPane={() => {
              const nextOpen = !showNavPane;
              setShowNavPane(nextOpen);
              if (nextOpen && !highlightKeyword) {
                setHighlightKeyword("Office");
              } else if (!nextOpen) {
                setHighlightKeyword("");
              }
              setStatusMessage(nextOpen ? "Opened Navigation Pane" : "Closed Navigation Pane");
            }}
            onReplaceAction={() => {
              const updated = paragraphs.map((p) => ({
                ...p,
                text: p.text.replace(/Office 2016/g, "Office 2016 Word"),
              }));
              commitParagraphs(updated, "Replaced 'Office 2016' occurrences");
            }}
            onSelectFirstAction={() => {
              setSelectedId(paragraphs[0].id);
              setStatusMessage("Selected document title paragraph");
            }}
            onInsertCallout={() => {
              const newId = `c_${Date.now()}`;
              const callout: DocParagraph = {
                id: newId,
                text: "Note: Inserted callout block styled with Office 2016 accent border.",
                styleId: "normal",
                fontFamily: "Calibri",
                fontSize: 12,
                bold: false,
                italic: true,
                underline: false,
                color: "#2F5496",
                align: "left",
                bulleted: false,
                lineSpacing: 1.15,
                kind: "callout",
              };
              setSelectedId(newId);
              commitParagraphs([...paragraphs, callout], "Inserted Callout block");
            }}
            onInsertTableBlock={() => {
              const newId = `t_${Date.now()}`;
              const tbl: DocParagraph = {
                id: newId,
                text: "Inserted Summary Table",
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
                  ["Item", "Owner", "Timeline"],
                  ["Office 2016 UI Review", "Design Lead", "Q4 2026"],
                  ["Release Package", "Build Team", "Ready"],
                ],
              };
              setSelectedId(newId);
              commitParagraphs([...paragraphs, tbl], "Inserted Banded Table");
            }}
            onCycleTheme={handleCycleTheme}
            onSetMargins={(preset) => {
              setMarginPreset(preset);
              setStatusMessage(`Page margins: ${preset}`);
            }}
            onToggleRuler={() => setShowRuler((r) => !r)}
            onToggleNavPane={() => setShowNavPane((n) => !n)}
            onZoomReset={() => {
              setZoomPercent(100);
              setStatusMessage("Zoom reset to 100%");
            }}
            onStatusHint={(msg) => setStatusMessage(msg)}
          />

          <DocumentWorkspace
            theme={theme}
            paragraphs={paragraphs}
            selectedId={selectedParagraph.id}
            showRuler={showRuler}
            showNavPane={showNavPane}
            showParagraphMarks={showParagraphMarks}
            marginPreset={marginPreset}
            viewMode={viewMode}
            zoomPercent={zoomPercent}
            highlightKeyword={highlightKeyword}
            onSelectParagraph={setSelectedId}
            onUpdateParagraphText={(id, text) => {
              const next = paragraphs.map((p) => (p.id === id ? { ...p, text } : p));
              setParagraphs(next);
              setDirty(true);
            }}
            onChangeHighlightKeyword={setHighlightKeyword}
            onCloseNavPane={() => setShowNavPane(false)}
          />

          <StatusBar
            theme={theme}
            wordCount={wordCount}
            selectedStyleLabel={selectedStyleLabel}
            statusMessage={statusMessage}
            viewMode={viewMode}
            zoomPercent={zoomPercent}
            onSetViewMode={(mode) => {
              setViewMode(mode);
              setStatusMessage(`View mode: ${mode}`);
            }}
            onZoomOut={() => setZoomPercent((z) => Math.max(70, z - 10))}
            onZoomIn={() => setZoomPercent((z) => Math.min(140, z + 10))}
            onZoomReset={() => setZoomPercent(100)}
          />
        </Panel>
      )}
    </Panel>
  );
}

setWindowTitle("Document1 - Word (Office 2016)");
render(<Office2016DemoApp />);
