import { createElement } from "../../../runtime/index.ts";
import {
  Panel,
  Label,
  Icon,
  Badge,
  Chart,
  SparklineChart,
} from "../../../runtime/index.ts";
import { NexoraGlassTheme } from "../theme.ts";
import { OrderDetailData, USER_SOURCE_DATA } from "../data/mockData.ts";

export interface OrderDetailViewProps {
  theme: NexoraGlassTheme;
  detail: OrderDetailData;
  onActionToast: (msg: string) => void;
}

export function OrderDetailView({
  theme,
  detail,
  onActionToast,
}: OrderDetailViewProps) {
  const donutSlices = USER_SOURCE_DATA.thisMonth.slices;

  return (
    <Panel direction="column" flexGrow={1} flexBasis={0} padding={0} spacing={10} alignItems="stretch">
      {/* Page Title & Order Badge Bar */}
      <Panel
        direction="row"
        height={42}
        padding={{ left: 2, top: 0, right: 2, bottom: 0 }}
        alignItems="center"
        justifyContent="space-between"
      >
        <Panel direction="column" padding={0} spacing={2}>
          <Label text="订单详情" fontSize={19} bold={true} color={theme.titleText} />
          <Label text="查看订单的详细信息" fontSize={10} color={theme.mutedText} />
        </Panel>

        <Panel direction="row" width={264} minWidth={264} flexShrink={0} padding={0} spacing={8} alignItems="center" justifyContent="end">
          <Label
            text={`订单号 ${detail.orderNo}`}
            width={196}
            minWidth={196}
            fontSize={10.5}
            bold={true}
            color={theme.bodyText}
            horizontalAlign="end"
            verticalAlign="center"
          />
          <Badge
            text={detail.statusBadge}
            fontSize={9.5}
            cornerRadius={10}
            background="#DCFCE7E6"
            color="#15803D"
            borderColor="#BBF7D0"
          />
        </Panel>
      </Panel>

      {/* Main Two-Column Content */}
      <Panel direction="row" flexGrow={1} flexBasis={0} padding={0} spacing={12} alignItems="stretch">
        {/* Left Column: 4-Step Progress + Product List Card */}
        <Panel direction="column" flexGrow={1} flexBasis={0} padding={0} spacing={10} alignItems="stretch">
          {/* 4-Step Horizontal Order Progress Stepper */}
          <Panel
            direction="row"
            height={78}
            minHeight={78}
            padding={{ left: 10, top: 4, right: 10, bottom: 2 }}
            spacing={0}
            alignItems="center"
          >
            {detail.steps.map((step, idx) => {
              const isActive = step.state === "active";
              const isDone = step.state === "done";
              return (
                <Panel
                  key={step.label}
                  direction="row"
                  flexGrow={1}
                  flexBasis={0}
                  padding={0}
                  spacing={0}
                  alignItems="center"
                >
                  {/* Step Column */}
                  <Panel
                    direction="column"
                    width={96}
                    minWidth={96}
                    flexShrink={0}
                    padding={0}
                    spacing={4}
                    alignItems="center"
                  >
                    <Panel
                      direction="row"
                      width={isActive ? 34 : 30}
                      minWidth={isActive ? 34 : 30}
                      height={isActive ? 34 : 30}
                      cornerRadius={isActive ? 17 : 15}
                      gradientStart={isActive ? "#38BDF8" : "#FFFFFFF2"}
                      gradientEnd={isActive ? "#4B7CF5" : "#E8F0FEF0"}
                      gradientAngle={135}
                      background={isActive ? undefined : isDone ? "#FFFFFFEE" : "#FFFFFFD8"}
                      borderColor={isActive ? "#FFFFFF" : "#FFFFFFF2"}
                      border={{ left: 1, top: 1, right: 1, bottom: 1 }}
                      shadowBlur={isActive ? 14 : 0}
                      shadowOffsetY={isActive ? 3 : 0}
                      shadowColor={isActive ? "#4B7CF555" : "transparent"}
                      padding={0}
                      alignItems="center"
                      justifyContent="center"
                    >
                      <Icon
                        name={step.icon}
                        size={14}
                        color={isActive ? "#FFFFFF" : isDone ? theme.brandBlue : theme.mutedText}
                        strokeWidth={1.9}
                      />
                    </Panel>
                    <Label
                      text={step.label}
                      fontSize={11}
                      bold={isActive || isDone}
                      color={isActive || isDone ? theme.titleText : theme.mutedText}
                      horizontalAlign="center"
                    />
                    <Label
                      text={step.time}
                      fontSize={8.5}
                      color={theme.subtleText}
                      horizontalAlign="center"
                    />
                  </Panel>

                  {/* Connector Line */}
                  {idx < detail.steps.length - 1 ? (
                    <Panel
                      direction="column"
                      flexGrow={1}
                      flexBasis={0}
                      height={34}
                      padding={0}
                      justifyContent="center"
                      alignItems="stretch"
                    >
                      <Panel
                        height={2.5}
                        cornerRadius={1.5}
                        background={isDone ? "#60A5FACC" : "#CBD5E199"}
                        padding={0}
                      />
                    </Panel>
                  ) : null}
                </Panel>
              );
            })}
          </Panel>

          {/* 商品清单 Glass Card */}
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
            padding={{ left: 16, top: 12, right: 16, bottom: 12 }}
            spacing={8}
            alignItems="stretch"
          >
            {/* Card Header */}
            <Panel direction="row" height={24} padding={0} alignItems="center" justifyContent="space-between">
              <Label text="商品清单" fontSize={14} bold={true} color={theme.titleText} verticalAlign="center" />
              <Label
                text={`共 ${detail.items.length} 件商品`}
                fontSize={10.5}
                color={theme.mutedText}
                verticalAlign="center"
              />
            </Panel>

            {/* Inner Frosted Table Container */}
            <Panel
              direction="column"
              flexGrow={1}
              flexBasis={0}
              background={theme.cardInnerBg}
              borderColor="#FFFFFFB8"
              border={{ left: 1, top: 1, right: 1, bottom: 1 }}
              cornerRadius={12}
              padding={{ left: 12, top: 8, right: 12, bottom: 8 }}
              spacing={6}
              alignItems="stretch"
            >
              {/* Table Headers */}
              <Panel direction="row" height={20} padding={0} spacing={8} alignItems="center">
                <Label text="商品图" width={54} minWidth={54} fontSize={10} color={theme.mutedText} verticalAlign="center" />
                <Label text="名称规格" flexGrow={1} flexBasis={0} minWidth={96} fontSize={10} color={theme.mutedText} verticalAlign="center" />
                <Label text="单价 (元)" width={72} minWidth={72} fontSize={10} color={theme.mutedText} horizontalAlign="end" verticalAlign="center" />
                <Label text="数量" width={40} minWidth={40} fontSize={10} color={theme.mutedText} horizontalAlign="center" verticalAlign="center" />
                <Label text="小计 (元)" width={76} minWidth={76} fontSize={10} color={theme.mutedText} horizontalAlign="end" verticalAlign="center" />
              </Panel>

              <Panel height={1} background="#E2E8F0AA" padding={0} />

              {/* Product Rows */}
              <Panel direction="column" flexGrow={1} flexBasis={0} padding={0} spacing={6} alignItems="stretch">
                {detail.items.map((item) => (
                  <Panel
                    key={item.id}
                    direction="row"
                    height={56}
                    minHeight={56}
                    padding={{ left: 4, top: 4, right: 4, bottom: 4 }}
                    spacing={8}
                    cornerRadius={10}
                    background="#FFFFFF99"
                    borderColor="#FFFFFFD0"
                    border={{ left: 1, top: 1, right: 1, bottom: 1 }}
                    alignItems="center"
                  >
                    {/* Live Chart Thumbnail */}
                    <Panel
                      direction="row"
                      width={50}
                      minWidth={50}
                      height={42}
                      cornerRadius={8}
                      background="#FFFFFFE6"
                      borderColor="#E2E8F0CC"
                      border={{ left: 1, top: 1, right: 1, bottom: 1 }}
                      padding={3}
                      alignItems="center"
                      justifyContent="center"
                    >
                      {item.previewType === "sparkline" ? (
                        <SparklineChart
                          width={42}
                          height={32}
                          points={[24, 42, 34, 58, 49, 76]}
                          background="transparent"
                          borderColor="transparent"
                          lineColor={theme.brandBlue}
                          baselineColor="transparent"
                          strokeWidth={1.8}
                          smooth={true}
                          areaFill={true}
                          showBaseline={false}
                        />
                      ) : (
                        <Chart
                          width={40}
                          height={34}
                          data={{
                            categories: donutSlices.map((s) => s.label),
                            background: "transparent",
                            borderColor: "transparent",
                            showLegend: false,
                            showTooltip: false,
                            showGrid: false,
                            innerRadiusRatio: 0.6,
                            series: [
                              {
                                name: "占比",
                                type: "donut",
                                values: donutSlices.map((s) => s.value),
                                sliceColors: donutSlices.map((s) => s.color),
                              },
                            ],
                          }}
                        />
                      )}
                    </Panel>

                    {/* Name & Spec */}
                    <Panel direction="column" flexGrow={1} flexBasis={0} minWidth={96} padding={0} spacing={2} justifyContent="center">
                      <Label text={item.name} fontSize={12} bold={true} color={theme.titleText} />
                      <Label text={item.spec} fontSize={9.5} color={theme.mutedText} />
                    </Panel>

                    {/* Unit Price */}
                    <Label
                      text={item.unitPrice}
                      width={72}
                      minWidth={72}
                      fontSize={11}
                      color={theme.bodyText}
                      horizontalAlign="end"
                      verticalAlign="center"
                    />

                    {/* Qty */}
                    <Label
                      text={String(item.qty)}
                      width={40}
                      minWidth={40}
                      fontSize={11}
                      color={theme.bodyText}
                      horizontalAlign="center"
                      verticalAlign="center"
                    />

                    {/* Subtotal */}
                    <Label
                      text={item.subtotal}
                      width={76}
                      minWidth={76}
                      fontSize={11}
                      bold={true}
                      color={theme.titleText}
                      horizontalAlign="end"
                      verticalAlign="center"
                    />
                  </Panel>
                ))}
              </Panel>
            </Panel>

            {/* Summary Totals */}
            <Panel direction="column" padding={0} spacing={5} alignItems="stretch">
              <Panel direction="row" height={20} padding={{ left: 6, top: 0, right: 6, bottom: 0 }} alignItems="center" justifyContent="space-between">
                <Label text="商品金额明细" fontSize={10.5} color={theme.bodyText} verticalAlign="center" />
                <Label text={detail.goodsTotal} fontSize={11} bold={true} color={theme.titleText} verticalAlign="center" />
              </Panel>
              <Panel direction="row" height={20} padding={{ left: 6, top: 0, right: 6, bottom: 0 }} alignItems="center" justifyContent="space-between">
                <Label text="运费" fontSize={10.5} color={theme.mutedText} verticalAlign="center" />
                <Label text={detail.shippingFee} fontSize={11} color={theme.bodyText} verticalAlign="center" />
              </Panel>
              <Panel direction="row" height={20} padding={{ left: 6, top: 0, right: 6, bottom: 0 }} alignItems="center" justifyContent="space-between">
                <Label text="优惠" fontSize={10.5} color={theme.mutedText} verticalAlign="center" />
                <Label text={detail.discount} fontSize={11} color={theme.bodyText} verticalAlign="center" />
              </Panel>

              {/* Highlighted Paid Amount Row */}
              <Panel
                direction="row"
                height={34}
                cornerRadius={10}
                background="#E0EEFF99"
                borderColor="#FFFFFFDC"
                border={{ left: 1, top: 1, right: 1, bottom: 1 }}
                padding={{ left: 10, top: 0, right: 10, bottom: 0 }}
                alignItems="center"
                justifyContent="space-between"
              >
                <Label text="实付金额" fontSize={12.5} bold={true} color={theme.titleText} verticalAlign="center" />
                <Label text={detail.paidAmount} fontSize={14.5} bold={true} color={theme.titleText} verticalAlign="center" />
              </Panel>
            </Panel>
          </Panel>
        </Panel>

        {/* Right Column: Address + Logistics + Payment + Action Buttons */}
        <Panel
          direction="column"
          width={286}
          minWidth={286}
          flexShrink={0}
          padding={0}
          spacing={10}
          alignItems="stretch"
        >
          {/* 收货地址 Card */}
          <Panel
            direction="column"
            height={112}
            minHeight={112}
            background={theme.cardBg}
            backdropBlur={theme.cardBlur}
            borderColor={theme.cardBorder}
            border={{ left: 1, top: 1, right: 1, bottom: 1 }}
            cornerRadius={16}
            shadowBlur={12}
            shadowOffsetY={4}
            shadowColor={theme.cardShadow}
            padding={{ left: 14, top: 10, right: 14, bottom: 10 }}
            spacing={6}
            alignItems="stretch"
          >
            <Panel direction="row" height={22} padding={0} spacing={6} alignItems="center">
              <Icon name="map-pin" size={13} color={theme.bodyText} strokeWidth={1.8} />
              <Label text="收货地址" fontSize={12.5} bold={true} color={theme.titleText} verticalAlign="center" />
            </Panel>

            <Panel direction="row" height={22} padding={0} alignItems="center" justifyContent="space-between">
              <Panel direction="row" flexGrow={1} flexBasis={0} padding={0} spacing={6} alignItems="center">
                <Icon name="user" size={12} color={theme.mutedText} strokeWidth={1.8} />
                <Label
                  text={`${detail.recipient}  ${detail.phone}`}
                  fontSize={11}
                  bold={true}
                  color={theme.titleText}
                  verticalAlign="center"
                />
              </Panel>
              {detail.isDefaultAddress ? (
                <Badge
                  text="默认地址"
                  fontSize={9}
                  cornerRadius={8}
                  background="#DBEAFEE6"
                  color={theme.brandBlue}
                  borderColor="#BFDBFE"
                />
              ) : null}
            </Panel>

            <Panel direction="column" padding={{ left: 18, top: 0, right: 0, bottom: 0 }} spacing={2}>
              <Label text={detail.addressLine1} fontSize={10} color={theme.bodyText} />
              <Label text={detail.addressLine2} fontSize={10} color={theme.mutedText} />
            </Panel>
          </Panel>

          {/* 物流跟踪 Card */}
          <Panel
            direction="column"
            height={132}
            minHeight={132}
            background={theme.cardBg}
            backdropBlur={theme.cardBlur}
            borderColor={theme.cardBorder}
            border={{ left: 1, top: 1, right: 1, bottom: 1 }}
            cornerRadius={16}
            shadowBlur={12}
            shadowOffsetY={4}
            shadowColor={theme.cardShadow}
            padding={{ left: 14, top: 10, right: 14, bottom: 10 }}
            spacing={8}
            alignItems="stretch"
          >
            <Panel direction="row" height={22} padding={0} alignItems="center" justifyContent="space-between">
              <Label text="物流跟踪" fontSize={12.5} bold={true} color={theme.titleText} verticalAlign="center" />
              <Label text={detail.logisticsHint} fontSize={9.5} color={theme.mutedText} verticalAlign="center" />
            </Panel>

            <Panel direction="column" flexGrow={1} flexBasis={0} padding={0} spacing={8} justifyContent="center">
              {detail.logisticsEvents.map((ev) => (
                <Panel key={ev.status} direction="row" height={18} padding={0} spacing={8} alignItems="center">
                  <Panel
                    width={8}
                    minWidth={8}
                    height={8}
                    cornerRadius={4}
                    background={ev.done ? theme.brandBlue : "transparent"}
                    borderColor={ev.done ? theme.brandBlue : theme.subtleText}
                    border={{ left: 1.5, top: 1.5, right: 1.5, bottom: 1.5 }}
                    padding={0}
                  />
                  <Label
                    text={ev.status}
                    width={42}
                    minWidth={42}
                    fontSize={10.5}
                    bold={ev.done}
                    color={ev.done ? theme.titleText : theme.mutedText}
                    verticalAlign="center"
                  />
                  <Label
                    text={ev.time}
                    width={92}
                    minWidth={92}
                    fontSize={9.5}
                    color={theme.subtleText}
                    verticalAlign="center"
                  />
                  <Label
                    text={ev.desc}
                    flexGrow={1}
                    flexBasis={0}
                    fontSize={10}
                    color={ev.done ? theme.bodyText : theme.mutedText}
                    horizontalAlign="end"
                    verticalAlign="center"
                  />
                </Panel>
              ))}
            </Panel>
          </Panel>

          {/* 支付信息 Card */}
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
            padding={{ left: 14, top: 10, right: 14, bottom: 10 }}
            spacing={8}
            justifyContent="start"
            alignItems="stretch"
          >
            <Label text="支付信息" fontSize={12.5} bold={true} color={theme.titleText} />

            <Panel direction="column" flexGrow={1} flexBasis={0} padding={0} spacing={6} justifyContent="center" alignItems="stretch">
              <Panel direction="row" height={18} padding={0} alignItems="center" justifyContent="space-between">
                <Label text="支付方式" fontSize={10} color={theme.mutedText} verticalAlign="center" />
                <Label text={detail.payMethod} fontSize={10.5} bold={true} color={theme.titleText} verticalAlign="center" />
              </Panel>
              <Panel direction="row" height={18} padding={0} alignItems="center" justifyContent="space-between">
                <Label text="支付时间" fontSize={10} color={theme.mutedText} verticalAlign="center" />
                <Label text={detail.payTime} fontSize={10} color={theme.bodyText} verticalAlign="center" />
              </Panel>
              <Panel direction="row" height={18} padding={0} alignItems="center" justifyContent="space-between">
                <Label text="支付金额" fontSize={10} color={theme.mutedText} verticalAlign="center" />
                <Label text={detail.payAmountText} fontSize={10.5} bold={true} color={theme.titleText} verticalAlign="center" />
              </Panel>
              <Panel direction="row" height={18} padding={0} alignItems="center" justifyContent="space-between">
                <Label text="交易单号" fontSize={10} color={theme.mutedText} verticalAlign="center" />
                <Label text={detail.tradeNo} fontSize={9.5} color={theme.bodyText} verticalAlign="center" />
              </Panel>
            </Panel>

            <Panel
              direction="row"
              height={28}
              cornerRadius={10}
              background="#E0EEFF88"
              borderColor="#FFFFFFCC"
              border={{ left: 1, top: 1, right: 1, bottom: 1 }}
              padding={0}
              alignItems="center"
              justifyContent="center"
            >
              <Label text={detail.payBannerText} fontSize={10} color={theme.brandBlue} verticalAlign="center" />
            </Panel>
          </Panel>

          {/* Bottom Action Buttons */}
          <Panel direction="row" height={34} minHeight={34} padding={0} spacing={8} alignItems="stretch">
            <Panel
              direction="row"
              flexGrow={1}
              flexBasis={0}
              cornerRadius={12}
              gradientStart="#60A5FA"
              gradientEnd="#3B82F6"
              gradientAngle={135}
              shadowBlur={10}
              shadowOffsetY={3}
              shadowColor="#3B82F644"
              padding={0}
              spacing={6}
              alignItems="center"
              justifyContent="center"
              onClick={() => onActionToast(`正在生成订单 ${detail.orderNo} 打印预览...`)}
            >
              <Icon name="printer" size={13} color="#FFFFFF" strokeWidth={1.9} />
              <Label text="打印订单" fontSize={11} bold={true} color="#FFFFFF" verticalAlign="center" />
            </Panel>

            <Panel
              direction="row"
              width={74}
              minWidth={74}
              flexShrink={0}
              cornerRadius={12}
              background={theme.cardBg}
              borderColor={theme.cardBorder}
              border={{ left: 1, top: 1, right: 1, bottom: 1 }}
              padding={0}
              spacing={5}
              alignItems="center"
              justifyContent="center"
              onClick={() => onActionToast(`已提交订单 ${detail.orderNo} 退款申请`)}
            >
              <Icon name="rotate-ccw" size={12} color={theme.bodyText} strokeWidth={1.8} />
              <Label text="退款" fontSize={10.5} color={theme.bodyText} verticalAlign="center" />
            </Panel>

            <Panel
              direction="row"
              width={74}
              minWidth={74}
              flexShrink={0}
              cornerRadius={12}
              background={theme.cardBg}
              borderColor={theme.cardBorder}
              border={{ left: 1, top: 1, right: 1, bottom: 1 }}
              padding={0}
              spacing={5}
              alignItems="center"
              justifyContent="center"
              onClick={() => onActionToast(`已打开订单 ${detail.orderNo} 备注编辑器`)}
            >
              <Icon name="edit" size={12} color={theme.bodyText} strokeWidth={1.8} />
              <Label text="备注" fontSize={10.5} color={theme.bodyText} verticalAlign="center" />
            </Panel>
          </Panel>
        </Panel>
      </Panel>
    </Panel>
  );
}
