import {
  createElement,
  useState,
  useMemo,
  render,
  setWindowTitle,
} from "../../runtime/index.ts";
import { Panel, Label, Button, Icon } from "../../runtime/index.ts";

import { NEXORA_GLASS_THEMES, GlassMode } from "./theme.ts";
import {
  ChannelFilter,
  KPI_CARDS_30D,
  KPI_CARDS_7D,
  NAV_ITEMS,
  NavTabId,
  RECENT_ORDERS,
  RangeKey,
  SourcePeriodKey,
  getOrderDetail,
} from "./data/mockData.ts";
import { GlassSidebar } from "./components/GlassSidebar.tsx";
import { GlassHeader } from "./components/GlassHeader.tsx";
import { KpiStrip } from "./components/KpiStrip.tsx";
import { RevenueTrendCard } from "./components/RevenueTrendCard.tsx";
import { UserSourceCard } from "./components/UserSourceCard.tsx";
import { ProjectProgressCard } from "./components/ProjectProgressCard.tsx";
import { RecentOrdersCard } from "./components/RecentOrdersCard.tsx";
import { DataCompareCard } from "./components/DataCompareCard.tsx";
import { OrderDetailView } from "./components/OrderDetailView.tsx";

const CHANNELS: ChannelFilter[] = ["全部渠道", "线上商城", "企业直购"];

