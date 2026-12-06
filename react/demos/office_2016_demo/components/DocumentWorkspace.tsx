import { createElement } from "../../../runtime/index.ts";
import { Panel, Label, ScrollViewer, TextInput } from "../../../runtime/index.ts";
import { OfficeTheme } from "../theme.ts";
import { DocParagraph, MarginPresetId, ViewModeId } from "../data/documentData.ts";

export interface DocumentWorkspaceProps {
  theme: OfficeTheme;
  paragraphs: DocParagraph[];
  selectedId: string;
  showRuler: boolean;
  marginPreset: MarginPresetId;
  viewMode: ViewModeId;
  zoomPercent: number;
  highlightKeyword: string;
  onSelectParagraph: (id: string) => void;
  onUpdateParagraphText: (id: string, text: string) => void;
}

export function DocumentWorkspace({
  theme,
  paragraphs,
  selectedId,
  showRuler,
  marginPreset,
  viewMode,
  zoomPercent,
  highlightKeyword,
  onSelectParagraph,
  onUpdateParagraphText,
}: DocumentWorkspaceProps) {
  const scale = zoomPercent / 100;
  const pageWidth =
    viewMode === "web"
      ? Math.round(780 * scale)
      : Math.round(660 * scale);
  const pagePadH =
    marginPreset === "narrow"
      ? Math.round(28 * scale)
      : marginPreset === "wide"
      ? Math.round(68 * scale)
      : Math.round(48 * scale);
  const pagePadV =
    marginPreset === "narrow"
      ? Math.round(24 * scale)
      : Math.round(40 * scale);

  const selectedPara =
    paragraphs.find((p) => p.id === selectedId) || paragraphs[0];

  return (
    <Panel
      direction="column"
      flexGrow={1}
      flexBasis={0}
      background={theme.workspaceBg}
      padding={0}
      spacing={0}
      alignItems="stretch"
    >
      {/* Horizontal Ruler */}
      {showRuler && viewMode !== "read" ? (
        <Panel
          direction="row"
          height={22}
          background={theme.rulerBg}
          borderColor={theme.rulerBorder}
          border={{ left: 0, top: 0, right: 0, bottom: 1 }}
          padding={0}
          alignItems="center"
          justifyContent="center"
        >
          <Panel
            direction="row"
            width={pageWidth}
            height={16}
            background="#FFFFFF"
            borderColor={theme.rulerBorder}
            border={{ left: 1, top: 0, right: 1, bottom: 0 }}
            padding={{ left: pagePadH, top: 0, right: pagePadH, bottom: 0 }}
            alignItems="center"
            justifyContent="space-between"
          >
            {["0", "1", "2", "3", "4", "5", "6"].map((mark) => (
              <Panel key={mark} direction="row" width={18} padding={0} spacing={4} alignItems="center">
                <Panel width={1} height={6} background={theme.rulerTick} padding={0} />
                <Label text={mark} fontSize={9} color={theme.rulerTick} />
              </Panel>
            ))}
          </Panel>
        </Panel>
      ) : null}

      {/* Scrollable Page Canvas */}
      <ScrollViewer
        flexGrow={1}
        flexBasis={0}
        scrollY={true}
        showScrollbars={true}
        background={theme.workspaceBg}
      >
        <Panel
          direction="column"
          padding={{ left: 24, top: 18, right: 24, bottom: 24 }}
          spacing={14}
          alignItems="center"
        >
          {/* A4 White Document Sheet */}
          <Panel
            direction="column"
            width={pageWidth}
            minHeight={480}
            background={theme.pageBg}
            borderColor={theme.pageBorder}
            border={{ left: 1, top: 1, right: 1, bottom: 1 }}
            padding={{
              left: pagePadH,
              top: pagePadV,
              right: pagePadH,
              bottom: pagePadV,
            }}
            spacing={8}
            alignItems="stretch"
          >
            {paragraphs.map((para) => {
              const isSelected = para.id === selectedId;
              const scaledFont = Math.max(10, Math.round(para.fontSize * scale));
              const matchesFind =
                Boolean(highlightKeyword) &&
                para.text.toLowerCase().includes(highlightKeyword.toLowerCase());

              const bg = matchesFind
                ? "#FFF3BF"
                : para.kind === "callout"
                ? "#F5F8FD"
                : para.kind === "table"
                ? "#F8FAFC"
                : isSelected
                ? "#F7FAFF"
                : "transparent";

              const borderL =
                para.kind === "callout"
                  ? 3
                  : isSelected
                  ? 2
                  : 0;

              const borderColor =
                para.kind === "callout"
                  ? theme.accentColor
                  : isSelected
                  ? "#93B4E8"
                  : "transparent";

              const lineExtraPad =
                para.lineSpacing >= 1.4 ? 6 : para.lineSpacing >= 1.15 ? 3 : 0;

              const hAlign =
                para.align === "center"
                  ? "center"
                  : para.align === "right"
                  ? "end"
                  : "start";

              const itemPadL = para.kind === "callout" ? 12 : isSelected ? 8 : 4;
              const itemPadR = 6;
              const innerRowWidth = pageWidth - pagePadH * 2 - itemPadL - itemPadR - borderL - 2;
              const textColWidth = para.bulleted ? innerRowWidth - 22 : innerRowWidth;

              return (
                <Panel
                  key={para.id}
                  direction="row"
                  padding={{
                    left: itemPadL,
                    top: 4 + lineExtraPad,
                    right: itemPadR,
                    bottom: 4 + lineExtraPad,
                  }}
                  spacing={8}
                  background={bg}
                  borderColor={borderColor}
                  border={{ left: borderL, top: 0, right: 0, bottom: 0 }}
                  alignItems="start"
                  onClick={() => onSelectParagraph(para.id)}
                >
                  {para.bulleted ? (
                    <Label
                      text="•"
                      width={14}
                      fontSize={scaledFont}
                      bold={true}
                      color={theme.accentColor}
                    />
                  ) : null}

                  <Panel direction="column" width={textColWidth} minWidth={textColWidth} padding={0} spacing={2}>
                    <Label
                      text={para.text}
                      fontSize={scaledFont}
                      bold={para.bold}
                      italic={para.italic}
                      color={para.color}
                      horizontalAlign={hAlign}
                    />
                    {para.underline ? (
                      <Panel height={1} background={para.color} padding={0} />
                    ) : null}
                  </Panel>
                </Panel>
              );
            })}
          </Panel>

          {/* Quick Inline Editor for Selected Paragraph */}
          {selectedPara ? (
            <Panel
              direction="row"
              width={pageWidth}
              height={34}
              background={theme.pageBg}
              borderColor={theme.pageBorder}
              border={{ left: 1, top: 1, right: 1, bottom: 1 }}
              padding={{ left: 12, top: 0, right: 10, bottom: 0 }}
              spacing={8}
              alignItems="center"
            >
              <Label
                text="Edit selected:"
                fontSize={10}
                bold={true}
                color={theme.accentColor}
              />
              <TextInput
                flexGrow={1}
                flexBasis={0}
                height={24}
                text={selectedPara.text}
                fontSize={11}
                background="#FAFAFA"
                borderColor="#DCDCDC"
                focusBorderColor={theme.accentColor}
                color="#262626"
                cornerRadius={2}
                onTextChanged={(val) => onUpdateParagraphText(selectedPara.id, val)}
              />
            </Panel>
          ) : null}
        </Panel>
      </ScrollViewer>
    </Panel>
  );
}
