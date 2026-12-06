import { createElement, windowAction } from "../../../runtime/index.ts";
import { Panel, Label, Icon, Divider } from "../../../runtime/index.ts";
import { OfficeTheme } from "../theme.ts";

export interface TitleBarProps {
  theme: OfficeTheme;
  documentTitle: string;
  dirty: boolean;
  canUndo: boolean;
  canRedo: boolean;
  ribbonCollapsed: boolean;
  onSave: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onCycleTheme: () => void;
  onToggleRibbon: () => void;
}

export function TitleBar({
  theme,
  documentTitle,
  dirty,
  canUndo,
  canRedo,
  ribbonCollapsed,
  onSave,
  onUndo,
  onRedo,
  onCycleTheme,
  onToggleRibbon,
}: TitleBarProps) {
  return (
    <Panel
      direction="row"
      height={32}
      background={theme.titleBarBg}
      padding={{ left: 8, top: 0, right: 0, bottom: 0 }}
      spacing={6}
      alignItems="center"
      justifyContent="space-between"
      hitTest="caption"
    >
      {/* Left: QAT (Quick Access Toolbar) */}
      <Panel
        direction="row"
        width={194}
        minWidth={194}
        flexShrink={0}
        height={32}
        padding={0}
        spacing={3}
        alignItems="center"
        hitTest="client"
      >
        <Panel
          direction="row"
          width={24}
          minWidth={24}
          height={24}
          cornerRadius={2}
          background={theme.accentColor === theme.titleBarBg ? theme.titleBarHover : theme.accentColor}
          alignItems="center"
          justifyContent="center"
          padding={0}
          hitTest="client"
        >
          <Label text="W" fontSize={11} bold={true} color="#FFFFFF" />
        </Panel>

        <Panel
          direction="row"
          width={24}
          minWidth={24}
          height={24}
          cornerRadius={2}
          padding={0}
          alignItems="center"
          justifyContent="center"
          hitTest="client"
          onClick={onSave}
        >
          <Icon name="inbox" size={13} color={theme.titleBarText} />
        </Panel>

        <Panel
          direction="row"
          width={24}
          minWidth={24}
          height={24}
          cornerRadius={2}
          padding={0}
          alignItems="center"
          justifyContent="center"
          hitTest="client"
          onClick={canUndo ? onUndo : undefined}
        >
          <Icon
            name="chevron-left"
            size={13}
            color={canUndo ? theme.titleBarText : theme.titleBarMuted}
          />
        </Panel>

        <Panel
          direction="row"
          width={24}
          minWidth={24}
          height={24}
          cornerRadius={2}
          padding={0}
          alignItems="center"
          justifyContent="center"
          hitTest="client"
          onClick={canRedo ? onRedo : undefined}
        >
          <Icon
            name="chevron-right"
            size={13}
            color={canRedo ? theme.titleBarText : theme.titleBarMuted}
          />
        </Panel>

        <Divider
          vertical={true}
          height={16}
          thickness={1}
          color={theme.titleBarMuted}
          margin={{ left: 2, top: 0, right: 4, bottom: 0 }}
        />

        <Label
          text={dirty ? "Unsaved" : "Saved"}
          fontSize={10}
          color={theme.titleBarMuted}
        />
      </Panel>

      {/* Center: Document Title (draggable caption) */}
      <Panel
        direction="row"
        flexGrow={1}
        flexBasis={0}
        minWidth={180}
        height={32}
        padding={0}
        alignItems="center"
        justifyContent="center"
        hitTest="caption"
      >
        <Label
          text={`${documentTitle}${dirty ? "*" : ""} - Word`}
          fontSize={12}
          color={theme.titleBarText}
          horizontalAlign="center"
        />
      </Panel>

      {/* Right: Theme switcher, User badge, Ribbon collapse, Win32 controls */}
      <Panel
        direction="row"
        width={326}
        minWidth={326}
        flexShrink={0}
        height={32}
        padding={0}
        spacing={2}
        alignItems="center"
        justifyContent="end"
        hitTest="client"
      >
        <Panel
          direction="row"
          width={122}
          minWidth={122}
          height={22}
          padding={{ left: 8, top: 0, right: 8, bottom: 0 }}
          spacing={5}
          cornerRadius={2}
          background={theme.titleBarHover}
          alignItems="center"
          justifyContent="center"
          hitTest="client"
          onClick={onCycleTheme}
        >
          <Icon name="sliders" size={11} color={theme.titleBarText} />
          <Label text={`Theme: ${theme.label}`} fontSize={10} color={theme.titleBarText} />
        </Panel>

        <Panel
          direction="row"
          width={68}
          minWidth={68}
          height={22}
          padding={{ left: 6, top: 0, right: 6, bottom: 0 }}
          spacing={4}
          cornerRadius={2}
          alignItems="center"
          justifyContent="center"
          hitTest="client"
        >
          <Icon name="user" size={11} color={theme.titleBarText} />
          <Label text="Sign in" fontSize={10} color={theme.titleBarMuted} />
        </Panel>

        <Panel
          direction="row"
          width={28}
          minWidth={28}
          height={32}
          padding={0}
          alignItems="center"
          justifyContent="center"
          hitTest="client"
          onClick={onToggleRibbon}
        >
          <Icon
            name={ribbonCollapsed ? "chevron-down" : "chevron-up"}
            size={12}
            color={theme.titleBarText}
          />
        </Panel>

        <Panel
          direction="row"
          width={34}
          minWidth={34}
          height={32}
          padding={0}
          alignItems="center"
          justifyContent="center"
          hitTest="client"
          onClick={() => windowAction("minimize")}
        >
          <Icon name="minus" size={11} color={theme.titleBarText} strokeWidth={1.6} />
        </Panel>

        <Panel
          direction="row"
          width={34}
          minWidth={34}
          height={32}
          padding={0}
          alignItems="center"
          justifyContent="center"
          hitTest="client"
          onClick={() => windowAction("maximize")}
        >
          <Icon name="square" size={10} color={theme.titleBarText} strokeWidth={1.6} />
        </Panel>

        <Panel
          direction="row"
          width={36}
          minWidth={36}
          height={32}
          padding={0}
          alignItems="center"
          justifyContent="center"
          hitTest="client"
          onClick={() => windowAction("close")}
        >
          <Icon name="x" size={11} color={theme.titleBarText} strokeWidth={1.7} />
        </Panel>
      </Panel>
    </Panel>
  );
}
