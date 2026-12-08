import { createElement } from "../../../runtime/index.ts";
import { Panel, Label, Icon, SparklineChart } from "../../../runtime/index.ts";
import { NexoraGlassTheme } from "../theme.ts";
import { KpiCardData } from "../data/mockData.ts";

export interface KpiStripProps {
  theme: NexoraGlassTheme;
  cards: KpiCardData[];
  onCardClick?: (id: string) => void;
}

export function KpiStrip({ theme, cards, onCardClick }: KpiStripProps) {
  return (
    <Panel
      direction="row"
      height={98}
      minHeight={98}
      padding={0}
      spacing={12}
      alignItems="stretch"
    >
      {cards.map((card) => (
        <Panel
          key={card.id}
          direction="column"
          flexGrow={1}
          flexBasis={0}
          background={theme.cardBg}
          backdropBlur={theme.cardBlur}
          borderColor={theme.cardBorder}
          border={{ left: 1, top: 1, right: 1, bottom: 1 }}
          cornerRadius={14}
          shadowBlur={10}
          shadowOffsetY={3}
          shadowColor={theme.cardShadow}
          padding={{ left: 10, top: 9, right: 9, bottom: 6 }}
          spacing={4}
          justifyContent="space-between"
          onClick={onCardClick ? () => onCardClick(card.id) : undefined}
        >
          {/* Top Row: Icon + Title + Metric + Delta */}
          <Panel direction="row" height={42} padding={0} spacing={6} alignItems="center">
            <Panel
              direction="row"
              width={28}
              minWidth={28}
              height={28}
              cornerRadius={14}
              background={card.iconBg}
              padding={0}
              alignItems="center"
              justifyContent="center"
            >
              <Icon name={card.icon} size={13} color={card.iconColor} strokeWidth={1.9} />
            </Panel>

            <Panel direction="column" flexGrow={1} flexBasis={0} padding={0} spacing={2}>
              <Label text={card.title} fontSize={10} color={theme.mutedText} />
              <Panel direction="row" height={22} padding={0} spacing={2} alignItems="center">
                <Label
                  text={card.value}
                  fontSize={13.5}
                  bold={true}
                  color={theme.titleText}
                  flexGrow={1}
                  flexBasis={0}
                  verticalAlign="center"
                />
                <Label
                  text={card.delta}
                  fontSize={9.5}
                  bold={true}
                  color={card.deltaColor}
                  width={46}
                  minWidth={46}
                  flexShrink={0}
                  horizontalAlign="end"
                  verticalAlign="center"
                />
              </Panel>
            </Panel>
          </Panel>

          {/* Bottom Row: "较上月" + Smooth Sparkline Area Curve */}
          <Panel direction="row" height={34} padding={0} spacing={6} alignItems="end">
            <Label
              text="较上月"
              fontSize={9.5}
              color={theme.subtleText}
              width={38}
              verticalAlign="center"
            />
            <SparklineChart
              flexGrow={1}
              flexBasis={0}
              height={34}
              points={card.points}
              background="transparent"
              borderColor="transparent"
              lineColor={card.lineColor}
              baselineColor="transparent"
              cornerRadius={6}
              strokeWidth={2.0}
              smooth={true}
              areaFill={true}
              showBaseline={false}
            />
          </Panel>
        </Panel>
      ))}
    </Panel>
  );
}

