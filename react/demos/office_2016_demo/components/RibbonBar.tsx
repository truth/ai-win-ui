import { createElement } from "../../../runtime/index.ts";
import { Panel, Label, Icon, Divider } from "../../../runtime/index.ts";
import { OfficeTheme, QUICK_STYLES, QuickStyleId } from "../theme.ts";
import {
  DocAlign,
  DocParagraph,
  MarginPresetId,
  RIBBON_TABS,
  RibbonTabId,
} from "../data/documentData.ts";

export interface RibbonBarProps {
  theme: OfficeTheme;
  activeTab: RibbonTabId;
  collapsed: boolean;
  selectedParagraph: DocParagraph;
  hasClipboard: boolean;
  showRuler: boolean;
  showNavPane: boolean;
  showParagraphMarks: boolean;
  marginPreset: MarginPresetId;
  highlightKeyword: string;
  onOpenFileBackstage: () => void;
  onSelectTab: (tab: RibbonTabId) => void;
  onCopyParagraph: () => void;
  onCutParagraph: () => void;
  onPasteParagraph: () => void;
  onFormatPainterReset: () => void;
  onCycleFontFamily: () => void;
  onCycleFontSize: () => void;
  onStepFontSize: (delta: number) => void;
  onToggleBold: () => void;
  onToggleItalic: () => void;
  onToggleUnderline: () => void;
  onToggleStrikethrough: () => void;
  onCycleFontColor: () => void;
  onToggleTextHighlight: () => void;
  onSetAlign: (align: DocAlign) => void;
  onToggleBullet: () => void;
  onToggleNumbered: () => void;
  onCycleLineSpacing: () => void;
  onToggleParagraphMarks: () => void;
  onApplyQuickStyle: (styleId: QuickStyleId) => void;
  onToggleFindPane: () => void;
  onReplaceAction: () => void;
  onSelectFirstAction: () => void;
  onInsertCallout: () => void;
  onInsertTableBlock: () => void;
  onCycleTheme: () => void;
  onSetMargins: (preset: MarginPresetId) => void;
  onToggleRuler: () => void;
  onToggleNavPane: () => void;
  onZoomReset: () => void;
  onStatusHint: (msg: string) => void;
}

interface RibbonSmallBtnProps {
  theme: OfficeTheme;
  label?: string;
  icon?: string;
  active?: boolean;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  strikethrough?: boolean;
  swatchColor?: string;
  textColor?: string;
  width: number;
  justify?: "start" | "center";
  onClick?: () => void;
}

function RibbonSmallBtn({
  theme,
  label,
  icon,
  active,
  bold,
  italic,
  underline,
  strikethrough,
  swatchColor,
  textColor,
  width,
  justify = "center",
  onClick,
}: RibbonSmallBtnProps) {
  const fg = textColor || theme.ribbonText;
  return (
    <Panel
      direction="row"
      height={24}
      width={width}
      minWidth={width}
      padding={{ left: justify === "start" ? 6 : 4, top: 0, right: 4, bottom: 0 }}
      spacing={5}
      cornerRadius={2}
      background={active ? theme.buttonActiveBg : "transparent"}
      borderColor={active ? theme.buttonActiveBorder : "transparent"}
      border={{ left: 1, top: 1, right: 1, bottom: 1 }}
      alignItems="center"
      justifyContent={justify}
      onClick={onClick}
    >
      {icon ? <Icon name={icon} size={12} color={fg} strokeWidth={1.7} /> : null}
      {label && (underline || strikethrough || swatchColor) ? (
        <Panel direction="column" width={14} height={18} padding={0} spacing={0} alignItems="center" justifyContent="center">
          <Label
            text={label}
            fontSize={11}
            bold={bold}
            italic={italic}
            color={fg}
            verticalAlign="center"
            horizontalAlign="center"
          />
          {underline ? <Panel width={10} height={1} background={fg} padding={0} /> : null}
          {strikethrough ? <Panel width={12} height={1} background={fg} padding={0} /> : null}
          {swatchColor ? <Panel width={14} height={3} background={swatchColor} padding={0} /> : null}
        </Panel>
      ) : label ? (
        <Label
          text={label}
          fontSize={11}
          bold={bold}
          italic={italic}
          color={fg}
          verticalAlign="center"
        />
      ) : null}
    </Panel>
  );
}