export function NexoraGlassDashboardApp({
  initialTab = "dashboard",
}: {
  initialTab?: NavTabId;
} = {}) {
  const [glassMode, setGlassMode] = useState<GlassMode>("fluid");
  const [activeTab, setActiveTab] = useState<NavTabId>(initialTab);
  const [searchText, setSearchText] = useState("");
  const [range, setRange] = useState<RangeKey>("7d");
  const [sourcePeriod, setSourcePeriod] = useState<SourcePeriodKey>("thisMonth");
  const [channelIdx, setChannelIdx] = useState(0);
  const [selectedOrderId, setSelectedOrderId] = useState(RECENT_ORDERS[0].id);
  const [toastMsg, setToastMsg] = useState("");

  const theme = NEXORA_GLASS_THEMES[glassMode];
  const channelFilter = CHANNELS[channelIdx];
  const kpiCards = range === "7d" ? KPI_CARDS_7D : KPI_CARDS_30D;

  const filteredOrders = useMemo(() => {
    return RECENT_ORDERS.filter((o) => {
      if (channelFilter !== "全部渠道" && o.channel !== channelFilter) {
        return false;
      }
      const q = searchText.trim().toLowerCase();
      if (!q) return true;
      return (
        o.id.toLowerCase().includes(q) ||
        o.customer.toLowerCase().includes(q) ||
        o.product.toLowerCase().includes(q) ||
        o.status.toLowerCase().includes(q)
      );
    });
  }, [channelFilter, searchText]);

  const activeNav = NAV_ITEMS.find((n) => n.id === activeTab) || NAV_ITEMS[0];

  const handleToggleGlassMode = () => {
    setGlassMode((prev) => {
      const next: GlassMode = prev === "fluid" ? "acrylic" : "fluid";
      setToastMsg(
        next === "acrylic"
          ? "已切换至「桌面透视亚克力」模式 (Window Acrylic)"
          : "已切换至「流光毛玻璃」模式 (Skia Backdrop Blur)"
      );
      return next;
    });
  };

  return (
    <Panel
      direction="column"
      flexGrow={1}
      flexBasis={0}
      windowChrome={glassMode === "acrylic" ? "custom" : "layered"}
      windowBackdrop={glassMode === "acrylic" ? "acrylic" : "none"}
      background="transparent"
      padding={glassMode === "acrylic" ? 0 : 10}
      spacing={0}
      alignItems="stretch"
    >
      <Panel
        direction="row"
        flexGrow={1}
        flexBasis={0}
        backgroundImage={glassMode === "fluid" ? "images/nexora_glass_bg.png" : ""}
        background={theme.shellOverlayBg}
        borderColor={theme.shellBorder}
        border={{ left: 1, top: 1, right: 1, bottom: 1 }}
        cornerRadius={glassMode === "acrylic" ? 0 : 18}
        padding={0}
        spacing={0}
        alignItems="stretch"
      >
      {/* Left Frosted Glass Sidebar */}
      <GlassSidebar
        theme={theme}
        activeTab={activeTab}
        onSelectTab={(id) => {
          setActiveTab(id);
          setToastMsg("");
        }}
      />

      {/* Right Glass Workspace */}
      <Panel
        direction="column"
        flexGrow={1}
        flexBasis={0}
        padding={{ left: 14, top: 10, right: 14, bottom: 12 }}
        spacing={10}
        alignItems="stretch"
      >
        <GlassHeader
          theme={theme}
          glassMode={glassMode}
          pageTitle={activeNav.label}
          subtitle="欢迎回来，Alex！以下是您的业务数据概览。"
          breadcrumb={
            activeTab === "orders"
              ? {
                  parentLabel: "订单管理",
                  currentLabel: "订单详情",
                  onBack: () => {
                    setActiveTab("dashboard");
                    setToastMsg("");
                  },
                }
              : undefined
          }
          searchText={searchText}
          onSearchChange={setSearchText}
          onToggleGlassMode={handleToggleGlassMode}
          onBellClick={() => setToastMsg("系统通知：今日营收较昨日环比增长 +12.5%")}
        />

        {activeTab === "dashboard" ? (
          <Panel direction="column" flexGrow={1} flexBasis={0} padding={0} spacing={12} alignItems="stretch">
            {/* Row 1: 4 KPI Cards with Smooth Gradient Sparklines */}
            <KpiStrip
              theme={theme}
              cards={kpiCards}
              onCardClick={(id) => setToastMsg(`已聚焦 KPI 指标卡片：${id}`)}
            />

            {/* Row 2: Revenue Trend (Left Wide) + User Source Donut & Project Progress (Right) */}
            <Panel
              direction="row"
              height={292}
              minHeight={292}
              padding={0}
              spacing={12}
              alignItems="stretch"
            >
              <RevenueTrendCard
                theme={theme}
                range={range}
                onToggleRange={() => setRange((r) => (r === "7d" ? "30d" : "7d"))}
              />

              <Panel
                direction="column"
                width={296}
                minWidth={296}
                flexShrink={0}
                padding={0}
                spacing={10}
                alignItems="stretch"
              >
                <UserSourceCard
                  theme={theme}
                  period={sourcePeriod}
                  onTogglePeriod={() =>
                    setSourcePeriod((p) => (p === "thisMonth" ? "lastMonth" : "thisMonth"))
                  }
                />
                <ProjectProgressCard
                  theme={theme}
                  onViewAll={() => setActiveTab("analytics")}
                />
              </Panel>
            </Panel>

            {/* Row 3: Recent Orders Table (Left) + Data Comparison Bar & Radar (Right) */}
            <Panel direction="row" flexGrow={1} flexBasis={0} padding={0} spacing={12} alignItems="stretch">
              <RecentOrdersCard
                theme={theme}
                orders={filteredOrders}
                channelFilter={channelFilter}
                selectedOrderId={selectedOrderId}
                onCycleChannel={() => setChannelIdx((i) => (i + 1) % CHANNELS.length)}
                onSelectOrder={(id) => {
                  setSelectedOrderId(id);
                  setActiveTab("orders");
                  setToastMsg("");
                }}
              />
              <DataCompareCard
                theme={theme}
                range={range}
                onToggleRange={() => setRange((r) => (r === "7d" ? "30d" : "7d"))}
              />
            </Panel>
          </Panel>
        ) : activeTab === "orders" ? (
          <OrderDetailView
            theme={theme}
            detail={getOrderDetail(selectedOrderId)}
            onActionToast={setToastMsg}
          />
        ) : (
          /* Secondary Glass View when clicking other sidebar modules */
          <Panel
            direction="column"
            flexGrow={1}
            flexBasis={0}
            background={theme.cardBg}
            backdropBlur={theme.cardBlur}
            borderColor={theme.cardBorder}
            border={{ left: 1, top: 1, right: 1, bottom: 1 }}
            cornerRadius={18}
            padding={28}
            spacing={14}
            alignItems="start"
          >
            <Panel direction="row" padding={0} spacing={10} alignItems="center">
              <Panel
                direction="row"
                width={40}
                height={40}
                cornerRadius={12}
                gradientStart="#4B7CF5"
                gradientEnd="#8B5CF6"
                gradientAngle={135}
                padding={0}
                alignItems="center"
                justifyContent="center"
              >
                <Icon name={activeNav.icon} size={18} color="#FFFFFF" />
              </Panel>
              <Panel direction="column" padding={0} spacing={2}>
                <Label text={activeNav.label} fontSize={18} bold={true} color={theme.titleText} />
                <Label
                  text={`当前玻璃模式：${theme.modeLabel} · 时间粒度：${range === "7d" ? "近7天" : "近30天"}`}
                  fontSize={11}
                  color={theme.mutedText}
                />
              </Panel>
            </Panel>

            <Label
              text={`正在预览「${activeNav.label}」毛玻璃子页面。可随时通过左侧导航栏或下方按钮返回主仪表盘。`}
              fontSize={12}
              color={theme.bodyText}
            />

            <Button
              text="返回仪表盘"
              fontSize={11.5}
              cornerRadius={10}
              background={theme.brandBlue}
              color="#FFFFFF"
              borderColor={theme.brandBlue}
              onClick={() => setActiveTab("dashboard")}
            />
          </Panel>
        )}

        {toastMsg ? (
          <Panel
            direction="row"
            height={24}
            background={theme.pillBg}
            borderColor={theme.pillBorder}
            border={{ left: 1, top: 1, right: 1, bottom: 1 }}
            cornerRadius={10}
            padding={{ left: 12, top: 0, right: 10, bottom: 0 }}
            alignItems="center"
            justifyContent="space-between"
          >
            <Label text={toastMsg} fontSize={10} color={theme.brandBlue} verticalAlign="center" />
            <Panel width={18} height={18} padding={0} alignItems="center" justifyContent="center" onClick={() => setToastMsg("")}>
              <Icon name="x" size={10} color={theme.brandBlue} />
            </Panel>
          </Panel>
        ) : null}
      </Panel>
    </Panel>
    </Panel>
  );
}

setWindowTitle("Nexora - 玻璃感智能业务仪表盘");
render(<NexoraGlassDashboardApp />);

