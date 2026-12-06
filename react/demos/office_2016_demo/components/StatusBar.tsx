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
  const clampedRatio = Math.max(0, Math.min(1, (zoomPercent - 70) / 70));
  const leftTrackW = Math.round(clampedRatio * 78);

  return (
    <Panel
      direction="row"
      height={24}
      background={theme.statusBarBg}
      borderColor={theme.statusBarBorder}
      border={{ left: 0, top: 1, right: 0, bottom: 0 }}
      padding={{ left: 10, top: 0, right: 8, bottom: 0 }}
      spacing={12}
      alignItems="center"
      justifyContent="space-between"
    >
      {/* Left: Page, Words, Language, Active Style & Feedback */}
      <Panel
        direction="row"
        flexGrow={1}
        flexBasis={0}
        height={22}
        padding={0}
        spacing={14}
        alignItems="center"
      >
        <Label text="Page 1 of 1" fontSize={10} color={theme.statusBarText} verticalAlign="center" />
        <Label text={`${wordCount} words`} fontSize={10} color={theme.statusBarText} verticalAlign="center" />
        <Label text="English (United States)" fontSize={10} color={theme.statusBarText} verticalAlign="center" />
        <Label text={`Style: ${selectedStyleLabel}`} fontSize={10} color={theme.statusBarText} verticalAlign="center" />
        {statusMessage ? (
          <Label text={`• ${statusMessage}`} fontSize={10} color={theme.statusBarText} verticalAlign="center" />
        ) : null}
      </Panel>

      {/* Right: Authentic Word 2016 View Icons + Zoom Slider Track */}
      <Panel
        direction="row"
        width={294}
        minWidth={294}
        flexShrink={0}
        height={22}
        padding={0}
        spacing={2}
        alignItems="center"
        justifyContent="end"
      >
        {(
          [
            { id: "read", icon: "book-open" },
            { id: "print", icon: "file" },
            { id: "web", icon: "grid" },
          ] as { id: ViewModeId; icon: string }[]
        ).map((vm) => {
          const isActive = vm.id === viewMode;
          return (
            <Panel
              key={vm.id}
              direction="row"
              width={28}
              minWidth={28}
              height={22}
              padding={0}
              background={isActive ? theme.statusBarHover : "transparent"}
              alignItems="center"
              justifyContent="center"
              onClick={() => onSetViewMode(vm.id)}
            >
              <Icon name={vm.icon} size={12} color={theme.statusBarText} strokeWidth={1.6} />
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
          <Icon name="minus" size={10} color={theme.statusBarText} strokeWidth={1.8} />
        </Panel>

        {/* Hairline Zoom Track + Thumb */}
        <Panel
          direction="row"
          width={88}
          minWidth={88}
          height={22}
          padding={0}
          spacing={0}
          alignItems="center"
          onClick={onZoomReset}
        >
          <Panel width={leftTrackW} height={1} background={theme.statusBarText} padding={0} />
          <Panel width={4} height={10} background={theme.statusBarText} cornerRadius={1} padding={0} />
          <Panel flexGrow={1} flexBasis={0} height={1} background={theme.statusBarText} padding={0} />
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
          <Icon name="plus" size={10} color={theme.statusBarText} strokeWidth={1.8} />
        </Panel>

        <Panel
          direction="row"
          width={42}
          minWidth={42}
          height={22}
          padding={0}
          alignItems="center"
          justifyContent="center"
          onClick={onZoomReset}
        >
          <Label
            text={`${zoomPercent}%`}
            fontSize={10}
            color={theme.statusBarText}
            horizontalAlign="center"
            verticalAlign="center"
          />
        </Panel>
      </Panel>
    </Panel>
  );
}