interface RibbonLargeBtnProps {
  theme: OfficeTheme;
  icon: string;
  label: string;
  width?: number;
  active?: boolean;
  onClick?: () => void;
}

function RibbonLargeBtn({ theme, icon, label, width = 50, active, onClick }: RibbonLargeBtnProps) {
  return (
    <Panel
      direction="column"
      width={width}
      minWidth={width}
      height={68}
      padding={{ left: 2, top: 6, right: 2, bottom: 4 }}
      spacing={4}
      cornerRadius={2}
      background={active ? theme.buttonActiveBg : "transparent"}
      borderColor={active ? theme.buttonActiveBorder : "transparent"}
      border={{ left: 1, top: 1, right: 1, bottom: 1 }}
      alignItems="center"
      justifyContent="center"
      onClick={onClick}
    >
      <Icon name={icon} size={20} color={theme.accentColor} strokeWidth={1.7} />
      <Label
        text={label}
        fontSize={10}
        color={theme.ribbonText}
        horizontalAlign="center"
        verticalAlign="center"
      />
    </Panel>
  );
}

function RibbonGroup({
  theme,
  title,
  width,
  showLauncher = false,
  onLauncherClick,
  children,
}: {
  theme: OfficeTheme;
  title: string;
  width: number;
  showLauncher?: boolean;
  onLauncherClick?: () => void;
  children?: any;
}) {
  return (
    <Panel
      direction="row"
      width={width}
      minWidth={width}
      flexShrink={0}
      height={92}
      padding={0}
      spacing={0}
      alignItems="stretch"
    >
      <Panel
        direction="column"
        width={width - 1}
        minWidth={width - 1}
        padding={{ left: 6, top: 4, right: 6, bottom: 2 }}
        spacing={2}
        alignItems="stretch"
        justifyContent="space-between"
      >
        <Panel direction="row" flexGrow={1} flexBasis={0} padding={0} spacing={4} alignItems="center">
          {children}
        </Panel>
        <Panel
          direction="row"
          height={15}
          padding={0}
          spacing={0}
          alignItems="center"
          justifyContent="space-between"
        >
          <Panel width={12} height={14} padding={0} />
          <Panel flexGrow={1} flexBasis={0} height={14} padding={0} alignItems="center" justifyContent="center">
            <Label
              text={title}
              fontSize={10}
              color={theme.ribbonGroupLabel}
              horizontalAlign="center"
              verticalAlign="center"
            />
          </Panel>
          {showLauncher ? (
            <Panel
              width={12}
              height={14}
              padding={0}
              alignItems="center"
              justifyContent="center"
              onClick={onLauncherClick}
            >
              <Icon name="arrow-up-right" size={8} color={theme.ribbonGroupLabel} strokeWidth={1.6} />
            </Panel>
          ) : (
            <Panel width={12} height={14} padding={0} />
          )}
        </Panel>
      </Panel>
      <Divider
        vertical={true}
        height={76}
        thickness={1}
        color={theme.ribbonDivider}
        margin={{ left: 0, top: 8, right: 0, bottom: 8 }}
      />
    </Panel>
  );
}

