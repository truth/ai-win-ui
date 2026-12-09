import { createElement } from "../../../runtime/index.ts";
import { Panel, Label, Icon, Chart } from "../../../runtime/index.ts";
import { NexoraGlassTheme } from "../theme.ts";
import { DATA_COMPARE_BAR, RADAR_COMPARE_DATA, RangeKey } from "../data/mockData.ts";

export interface DataCompareCardProps {
  theme: NexoraGlassTheme;
  range: RangeKey;
  onToggleRange: () => void;
}

export function DataCompareCard({
  theme,
  range,
  onToggleRange,
}: DataCompareCardProps) {
  const barDs = DATA_COMPARE_BAR[range];
  const radarDs = RADAR_COMPARE_DATA[range];

  return (
    <Panel
      direction="column"
      width={376}
      minWidth={376}
      flexShrink={0}
      background={theme.cardBg}
      backdropBlur={theme.cardBlur}
      borderColor={theme.cardBorder}
      border={{ left: 1, top: 1, right: 1, bottom: 1 }}
      cornerRadius={16}
      shadowBlur={12}
      shadowOffsetY={4}
      shadowColor={theme.cardShadow}
      padding={{ left: 16, top: 12, right: 14, bottom: 8 }}
      spacing={4}
      alignItems="stretch"
    >
      {/* Header: Title + Legend + Range */}
      <Panel direction="row" height={24} padding={0} alignItems="center" justifyContent="space-between">
        <Panel direction="row" width={206} minWidth={206} padding={0} spacing={10} alignItems="center">
          <Label text="数据对比" fontSize={14} bold={true} color={theme.titleText} verticalAlign="center" />
          <Panel direction="row" width={64} padding={0} spacing={4} alignItems="center">
            <Panel width={8} height={8} cornerRadius={2} background={theme.brandBlue} padding={0} />
            <Label text="营收 (元)" fontSize={9.5} color={theme.mutedText} verticalAlign="center" />
          </Panel>
          <Panel direction="row" width={48} padding={0} spacing={4} alignItems="center">
            <Panel width={8} height={8} cornerRadius={2} background={theme.brandCyan} padding={0} />
            <Label text="订单量" fontSize={9.5} color={theme.mutedText} verticalAlign="center" />
          </Panel>
        </Panel>

        <Panel
          direction="row"
          width={68}
          minWidth={68}
          height={24}
          background={theme.controlBg}
          borderColor={theme.controlBorder}
          border={{ left: 1, top: 1, right: 1, bottom: 1 }}
          cornerRadius={12}
          padding={{ left: 8, top: 0, right: 8, bottom: 0 }}
          spacing={4}
          alignItems="center"
          justifyContent="center"
          onClick={onToggleRange}
        >
          <Label
            text={range === "7d" ? "近7天" : "近30天"}
            fontSize={10}
            color={theme.bodyText}
            verticalAlign="center"
          />
          <Icon name="chevron-down" size={9} color={theme.mutedText} />
        </Panel>
      </Panel>

      {/* Body: Grouped Rounded Bar Chart (left) + 5-Axis Radar Chart (right) */}
      <Panel direction="row" flexGrow={1} flexBasis={0} padding={0} spacing={6} alignItems="stretch">
        <Chart
          flexGrow={1}
          flexBasis={0}
          data={{
            categories: barDs.categories,
            background: "transparent",
            borderColor: "transparent",
            gridColor: theme.chartGrid,
            axisColor: theme.chartAxis,
            textColor: theme.mutedText,
            tooltipBackground: theme.tooltipBg,
            fontSize: 9.5,
            showLegend: false,
            showGrid: true,
            dashedGrid: true,
            showAxes: false,
            showTooltip: true,
            yMin: 0,
            yMax: 2000,
            series: [
              {
                name: "营收",
                type: "bar",
                values: barDs.revenue,
                color: theme.brandBlue,
                barRadius: 4,
              },
              {
                name: "订单",
                type: "bar",
                values: barDs.orders,
                color: theme.brandCyan,
                barRadius: 4,
              },
            ],
          }}
        />

        <Chart
          width={154}
          minWidth={154}
          data={{
            categories: radarDs.categories,
            background: "transparent",
            borderColor: "transparent",
            gridColor: "#94A3B866",
            textColor: theme.bodyText,
            strokeWidth: 2.0,
            fontSize: 9.5,
            showLegend: false,
            yMin: 0,
            yMax: 100,
            series: [
              {
                name: "综合能力",
                type: "radar",
                values: radarDs.values,
                color: "#6384F7",
              },
            ],
          }}
        />
      </Panel>
    </Panel>
  );
}

