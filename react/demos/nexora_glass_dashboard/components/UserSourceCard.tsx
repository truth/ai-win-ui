import { createElement } from "../../../runtime/index.ts";
import { Panel, Label, Icon, Chart } from "../../../runtime/index.ts";
import { NexoraGlassTheme } from "../theme.ts";
import { USER_SOURCE_DATA, SourcePeriodKey } from "../data/mockData.ts";

export interface UserSourceCardProps {
  theme: NexoraGlassTheme;
  period: SourcePeriodKey;
  onTogglePeriod: () => void;
}

export function UserSourceCard({
  theme,
  period,
  onTogglePeriod,
}: UserSourceCardProps) {
  const ds = USER_SOURCE_DATA[period];

  return (
    <Panel
      direction="column"
      height={154}
      minHeight={154}
      background={theme.cardBg}
      backdropBlur={theme.cardBlur}
      borderColor={theme.cardBorder}
      border={{ left: 1, top: 1, right: 1, bottom: 1 }}
      cornerRadius={16}
      shadowBlur={10}
      shadowOffsetY={3}
      shadowColor={theme.cardShadow}
      padding={{ left: 16, top: 8, right: 14, bottom: 8 }}
      spacing={4}
      alignItems="stretch"
    >
      {/* Header */}
      <Panel direction="row" height={24} padding={0} alignItems="center" justifyContent="space-between">
        <Label text="用户来源占比" fontSize={14} bold={true} color={theme.titleText} verticalAlign="center" />
        <Panel
          direction="row"
          width={58}
          minWidth={58}
          height={22}
          background={theme.controlBg}
          borderColor={theme.controlBorder}
          border={{ left: 1, top: 1, right: 1, bottom: 1 }}
          cornerRadius={11}
          padding={{ left: 8, top: 0, right: 8, bottom: 0 }}
          spacing={3}
          alignItems="center"
          justifyContent="center"
          onClick={onTogglePeriod}
        >
          <Label
            text={period === "thisMonth" ? "本月" : "上月"}
            fontSize={10}
            color={theme.bodyText}
            verticalAlign="center"
          />
          <Icon name="chevron-down" size={9} color={theme.mutedText} />
        </Panel>
      </Panel>

      {/* Body: Donut Chart + 5-item Percentage Legend */}
      <Panel direction="row" flexGrow={1} flexBasis={0} padding={0} spacing={10} alignItems="center">
        <Chart
          width={126}
          minWidth={126}
          height={116}
          data={{
            categories: ds.slices.map((s) => s.label),
            background: "transparent",
            borderColor: "transparent",
            textColor: theme.mutedText,
            tooltipBackground: theme.tooltipBg,
            fontSize: 10,
            showLegend: false,
            showTooltip: true,
            innerRadiusRatio: 0.62,
            centerTitle: "总计",
            centerValue: ds.totalText,
            series: [
              {
                name: "来源",
                type: "donut",
                values: ds.slices.map((s) => s.value),
                sliceColors: ds.slices.map((s) => s.color),
              },
            ],
          }}
        />

        <Panel direction="column" flexGrow={1} flexBasis={0} padding={0} spacing={5} justifyContent="center">
          {ds.slices.map((s) => (
            <Panel
              key={s.label}
              direction="row"
              height={18}
              padding={0}
              spacing={6}
              alignItems="center"
              justifyContent="space-between"
            >
              <Panel direction="row" width={82} minWidth={82} padding={0} spacing={6} alignItems="center">
                <Panel width={7} height={7} cornerRadius={4} background={s.color} padding={0} />
                <Label text={s.label} fontSize={10.5} color={theme.bodyText} verticalAlign="center" />
              </Panel>
              <Label
                text={s.pct}
                fontSize={10.5}
                bold={true}
                color={theme.titleText}
                horizontalAlign="end"
                verticalAlign="center"
              />
            </Panel>
          ))}
        </Panel>
      </Panel>
    </Panel>
  );
}

