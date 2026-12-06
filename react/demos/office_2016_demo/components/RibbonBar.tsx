import { createElement } from "../../../runtime/index.ts";
import { Panel, Label, Icon, Divider } from "../../../runtime/index.ts";
import { OfficeTheme, QUICK_STYLES, QuickStyleId } from "../theme.ts";
import {
  DocAlign,
  DocParagraph,
  FONT_COLORS,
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
  marginPreset: MarginPresetId;
  highlightKeyword: string;
  onOpenFileBackstage: () => void;
  onSelectTab: (tab: RibbonTabId) => void;
  onCopyParagraph: () => void;
  onCutParagraph: () => void;
  onPasteParagraph: () => void;
  onCycleFontFamily: () => void;
  onCycleFontSize: () => void;
  onToggleBold: () => void;
  onToggleItalic: () => void;
  onToggleUnderline: () => void;
  onCycleFontColor: () => void;
  onSetAlign: (align: DocAlign) => void;
  onToggleBullet: () => void;
  onCycleLineSpacing: () => void;
  onApplyQuickStyle: (styleId: QuickStyleId) => void;
  onToggleFindHighlight: () => void;
  onInsertCallout: () => void;
  onInsertTableBlock: () => void;
  onCycleTheme: () => void;
  onSetMargins: (preset: MarginPresetId) => void;
  onToggleRuler: () => void;
  onZoomReset: () => void;
}