export function RibbonBar(props: RibbonBarProps) {
  const { theme, activeTab, collapsed, selectedParagraph } = props;

  return (
    <Panel direction="column" padding={0} spacing={0} alignItems="stretch">
      {/* Tab Strip */}
      <Panel
        direction="row"
        height={28}
        background={theme.tabBarBg}
        padding={{ left: 0, top: 0, right: 8, bottom: 0 }}
        spacing={6}
        alignItems="end"
        justifyContent="space-between"
      >
        <Panel
          direction="row"
          width={488}
          minWidth={488}
          flexShrink={0}
          height={28}
          padding={0}
          spacing={1}
          alignItems="end"
        >
          {/* File Tab (Flush-left Word Blue Backstage trigger) */}
          <Panel
            direction="row"
            width={56}
            minWidth={56}
            height={27}
            padding={0}
            background={theme.fileTabBg}
            alignItems="center"
            justifyContent="center"
            onClick={props.onOpenFileBackstage}
          >
            <Label
              text="File"
              fontSize={12}
              color={theme.fileTabText}
              verticalAlign="center"
              horizontalAlign="center"
            />
          </Panel>

          {RIBBON_TABS.map((tab) => {
            const isActive = !collapsed && tab.id === activeTab;
            return (
              <Panel
                key={tab.id}
                direction="row"
                width={tab.width}
                minWidth={tab.width}
                height={isActive ? 28 : 26}
                padding={0}
                background={isActive ? theme.ribbonBg : "transparent"}
                borderColor={isActive ? theme.ribbonBorder : "transparent"}
                border={{ left: isActive ? 1 : 0, top: isActive ? 1 : 0, right: isActive ? 1 : 0, bottom: 0 }}
                alignItems="center"
                justifyContent="center"
                onClick={() => props.onSelectTab(tab.id)}
              >
                <Label
                  text={tab.label}
                  fontSize={11.5}
                  color={isActive ? theme.tabActiveText : theme.tabText}
                  verticalAlign="center"
                  horizontalAlign="center"
                />
              </Panel>
            );
          })}
        </Panel>

        {/* Right: Tell Me + Share */}
        <Panel
          direction="row"
          width={272}
          minWidth={272}
          flexShrink={0}
          height={26}
          padding={0}
          spacing={8}
          alignItems="center"
          justifyContent="end"
        >
          <Panel
            direction="row"
            width={198}
            minWidth={198}
            height={22}
            padding={{ left: 4, top: 0, right: 4, bottom: 0 }}
            spacing={5}
            alignItems="center"
            onClick={props.onToggleFindPane}
          >
            <Icon name="lightbulb" size={13} color={theme.tabText} strokeWidth={1.7} />
            <Label
              text="Tell me what you want to do..."
              fontSize={11}
              italic={true}
              color={theme.titleBarMuted}
              verticalAlign="center"
            />
          </Panel>

          <Panel
            direction="row"
            width={62}
            minWidth={62}
            height={22}
            padding={{ left: 6, top: 0, right: 6, bottom: 0 }}
            spacing={4}
            cornerRadius={2}
            background={theme.titleBarHover}
            alignItems="center"
            justifyContent="center"
            onClick={() => props.onStatusHint("Share link copied for Document1.docx")}
          >
            <Icon name="share" size={11} color={theme.tabText} strokeWidth={1.7} />
            <Label text="Share" fontSize={10.5} color={theme.tabText} verticalAlign="center" />
          </Panel>
        </Panel>
      </Panel>

      {/* Ribbon Content Surface (no top border so active tab merges seamlessly) */}
      {!collapsed ? (
        <Panel
          direction="row"
          height={94}
          background={theme.ribbonBg}
          borderColor={theme.ribbonBorder}
          border={{ left: 0, top: 0, right: 0, bottom: 1 }}
          padding={{ left: 4, top: 0, right: 6, bottom: 0 }}
          spacing={0}
          alignItems="stretch"
        >
          {activeTab === "home" ? (
            <Panel direction="row" flexGrow={1} flexBasis={0} padding={0} spacing={0} alignItems="stretch">
              {/* Clipboard */}
              <RibbonGroup
                theme={theme}
                title="Clipboard"
                width={126}
                showLauncher={true}
                onLauncherClick={() => props.onStatusHint("Clipboard history ready")}
              >
                <RibbonLargeBtn
                  theme={theme}
                  icon="clipboard"
                  label={props.hasClipboard ? "Paste*" : "Paste"}
                  width={44}
                  active={props.hasClipboard}
                  onClick={props.onPasteParagraph}
                />
                <Panel direction="column" width={64} padding={0} spacing={1} justifyContent="center">
                  <RibbonSmallBtn
                    theme={theme}
                    icon="scissors"
                    label="Cut"
                    width={64}
                    justify="start"
                    onClick={props.onCutParagraph}
                  />
                  <RibbonSmallBtn
                    theme={theme}
                    icon="copy"
                    label="Copy"
                    width={64}
                    justify="start"
                    onClick={props.onCopyParagraph}
                  />
                  <RibbonSmallBtn
                    theme={theme}
                    icon="paintbrush"
                    label="Painter"
                    width={64}
                    justify="start"
                    onClick={props.onFormatPainterReset}
                  />
                </Panel>
              </RibbonGroup>

              {/* Font */}
              <RibbonGroup
                theme={theme}
                title="Font"
                width={216}
                showLauncher={true}
                onLauncherClick={() => props.onStatusHint("Font dialog opened")}
              >
                <Panel direction="column" width={202} padding={0} spacing={4} justifyContent="center">
                  <Panel direction="row" width={202} padding={0} spacing={3} alignItems="center">
                    <Panel
                      direction="row"
                      width={102}
                      minWidth={102}
                      height={24}
                      padding={{ left: 7, top: 0, right: 5, bottom: 0 }}
                      background={theme.controlBg}
                      borderColor={theme.controlBorder}
                      border={{ left: 1, top: 1, right: 1, bottom: 1 }}
                      alignItems="center"
                      justifyContent="space-between"
                      onClick={props.onCycleFontFamily}
                    >
                      <Label
                        text={selectedParagraph.fontFamily}
                        fontSize={11}
                        color={theme.ribbonText}
                        verticalAlign="center"
                      />
                      <Icon name="chevron-down" size={9} color={theme.ribbonGroupLabel} strokeWidth={1.7} />
                    </Panel>

                    <Panel
                      direction="row"
                      width={40}
                      minWidth={40}
                      height={24}
                      padding={{ left: 6, top: 0, right: 4, bottom: 0 }}
                      background={theme.controlBg}
                      borderColor={theme.controlBorder}
                      border={{ left: 1, top: 1, right: 1, bottom: 1 }}
                      alignItems="center"
                      justifyContent="space-between"
                      onClick={props.onCycleFontSize}
                    >
                      <Label
                        text={`${selectedParagraph.fontSize}`}
                        fontSize={11}
                        color={theme.ribbonText}
                        verticalAlign="center"
                      />
                      <Icon name="chevron-down" size={9} color={theme.ribbonGroupLabel} strokeWidth={1.7} />
                    </Panel>

                    <RibbonSmallBtn
                      theme={theme}
                      label="A^"
                      width={26}
                      onClick={() => props.onStepFontSize(1)}
                    />
                    <RibbonSmallBtn
                      theme={theme}
                      label="Av"
                      width={26}
                      onClick={() => props.onStepFontSize(-1)}
                    />
                  </Panel>

                  <Panel direction="row" width={202} padding={0} spacing={2} alignItems="center">
                    <RibbonSmallBtn
                      theme={theme}
                      label="B"
                      bold={true}
                      width={24}
                      active={selectedParagraph.bold}
                      onClick={props.onToggleBold}
                    />
                    <RibbonSmallBtn
                      theme={theme}
                      label="I"
                      italic={true}
                      width={24}
                      active={selectedParagraph.italic}
                      onClick={props.onToggleItalic}
                    />
                    <RibbonSmallBtn
                      theme={theme}
                      label="U"
                      underline={true}
                      width={24}
                      active={selectedParagraph.underline}
                      onClick={props.onToggleUnderline}
                    />
                    <RibbonSmallBtn
                      theme={theme}
                      label="ab"
                      strikethrough={true}
                      width={26}
                      active={Boolean(selectedParagraph.strikethrough)}
                      onClick={props.onToggleStrikethrough}
                    />
                    <Divider
                      vertical={true}
                      height={18}
                      thickness={1}
                      color={theme.ribbonDivider}
                      margin={{ left: 2, top: 0, right: 2, bottom: 0 }}
                    />
                    <RibbonSmallBtn
                      theme={theme}
                      label="A"
                      bold={true}
                      swatchColor={selectedParagraph.color}
                      width={28}
                      onClick={props.onCycleFontColor}
                    />
                    <RibbonSmallBtn
                      theme={theme}
                      label="ab"
                      swatchColor="#F7D856"
                      width={28}
                      active={Boolean(selectedParagraph.highlight)}
                      onClick={props.onToggleTextHighlight}
                    />
                  </Panel>
                </Panel>
              </RibbonGroup>

              {/* Paragraph */}
              <RibbonGroup
                theme={theme}
                title="Paragraph"
                width={168}
                showLauncher={true}
                onLauncherClick={() => props.onStatusHint("Paragraph indentation settings")}
              >
                <Panel direction="column" width={154} padding={0} spacing={4} justifyContent="center">
                  <Panel direction="row" width={154} padding={0} spacing={3} alignItems="center">
                    <RibbonSmallBtn
                      theme={theme}
                      icon="list-bullet"
                      width={28}
                      active={selectedParagraph.bulleted}
                      onClick={props.onToggleBullet}
                    />
                    <RibbonSmallBtn
                      theme={theme}
                      icon="list-ordered"
                      width={28}
                      active={Boolean(selectedParagraph.numbered)}
                      onClick={props.onToggleNumbered}
                    />
                    <RibbonSmallBtn
                      theme={theme}
                      icon="line-spacing"
                      label={`${selectedParagraph.lineSpacing}`}
                      width={56}
                      onClick={props.onCycleLineSpacing}
                    />
                    <RibbonSmallBtn
                      theme={theme}
                      label="¶"
                      width={26}
                      active={props.showParagraphMarks}
                      onClick={props.onToggleParagraphMarks}
                    />
                  </Panel>

                  <Panel direction="row" width={154} padding={0} spacing={3} alignItems="center">
                    <RibbonSmallBtn
                      theme={theme}
                      icon="align-left"
                      width={28}
                      active={selectedParagraph.align === "left"}
                      onClick={() => props.onSetAlign("left")}
                    />
                    <RibbonSmallBtn
                      theme={theme}
                      icon="align-center"
                      width={28}
                      active={selectedParagraph.align === "center"}
                      onClick={() => props.onSetAlign("center")}
                    />
                    <RibbonSmallBtn
                      theme={theme}
                      icon="align-right"
                      width={28}
                      active={selectedParagraph.align === "right"}
                      onClick={() => props.onSetAlign("right")}
                    />
                    <RibbonSmallBtn
                      theme={theme}
                      icon="align-justify"
                      width={28}
                      active={selectedParagraph.align === "justify"}
                      onClick={() => props.onSetAlign("justify")}
                    />
                    <RibbonSmallBtn
                      theme={theme}
                      icon="sliders"
                      width={26}
                      onClick={() => props.onStatusHint("Paragraph borders & shading")}
                    />
                  </Panel>
                </Panel>
              </RibbonGroup>

              {/* Styles Gallery */}
              <RibbonGroup
                theme={theme}
                title="Styles"
                width={386}
                showLauncher={true}
                onLauncherClick={() => props.onStatusHint("Opened Quick Styles gallery")}
              >
                <Panel
                  direction="row"
                  width={372}
                  minWidth={372}
                  height={62}
                  padding={{ left: 3, top: 2, right: 0, bottom: 2 }}
                  spacing={3}
                  background={theme.galleryBg}
                  borderColor={theme.controlBorder}
                  border={{ left: 1, top: 1, right: 1, bottom: 1 }}
                  alignItems="center"
                >
                  {QUICK_STYLES.map((st) => {
                    const isSelected = selectedParagraph.styleId === st.id;
                    return (
                      <Panel
                        key={st.id}
                        direction="column"
                        width={67}
                        minWidth={67}
                        height={54}
                        padding={{ left: 2, top: 4, right: 2, bottom: 3 }}
                        spacing={2}
                        background={theme.controlBg}
                        borderColor={isSelected ? theme.accentColor : "transparent"}
                        border={{
                          left: isSelected ? 2 : 1,
                          top: isSelected ? 2 : 1,
                          right: isSelected ? 2 : 1,
                          bottom: isSelected ? 2 : 1,
                        }}
                        alignItems="center"
                        justifyContent="space-between"
                        onClick={() => props.onApplyQuickStyle(st.id)}
                      >
                        <Label
                          text={st.previewText}
                          fontSize={st.id === "title" ? 13 : st.id === "heading1" ? 12 : 11}
                          color={st.color}
                          horizontalAlign="center"
                          verticalAlign="center"
                        />
                        <Label
                          text={st.label}
                          fontSize={9}
                          color={theme.ribbonGroupLabel}
                          horizontalAlign="center"
                          verticalAlign="center"
                        />
                      </Panel>
                    );
                  })}

                  {/* Mini Styles Gallery Scroll Strip */}
                  <Panel
                    direction="column"
                    width={16}
                    minWidth={16}
                    height={56}
                    padding={0}
                    spacing={0}
                    borderColor={theme.controlBorder}
                    border={{ left: 1, top: 0, right: 0, bottom: 0 }}
                    alignItems="center"
                    justifyContent="space-between"
                  >
                    <Panel width={15} height={18} padding={0} alignItems="center" justifyContent="center">
                      <Icon name="chevron-up" size={8} color={theme.ribbonGroupLabel} />
                    </Panel>
                    <Panel width={15} height={18} padding={0} alignItems="center" justifyContent="center">
                      <Icon name="chevron-down" size={8} color={theme.ribbonGroupLabel} />
                    </Panel>
                    <Panel width={15} height={18} padding={0} alignItems="center" justifyContent="center">
                      <Icon name="more-horizontal" size={8} color={theme.ribbonGroupLabel} />
                    </Panel>
                  </Panel>
                </Panel>
              </RibbonGroup>

              {/* Editing */}
              <RibbonGroup theme={theme} title="Editing" width={86}>
                <Panel direction="column" width={72} padding={0} spacing={1} justifyContent="center">
                  <RibbonSmallBtn
                    theme={theme}
                    icon="search"
                    label="Find"
                    width={72}
                    justify="start"
                    active={props.showNavPane || Boolean(props.highlightKeyword)}
                    onClick={props.onToggleFindPane}
                  />
                  <RibbonSmallBtn
                    theme={theme}
                    icon="replace"
                    label="Replace"
                    width={72}
                    justify="start"
                    onClick={props.onReplaceAction}
                  />
                  <RibbonSmallBtn
                    theme={theme}
                    icon="check"
                    label="Select"
                    width={72}
                    justify="start"
                    onClick={props.onSelectFirstAction}
                  />
                </Panel>
              </RibbonGroup>
            </Panel>
          ) : null}

          {activeTab === "insert" ? (
            <Panel direction="row" flexGrow={1} flexBasis={0} padding={0} spacing={0} alignItems="stretch">
              <RibbonGroup theme={theme} title="Tables & Blocks" width={132}>
                <RibbonLargeBtn
                  theme={theme}
                  icon="table"
                  label="Table"
                  width={54}
                  onClick={props.onInsertTableBlock}
                />
                <RibbonLargeBtn
                  theme={theme}
                  icon="message-square"
                  label="Callout"
                  width={54}
                  onClick={props.onInsertCallout}
                />
              </RibbonGroup>
              <RibbonGroup theme={theme} title="Illustrations" width={196}>
                <RibbonLargeBtn theme={theme} icon="image" label="Pictures" width={58} />
                <RibbonLargeBtn theme={theme} icon="square" label="Shapes" width={56} />
                <RibbonLargeBtn theme={theme} icon="activity" label="SmartArt" width={58} />
              </RibbonGroup>
              <RibbonGroup theme={theme} title="Header & Footer" width={140}>
                <RibbonLargeBtn theme={theme} icon="file-text" label="Header" width={56} />
                <RibbonLargeBtn theme={theme} icon="book" label="Text Box" width={60} />
              </RibbonGroup>
            </Panel>
          ) : null}

          {activeTab === "design" ? (
            <Panel direction="row" flexGrow={1} flexBasis={0} padding={0} spacing={0} alignItems="stretch">
              <RibbonGroup theme={theme} title="Document Formatting" width={204}>
                <RibbonLargeBtn
                  theme={theme}
                  icon="palette"
                  label="Themes"
                  width={58}
                  onClick={props.onCycleTheme}
                />
                <RibbonLargeBtn
                  theme={theme}
                  icon="file-text"
                  label="Title"
                  width={56}
                  onClick={() => props.onApplyQuickStyle("title")}
                />
                <RibbonLargeBtn
                  theme={theme}
                  icon="book"
                  label="Heading 1"
                  width={64}
                  onClick={() => props.onApplyQuickStyle("heading1")}
                />
              </RibbonGroup>
              <RibbonGroup theme={theme} title="Page Background" width={150}>
                <RibbonLargeBtn theme={theme} icon="grid" label="Watermark" width={64} />
                <RibbonLargeBtn theme={theme} icon="star" label="Page Color" width={64} />
              </RibbonGroup>
            </Panel>
          ) : null}

          {activeTab === "layout" ? (
            <Panel direction="row" flexGrow={1} flexBasis={0} padding={0} spacing={0} alignItems="stretch">
              <RibbonGroup theme={theme} title="Page Setup" width={194}>
                <RibbonLargeBtn
                  theme={theme}
                  icon="square"
                  label="Normal"
                  width={56}
                  active={props.marginPreset === "normal"}
                  onClick={() => props.onSetMargins("normal")}
                />
                <RibbonLargeBtn
                  theme={theme}
                  icon="square"
                  label="Narrow"
                  width={56}
                  active={props.marginPreset === "narrow"}
                  onClick={() => props.onSetMargins("narrow")}
                />
                <RibbonLargeBtn
                  theme={theme}
                  icon="square"
                  label="Wide"
                  width={56}
                  active={props.marginPreset === "wide"}
                  onClick={() => props.onSetMargins("wide")}
                />
              </RibbonGroup>
              <RibbonGroup theme={theme} title="Paragraph Spacing" width={92}>
                <RibbonLargeBtn
                  theme={theme}
                  icon="line-spacing"
                  label="Spacing"
                  width={64}
                  onClick={props.onCycleLineSpacing}
                />
              </RibbonGroup>
            </Panel>
          ) : null}

          {activeTab === "references" ? (
            <Panel direction="row" flexGrow={1} flexBasis={0} padding={0} spacing={0} alignItems="stretch">
              <RibbonGroup theme={theme} title="Table of Contents" width={154}>
                <RibbonLargeBtn
                  theme={theme}
                  icon="sidebar"
                  label="Contents"
                  width={62}
                  active={props.showNavPane}
                  onClick={props.onToggleNavPane}
                />
                <RibbonLargeBtn theme={theme} icon="plus" label="Add Text" width={62} />
              </RibbonGroup>
              <RibbonGroup theme={theme} title="Footnotes & Citations" width={154}>
                <RibbonLargeBtn theme={theme} icon="file-text" label="Footnote" width={62} />
                <RibbonLargeBtn theme={theme} icon="book-open" label="Citation" width={62} />
              </RibbonGroup>
            </Panel>
          ) : null}

          {activeTab === "review" ? (
            <Panel direction="row" flexGrow={1} flexBasis={0} padding={0} spacing={0} alignItems="stretch">
              <RibbonGroup theme={theme} title="Proofing" width={154}>
                <RibbonLargeBtn
                  theme={theme}
                  icon="check-circle"
                  label="Spelling"
                  width={62}
                  onClick={() => props.onStatusHint("Spelling & grammar check complete: No issues found")}
                />
                <RibbonLargeBtn
                  theme={theme}
                  icon="file-text"
                  label="Word Count"
                  width={66}
                  onClick={() => props.onStatusHint("Word count inspected in Status Bar")}
                />
              </RibbonGroup>
              <RibbonGroup theme={theme} title="Tracking" width={140}>
                <RibbonLargeBtn theme={theme} icon="message-square" label="Comment" width={60} onClick={props.onInsertCallout} />
                <RibbonLargeBtn theme={theme} icon="sidebar" label="Nav Pane" width={60} active={props.showNavPane} onClick={props.onToggleNavPane} />
              </RibbonGroup>
            </Panel>
          ) : null}

          {activeTab === "view" ? (
            <Panel direction="row" flexGrow={1} flexBasis={0} padding={0} spacing={0} alignItems="stretch">
              <RibbonGroup theme={theme} title="Show" width={156}>
                <RibbonLargeBtn
                  theme={theme}
                  icon="grid"
                  label="Ruler"
                  width={62}
                  active={props.showRuler}
                  onClick={props.onToggleRuler}
                />
                <RibbonLargeBtn
                  theme={theme}
                  icon="sidebar"
                  label="Nav Pane"
                  width={68}
                  active={props.showNavPane}
                  onClick={props.onToggleNavPane}
                />
              </RibbonGroup>
              <RibbonGroup theme={theme} title="Zoom" width={92}>
                <RibbonLargeBtn
                  theme={theme}
                  icon="search"
                  label="100%"
                  width={64}
                  onClick={props.onZoomReset}
                />
              </RibbonGroup>
            </Panel>
          ) : null}
        </Panel>
      ) : null}
    </Panel>
  );
}
