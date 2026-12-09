export type NavTabId =
  | "dashboard"
  | "analytics"
  | "orders"
  | "users"
  | "products"
  | "marketing"
  | "finance"
  | "settings";

export interface NavItem {
  id: NavTabId;
  label: string;
  icon: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: "dashboard", label: "仪表盘", icon: "home" },
  { id: "analytics", label: "数据分析", icon: "bar-chart" },
  { id: "orders", label: "订单管理", icon: "calendar" },
  { id: "users", label: "用户管理", icon: "user" },
  { id: "products", label: "产品管理", icon: "layers" },
  { id: "marketing", label: "营销中心", icon: "megaphone" },
  { id: "finance", label: "财务报表", icon: "file-text" },
  { id: "settings", label: "系统设置", icon: "settings" },
];

export interface KpiCardData {
  id: string;
  title: string;
  value: string;
  delta: string;
  isUp: boolean;
  deltaColor: string;
  icon: string;
  iconBg: string;
  iconColor: string;
  lineColor: string;
  points: number[];
}

export const KPI_CARDS_7D: KpiCardData[] = [
  {
    id: "revenue",
    title: "总营收",
    value: "¥ 2,680,000",
    delta: "↑ 12.5%",
    isUp: true,
    deltaColor: "#EF6A5B",
    icon: "credit-card",
    iconBg: "#20C997",
    iconColor: "#FFFFFF",
    lineColor: "#20C997",
    points: [36, 42, 34, 48, 45, 58, 72],
  },
  {
    id: "orders",
    title: "订单量",
    value: "12,560",
    delta: "↑ 8.2%",
    isUp: true,
    deltaColor: "#EF6A5B",
    icon: "shopping-bag",
    iconBg: "#8B5CF6",
    iconColor: "#FFFFFF",
    lineColor: "#8B5CF6",
    points: [28, 34, 31, 46, 52, 49, 68],
  },
  {
    id: "users",
    title: "活跃用户",
    value: "28,430",
    delta: "↑ 15.3%",
    isUp: true,
    deltaColor: "#14B8A6",
    icon: "users",
    iconBg: "#3B82F6",
    iconColor: "#FFFFFF",
    lineColor: "#3B82F6",
    points: [24, 30, 38, 42, 54, 62, 76],
  },
  {
    id: "conversion",
    title: "转化率",
    value: "3.24%",
    delta: "↓ 2.1%",
    isUp: false,
    deltaColor: "#14B8A6",
    icon: "trending-up",
    iconBg: "#F97316",
    iconColor: "#FFFFFF",
    lineColor: "#F97316",
    points: [54, 46, 52, 48, 60, 42, 45],
  },
];

export const KPI_CARDS_30D: KpiCardData[] = [
  { ...KPI_CARDS_7D[0], value: "¥ 9,840,000", delta: "↑ 18.4%", points: [30, 38, 44, 52, 60, 74, 86] },
  { ...KPI_CARDS_7D[1], value: "48,920", delta: "↑ 11.7%", points: [32, 36, 48, 54, 58, 64, 79] },
  { ...KPI_CARDS_7D[2], value: "96,150", delta: "↑ 22.1%", points: [22, 35, 42, 56, 65, 76, 92] },
  { ...KPI_CARDS_7D[3], value: "3.68%", delta: "↑ 0.4%", isUp: true, deltaColor: "#EF6A5B", points: [42, 46, 50, 52, 58, 61, 66] },
];

export type RangeKey = "7d" | "30d";
export type SourcePeriodKey = "thisMonth" | "lastMonth";

export const REVENUE_TREND_DATA: Record<
  RangeKey,
  { categories: string[]; revenue: number[]; orders: number[] }
> = {
  "7d": {
    categories: ["04/01", "04/02", "04/03", "04/04", "04/05", "04/06", "04/07"],
    revenue: [580, 1080, 820, 1340, 1660, 1320, 1890],
    orders: [310, 660, 490, 960, 1180, 840, 1210],
  },
  "30d": {
    categories: ["第1周", "第2周", "第3周", "第4周"],
    revenue: [1120, 1480, 1720, 2140],
    orders: [690, 890, 1050, 1380],
  },
};

export interface UserSourceSlice {
  label: string;
  pct: string;
  value: number;
  color: string;
}

export const USER_SOURCE_DATA: Record<
  SourcePeriodKey,
  { totalText: string; slices: UserSourceSlice[] }
