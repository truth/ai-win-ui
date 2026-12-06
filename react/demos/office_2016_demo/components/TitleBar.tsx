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
        width={210}
        minWidth={210}
        flexShrink={0}
        height={32}
        padding={0}
        spacing={2}
        alignItems="center"
        hitTest="client"
      >
        <Panel
          direction="row"
          width={22}
          minWidth={22}
          height={22}
          cornerRadius={2}
          background={theme.accentColor === theme.titleBarBg ? theme.titleBarHover : theme.accentColor}
          alignItems="center"
          justifyContent="center"
          padding={0}
          hitTest="client"
        >
          <Label text="W" fontSize={11} bold={true} color="#FFFFFF" verticalAlign="center" horizontalAlign="center" />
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
          <Icon name="save" size={13} color={theme.titleBarText} strokeWidth={1.7} />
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
            name="undo"
            size={13}
            color={canUndo ? theme.titleBarText : theme.titleBarMuted}
            strokeWidth={1.7}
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
            name="redo"
            size={13}
            color={canRedo ? theme.titleBarText : theme.titleBarMuted}
            strokeWidth={1.7}
          />
        </Panel>

        <Panel
          direction="row"
          width={16}
          minWidth={16}
          height={24}
          padding={0}
          alignItems="center"
          justifyContent="center"
          hitTest="client"
        >
          <Icon name="chevron-down" size={9} color={theme.titleBarMuted} strokeWidth={1.8} />
        </Panel>

        <Divider
          vertical={true}
          height={14}
          thickness={1}
          color={theme.titleBarMuted}
          margin={{ left: 2, top: 0, right: 4, bottom: 0 }}
        />

        <Label
          text={dirty ? "Unsaved" : "Saved"}
          fontSize={10}
          color={theme.titleBarMuted}
          verticalAlign="center"
        />
      </Panel>

      {/* Center: Document Title (draggable caption) */}
      <Panel
        direction="row"
        flexGrow={1}
        flexBasis={0}
        minWidth={160}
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
          verticalAlign="center"
        />
      </Panel>

      {/* Right: Theme switcher, User badge, Ribbon collapse, Win32 controls */}
      <Panel
        direction="row"
        width={330}
        minWidth={330}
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
          <Icon name="palette" size={12} color={theme.titleBarText} strokeWidth={1.7} />
          <Label
            text={`Theme: ${theme.label}`}
            fontSize={10}
            color={theme.titleBarText}
            verticalAlign="center"
          />
        </Panel>

        <Panel
          direction="row"
          width={70}
          minWidth={70}
          height={22}
          padding={{ left: 6, top: 0, right: 6, bottom: 0 }}
          spacing={4}
          cornerRadius={2}
          alignItems="center"
          justifyContent="center"
          hitTest="client"
        >
          <Icon name="user" size={11} color={theme.titleBarText} strokeWidth={1.7} />
          <Label
            text="Sign in"
            fontSize={10}
            color={theme.titleBarMuted}
            verticalAlign="center"
          />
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
            strokeWidth={1.7}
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
