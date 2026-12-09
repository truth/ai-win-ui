import { createElement } from "../../../runtime/index.ts";
import { Panel, Label, Icon } from "../../../runtime/index.ts";
import { NexoraGlassTheme } from "../theme.ts";
import { PROJECT_PROGRESS_ITEMS } from "../data/mockData.ts";

export interface ProjectProgressCardProps {
  theme: NexoraGlassTheme;
  onViewAll?: () => void;
}

export function ProjectProgressCard({ theme, onViewAll }: ProjectProgressCardProps) {
  const trackW = 148;

  return (
    <Panel
      direction="column"
      height={128}
      minHeight={128}
      background={theme.cardBg}
      backdropBlur={theme.cardBlur}
      borderColor={theme.cardBorder}
      border={{ left: 1, top: 1, right: 1, bottom: 1 }}
      cornerRadius={16}
      shadowBlur={10}
      shadowOffsetY={3}
      shadowColor={theme.cardShadow}
      padding={{ left: 16, top: 8, right: 14, bottom: 8 }}
      spacing={6}
      alignItems="stretch"
    >
      {/* Header */}
      <Panel direction="row" height={22} padding={0} alignItems="center" justifyContent="space-between">
        <Label text="项目进度" fontSize={14} bold={true} color={theme.titleText} verticalAlign="center" />
        <Panel
          direction="row"
          width={64}
          minWidth={64}
          height={20}
          padding={0}
          spacing={3}
          alignItems="center"
          justifyContent="end"
          onClick={onViewAll}
        >
          <Label text="查看全部" fontSize={10} color={theme.mutedText} verticalAlign="center" />
          <Icon name="chevron-right" size={10} color={theme.mutedText} />
        </Panel>
      </Panel>

      {/* 4 Gradient Progress Bars */}
      <Panel direction="column" flexGrow={1} flexBasis={0} padding={0} spacing={8} justifyContent="center">
        {PROJECT_PROGRESS_ITEMS.map((item) => {
          const fillW = Math.max(12, Math.round((item.percent / 100) * trackW));
          return (
            <Panel
              key={item.id}
              direction="row"
              height={18}
              padding={0}
              spacing={8}
              alignItems="center"
              justifyContent="space-between"
            >
              <Label
                text={item.name}
                width={56}
                minWidth={56}
                fontSize={11}
                color={theme.bodyText}
                verticalAlign="center"
              />
              <Panel
                direction="row"
                width={trackW}
                minWidth={trackW}
                height={9}
                cornerRadius={5}
                background="#E2E8F099"
                padding={0}
                alignItems="center"
              >
                <Panel
                  width={fillW}
                  height={9}
                  cornerRadius={5}
                  gradientStart={item.startColor}
                  gradientEnd={item.endColor}
                  gradientAngle={0}
                  padding={0}
                />
              </Panel>
              <Label
                text={`${item.percent}%`}
                width={32}
                minWidth={32}
                fontSize={10.5}
                bold={true}
                color={theme.titleText}
                horizontalAlign="end"
                verticalAlign="center"
              />
            </Panel>
          );
        })}
      </Panel>
    </Panel>
  );
}

