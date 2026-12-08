import { createElement } from "../../../runtime/index.ts";
import { Panel, Label, Icon, Badge } from "../../../runtime/index.ts";
import { NexoraGlassTheme } from "../theme.ts";
import { ChannelFilter, OrderRecord, OrderStatus } from "../data/mockData.ts";

export interface RecentOrdersCardProps {
  theme: NexoraGlassTheme;
  orders: OrderRecord[];
  channelFilter: ChannelFilter;
  selectedOrderId: string;
  onCycleChannel: () => void;
  onSelectOrder: (id: string) => void;
}

function statusBadgeStyle(status: OrderStatus): { bg: string; color: string; border: string } {
  if (status === "已支付") {
    return { bg: "#DCFCE7D8", color: "#15803D", border: "#BBF7D0" };
  }
  if (status === "待发货") {
    return { bg: "#E0F2FED8", color: "#0369A1", border: "#BAE6FD" };
  }
  return { bg: "#EDE9FED8", color: "#6D28D9", border: "#DDD6FE" };
}

export function RecentOrdersCard({
  theme,
  orders,
  channelFilter,
  selectedOrderId,
  onCycleChannel,
  onSelectOrder,
}: RecentOrdersCardProps) {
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
      padding={{ left: 14, top: 10, right: 14, bottom: 8 }}
      spacing={4}
      alignItems="stretch"
    >
      {/* Header */}
      <Panel direction="row" height={24} padding={0} alignItems="center" justifyContent="space-between">
        <Label text="最近订单" fontSize={14} bold={true} color={theme.titleText} verticalAlign="center" />
        <Panel
          direction="row"
          width={80}
          minWidth={80}
          height={24}
          background={theme.controlBg}
          borderColor={theme.controlBorder}
          border={{ left: 1, top: 1, right: 1, bottom: 1 }}
          cornerRadius={12}
          padding={{ left: 8, top: 0, right: 8, bottom: 0 }}
          spacing={4}
          alignItems="center"
          justifyContent="center"
          onClick={onCycleChannel}
        >
          <Label text={channelFilter} fontSize={10} color={theme.bodyText} verticalAlign="center" />
          <Icon name="chevron-down" size={9} color={theme.mutedText} />
        </Panel>
      </Panel>

      {/* Column Headers */}
      <Panel
        direction="row"
        height={22}
        padding={{ left: 8, top: 0, right: 8, bottom: 0 }}
        spacing={4}
        alignItems="center"
      >
        <Label text="订单号" width={96} minWidth={96} fontSize={10} color={theme.mutedText} verticalAlign="center" />
        <Label text="用户" width={36} minWidth={36} fontSize={10} color={theme.mutedText} verticalAlign="center" />
        <Label text="产品" width={74} minWidth={74} fontSize={10} color={theme.mutedText} verticalAlign="center" />
        <Label text="金额" width={50} minWidth={50} fontSize={10} color={theme.mutedText} verticalAlign="center" />
        <Label text="状态" width={52} minWidth={52} fontSize={10} color={theme.mutedText} horizontalAlign="center" verticalAlign="center" />
        <Label text="下单时间" flexGrow={1} flexBasis={0} minWidth={76} fontSize={10} color={theme.mutedText} horizontalAlign="end" verticalAlign="center" />
      </Panel>

      {/* Order Rows */}
      <Panel direction="column" flexGrow={1} flexBasis={0} padding={0} spacing={3} alignItems="stretch">
        {orders.map((ord) => {
          const isSelected = ord.id === selectedOrderId;
          const st = statusBadgeStyle(ord.status);
          return (
            <Panel
              key={ord.id}
              direction="row"
              height={24}
              padding={{ left: 8, top: 0, right: 8, bottom: 0 }}
              spacing={4}
              cornerRadius={7}
              background={isSelected ? "#FFFFFFE6" : theme.cardInnerBg}
              borderColor={isSelected ? "#FFFFFF" : "#FFFFFF90"}
              border={{ left: 1, top: 1, right: 1, bottom: 1 }}
              shadowBlur={isSelected ? 8 : 0}
              shadowOffsetY={isSelected ? 2 : 0}
              shadowColor="#4B7CF528"
              alignItems="center"
              onClick={() => onSelectOrder(ord.id)}
            >
              <Label text={ord.id} width={96} minWidth={96} fontSize={10} ellipsis={true} color={theme.bodyText} verticalAlign="center" />
              <Label text={ord.customer} width={36} minWidth={36} fontSize={10.5} color={theme.bodyText} verticalAlign="center" />
              <Label text={ord.product} width={74} minWidth={74} fontSize={10} color={theme.bodyText} ellipsis={true} verticalAlign="center" />
              <Label text={ord.amount} width={50} minWidth={50} fontSize={10} bold={true} color={theme.titleText} verticalAlign="center" />
              <Panel direction="row" width={52} minWidth={52} height={22} padding={0} alignItems="center" justifyContent="center">
                <Badge
                  text={ord.status}
                  fontSize={9}
                  cornerRadius={10}
                  background={st.bg}
                  color={st.color}
                  borderColor={st.border}
                />
              </Panel>
              <Label
                text={ord.time}
                flexGrow={1}
                flexBasis={0}
                minWidth={76}
                fontSize={9.5}
                ellipsis={true}
                color={theme.mutedText}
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