> = {
  thisMonth: {
    totalText: "28,430",
    slices: [
      { label: "自然搜索", pct: "36.2%", value: 36.2, color: "#4B7CF5" },
      { label: "社交媒体", pct: "24.5%", value: 24.5, color: "#38D0C2" },
      { label: "直接访问", pct: "18.3%", value: 18.3, color: "#9F6CF7" },
      { label: "广告投放", pct: "12.1%", value: 12.1, color: "#F77E5E" },
      { label: "其他", pct: "8.9%", value: 8.9, color: "#F5B546" },
    ],
  },
  lastMonth: {
    totalText: "24,650",
    slices: [
      { label: "自然搜索", pct: "33.8%", value: 33.8, color: "#4B7CF5" },
      { label: "社交媒体", pct: "26.1%", value: 26.1, color: "#38D0C2" },
      { label: "直接访问", pct: "19.0%", value: 19.0, color: "#9F6CF7" },
      { label: "广告投放", pct: "13.4%", value: 13.4, color: "#F77E5E" },
      { label: "其他", pct: "7.7%", value: 7.7, color: "#F5B546" },
    ],
  },
};

export interface ProjectProgressItem {
  id: string;
  name: string;
  percent: number;
  startColor: string;
  endColor: string;
}

export const PROJECT_PROGRESS_ITEMS: ProjectProgressItem[] = [
  { id: "pr1", name: "产品研发", percent: 78, startColor: "#638EFF", endColor: "#38C2F5" },
  { id: "pr2", name: "营销活动", percent: 62, startColor: "#38D0C2", endColor: "#5CE1E6" },
  { id: "pr3", name: "客户拓展", percent: 45, startColor: "#9F6CF7", endColor: "#C589FB" },
  { id: "pr4", name: "系统升级", percent: 88, startColor: "#F97316", endColor: "#FB923C" },
];

export type OrderStatus = "已支付" | "待发货" | "已发货";
export type ChannelFilter = "全部渠道" | "线上商城" | "企业直购";

export interface OrderRecord {
  id: string;
  customer: string;
  product: string;
  amount: string;
  status: OrderStatus;
  time: string;
  channel: "线上商城" | "企业直购";
}

export const RECENT_ORDERS: OrderRecord[] = [
  {
    id: "#ORD20240407001",
    customer: "张三",
    product: "智能手表 Pro",
    amount: "¥ 2,199",
    status: "已支付",
    time: "2024-04-07 14:23",
    channel: "线上商城",
  },
  {
    id: "#ORD20240407002",
    customer: "李四",
    product: "无线耳机",
    amount: "¥ 599",
    status: "待发货",
    time: "2024-04-07 13:56",
    channel: "线上商城",
  },
  {
    id: "#ORD20240407003",
    customer: "王五",
    product: "智能音箱",
    amount: "¥ 899",
    status: "已发货",
    time: "2024-04-07 12:34",
    channel: "企业直购",
  },
  {
    id: "#ORD20240407004",
    customer: "赵六",
    product: "摄像头",
    amount: "¥ 1,299",
    status: "已支付",
    time: "2024-04-07 11:08",
    channel: "企业直购",
  },
  {
    id: "#ORD20240407005",
    customer: "陈七",
    product: "智能灯泡",
    amount: "¥ 199",
    status: "待发货",
    time: "2024-04-07 10:15",
    channel: "线上商城",
  },
];

export const DATA_COMPARE_BAR: Record<
  RangeKey,
  { categories: string[]; revenue: number[]; orders: number[] }
> = {
  "7d": {
    categories: ["04/01", "04/02", "04/03", "04/04", "04/05", "04/06", "04/07"],
    revenue: [920, 1480, 1340, 1280, 1680, 1420, 1840],
    orders: [620, 840, 720, 760, 1140, 880, 1240],
  },
  "30d": {
    categories: ["第1周", "第2周", "第3周", "第4周"],
    revenue: [1150, 1420, 1690, 1980],
    orders: [740, 910, 1120, 1320],
  },
};

export const RADAR_COMPARE_DATA: Record<RangeKey, { categories: string[]; values: number[] }> = {
  "7d": {
    categories: ["营收", "订单量", "用户增长", "转化率", "客单价"],
    values: [88, 76, 82, 68, 79],
  },
  "30d": {
    categories: ["营收", "订单量", "用户增长", "转化率", "客单价"],
    values: [94, 84, 90, 76, 85],
  },
};

export interface OrderDetailItem {
  id: string;
  name: string;
  spec: string;
  unitPrice: string;
  qty: number;
  subtotal: string;
  previewType: "sparkline" | "donut";
}

