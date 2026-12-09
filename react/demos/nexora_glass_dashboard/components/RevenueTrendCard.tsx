import { createElement } from "../../../runtime/index.ts";
import { Panel, Label, Icon, Chart } from "../../../runtime/index.ts";
import { NexoraGlassTheme } from "../theme.ts";
import { REVENUE_TREND_DATA, RangeKey } from "../data/mockData.ts";

export interface RevenueTrendCardProps {
  theme: NexoraGlassTheme;
  range: RangeKey;
  onToggleRange: () => void;
}

export function RevenueTrendCard({
  theme,
  range,
  onToggleRange,
}: RevenueTrendCardProps) {
  const ds = REVENUE_TREND_DATA[range];

  return (
    <Panel
      direction="column"
      flexGrow={1}
      flexBasis={0}
      background={theme.cardBg}
      backdropBlur={theme.cardBlur}
      borderColor={theme.cardBorder}
      border={{ left: 1, top: 1, right: 1, bottom: 1 }}
      cornerRadius={16}
      shadowBlur={12}
      shadowOffsetY={4}
      shadowColor={theme.cardShadow}
      padding={{ left: 16, top: 12, right: 16, bottom: 10 }}
      spacing={6}
      alignItems="stretch"
    >
      {/* Header: Title + Legend + Range Toggle */}
      <Panel direction="row" height={24} padding={0} alignItems="center" justifyContent="space-between">
        <Panel direction="row" width={240} minWidth={240} padding={0} spacing={14} alignItems="center">
          <Label text="营收趋势" fontSize={14} bold={true} color={theme.titleText} verticalAlign="center" />
          <Panel direction="row" width={72} padding={0} spacing={5} alignItems="center">
            <Panel width={7} height={7} cornerRadius={4} background={theme.brandBlue} padding={0} />
            <Label text="营收 (元)" fontSize={10} color={theme.mutedText} verticalAlign="center" />
          </Panel>
          <Panel direction="row" width={54} padding={0} spacing={5} alignItems="center">
            <Panel width={7} height={7} cornerRadius={4} background={theme.brandCyan} padding={0} />
            <Label text="订单量" fontSize={10} color={theme.mutedText} verticalAlign="center" />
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

      {/* Dual Smooth Area Chart */}
      <Chart
        flexGrow={1}
        flexBasis={0}
        data={{
          categories: ds.categories,
          background: "transparent",
          borderColor: "transparent",
          gridColor: theme.chartGrid,
          axisColor: theme.chartAxis,
          textColor: theme.mutedText,
          tooltipBackground: theme.tooltipBg,
          strokeWidth: 2.4,
          fontSize: 10.5,
          showLegend: false,
          showGrid: true,
          dashedGrid: true,
          showAxes: false,
          showTooltip: true,
          smooth: true,
          yMin: 0,
          yMax: range === "7d" ? 2000 : 2400,
          series: [
            {
              name: "营收 (元)",
              type: "area",
              values: ds.revenue,
              color: theme.brandBlue,
              smooth: true,
              areaGradient: true,
              showPoints: true,
            },
            {
              name: "订单量",
              type: "area",
              values: ds.orders,
              color: theme.brandCyan,
              smooth: true,
              areaGradient: true,
              showPoints: true,
            },
          ],
        }}
      />
    </Panel>
  );
}

