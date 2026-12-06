import { createElement } from "../../../runtime/index.ts";
import { Panel, Label, Icon } from "../../../runtime/index.ts";
import { OfficeTheme } from "../theme.ts";
import { ViewModeId } from "../data/documentData.ts";

export interface StatusBarProps {
  theme: OfficeTheme;
  wordCount: number;
  selectedStyleLabel: string;
  statusMessage: string;
  viewMode: ViewModeId;
  zoomPercent: number;
  onSetViewMode: (mode: ViewModeId) => void;
  onZoomOut: () => void;
  onZoomIn: () => void;
  onZoomReset: () => void;
}

export function StatusBar({
  theme,
  wordCount,
  selectedStyleLabel,
  statusMessage,
  viewMode,
  zoomPercent,
  onSetViewMode,
  onZoomOut,
  onZoomIn,
  onZoomReset,
}: StatusBarProps) {
  return (
    <Panel
      direction="row"
      height={24}
      background={theme.statusBarBg}
      borderColor={theme.statusBarBorder}
      border={{ left: 0, top: 1, right: 0, bottom: 0 }}
      padding={{ left: 10, top: 0, right: 10, bottom: 0 }}
      spacing={12}
      alignItems="center"
      justifyContent="space-between"
    >
      {/* Left: Page, Words, Active Style & Feedback */}
      <Panel
        direction="row"
        flexGrow={1}
        flexBasis={0}
        height={22}
        padding={0}
        spacing={14}
        alignItems="center"
      >
        <Label text="Page 1 of 1" fontSize={10} color={theme.statusBarText} />
        <Label text={`${wordCount} words`} fontSize={10} color={theme.statusBarText} />
        <Label text={`Style: ${selectedStyleLabel}`} fontSize={10} color={theme.statusBarText} />
        {statusMessage ? (
          <Label text={`• ${statusMessage}`} fontSize={10} color={theme.statusBarText} />
        ) : null}
      </Panel>

      {/* Right: View Modes + Zoom */}
      <Panel
        direction="row"
        width={284}
        minWidth={284}
        flexShrink={0}
        height={22}
        padding={0}
        spacing={4}
        alignItems="center"
        justifyContent="end"
      >
        {(
          [
            { id: "read", label: "Read", icon: "book" },
            { id: "print", label: "Print", icon: "file" },
            { id: "web", label: "Web", icon: "grid" },
          ] as { id: ViewModeId; label: string; icon: string }[]
        ).map((vm) => {
          const isActive = vm.id === viewMode;
          return (
            <Panel
              key={vm.id}
              direction="row"
              width={56}
              minWidth={56}
              height={22}
              padding={{ left: 4, top: 0, right: 4, bottom: 0 }}
              spacing={3}
              background={isActive ? theme.statusBarHover : "transparent"}
              alignItems="center"
              justifyContent="center"
              onClick={() => onSetViewMode(vm.id)}
            >
              <Icon name={vm.icon} size={11} color={theme.statusBarText} />
              <Label text={vm.label} fontSize={10} color={theme.statusBarText} />
            </Panel>
          );
        })}

        <Panel
          direction="row"
          width={22}
          minWidth={22}
          height={22}
          padding={0}
          alignItems="center"
          justifyContent="center"
          onClick={onZoomOut}
        >
          <Label text="−" fontSize={12} color={theme.statusBarText} />
        </Panel>

        <Panel
          direction="row"
          width={40}
          minWidth={40}
          height={22}
          padding={0}
          alignItems="center"
          justifyContent="center"
          onClick={onZoomReset}
        >
          <Label text={`${zoomPercent}%`} fontSize={10} color={theme.statusBarText} />
        </Panel>

        <Panel
          direction="row"
          width={22}
          minWidth={22}
          height={22}
          padding={0}
          alignItems="center"
          justifyContent="center"
          onClick={onZoomIn}
        >
          <Label text="+" fontSize={12} color={theme.statusBarText} />
        </Panel>
      </Panel>
    </Panel>
  );
}