export interface OrderStepItem {
  label: string;
  time: string;
  icon: string;
  state: "done" | "active" | "pending";
}

export interface LogisticsEvent {
  status: string;
  time: string;
  desc: string;
  done: boolean;
}

export interface OrderDetailData {
  orderNo: string;
  statusBadge: string;
  statusType: OrderStatus;
  steps: OrderStepItem[];
  items: OrderDetailItem[];
  goodsTotal: string;
  shippingFee: string;
  discount: string;
  paidAmount: string;
  recipient: string;
  phone: string;
  isDefaultAddress: boolean;
  addressLine1: string;
  addressLine2: string;
  logisticsHint: string;
  logisticsEvents: LogisticsEvent[];
  payMethod: string;
  payTime: string;
  payAmountText: string;
  tradeNo: string;
  payBannerText: string;
}

export const DEFAULT_ORDER_DETAIL: OrderDetailData = {
  orderNo: "#ORD20240707001",
  statusBadge: "已付款",
  statusType: "已支付",
  steps: [
    { label: "提交订单", time: "2024-07-07 14:23", icon: "clipboard", state: "done" },
    { label: "付款成功", time: "2024-07-07 14:28", icon: "credit-card", state: "active" },
    { label: "商品发货", time: "待更新", icon: "truck", state: "pending" },
    { label: "确认收货", time: "待更新", icon: "mail", state: "pending" },
  ],
  items: [
    {
      id: "item-1",
      name: "营收趋势",
      spec: "趋势分析 · 高级版",
      unitPrice: "2,680.00",
      qty: 1,
      subtotal: "2,680.00",
      previewType: "sparkline",
    },
    {
      id: "item-2",
      name: "用户来源占比",
      spec: "数据分析 · 团队版",
      unitPrice: "1,299.00",
      qty: 1,
      subtotal: "1,299.00",
      previewType: "donut",
    },
  ],
  goodsTotal: "3,979.00",
  shippingFee: "0.00",
  discount: "- 200.00",
  paidAmount: "3,779.00",
  recipient: "张三",
  phone: "138 0000 0000",
  isDefaultAddress: true,
  addressLine1: "浙江省杭州市西湖区文三路 100 号",
  addressLine2: "未来科技城 A 座 1203 室",
  logisticsHint: "暂无物流信息",
  logisticsEvents: [
    { status: "已下单", time: "2024-07-07 14:23", desc: "订单已提交", done: true },
    { status: "已付款", time: "2024-07-07 14:28", desc: "支付成功", done: true },
    { status: "待发货", time: "--", desc: "等待商家发货", done: false },
  ],
  payMethod: "支付宝",
  payTime: "2024-07-07 14:28",
  payAmountText: "3,779.00 元",
  tradeNo: "20240707142800123456",
  payBannerText: "订单已付款，等待发货",
};

export function getOrderDetail(orderId: string): OrderDetailData {
  const found = RECENT_ORDERS.find((o) => o.id === orderId);
  if (!found || found.id === "#ORD20240407001") {
    return DEFAULT_ORDER_DETAIL;
  }
  const numericAmount = found.amount.replace(/[^\d.,]/g, "") + ".00";
  const isShipped = found.status === "已发货";
  const isPending = found.status === "待发货";
  return {
    ...DEFAULT_ORDER_DETAIL,
    orderNo: found.id,
    statusBadge: found.status,
    statusType: found.status,
    recipient: found.customer,
    items: [
      {
        id: `${found.id}-1`,
        name: found.product,
        spec: `${found.channel} · 标准版`,
        unitPrice: numericAmount,
        qty: 1,
        subtotal: numericAmount,
        previewType: "sparkline",
      },
    ],
    goodsTotal: numericAmount,
    discount: "0.00",
    paidAmount: numericAmount,
    payAmountText: `${numericAmount} 元`,
    payTime: found.time,
    logisticsHint: isShipped ? "顺丰速运 · SF14820931" : "暂无物流信息",
    payBannerText: isShipped
      ? "商品已发出，运输中"
      : isPending
      ? "订单已确认，等待仓库出库"
      : "订单已付款，等待发货",
    steps: [
      { label: "提交订单", time: found.time, icon: "clipboard", state: "done" },
      { label: "付款成功", time: found.time, icon: "credit-card", state: isShipped ? "done" : "active" },
      { label: "商品发货", time: isShipped ? found.time : "待更新", icon: "truck", state: isShipped ? "active" : "pending" },
      { label: "确认收货", time: "待更新", icon: "mail", state: "pending" },
    ],
  };
}