interface RibbonSmallBtnProps {
  theme: OfficeTheme;
  label?: string;
  icon?: string;
  active?: boolean;
  bold?: boolean;
  italic?: boolean;
  underline?: boolean;
  textColor?: string;
  width: number;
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
  textColor,
  width,
  onClick,
}: RibbonSmallBtnProps) {
  const fg = textColor || theme.ribbonText;
  return (
    <Panel
      direction="row"
      height={24}
      width={width}
      minWidth={width}
      padding={{ left: 4, top: 0, right: 4, bottom: 0 }}
      spacing={4}
      cornerRadius={2}
      background={active ? theme.buttonActiveBg : "transparent"}
      borderColor={active ? theme.buttonActiveBorder : "transparent"}
      border={{ left: 1, top: 1, right: 1, bottom: 1 }}
      alignItems="center"
      justifyContent="center"
      onClick={onClick}
    >
      {icon ? <Icon name={icon} size={11} color={fg} /> : null}
      {label && underline ? (
        <Panel direction="column" width={12} padding={0} spacing={0} alignItems="center">
          <Label text={label} fontSize={11} bold={bold} italic={italic} color={fg} />
          <Panel width={9} height={1} background={fg} padding={0} />
        </Panel>
      ) : label ? (
        <Label text={label} fontSize={11} bold={bold} italic={italic} color={fg} />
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

function RibbonLargeBtn({ theme, icon, label, width = 54, active, onClick }: RibbonLargeBtnProps) {
  return (
    <Panel
      direction="column"
      width={width}
      minWidth={width}
      height={68}
      padding={{ left: 3, top: 6, right: 3, bottom: 4 }}
      spacing={4}
      cornerRadius={2}
      background={active ? theme.buttonActiveBg : "transparent"}
      borderColor={active ? theme.buttonActiveBorder : "transparent"}
      border={{ left: 1, top: 1, right: 1, bottom: 1 }}
      alignItems="center"
      justifyContent="center"
      onClick={onClick}
    >
      <Icon name={icon} size={20} color={theme.accentColor} />
      <Label
        text={label}
        fontSize={10}
        color={theme.ribbonText}
        horizontalAlign="center"
      />
    </Panel>
  );
}

function RibbonGroup({
  theme,
  title,
  width,
  children,
}: {
  theme: OfficeTheme;
  title: string;
  width: number;
  children?: any;
}) {
  return (
    <Panel direction="row" width={width} minWidth={width} height={92} padding={0} spacing={0} alignItems="stretch">
      <Panel
        direction="column"
        width={width - 1}
        padding={{ left: 6, top: 4, right: 6, bottom: 2 }}
        spacing={2}
        alignItems="stretch"
        justifyContent="space-between"
      >
        <Panel direction="row" flexGrow={1} flexBasis={0} padding={0} spacing={4} alignItems="center">
          {children}
        </Panel>
        <Panel direction="row" height={15} padding={0} alignItems="center" justifyContent="center">
          <Label text={title} fontSize={10} color={theme.ribbonGroupLabel} horizontalAlign="center" />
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
        padding={{ left: 4, top: 0, right: 12, bottom: 0 }}
        spacing={8}
        alignItems="end"
        justifyContent="space-between"
      >
        <Panel
          direction="row"
          width={408}
          minWidth={408}
          flexShrink={0}
          height={26}
          padding={0}
          spacing={2}
          alignItems="end"
        >
          {/* File Tab */}
          <Panel
            direction="row"
            width={56}
            minWidth={56}
            height={26}
            padding={0}
            background={theme.fileTabBg}
            alignItems="center"
            justifyContent="center"
            onClick={props.onOpenFileBackstage}
          >
            <Label text="File" fontSize={12} color={theme.fileTabText} />
          </Panel>

          {RIBBON_TABS.map((tab) => {
            const isActive = !collapsed && tab.id === activeTab;
            return (
              <Panel
                key={tab.id}
                direction="row"
                width={66}
                minWidth={66}
                height={26}
                padding={0}
                background={isActive ? theme.tabActiveBg : "transparent"}
                borderColor={isActive ? theme.ribbonBorder : "transparent"}
                border={{ left: 1, top: 1, right: 1, bottom: 0 }}
                alignItems="center"
                justifyContent="center"
                onClick={() => props.onSelectTab(tab.id)}
              >
                <Label
                  text={tab.label}
                  fontSize={12}
                  color={isActive ? theme.tabActiveText : theme.tabText}
                />
              </Panel>
            );
          })}
        </Panel>

        <Panel
          direction="row"
          width={210}
          minWidth={210}
          flexShrink={0}
          height={24}
          padding={0}
          spacing={6}
          alignItems="center"
          justifyContent="end"
        >
          <Icon name="help-circle" size={12} color={theme.tabText} />
          <Label
            text="Tell me what you want to do..."
            fontSize={11}
            italic={true}
            color={theme.titleBarMuted}
          />
        </Panel>
      </Panel>

      {/* Ribbon Content Surface */}
      {!collapsed ? (
        <Panel
          direction="row"
          height={94}
          background={theme.ribbonBg}
          borderColor={theme.ribbonBorder}
          border={{ left: 0, top: 1, right: 0, bottom: 1 }}
          padding={{ left: 4, top: 0, right: 8, bottom: 0 }}
          spacing={0}
          alignItems="stretch"
        >
          {activeTab === "home" ? (
            <Panel direction="row" flexGrow={1} flexBasis={0} padding={0} spacing={0} alignItems="stretch">
              {/* Clipboard */}
              <RibbonGroup theme={theme} title="Clipboard" width={132}>
                <RibbonLargeBtn
                  theme={theme}
                  icon="file-text"
                  label={props.hasClipboard ? "Paste*" : "Paste"}
                  width={48}
                  active={props.hasClipboard}
                  onClick={props.onPasteParagraph}
                />
                <Panel direction="column" width={66} padding={0} spacing={1} justifyContent="center">
                  <RibbonSmallBtn
                    theme={theme}
                    icon="sliders"
                    label="Cut"
                    width={64}
                    onClick={props.onCutParagraph}
                  />
                  <RibbonSmallBtn
                    theme={theme}
                    icon="file"
                    label="Copy"
                    width={64}
                    onClick={props.onCopyParagraph}
                  />
                  <RibbonSmallBtn
                    theme={theme}
                    icon="activity"
                    label="Reset"
                    width={64}
                    onClick={() => props.onApplyQuickStyle("normal")}
                  />
                </Panel>
              </RibbonGroup>

              {/* Font */}
              <RibbonGroup theme={theme} title="Font" width={190}>
                <Panel direction="column" width={174} padding={0} spacing={4} justifyContent="center">
                  <Panel direction="row" width={174} padding={0} spacing={4} alignItems="center">
                    <Panel
                      direction="row"
                      width={118}
                      minWidth={118}
                      height={24}
                      padding={{ left: 7, top: 0, right: 6, bottom: 0 }}
                      background={theme.controlBg}
                      borderColor={theme.controlBorder}
                      border={{ left: 1, top: 1, right: 1, bottom: 1 }}
                      alignItems="center"
                      justifyContent="space-between"
                      onClick={props.onCycleFontFamily}
                    >
                      <Label text={selectedParagraph.fontFamily} fontSize={11} color={theme.ribbonText} />
                      <Icon name="chevron-down" size={10} color={theme.ribbonGroupLabel} />
                    </Panel>
                    <Panel
                      direction="row"
                      width={48}
                      minWidth={48}
                      height={24}
                      padding={{ left: 7, top: 0, right: 5, bottom: 0 }}
                      background={theme.controlBg}
                      borderColor={theme.controlBorder}
                      border={{ left: 1, top: 1, right: 1, bottom: 1 }}
                      alignItems="center"
                      justifyContent="space-between"
                      onClick={props.onCycleFontSize}
                    >
                      <Label text={`${selectedParagraph.fontSize}`} fontSize={11} color={theme.ribbonText} />
                      <Icon name="chevron-down" size={10} color={theme.ribbonGroupLabel} />
                    </Panel>
                  </Panel>

                  <Panel direction="row" width={174} padding={0} spacing={2} alignItems="center">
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
                      textColor={selectedParagraph.color}
                      width={24}
                      onClick={props.onCycleFontColor}
                    />
                    <Label
                      text={
                        FONT_COLORS.find((c) => c.value === selectedParagraph.color)?.label ||
                        "Custom"
                      }
                      fontSize={10}
                      color={theme.ribbonGroupLabel}
                    />
                  </Panel>
                </Panel>
              </RibbonGroup>

              {/* Paragraph */}
              <RibbonGroup theme={theme} title="Paragraph" width={164}>
                <Panel direction="column" width={150} padding={0} spacing={4} justifyContent="center">
                  <Panel direction="row" width={150} padding={0} spacing={4} alignItems="center">
                    <RibbonSmallBtn
                      theme={theme}
                      icon="more-horizontal"
                      label="Bullets"
                      width={82}
                      active={selectedParagraph.bulleted}
                      onClick={props.onToggleBullet}
                    />
                    <RibbonSmallBtn
                      theme={theme}
                      label={`${selectedParagraph.lineSpacing}x`}
                      width={58}
                      onClick={props.onCycleLineSpacing}
                    />
                  </Panel>
                  <Panel direction="row" width={150} padding={0} spacing={3} alignItems="center">
                    <RibbonSmallBtn
                      theme={theme}
                      label="Left"
                      width={44}
                      active={selectedParagraph.align === "left"}
                      onClick={() => props.onSetAlign("left")}
                    />
                    <RibbonSmallBtn
                      theme={theme}
                      label="Center"
                      width={52}
                      active={selectedParagraph.align === "center"}
                      onClick={() => props.onSetAlign("center")}
                    />
                    <RibbonSmallBtn
                      theme={theme}
                      label="Right"
                      width={44}
                      active={selectedParagraph.align === "right"}
                      onClick={() => props.onSetAlign("right")}
                    />
                  </Panel>
                </Panel>
              </RibbonGroup>

              {/* Styles Gallery */}
              <RibbonGroup theme={theme} title="Styles" width={376}>
                <Panel direction="row" width={360} padding={0} spacing={4} alignItems="center">
                  {QUICK_STYLES.map((st) => {
                    const isSelected = selectedParagraph.styleId === st.id;
                    return (
                      <Panel
                        key={st.id}
                        direction="column"
                        width={68}
                        minWidth={68}
                        height={54}
                        padding={{ left: 3, top: 4, right: 3, bottom: 3 }}
                        spacing={2}
                        background={theme.controlBg}
                        borderColor={isSelected ? theme.accentColor : theme.controlBorder}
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
                        />
                        <Label
                          text={st.label}
                          fontSize={9}
                          color={theme.ribbonGroupLabel}
                          horizontalAlign="center"
                        />
                      </Panel>
                    );
                  })}
                </Panel>
              </RibbonGroup>

              {/* Editing */}
              <RibbonGroup theme={theme} title="Editing" width={72}>
                <RibbonLargeBtn
                  theme={theme}
                  icon="search"
                  label={props.highlightKeyword ? "Clear" : "Find"}
                  width={54}
                  active={Boolean(props.highlightKeyword)}
                  onClick={props.onToggleFindHighlight}
                />
              </RibbonGroup>
            </Panel>
          ) : null}

          {activeTab === "insert" ? (
            <Panel direction="row" flexGrow={1} flexBasis={0} padding={0} spacing={0} alignItems="stretch">
              <RibbonGroup theme={theme} title="Pages & Tables" width={132}>
                <RibbonLargeBtn
                  theme={theme}
                  icon="grid"
                  label="Table"
                  onClick={props.onInsertTableBlock}
                />
                <RibbonLargeBtn
                  theme={theme}
                  icon="message-square"
                  label="Callout"
                  onClick={props.onInsertCallout}
                />
              </RibbonGroup>
              <RibbonGroup theme={theme} title="Illustrations" width={196}>
                <RibbonLargeBtn theme={theme} icon="file" label="Pictures" width={58} />
                <RibbonLargeBtn theme={theme} icon="square" label="Shapes" width={56} />
                <RibbonLargeBtn theme={theme} icon="activity" label="SmartArt" width={58} />
              </RibbonGroup>
              <RibbonGroup theme={theme} title="Text" width={140}>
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
                  icon="sliders"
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
                  icon="more-horizontal"
                  label="Spacing"
                  width={64}
                  onClick={props.onCycleLineSpacing}
                />
              </RibbonGroup>
            </Panel>
          ) : null}

          {activeTab === "view" ? (
            <Panel direction="row" flexGrow={1} flexBasis={0} padding={0} spacing={0} alignItems="stretch">
              <RibbonGroup theme={theme} title="Show" width={88}>
                <RibbonLargeBtn
                  theme={theme}
                  icon="grid"
                  label="Ruler"
                  width={60}
                  active={props.showRuler}
                  onClick={props.onToggleRuler}
                />
              </RibbonGroup>
              <RibbonGroup theme={theme} title="Zoom" width={88}>
                <RibbonLargeBtn
                  theme={theme}
                  icon="search"
                  label="100%"
                  width={60}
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
