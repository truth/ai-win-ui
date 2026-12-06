import { createElement } from "../../../runtime/index.ts";
import { Panel, Label, ScrollViewer, TextInput, Icon } from "../../../runtime/index.ts";
import { OfficeTheme } from "../theme.ts";
import { DocParagraph, MarginPresetId, ViewModeId } from "../data/documentData.ts";

export interface DocumentWorkspaceProps {
  theme: OfficeTheme;
  paragraphs: DocParagraph[];
  selectedId: string;
  showRuler: boolean;
  showNavPane: boolean;
  showParagraphMarks: boolean;
  marginPreset: MarginPresetId;
  viewMode: ViewModeId;
  zoomPercent: number;
  highlightKeyword: string;
  onSelectParagraph: (id: string) => void;
  onUpdateParagraphText: (id: string, text: string) => void;
  onChangeHighlightKeyword: (kw: string) => void;
  onCloseNavPane: () => void;
}

export function DocumentWorkspace({
  theme,
  paragraphs,
  selectedId,
  showRuler,
  showNavPane,
  showParagraphMarks,
  marginPreset,
  viewMode,
  zoomPercent,
  highlightKeyword,
  onSelectParagraph,
  onUpdateParagraphText,
  onChangeHighlightKeyword,
  onCloseNavPane,
}: DocumentWorkspaceProps) {
  const scale = zoomPercent / 100;
  const pageWidth =
    viewMode === "web"
      ? Math.round(760 * scale)
      : Math.round(650 * scale);
  const pagePadH =
    marginPreset === "narrow"
      ? Math.round(28 * scale)
      : marginPreset === "wide"
      ? Math.round(68 * scale)
      : Math.round(48 * scale);
  const pagePadV =
    marginPreset === "narrow"
      ? Math.round(24 * scale)
      : Math.round(38 * scale);
  const printableWidth = Math.max(120, pageWidth - pagePadH * 2);

  const selectedPara =
    paragraphs.find((p) => p.id === selectedId) || paragraphs[0];

  const headingItems = paragraphs.filter(
    (p) => p.styleId === "title" || p.styleId === "heading1" || p.styleId === "heading2"
  );

  let numberCounter = 0;

  return (
    <Panel
      direction="row"
      flexGrow={1}
      flexBasis={0}
      background={theme.workspaceBg}
      padding={0}
      spacing={0}
      alignItems="stretch"
    >
      {/* Optional Left Navigation Pane (Find & Headings Outline) */}
      {showNavPane ? (
        <Panel
          direction="column"
          width={216}
          minWidth={216}
          flexShrink={0}
          background={theme.ribbonBg}
          borderColor={theme.ribbonBorder}
          border={{ left: 0, top: 0, right: 1, bottom: 0 }}
          padding={{ left: 10, top: 10, right: 10, bottom: 10 }}
          spacing={10}
          alignItems="stretch"
        >
          <Panel direction="row" height={22} padding={0} alignItems="center" justifyContent="space-between">
            <Label text="Navigation" fontSize={13} color={theme.accentColor} bold={true} verticalAlign="center" />
            <Panel
              width={20}
              height={20}
              padding={0}
              alignItems="center"
              justifyContent="center"
              onClick={onCloseNavPane}
            >
              <Icon name="x" size={11} color={theme.ribbonGroupLabel} />
            </Panel>
          </Panel>

          {/* Search box */}
          <Panel
            direction="row"
            height={26}
            background={theme.controlBg}
            borderColor={theme.controlBorder}
            border={{ left: 1, top: 1, right: 1, bottom: 1 }}
            padding={{ left: 6, top: 0, right: 6, bottom: 0 }}
            spacing={4}
            alignItems="center"
          >
            <Icon name="search" size={11} color={theme.ribbonGroupLabel} />
            <TextInput
              flexGrow={1}
              flexBasis={0}
              height={22}
              placeholder="Search document"
              placeholderColor={theme.ribbonGroupLabel}
              background={theme.controlBg}
              borderColor={theme.controlBg}
              focusBorderColor={theme.controlBg}
              color={theme.ribbonText}
              fontSize={11}
              text={highlightKeyword}
              onTextChanged={onChangeHighlightKeyword}
            />
          </Panel>

          <Label text="Headings" fontSize={11} bold={true} color={theme.accentColor} />

          <Panel direction="column" flexGrow={1} flexBasis={0} padding={0} spacing={3} alignItems="stretch">
            {headingItems.map((h) => {
              const isSelected = h.id === selectedId;
              const indent = h.styleId === "heading2" ? 14 : h.styleId === "heading1" ? 6 : 0;
              return (
                <Panel
                  key={h.id}
                  direction="row"
                  height={24}
                  padding={{ left: 6 + indent, top: 0, right: 6, bottom: 0 }}
                  background={isSelected ? theme.buttonActiveBg : "transparent"}
                  cornerRadius={2}
                  alignItems="center"
                  onClick={() => onSelectParagraph(h.id)}
                >
                  <Label
                    text={h.text}
                    fontSize={10.5}
                    bold={h.styleId === "title"}
                    color={theme.ribbonText}
                    ellipsis={true}
                    verticalAlign="center"
                  />
                </Panel>
              );
            })}
          </Panel>
        </Panel>
      ) : null}

      {/* Main Column: Two-Tone Ruler + Scrollable Page + Docked Edit Bar */}
      <Panel
        direction="column"
        flexGrow={1}
        flexBasis={0}
        background={theme.workspaceBg}
        padding={0}
        spacing={0}
        alignItems="stretch"
      >
        {/* Two-Tone Horizontal Ruler */}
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
              minWidth={pageWidth}
              height={16}
              borderColor={theme.rulerBorder}
              border={{ left: 1, top: 0, right: 1, bottom: 0 }}
              padding={0}
              spacing={0}
              alignItems="center"
            >
              {/* Left Margin Track */}
              <Panel
                width={pagePadH}
                minWidth={pagePadH}
                height={16}
                background={theme.rulerMarginBg}
                padding={0}
              />
              {/* Printable White Ruler Strip */}
              <Panel
                direction="row"
                width={printableWidth}
                minWidth={printableWidth}
                height={16}
                background="#FFFFFF"
                padding={{ left: 4, top: 0, right: 4, bottom: 0 }}
                alignItems="center"
                justifyContent="space-between"
              >
                {["0", "1", "2", "3", "4", "5", "6"].map((mark) => (
                  <Panel key={mark} direction="row" width={18} padding={0} spacing={3} alignItems="center">
                    <Panel width={1} height={6} background={theme.rulerTick} padding={0} />
                    <Label text={mark} fontSize={9} color={theme.rulerTick} verticalAlign="center" />
                  </Panel>
                ))}
              </Panel>
              {/* Right Margin Track */}
              <Panel
                width={pagePadH}
                minWidth={pagePadH}
                height={16}
                background={theme.rulerMarginBg}
                padding={0}
              />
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
            padding={{ left: 20, top: 18, right: 20, bottom: 24 }}
            spacing={12}
            alignItems="center"
          >
            {/* A4 White Document Sheet with Paper Elevation Shadow */}
            <Panel
              direction="column"
              width={pageWidth}
              minHeight={490}
              background={theme.pageBg}
              borderColor={theme.pageBorder}
              border={{ left: 1, top: 1, right: 1, bottom: 1 }}
              shadowBlur={10}
              shadowOffsetX={0}
              shadowOffsetY={2}
              shadowColor="#00000018"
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
                if (para.numbered) {
                  numberCounter += 1;
                } else {
                  numberCounter = 0;
                }

                const isSelected = para.id === selectedId;
                const scaledFont = Math.max(10, Math.round(para.fontSize * scale));
                const matchesFind =
                  Boolean(highlightKeyword) &&
                  para.text.toLowerCase().includes(highlightKeyword.toLowerCase());

                // Banded Word 2016 Summary Table
                if (para.kind === "table" && para.tableRows && para.tableRows.length > 0) {
                  const cols = para.tableRows[0].length;
                  const tableW = pageWidth - pagePadH * 2 - 2;
                  const colW = Math.floor(tableW / cols);
                  return (
                    <Panel
                      key={para.id}
                      direction="column"
                      width={tableW}
                      padding={0}
                      spacing={0}
                      borderColor={isSelected ? theme.accentColor : "#C5D2E3"}
                      border={{
                        left: isSelected ? 2 : 1,
                        top: 1,
                        right: 1,
                        bottom: 1,
                      }}
                      onClick={() => onSelectParagraph(para.id)}
                    >
                      {para.tableRows.map((row, rIdx) => {
                        const isHdr = rIdx === 0;
                        const rowBg = isHdr
                          ? "#2B579A"
                          : rIdx % 2 === 1
                          ? "#EDF2FA"
                          : "#FFFFFF";
                        return (
                          <Panel
                            key={`r_${rIdx}`}
                            direction="row"
                            width={tableW - 2}
                            height={26}
                            background={rowBg}
                            borderColor="#D4DCE8"
                            border={{ left: 0, top: isHdr ? 0 : 1, right: 0, bottom: 0 }}
                            padding={0}
                            spacing={0}
                            alignItems="center"
                          >
                            {row.map((cell, cIdx) => (
                              <Panel
                                key={`c_${cIdx}`}
                                direction="row"
                                width={colW}
                                minWidth={colW}
                                height={25}
                                padding={{ left: 10, top: 0, right: 8, bottom: 0 }}
                                borderColor="#D4DCE8"
                                border={{ left: cIdx > 0 ? 1 : 0, top: 0, right: 0, bottom: 0 }}
                                alignItems="center"
                              >
                                <Label
                                  text={cell}
                                  width={colW - 18}
                                  fontSize={10.5}
                                  bold={isHdr}
                                  color={isHdr ? "#FFFFFF" : "#262626"}
                                  verticalAlign="center"
                                />
                              </Panel>
                            ))}
                          </Panel>
                        );
                      })}
                    </Panel>
                  );
                }

                const bg =
                  matchesFind || para.highlight
                    ? "#FFF3BF"
                    : para.kind === "callout"
                    ? "#F5F8FD"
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
                const hasMarker = para.bulleted || Boolean(para.numbered);
                const textColWidth = hasMarker ? innerRowWidth - 26 : innerRowWidth;
                const displayText = showParagraphMarks ? `${para.text} ¶` : para.text;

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
                        width={18}
                        fontSize={scaledFont}
                        bold={true}
                        color={theme.accentColor}
                      />
                    ) : para.numbered ? (
                      <Label
                        text={`${numberCounter}.`}
                        width={18}
                        fontSize={scaledFont}
                        bold={true}
                        color={theme.accentColor}
                      />
                    ) : null}

                    <Panel direction="column" width={textColWidth} minWidth={textColWidth} padding={0} spacing={2}>
                      <Label
                        text={displayText}
                        fontSize={scaledFont}
                        bold={para.bold}
                        italic={para.italic}
                        color={para.strikethrough ? "#888888" : para.color}
                        horizontalAlign={hAlign}
                      />
                      {para.underline ? (
                        <Panel height={1} background={para.color} padding={0} />
                      ) : null}
                      {para.strikethrough ? (
                        <Panel height={1} background="#999999" padding={0} />
                      ) : null}
                    </Panel>
                  </Panel>
                );
              })}
            </Panel>
          </Panel>
        </ScrollViewer>

        {/* Docked Inline Editor Strip */}
        {selectedPara ? (
          <Panel
            direction="row"
            height={34}
            background={theme.ribbonBg}
            borderColor={theme.ribbonBorder}
            border={{ left: 0, top: 1, right: 0, bottom: 0 }}
            padding={{ left: 12, top: 0, right: 12, bottom: 0 }}
            spacing={8}
            alignItems="center"
          >
            <Label
              text="Edit selected:"
              fontSize={10.5}
              bold={true}
              color={theme.accentColor}
              verticalAlign="center"
            />
            <TextInput
              flexGrow={1}
              flexBasis={0}
              height={26}
              text={selectedPara.text}
              fontSize={10.5}
              background={theme.controlBg}
              borderColor={theme.controlBorder}
              focusBorderColor={theme.accentColor}
              color={theme.ribbonText}
              cornerRadius={2}
              onTextChanged={(val) => onUpdateParagraphText(selectedPara.id, val)}
            />
          </Panel>
        ) : null}
      </Panel>
    </Panel>
  );
}
