(() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __moduleCache = /* @__PURE__ */ new WeakMap;
  var __toCommonJS = (from) => {
    var entry = __moduleCache.get(from), desc;
    if (entry)
      return entry;
    entry = __defProp({}, "__esModule", { value: true });
    if (from && typeof from === "object" || typeof from === "function")
      __getOwnPropNames(from).map((key) => !__hasOwnProp.call(entry, key) && __defProp(entry, key, {
        get: () => from[key],
        enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable
      }));
    __moduleCache.set(from, entry);
    return entry;
  };
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, {
        get: all[name],
        enumerable: true,
        configurable: true,
        set: (newValue) => all[name] = () => newValue
      });
  };

  // react/demos/nexora_glass_dashboard/index.tsx
  var exports_nexora_glass_dashboard = {};
  __export(exports_nexora_glass_dashboard, {
    NexoraGlassDashboardApp: () => NexoraGlassDashboardApp
  });

  // react/runtime/jsx-runtime.ts
  var Fragment = Symbol.for("ai-win-ui.Fragment");
  function jsx(type, props, key) {
    const safeProps = props ?? {};
    const resolvedKey = key !== undefined && key !== null ? String(key) : safeProps.key !== undefined && safeProps.key !== null ? String(safeProps.key) : null;
    return {
      $$vnode: true,
      type,
      props: safeProps,
      key: resolvedKey
    };
  }
  var jsxDEV = jsx;
  function createElement(type, props, ...children) {
    const nextProps = props ? { ...props } : {};
    if (children.length === 1) {
      nextProps.children = children[0];
    } else if (children.length > 1) {
      nextProps.children = children;
    }
    return jsx(type, nextProps, nextProps.key);
  }
  // react/runtime/components.ts
  var Panel = "Panel";
  var Label = "Label";
  var Button = "Button";
  var TextInput = "TextInput";
  var Badge = "Badge";
  var Icon = "Icon";
  var Image = "Image";
  function Chart(props) {
    const { data, ...rest } = props;
    return createElement("Chart", {
      ...rest,
      chartDataJson: data ? JSON.stringify(data) : props.chartDataJson
    });
  }
  function SparklineChart(props) {
    const { points, ...rest } = props;
    return createElement("SparklineChart", {
      ...rest,
      sparklineValuesJson: points ? JSON.stringify(points) : props.sparklineValuesJson
    });
  }
  // react/runtime/protocol.ts
  var TAG_TO_NODE_TYPE = {
    Panel: 1 /* Panel */,
    ScrollViewer: 2 /* ScrollViewer */,
    Label: 3 /* Label */,
    Button: 4 /* Button */,
    TextInput: 5 /* TextInput */,
    Switch: 6 /* Switch */,
    Slider: 7 /* Slider */,
    Checkbox: 8 /* Checkbox */,
    ProgressBar: 9 /* ProgressBar */,
    Badge: 10 /* Badge */,
    Avatar: 11 /* Avatar */,
    Divider: 12 /* Divider */,
    Icon: 13 /* Icon */,
    Breadcrumb: 14 /* Breadcrumb */,
    BreadcrumbItem: 15 /* BreadcrumbItem */,
    Pagination: 16 /* Pagination */,
    TreeView: 17 /* TreeView */,
    TreeItem: 18 /* TreeItem */,
    FinancialChart: 19 /* FinancialChart */,
    CircularProgress: 20 /* CircularProgress */,
    Image: 21 /* Image */,
    Chart: 22 /* Chart */,
    SparklineChart: 23 /* SparklineChart */
  };
  function parseColor(value) {
    if (typeof value === "number") {
      return value >>> 0;
    }
    const s = value.trim();
    if (s.startsWith("$color.")) {
      return s;
    }
    const lower = s.toLowerCase();
    if (lower === "transparent" || lower === "none") {
      return 0;
    }
    if (s[0] === "#") {
      const hex = s.slice(1);
      if (hex.length === 3) {
        const r = parseInt(hex[0] + hex[0], 16);
        const g = parseInt(hex[1] + hex[1], 16);
        const b = parseInt(hex[2] + hex[2], 16);
        return (255 << 24 | r << 16 | g << 8 | b) >>> 0;
      }
      if (hex.length === 4) {
        const r = parseInt(hex[0] + hex[0], 16);
        const g = parseInt(hex[1] + hex[1], 16);
        const b = parseInt(hex[2] + hex[2], 16);
        const a = parseInt(hex[3] + hex[3], 16);
        return (a << 24 | r << 16 | g << 8 | b) >>> 0;
      }
      if (hex.length === 6) {
        const rgb = parseInt(hex, 16) >>> 0;
        return (4278190080 | rgb) >>> 0;
      }
      if (hex.length === 8) {
        const r = parseInt(hex.slice(0, 2), 16);
        const g = parseInt(hex.slice(2, 4), 16);
        const b = parseInt(hex.slice(4, 6), 16);
        const a = parseInt(hex.slice(6, 8), 16);
        return (a << 24 | r << 16 | g << 8 | b) >>> 0;
      }
    }
    return s;
  }
  function normalizeThickness(v) {
    if (typeof v === "number") {
      return [v, v, v, v];
    }
    if (Array.isArray(v)) {
      if (v.length === 2) {
        const hx2 = v[0] ?? 0;
        const hy2 = v[1] ?? 0;
        return [hx2, hy2, hx2, hy2];
      }
      return [v[0] ?? 0, v[1] ?? 0, v[2] ?? 0, v[3] ?? 0];
    }
    const hx = v.x ?? 0;
    const hy = v.y ?? 0;
    return [v.left ?? hx, v.top ?? hy, v.right ?? hx, v.bottom ?? hy];
  }

  // react/runtime/reconciler.ts
  function nativeApi() {
    return globalThis.__aiNative;
  }
  var PROP_META = {
    id: { id: 1 /* Name */, kind: 5 /* Str */ },
    width: { id: 2 /* Width */, kind: 1 /* Num */, layout: true },
    height: { id: 3 /* Height */, kind: 1 /* Num */, layout: true },
    minWidth: { id: 4 /* MinWidth */, kind: 1 /* Num */, layout: true },
    maxWidth: { id: 5 /* MaxWidth */, kind: 1 /* Num */, layout: true },
    minHeight: { id: 6 /* MinHeight */, kind: 1 /* Num */, layout: true },
    maxHeight: { id: 7 /* MaxHeight */, kind: 1 /* Num */, layout: true },
    flexGrow: { id: 8 /* FlexGrow */, kind: 1 /* Num */, layout: true },
    flexShrink: { id: 9 /* FlexShrink */, kind: 1 /* Num */, layout: true },
    flexBasis: { id: 10 /* FlexBasis */, kind: 1 /* Num */, layout: true },
    alignSelf: { id: 11 /* AlignSelf */, kind: 5 /* Str */, layout: true },
    margin: { id: 12 /* Margin */, kind: 4 /* Thickness */, layout: true },
    border: { id: 13 /* Border */, kind: 4 /* Thickness */, layout: true },
    disabled: { id: 14 /* Disabled */, kind: 2 /* Bool */ },
    tooltip: { id: 15 /* Tooltip */, kind: 5 /* Str */ },
    styleRef: { id: 16 /* StyleRef */, kind: 5 /* Str */ },
    hitTest: { id: 17 /* HitTestRole */, kind: 5 /* Str */ },
    windowChrome: { id: 18 /* WindowChrome */, kind: 5 /* Str */ },
    windowBackdrop: { id: 19 /* WindowBackdrop */, kind: 5 /* Str */, layout: true },
    direction: { id: 20 /* Direction */, kind: 5 /* Str */, layout: true },
    alignItems: { id: 21 /* AlignItems */, kind: 5 /* Str */, layout: true },
    justifyContent: { id: 22 /* JustifyContent */, kind: 5 /* Str */, layout: true },
    wrap: { id: 23 /* Wrap */, kind: 5 /* Str */, layout: true },
    padding: { id: 24 /* Padding */, kind: 4 /* Thickness */, layout: true },
    spacing: { id: 25 /* Spacing */, kind: 1 /* Num */, layout: true },
    cornerRadius: { id: 26 /* CornerRadius */, kind: 1 /* Num */ },
    background: { id: 27 /* Background */, kind: 3 /* Color */ },
    borderColor: { id: 28 /* BorderColor */, kind: 3 /* Color */ },
    shadowBlur: { id: 29 /* ShadowBlur */, kind: 1 /* Num */ },
    shadowOffsetX: { id: 30 /* ShadowOffsetX */, kind: 1 /* Num */ },
    shadowOffsetY: { id: 31 /* ShadowOffsetY */, kind: 1 /* Num */ },
    shadowColor: { id: 32 /* ShadowColor */, kind: 3 /* Color */ },
    gradientStart: { id: 33 /* GradientStart */, kind: 3 /* Color */ },
    gradientEnd: { id: 34 /* GradientEnd */, kind: 3 /* Color */ },
    gradientAngle: { id: 35 /* GradientAngle */, kind: 1 /* Num */ },
    backdropBlur: { id: 36 /* BackdropBlur */, kind: 1 /* Num */ },
    backgroundImage: { id: 37 /* BackgroundImage */, kind: 5 /* Str */ },
    text: { id: 40 /* Text */, kind: 5 /* Str */, seqControlled: true },
    fontSize: { id: 41 /* FontSize */, kind: 1 /* Num */, layout: true },
    color: { id: 42 /* Color */, kind: 3 /* Color */ },
    foreground: { id: 43 /* Foreground */, kind: 3 /* Color */ },
    fontWeight: { id: 44 /* FontWeight */, kind: 1 /* Num */ },
    bold: { id: 45 /* Bold */, kind: 2 /* Bool */ },
    italic: { id: 46 /* Italic */, kind: 2 /* Bool */ },
    ellipsis: { id: 47 /* Ellipsis */, kind: 2 /* Bool */ },
    horizontalAlign: { id: 48 /* HorizontalAlign */, kind: 5 /* Str */ },
    verticalAlign: { id: 49 /* VerticalAlign */, kind: 5 /* Str */ },
    placeholder: { id: 50 /* Placeholder */, kind: 5 /* Str */ },
    placeholderColor: { id: 51 /* PlaceholderColor */, kind: 3 /* Color */ },
    focusBorderColor: { id: 52 /* FocusBorderColor */, kind: 3 /* Color */ },
    checked: { id: 60 /* Checked */, kind: 2 /* Bool */, seqControlled: true },
    value: { id: 61 /* Value */, kind: 1 /* Num */, seqControlled: true },
    min: { id: 62 /* Min */, kind: 1 /* Num */ },
    max: { id: 63 /* Max */, kind: 1 /* Num */ },
    step: { id: 64 /* Step */, kind: 1 /* Num */ },
    showValueText: { id: 65 /* ShowValueText */, kind: 2 /* Bool */ },
    barHeight: { id: 66 /* BarHeight */, kind: 1 /* Num */ },
    trackColor: { id: 67 /* TrackColor */, kind: 3 /* Color */ },
    fillColor: { id: 68 /* FillColor */, kind: 3 /* Color */ },
    thumbColor: { id: 69 /* ThumbColor */, kind: 3 /* Color */ },
    activeColor: { id: 70 /* ActiveColor */, kind: 3 /* Color */ },
    inactiveColor: { id: 71 /* InactiveColor */, kind: 3 /* Color */ },
    hoverColor: { id: 72 /* HoverColor */, kind: 3 /* Color */ },
    highlightColor: { id: 73 /* HighlightColor */, kind: 3 /* Color */ },
    variant: { id: 80 /* Variant */, kind: 5 /* Str */ },
    dot: { id: 81 /* Dot */, kind: 2 /* Bool */, layout: true },
    icon: { id: 82 /* Icon */, kind: 5 /* Str */ },
    size: { id: 83 /* Size */, kind: 1 /* Num */, layout: true },
    circle: { id: 84 /* Circle */, kind: 2 /* Bool */ },
    status: { id: 85 /* Status */, kind: 5 /* Str */ },
    initials: { id: 86 /* Initials */, kind: 5 /* Str */ },
    vertical: { id: 87 /* Vertical */, kind: 2 /* Bool */, layout: true },
    dashed: { id: 88 /* Dashed */, kind: 2 /* Bool */ },
    thickness: { id: 89 /* ThicknessVal */, kind: 1 /* Num */, layout: true },
    strokeWidth: { id: 90 /* StrokeWidth */, kind: 1 /* Num */ },
    fill: { id: 91 /* Fill */, kind: 3 /* Color */ },
    separator: { id: 100 /* Separator */, kind: 5 /* Str */, layout: true },
    separatorColor: { id: 101 /* SeparatorColor */, kind: 3 /* Color */ },
    active: { id: 102 /* Active */, kind: 2 /* Bool */ },
    href: { id: 103 /* Href */, kind: 5 /* Str */ },
    current: { id: 104 /* Current */, kind: 1 /* Num */, seqControlled: true },
    total: { id: 105 /* Total */, kind: 1 /* Num */, layout: true },
    pageSize: { id: 106 /* PageSize */, kind: 1 /* Num */, layout: true },
    showTotal: { id: 107 /* ShowTotal */, kind: 2 /* Bool */, layout: true },
    itemSize: { id: 108 /* ItemSize */, kind: 1 /* Num */, layout: true },
    activeTextColor: { id: 109 /* ActiveTextColor */, kind: 3 /* Color */ },
    disabledColor: { id: 110 /* DisabledColor */, kind: 3 /* Color */ },
    showLines: { id: 111 /* ShowLines */, kind: 2 /* Bool */ },
    showCheckBox: { id: 112 /* ShowCheckBox */, kind: 2 /* Bool */ },
    itemHeight: { id: 113 /* ItemHeight */, kind: 1 /* Num */ },
    indentWidth: { id: 114 /* IndentWidth */, kind: 1 /* Num */ },
    expanded: { id: 115 /* Expanded */, kind: 2 /* Bool */ },
    selected: { id: 116 /* Selected */, kind: 2 /* Bool */ },
    header: { id: 117 /* Header */, kind: 5 /* Str */ },
    selectedBackground: { id: 118 /* SelectedBackground */, kind: 3 /* Color */ },
    hoverBackground: { id: 119 /* HoverBackground */, kind: 3 /* Color */ },
    lineColor: { id: 120 /* LineColor */, kind: 3 /* Color */ },
    glyphColor: { id: 121 /* GlyphColor */, kind: 3 /* Color */ },
    scrollX: { id: 130 /* ScrollX */, kind: 2 /* Bool */, layout: true },
    scrollY: { id: 131 /* ScrollY */, kind: 2 /* Bool */, layout: true },
    showScrollbars: { id: 132 /* ShowScrollbars */, kind: 2 /* Bool */ },
    barThickness: { id: 133 /* BarThickness */, kind: 1 /* Num */ },
    onText: { id: 134 /* OnText */, kind: 5 /* Str */ },
    offText: { id: 135 /* OffText */, kind: 5 /* Str */ },
    label: { id: 136 /* LabelText */, kind: 5 /* Str */ },
    mode: { id: 140 /* ChartMode */, kind: 5 /* Str */ },
    preClose: { id: 141 /* PreClose */, kind: 1 /* Num */ },
    modernTheme: { id: 142 /* ModernTheme */, kind: 2 /* Bool */ },
    showCrosshair: { id: 143 /* ShowCrosshair */, kind: 2 /* Bool */ },
    showHeaderInfo: { id: 144 /* ShowHeaderInfo */, kind: 2 /* Bool */ },
    symbolName: { id: 145 /* SymbolName */, kind: 5 /* Str */ },
    periodLabel: { id: 146 /* PeriodLabel */, kind: 5 /* Str */ },
    textColor: { id: 74 /* TextColor */, kind: 3 /* Color */ },
    src: { id: 150 /* Src */, kind: 5 /* Str */ },
    source: { id: 150 /* Src */, kind: 5 /* Str */ },
    stretch: { id: 80 /* Variant */, kind: 5 /* Str */ },
    chartDataJson: { id: 155 /* ChartDataJson */, kind: 5 /* Str */ },
    sparklineValuesJson: { id: 156 /* SparklineValuesJson */, kind: 5 /* Str */ },
    smooth: { id: 157 /* Smooth */, kind: 2 /* Bool */ },
    areaFill: { id: 158 /* AreaFill */, kind: 2 /* Bool */ },
    showBaseline: { id: 159 /* ShowBaseline */, kind: 2 /* Bool */ },
    baselineColor: { id: 67 /* TrackColor */, kind: 3 /* Color */ }
  };
  var TEXT_CHILDREN_TYPES = new Set([
    3 /* Label */,
    4 /* Button */,
    10 /* Badge */,
    15 /* BreadcrumbItem */,
    8 /* Checkbox */,
    12 /* Divider */,
    6 /* Switch */
  ]);
  var nextNodeId = 1;
  var currentComp = null;
  var hookCursor = 0;
  var batchNeedsLayout = false;
  var batchActive = false;
  var dirtyQueue = new Set;
  var flushScheduled = false;
  var effectsQueue = [];
  var nodeHandlers = new Map;
  var nodeTypes = new Map;
  var nodeLastSeq = new Map;
  var contextStacks = new Map;
  var windowKeyListeners = new Set;
  var rootMount = null;
  function extractInlineText(children) {
    if (children === undefined || children === null || typeof children === "boolean") {
      return;
    }
    if (typeof children === "string")
      return children;
    if (typeof children === "number")
      return String(children);
    if (Array.isArray(children)) {
      let out = "";
      let hasPrimitive = false;
      for (let i = 0;i < children.length; i++) {
        const part = extractInlineText(children[i]);
        if (part !== undefined) {
          out += part;
          hasPrimitive = true;
        }
      }
      return hasPrimitive ? out : undefined;
    }
    return;
  }
  function normalizeHostProps(nodeType, raw) {
    const out = {};
    for (const k in raw) {
      if (k === "key" || k === "children")
        continue;
      if (nodeType === 13 /* Icon */ && k === "name") {
        out.icon = raw[k];
      } else if (nodeType === 18 /* TreeItem */ && k === "header") {
        out.header = raw[k];
      } else {
        out[k] = raw[k];
      }
    }
    if (out.text === undefined && TEXT_CHILDREN_TYPES.has(nodeType) && raw.children !== undefined) {
      const inlineTxt = extractInlineText(raw.children);
      if (inlineTxt !== undefined) {
        out.text = inlineTxt;
      }
    }
    if (out.min !== undefined || out.max !== undefined || out.value !== undefined || out.current !== undefined) {
      const ordered = {};
      const priority = ["min", "max", "total", "pageSize", "width", "height"];
      for (const p of priority) {
        if (out[p] !== undefined)
          ordered[p] = out[p];
      }
      for (const k in out) {
        if (ordered[k] === undefined && k !== "value" && k !== "current") {
          ordered[k] = out[k];
        }
      }
      if (out.value !== undefined)
        ordered.value = out.value;
      if (out.current !== undefined)
        ordered.current = out.current;
      return ordered;
    }
    return out;
  }
  function depsChanged(prev, next) {
    if (!prev || !next)
      return true;
    if (prev.length !== next.length)
      return true;
    for (let i = 0;i < prev.length; i++) {
      if (!Object.is(prev[i], next[i]))
        return true;
    }
    return false;
  }
  function scheduleFlush() {
    if (flushScheduled)
      return;
    flushScheduled = true;
    queueMicrotask(() => {
      flushScheduled = false;
      flushDirty();
    });
  }
  function runEffectsQueue() {
    if (effectsQueue.length === 0)
      return;
    const list = effectsQueue;
    effectsQueue = [];
    for (let i = 0;i < list.length; i++) {
      const comp = list[i];
      if (comp.unmounted)
        continue;
      const pending = comp.pendingEffects;
      comp.pendingEffects = [];
      for (let j = 0;j < pending.length; j++) {
        const idx = pending[j];
        const rec = comp.effects[idx];
        if (!rec)
          continue;
        if (typeof rec.cleanup === "function") {
          rec.cleanup();
        }
        rec.cleanup = rec.fn();
      }
    }
  }
  function emitSingleProp(nodeId, key, val, ackSeq) {
    const meta = PROP_META[key];
    if (!meta || val === undefined || val === null)
      return;
    const n = nativeApi();
    if (meta.layout) {
      batchNeedsLayout = true;
    }
    const seq = meta.seqControlled ? ackSeq : 0;
    switch (meta.kind) {
      case 1 /* Num */:
        n.setPropNum(nodeId, meta.id, Number(val), seq);
        break;
      case 2 /* Bool */:
        n.setPropBool(nodeId, meta.id, Boolean(val), seq);
        break;
      case 3 /* Color */: {
        const parsed = parseColor(val);
        if (typeof parsed === "number") {
          n.setPropColor(nodeId, meta.id, parsed);
        } else {
          n.setPropStr(nodeId, meta.id, parsed, 0);
        }
        break;
      }
      case 4 /* Thickness */: {
        const [l, t, r, b] = normalizeThickness(val);
        n.setPropThickness(nodeId, meta.id, l, t, r, b);
        break;
      }
      case 5 /* Str */:
        n.setPropStr(nodeId, meta.id, String(val), seq);
        break;
    }
  }
  function syncEvents(nodeId, prevProps, nextProps) {
    const maskFor = (p) => {
      let m = 0;
      if (typeof p.onClick === "function")
        m |= 1 /* Click */;
      if (typeof p.onChange === "function")
        m |= 2 /* Change */;
      if (typeof p.onTextChanged === "function")
        m |= 4 /* TextChanged */;
      if (typeof p.onSubmit === "function")
        m |= 8 /* Submit */;
      if (typeof p.onPageChange === "function")
        m |= 16 /* PageChange */;
      if (typeof p.onSelect === "function")
        m |= 32 /* TreeSelect */;
      if (typeof p.onCheck === "function")
        m |= 64 /* TreeCheck */;
      return m;
    };
    const prevMask = prevProps ? maskFor(prevProps) : 0;
    const nextMask = maskFor(nextProps);
    if (nextMask !== 0) {
      nodeHandlers.set(nodeId, {
        onClick: nextProps.onClick,
        onChange: nextProps.onChange,
        onTextChanged: nextProps.onTextChanged,
        onSubmit: nextProps.onSubmit,
        onPageChange: nextProps.onPageChange,
        onSelect: nextProps.onSelect,
        onCheck: nextProps.onCheck
      });
    } else {
      nodeHandlers.delete(nodeId);
    }
    if (prevProps === null ? nextMask !== 0 : prevMask !== nextMask) {
      nativeApi().setEventMask(nodeId, nextMask);
    }
  }
  function propValuesEqual(a, b) {
    if (Object.is(a, b))
      return true;
    if (a !== null && b !== null && typeof a === "object" && typeof b === "object" && !Array.isArray(a) && !Array.isArray(b)) {
      return a.x === b.x && a.y === b.y && a.left === b.left && a.top === b.top && a.right === b.right && a.bottom === b.bottom;
    }
    return false;
  }
  function syncChartSeriesProps(nodeId, prevProps, nextProps) {
    const n = nativeApi();
    if (nextProps.points !== undefined && !Object.is(prevProps?.points, nextProps.points)) {
      const prevPts = prevProps?.points;
      const nextPts = nextProps.points;
      if (Array.isArray(prevPts) && prevPts.length > 0 && Array.isArray(nextPts) && nextPts.length > 0) {
        const L = prevPts.length;
        if (nextPts.length === L + 1 && nextPts[0] === prevPts[0] && nextPts[L - 1] === prevPts[L - 1]) {
          n.chartAppendPoint(nodeId, nextPts[L], false);
        } else if (nextPts.length === L && nextPts[0] === prevPts[0] && (L === 1 || nextPts[L - 2] === prevPts[L - 2])) {
          n.chartAppendPoint(nodeId, nextPts[L - 1], true);
        } else {
          n.chartSetPoints(nodeId, nextPts);
        }
      } else if (Array.isArray(nextPts)) {
        n.chartSetPoints(nodeId, nextPts);
      }
    }
    if (nextProps.candles !== undefined && !Object.is(prevProps?.candles, nextProps.candles)) {
      if (Array.isArray(nextProps.candles)) {
        n.chartSetCandles(nodeId, nextProps.candles);
      }
    }
  }
  function applyPropsDiff(nodeId, nodeType, prevProps, nextProps) {
    const ackSeq = nodeLastSeq.get(nodeId) ?? 0;
    if (!prevProps) {
      for (const k in nextProps) {
        if (PROP_META[k]) {
          emitSingleProp(nodeId, k, nextProps[k], ackSeq);
        }
      }
      if (nodeType === 19 /* FinancialChart */) {
        syncChartSeriesProps(nodeId, null, nextProps);
      }
      syncEvents(nodeId, null, nextProps);
      return;
    }
    for (const k in nextProps) {
      if (!PROP_META[k])
        continue;
      const pv = prevProps[k];
      const nv = nextProps[k];
      if (!propValuesEqual(pv, nv)) {
        emitSingleProp(nodeId, k, nv, ackSeq);
      }
    }
    for (const k in prevProps) {
      if (!PROP_META[k] || nextProps[k] !== undefined)
        continue;
      if (k === "disabled")
        emitSingleProp(nodeId, k, false, 0);
      else if (k === "tooltip" || k === "text" || k === "placeholder")
        emitSingleProp(nodeId, k, "", ackSeq);
      else if (k === "active" && nodeType === 15 /* BreadcrumbItem */)
        emitSingleProp(nodeId, k, false, 0);
    }
    if (nodeType === 19 /* FinancialChart */) {
      syncChartSeriesProps(nodeId, prevProps, nextProps);
    }
    syncEvents(nodeId, prevProps, nextProps);
  }
  function flattenVNodes(input, out) {
    if (input === null || input === undefined || typeof input === "boolean") {
      return;
    }
    if (Array.isArray(input)) {
      for (let i = 0;i < input.length; i++) {
        flattenVNodes(input[i], out);
      }
      return;
    }
    if (typeof input === "string" || typeof input === "number") {
      out.push({
        key: null,
        matchKey: `pos:text:${out.length}`,
        vnode: {
          $$vnode: true,
          type: "Label",
          props: { text: String(input) },
          key: null
        }
      });
      return;
    }
    if (input.$$vnode) {
      if (input.type === Fragment) {
        if (input.key !== null) {
          out.push({
            key: input.key,
            matchKey: `k:${input.key}`,
            vnode: input
          });
        } else {
          flattenVNodes(input.props.children, out);
        }
        return;
      }
      const typeTag = typeof input.type === "string" ? input.type : typeof input.type === "function" ? input.type.name || "fn" : "sym";
      const mk = input.key !== null ? `k:${input.key}` : `pos:${typeTag}:${out.length}`;
      out.push({
        key: input.key,
        matchKey: mk,
        vnode: input
      });
    }
  }
  function collectHostIds(mounted, out) {
    if (!mounted)
      return;
    if (mounted.kind === "host") {
      out.push(mounted.nodeId);
    } else if (mounted.kind === "frag") {
      for (let i = 0;i < mounted.children.length; i++) {
        collectHostIds(mounted.children[i], out);
      }
    } else if (mounted.child) {
      collectHostIds(mounted.child, out);
    }
  }
  function getFirstHostId(mounted) {
    if (!mounted)
      return 0;
    if (mounted.kind === "host")
      return mounted.nodeId;
    if (mounted.kind === "frag") {
      for (let i = 0;i < mounted.children.length; i++) {
        const id = getFirstHostId(mounted.children[i]);
        if (id !== 0)
          return id;
      }
      return 0;
    }
    return getFirstHostId(mounted.child);
  }
  function unmountTree(mounted, detachTopHostFromParentId) {
    if (!mounted)
      return;
    if (mounted.kind === "host") {
      for (let i = 0;i < mounted.children.length; i++) {
        unmountTree(mounted.children[i], 0);
      }
      if (detachTopHostFromParentId !== 0) {
        nativeApi().remove(detachTopHostFromParentId, mounted.nodeId);
      }
      nativeApi().destroy(mounted.nodeId);
      nodeHandlers.delete(mounted.nodeId);
      nodeTypes.delete(mounted.nodeId);
      nodeLastSeq.delete(mounted.nodeId);
      return;
    }
    if (mounted.kind === "frag") {
      for (let i = 0;i < mounted.children.length; i++) {
        unmountTree(mounted.children[i], detachTopHostFromParentId);
      }
      return;
    }
    mounted.unmounted = true;
    dirtyQueue.delete(mounted);
    for (let i = 0;i < mounted.effects.length; i++) {
      const rec = mounted.effects[i];
      if (rec && typeof rec.cleanup === "function") {
        rec.cleanup();
        rec.cleanup = undefined;
      }
    }
    unmountTree(mounted.child, detachTopHostFromParentId);
  }
  function runFunctionComponent(comp) {
    const prevComp = currentComp;
    const prevCursor = hookCursor;
    currentComp = comp;
    hookCursor = 0;
    comp.dirty = false;
    const provId = comp.fn.__providerId;
    let stackPushed = false;
    if (provId) {
      let stack = contextStacks.get(provId);
      if (!stack) {
        stack = [];
        contextStacks.set(provId, stack);
      }
      stack.push(comp.props.value);
      stackPushed = true;
    }
    try {
      return comp.fn(comp.props);
    } finally {
      if (stackPushed && provId) {
        contextStacks.get(provId).pop();
      }
      currentComp = prevComp;
      hookCursor = prevCursor;
    }
  }
  function mountVNode(vnode, matchKey, parentHostId, insertBeforeHostId) {
    if (vnode.type === Fragment) {
      const items = [];
      flattenVNodes(vnode.props.children, items);
      const children = [];
      for (let i = 0;i < items.length; i++) {
        children.push(mountVNode(items[i].vnode, items[i].matchKey, parentHostId, insertBeforeHostId));
      }
      return { kind: "frag", key: vnode.key, matchKey, children };
    }
    if (typeof vnode.type === "function") {
      const inst = {
        kind: "comp",
        fn: vnode.type,
        props: vnode.props,
        key: vnode.key,
        matchKey,
        hooks: [],
        effects: [],
        pendingEffects: [],
        child: null,
        parentHostId,
        dirty: false,
        unmounted: false
      };
      const rendered = runFunctionComponent(inst);
      const flat = [];
      flattenVNodes(rendered, flat);
      if (flat.length === 1) {
        inst.child = mountVNode(flat[0].vnode, flat[0].matchKey, parentHostId, insertBeforeHostId);
      } else if (flat.length > 1) {
        const fragChildren = [];
        for (let i = 0;i < flat.length; i++) {
          fragChildren.push(mountVNode(flat[i].vnode, flat[i].matchKey, parentHostId, insertBeforeHostId));
        }
        inst.child = { kind: "frag", key: null, matchKey: "frag-root", children: fragChildren };
      }
      if (inst.pendingEffects.length > 0) {
        effectsQueue.push(inst);
      }
      return inst;
    }
    const tag = String(vnode.type);
    const nodeType = TAG_TO_NODE_TYPE[tag];
    if (!nodeType) {
      throw new Error(`Unknown JSX element <${tag}>`);
    }
    const nodeId = nextNodeId++;
    const normalized = normalizeHostProps(nodeType, vnode.props);
    nodeTypes.set(nodeId, nodeType);
    nativeApi().create(nodeId, nodeType);
    applyPropsDiff(nodeId, nodeType, null, normalized);
    const hostInst = {
      kind: "host",
      nodeId,
      nodeType,
      tag,
      props: normalized,
      key: vnode.key,
      matchKey,
      children: []
    };
    if (!TEXT_CHILDREN_TYPES.has(nodeType) && vnode.props.children !== undefined) {
      const flat = [];
      flattenVNodes(vnode.props.children, flat);
      for (let i = 0;i < flat.length; i++) {
        hostInst.children.push(mountVNode(flat[i].vnode, flat[i].matchKey, nodeId, 0));
      }
    }
    if (parentHostId !== 0) {
      if (insertBeforeHostId !== 0) {
        nativeApi().insertBefore(parentHostId, nodeId, insertBeforeHostId);
      } else {
        nativeApi().append(parentHostId, nodeId);
      }
      batchNeedsLayout = true;
    }
    return hostInst;
  }
  function canReuse(mounted, vnode) {
    if (vnode.type === Fragment)
      return mounted.kind === "frag";
    if (typeof vnode.type === "function")
      return mounted.kind === "comp" && mounted.fn === vnode.type;
    return mounted.kind === "host" && mounted.tag === vnode.type;
  }
  function placeSubtree(mounted, parentHostId, beforeHostId) {
    const ids = [];
    collectHostIds(mounted, ids);
    for (let i = 0;i < ids.length; i++) {
      if (beforeHostId !== 0) {
        nativeApi().insertBefore(parentHostId, ids[i], beforeHostId);
      } else {
        nativeApi().append(parentHostId, ids[i]);
      }
      batchNeedsLayout = true;
    }
  }
  function reconcileChildren(parentHostId, oldChildren, rawNewChildren, nextSiblingHostId) {
    const flat = [];
    flattenVNodes(rawNewChildren, flat);
    const oldByKey = new Map;
    for (let i = 0;i < oldChildren.length; i++) {
      oldByKey.set(oldChildren[i].matchKey, { index: i, node: oldChildren[i] });
    }
    const reused = new Array(flat.length);
    const oldIndices = new Array(flat.length);
    const consumedOld = new Set;
    let lastPlacedIndex = 0;
    const needsMove = new Array(flat.length);
    const pendingMounts = new Array(flat.length);
    for (let i = 0;i < flat.length; i++) {
      const item = flat[i];
      const match = oldByKey.get(item.matchKey);
      if (match && !consumedOld.has(match.index) && canReuse(match.node, item.vnode)) {
        consumedOld.add(match.index);
        oldIndices[i] = match.index;
        if (match.index < lastPlacedIndex) {
          needsMove[i] = true;
        } else {
          lastPlacedIndex = match.index;
          needsMove[i] = false;
        }
        pendingMounts[i] = false;
        reused[i] = match.node;
      } else {
        oldIndices[i] = -1;
        needsMove[i] = true;
        pendingMounts[i] = true;
      }
    }
    for (let i = 0;i < oldChildren.length; i++) {
      if (!consumedOld.has(i)) {
        unmountTree(oldChildren[i], parentHostId);
        batchNeedsLayout = true;
      }
    }
    let anchorHostId = nextSiblingHostId;
    for (let i = flat.length - 1;i >= 0; i--) {
      const item = flat[i];
      if (pendingMounts[i]) {
        reused[i] = mountVNode(item.vnode, item.matchKey, parentHostId, anchorHostId);
      } else {
        updateMountedNode(reused[i], item.vnode, parentHostId, anchorHostId);
        if (needsMove[i]) {
          placeSubtree(reused[i], parentHostId, anchorHostId);
        }
      }
      const first = getFirstHostId(reused[i]);
      if (first !== 0) {
        anchorHostId = first;
      }
    }
    return reused;
  }
  function updateComponentChildren(comp, rendered, nextSiblingHostId) {
    const flat = [];
    flattenVNodes(rendered, flat);
    if (flat.length === 0) {
      if (comp.child) {
        unmountTree(comp.child, comp.parentHostId);
        comp.child = null;
        batchNeedsLayout = true;
      }
      return;
    }
    if (flat.length === 1 && comp.child && comp.child.kind !== "frag" && canReuse(comp.child, flat[0].vnode)) {
      updateMountedNode(comp.child, flat[0].vnode, comp.parentHostId, nextSiblingHostId);
      return;
    }
    if (comp.child && comp.child.kind === "frag") {
      comp.child.children = reconcileChildren(comp.parentHostId, comp.child.children, rendered, nextSiblingHostId);
      if (comp.child.children.length === 0) {
        comp.child = null;
      }
      return;
    }
    const prevOld = comp.child ? [comp.child] : [];
    const nextList = reconcileChildren(comp.parentHostId, prevOld, rendered, nextSiblingHostId);
    if (nextList.length === 0) {
      comp.child = null;
    } else if (nextList.length === 1) {
      comp.child = nextList[0];
    } else {
      comp.child = { kind: "frag", key: null, matchKey: "frag-root", children: nextList };
    }
  }
  function updateMountedNode(mounted, vnode, parentHostId, nextSiblingHostId) {
    if (mounted.kind === "host") {
      const nextProps = normalizeHostProps(mounted.nodeType, vnode.props);
      applyPropsDiff(mounted.nodeId, mounted.nodeType, mounted.props, nextProps);
      mounted.props = nextProps;
      if (!TEXT_CHILDREN_TYPES.has(mounted.nodeType)) {
        mounted.children = reconcileChildren(mounted.nodeId, mounted.children, vnode.props.children, 0);
      }
      return;
    }
    if (mounted.kind === "frag") {
      mounted.children = reconcileChildren(parentHostId, mounted.children, vnode.props.children, nextSiblingHostId);
      return;
    }
    mounted.parentHostId = parentHostId;
    mounted.props = vnode.props;
    const rendered = runFunctionComponent(mounted);
    updateComponentChildren(mounted, rendered, nextSiblingHostId);
    if (mounted.pendingEffects.length > 0) {
      effectsQueue.push(mounted);
    }
  }
  function findNextSiblingHostForComp(node, target, inheritedNextHostId) {
    if (!node)
      return { found: false, nextHostId: inheritedNextHostId };
    if (node === target)
      return { found: true, nextHostId: inheritedNextHostId };
    if (node.kind === "comp") {
      return findNextSiblingHostForComp(node.child, target, inheritedNextHostId);
    }
    const list = node.children;
    let after = node.kind === "host" ? 0 : inheritedNextHostId;
    for (let i = list.length - 1;i >= 0; i--) {
      const res = findNextSiblingHostForComp(list[i], target, after);
      if (res.found)
        return res;
      const first = getFirstHostId(list[i]);
      if (first !== 0)
        after = first;
    }
    return { found: false, nextHostId: inheritedNextHostId };
  }
  function flushDirty() {
    while (dirtyQueue.size > 0) {
      const snapshot = Array.from(dirtyQueue);
      dirtyQueue.clear();
      batchActive = true;
      batchNeedsLayout = false;
      nativeApi().beginBatch();
      for (let i = 0;i < snapshot.length; i++) {
        const comp = snapshot[i];
        if (comp.unmounted || !comp.dirty)
          continue;
        const anchor = findNextSiblingHostForComp(rootMount, comp, 0);
        const rendered = runFunctionComponent(comp);
        updateComponentChildren(comp, rendered, anchor.found ? anchor.nextHostId : 0);
        if (comp.pendingEffects.length > 0) {
          effectsQueue.push(comp);
        }
      }
      batchActive = false;
      nativeApi().endBatch(batchNeedsLayout);
      runEffectsQueue();
    }
  }
  function useState(initial) {
    const comp = currentComp;
    const idx = hookCursor++;
    if (idx >= comp.hooks.length) {
      const val = typeof initial === "function" ? initial() : initial;
      comp.hooks.push(val);
    }
    const setState = (next) => {
      if (comp.unmounted)
        return;
      const prevVal = comp.hooks[idx];
      const resolved = typeof next === "function" ? next(prevVal) : next;
      if (!Object.is(prevVal, resolved)) {
        comp.hooks[idx] = resolved;
        comp.dirty = true;
        dirtyQueue.add(comp);
        scheduleFlush();
      }
    };
    return [comp.hooks[idx], setState];
  }
  function useMemo(factory, deps) {
    const comp = currentComp;
    const idx = hookCursor++;
    if (idx >= comp.hooks.length) {
      const val = factory();
      comp.hooks.push({ val, deps });
      return val;
    }
    const slot = comp.hooks[idx];
    if (depsChanged(slot.deps, deps)) {
      slot.val = factory();
      slot.deps = deps;
    }
    return slot.val;
  }
  function render(element) {
    const n = nativeApi();
    if (rootMount) {
      unmountTree(rootMount, 0);
      rootMount = null;
    }
    batchNeedsLayout = true;
    batchActive = true;
    n.beginBatch();
    const mounted = mountVNode(element, "root", 0, 0);
    rootMount = mounted;
    const rootId = getFirstHostId(mounted);
    if (rootId !== 0) {
      n.setRoot(rootId);
    }
    batchActive = false;
    n.endBatch(true);
    runEffectsQueue();
  }
  function setWindowTitle(title) {
    nativeApi().setTitle(title);
  }
  function windowAction(action) {
    nativeApi().windowAction(action);
  }
  globalThis.__dispatchEvent = function __dispatchEvent(nodeId, eventType, eventSeq, payload) {
    if (eventSeq > 0) {
      nodeLastSeq.set(nodeId, eventSeq);
    }
    const h = nodeHandlers.get(nodeId);
    switch (eventType) {
      case 1 /* Click */:
        h?.onClick?.();
        break;
      case 3 /* TextChanged */:
        h?.onTextChanged?.(payload.str);
        break;
      case 4 /* Submit */:
        h?.onSubmit?.(payload.str);
        break;
      case 2 /* Change */:
        if (h?.onChange) {
          if (nodeTypes.get(nodeId) === 7 /* Slider */) {
            h.onChange(payload.num);
          } else {
            h.onChange(payload.bool);
          }
        }
        break;
      case 5 /* PageChange */:
        h?.onPageChange?.(payload.int, payload.int2);
        break;
      case 6 /* TreeSelect */:
        h?.onSelect?.(payload.str, payload.int);
        if (payload.int > 0) {
          nodeHandlers.get(payload.int)?.onSelect?.(payload.str, payload.int);
        }
        break;
      case 7 /* TreeCheck */:
        h?.onCheck?.(payload.bool, payload.str, payload.int);
        if (payload.int > 0) {
          nodeHandlers.get(payload.int)?.onCheck?.(payload.bool, payload.str, payload.int);
        }
        break;
      case 8 /* KeyDown */:
        windowKeyListeners.forEach((fn) => fn(payload.int, payload.bool));
        break;
    }
  };
  // react/demos/nexora_glass_dashboard/theme.ts
  var NEXORA_GLASS_THEMES = {
    fluid: {
      mode: "fluid",
      modeLabel: "流光毛玻璃",
      shellOverlayBg: "#F4F8FF36",
      shellBorder: "#FFFFFFCC",
      sidebarBg: "#FFFFFFA4",
      sidebarBorder: "#FFFFFFC8",
      navActiveBg: "#FFFFFFD4",
      navActiveBorder: "#FFFFFFEE",
      navActiveText: "#1E293B",
      navText: "#475569",
      navMutedText: "#64748B",
      cardBg: "#FFFFFFAC",
      cardInnerBg: "#FFFFFF78",
      cardBorder: "#FFFFFFD8",
      cardShadow: "#64748B22",
      cardBlur: 18,
      sidebarBlur: 22,
      pillBg: "#FFFFFFBA",
      pillBorder: "#FFFFFFE0",
      controlBg: "#FFFFFFA8",
      controlBorder: "#FFFFFFCC",
      titleText: "#0F172A",
      bodyText: "#1E293B",
      mutedText: "#64748B",
      subtleText: "#94A3B8",
      brandBlue: "#4B7CF5",
      brandCyan: "#38D0C2",
      brandPurple: "#9F6CF7",
      brandOrange: "#F77E5E",
      chartGrid: "#CBD5E199",
      chartAxis: "#94A3B8AA",
      tooltipBg: "#FFFFFFF2"
    },
    acrylic: {
      mode: "acrylic",
      modeLabel: "桌面透视",
      shellOverlayBg: "#EBF3FF42",
      shellBorder: "#FFFFFFD4",
      sidebarBg: "#FFFFFF9E",
      sidebarBorder: "#FFFFFFC4",
      navActiveBg: "#FFFFFFCC",
      navActiveBorder: "#FFFFFFEA",
      navActiveText: "#0F172A",
      navText: "#334155",
      navMutedText: "#475569",
      cardBg: "#FFFFFFA6",
      cardInnerBg: "#FFFFFF6C",
      cardBorder: "#FFFFFFD2",
      cardShadow: "#3341551C",
      cardBlur: 16,
      sidebarBlur: 20,
      pillBg: "#FFFFFFB0",
      pillBorder: "#FFFFFFDC",
      controlBg: "#FFFFFF9C",
      controlBorder: "#FFFFFFC8",
      titleText: "#0F172A",
      bodyText: "#1E293B",
      mutedText: "#475569",
      subtleText: "#64748B",
      brandBlue: "#4B7CF5",
      brandCyan: "#38D0C2",
      brandPurple: "#9F6CF7",
      brandOrange: "#F77E5E",
      chartGrid: "#94A3B866",
      chartAxis: "#64748B88",
      tooltipBg: "#FFFFFFF4"
    }
  };

  // react/demos/nexora_glass_dashboard/data/mockData.ts
  var NAV_ITEMS = [
    { id: "dashboard", label: "仪表盘", icon: "home" },
    { id: "analytics", label: "数据分析", icon: "bar-chart" },
    { id: "orders", label: "订单管理", icon: "calendar" },
    { id: "users", label: "用户管理", icon: "user" },
    { id: "products", label: "产品管理", icon: "layers" },
    { id: "marketing", label: "营销中心", icon: "megaphone" },
    { id: "finance", label: "财务报表", icon: "file-text" },
    { id: "settings", label: "系统设置", icon: "settings" }
  ];
  var KPI_CARDS_7D = [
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
      points: [36, 42, 34, 48, 45, 58, 72]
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
      points: [28, 34, 31, 46, 52, 49, 68]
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
      points: [24, 30, 38, 42, 54, 62, 76]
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
      points: [54, 46, 52, 48, 60, 42, 45]
    }
  ];
  var KPI_CARDS_30D = [
    { ...KPI_CARDS_7D[0], value: "¥ 9,840,000", delta: "↑ 18.4%", points: [30, 38, 44, 52, 60, 74, 86] },
    { ...KPI_CARDS_7D[1], value: "48,920", delta: "↑ 11.7%", points: [32, 36, 48, 54, 58, 64, 79] },
    { ...KPI_CARDS_7D[2], value: "96,150", delta: "↑ 22.1%", points: [22, 35, 42, 56, 65, 76, 92] },
    { ...KPI_CARDS_7D[3], value: "3.68%", delta: "↑ 0.4%", isUp: true, deltaColor: "#EF6A5B", points: [42, 46, 50, 52, 58, 61, 66] }
  ];
  var REVENUE_TREND_DATA = {
    "7d": {
      categories: ["04/01", "04/02", "04/03", "04/04", "04/05", "04/06", "04/07"],
      revenue: [580, 1080, 820, 1340, 1660, 1320, 1890],
      orders: [310, 660, 490, 960, 1180, 840, 1210]
    },
    "30d": {
      categories: ["第1周", "第2周", "第3周", "第4周"],
      revenue: [1120, 1480, 1720, 2140],
      orders: [690, 890, 1050, 1380]
    }
  };
  var USER_SOURCE_DATA = {
    thisMonth: {
      totalText: "28,430",
      slices: [
        { label: "自然搜索", pct: "36.2%", value: 36.2, color: "#4B7CF5" },
        { label: "社交媒体", pct: "24.5%", value: 24.5, color: "#38D0C2" },
        { label: "直接访问", pct: "18.3%", value: 18.3, color: "#9F6CF7" },
        { label: "广告投放", pct: "12.1%", value: 12.1, color: "#F77E5E" },
        { label: "其他", pct: "8.9%", value: 8.9, color: "#F5B546" }
      ]
    },
    lastMonth: {
      totalText: "24,650",
      slices: [
        { label: "自然搜索", pct: "33.8%", value: 33.8, color: "#4B7CF5" },
        { label: "社交媒体", pct: "26.1%", value: 26.1, color: "#38D0C2" },
        { label: "直接访问", pct: "19.0%", value: 19, color: "#9F6CF7" },
        { label: "广告投放", pct: "13.4%", value: 13.4, color: "#F77E5E" },
        { label: "其他", pct: "7.7%", value: 7.7, color: "#F5B546" }
      ]
    }
  };
  var PROJECT_PROGRESS_ITEMS = [
    { id: "pr1", name: "产品研发", percent: 78, startColor: "#638EFF", endColor: "#38C2F5" },
    { id: "pr2", name: "营销活动", percent: 62, startColor: "#38D0C2", endColor: "#5CE1E6" },
    { id: "pr3", name: "客户拓展", percent: 45, startColor: "#9F6CF7", endColor: "#C589FB" },
    { id: "pr4", name: "系统升级", percent: 88, startColor: "#F97316", endColor: "#FB923C" }
  ];
  var RECENT_ORDERS = [
    {
      id: "#ORD20240407001",
      customer: "张三",
      product: "智能手表 Pro",
      amount: "¥ 2,199",
      status: "已支付",
      time: "2024-04-07 14:23",
      channel: "线上商城"
    },
    {
      id: "#ORD20240407002",
      customer: "李四",
      product: "无线耳机",
      amount: "¥ 599",
      status: "待发货",
      time: "2024-04-07 13:56",
      channel: "线上商城"
    },
    {
      id: "#ORD20240407003",
      customer: "王五",
      product: "智能音箱",
      amount: "¥ 899",
      status: "已发货",
      time: "2024-04-07 12:34",
      channel: "企业直购"
    },
    {
      id: "#ORD20240407004",
      customer: "赵六",
      product: "摄像头",
      amount: "¥ 1,299",
      status: "已支付",
      time: "2024-04-07 11:08",
      channel: "企业直购"
    },
    {
      id: "#ORD20240407005",
      customer: "陈七",
      product: "智能灯泡",
      amount: "¥ 199",
      status: "待发货",
      time: "2024-04-07 10:15",
      channel: "线上商城"
    }
  ];
  var DATA_COMPARE_BAR = {
    "7d": {
      categories: ["04/01", "04/02", "04/03", "04/04", "04/05", "04/06", "04/07"],
      revenue: [920, 1480, 1340, 1280, 1680, 1420, 1840],
      orders: [620, 840, 720, 760, 1140, 880, 1240]
    },
    "30d": {
      categories: ["第1周", "第2周", "第3周", "第4周"],
      revenue: [1150, 1420, 1690, 1980],
      orders: [740, 910, 1120, 1320]
    }
  };
  var RADAR_COMPARE_DATA = {
    "7d": {
      categories: ["营收", "订单量", "用户增长", "转化率", "客单价"],
      values: [88, 76, 82, 68, 79]
    },
    "30d": {
      categories: ["营收", "订单量", "用户增长", "转化率", "客单价"],
      values: [94, 84, 90, 76, 85]
    }
  };
  var DEFAULT_ORDER_DETAIL = {
    orderNo: "#ORD20240707001",
    statusBadge: "已付款",
    statusType: "已支付",
    steps: [
      { label: "提交订单", time: "2024-07-07 14:23", icon: "clipboard", state: "done" },
      { label: "付款成功", time: "2024-07-07 14:28", icon: "credit-card", state: "active" },
      { label: "商品发货", time: "待更新", icon: "truck", state: "pending" },
      { label: "确认收货", time: "待更新", icon: "mail", state: "pending" }
    ],
    items: [
      {
        id: "item-1",
        name: "营收趋势",
        spec: "趋势分析 · 高级版",
        unitPrice: "2,680.00",
        qty: 1,
        subtotal: "2,680.00",
        previewType: "sparkline"
      },
      {
        id: "item-2",
        name: "用户来源占比",
        spec: "数据分析 · 团队版",
        unitPrice: "1,299.00",
        qty: 1,
        subtotal: "1,299.00",
        previewType: "donut"
      }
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
      { status: "待发货", time: "--", desc: "等待商家发货", done: false }
    ],
    payMethod: "支付宝",
    payTime: "2024-07-07 14:28",
    payAmountText: "3,779.00 元",
    tradeNo: "20240707142800123456",
    payBannerText: "订单已付款，等待发货"
  };
  function getOrderDetail(orderId) {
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
          previewType: "sparkline"
        }
      ],
      goodsTotal: numericAmount,
      discount: "0.00",
      paidAmount: numericAmount,
      payAmountText: `${numericAmount} 元`,
      payTime: found.time,
      logisticsHint: isShipped ? "顺丰速运 · SF14820931" : "暂无物流信息",
      payBannerText: isShipped ? "商品已发出，运输中" : isPending ? "订单已确认，等待仓库出库" : "订单已付款，等待发货",
      steps: [
        { label: "提交订单", time: found.time, icon: "clipboard", state: "done" },
        { label: "付款成功", time: found.time, icon: "credit-card", state: isShipped ? "done" : "active" },
        { label: "商品发货", time: isShipped ? found.time : "待更新", icon: "truck", state: isShipped ? "active" : "pending" },
        { label: "确认收货", time: "待更新", icon: "mail", state: "pending" }
      ]
    };
  }

  // react/demos/nexora_glass_dashboard/components/GlassSidebar.tsx
  function GlassSidebar({
    theme,
    activeTab,
    onSelectTab
  }) {
    return /* @__PURE__ */ jsxDEV(Panel, {
      direction: "column",
      width: 162,
      minWidth: 162,
      flexShrink: 0,
      background: theme.sidebarBg,
      backdropBlur: theme.sidebarBlur,
      borderColor: theme.sidebarBorder,
      border: { left: 0, top: 0, right: 1, bottom: 0 },
      cornerRadius: 18,
      padding: { left: 12, top: 18, right: 12, bottom: 16 },
      spacing: 14,
      alignItems: "stretch",
      justifyContent: "space-between",
      children: [
        /* @__PURE__ */ jsxDEV(Panel, {
          direction: "column",
          padding: 0,
          spacing: 16,
          alignItems: "stretch",
          children: [
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              height: 34,
              padding: { left: 6, top: 0, right: 6, bottom: 0 },
              spacing: 10,
              alignItems: "center",
              hitTest: "caption",
              children: [
                /* @__PURE__ */ jsxDEV(Panel, {
                  direction: "row",
                  width: 28,
                  minWidth: 28,
                  height: 28,
                  cornerRadius: 9,
                  gradientStart: "#4B7CF5",
                  gradientEnd: "#8B5CF6",
                  gradientAngle: 135,
                  padding: 0,
                  alignItems: "center",
                  justifyContent: "center",
                  children: /* @__PURE__ */ jsxDEV(Icon, {
                    name: "layers",
                    size: 15,
                    color: "#FFFFFF",
                    strokeWidth: 2
                  }, undefined, false, undefined, this)
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Label, {
                  text: "Nexora",
                  fontSize: 16,
                  bold: true,
                  color: theme.titleText,
                  verticalAlign: "center"
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "column",
              padding: 0,
              spacing: 4,
              alignItems: "stretch",
              children: NAV_ITEMS.map((item) => {
                const isActive = item.id === activeTab;
                return /* @__PURE__ */ jsxDEV(Panel, {
                  direction: "row",
                  height: 34,
                  padding: { left: 12, top: 0, right: 10, bottom: 0 },
                  spacing: 10,
                  cornerRadius: 10,
                  background: isActive ? theme.navActiveBg : "transparent",
                  borderColor: isActive ? theme.navActiveBorder : "transparent",
                  border: { left: isActive ? 1 : 0, top: isActive ? 1 : 0, right: isActive ? 1 : 0, bottom: isActive ? 1 : 0 },
                  shadowBlur: isActive ? 8 : 0,
                  shadowOffsetY: isActive ? 2 : 0,
                  shadowColor: "#4B7CF526",
                  alignItems: "center",
                  onClick: () => onSelectTab(item.id),
                  children: [
                    /* @__PURE__ */ jsxDEV(Icon, {
                      name: item.icon,
                      size: 15,
                      color: isActive ? theme.brandBlue : theme.navMutedText,
                      strokeWidth: 1.8
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(Label, {
                      text: item.label,
                      fontSize: 12.5,
                      bold: isActive,
                      color: isActive ? theme.navActiveText : theme.navText,
                      verticalAlign: "center"
                    }, undefined, false, undefined, this)
                  ]
                }, item.id, true, undefined, this);
              })
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV(Panel, {
          direction: "column",
          padding: { left: 4, top: 8, right: 4, bottom: 4 },
          spacing: 6,
          alignItems: "center",
          children: [
            /* @__PURE__ */ jsxDEV(Image, {
              src: "images/nexora_orb.png",
              width: 68,
              height: 68,
              cornerRadius: 34,
              stretch: "uniformToFill"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Label, {
              text: "让数据驱动业务增长",
              fontSize: 10.5,
              bold: true,
              color: theme.bodyText,
              horizontalAlign: "center"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Label, {
              text: "Better Data Brighter Business",
              fontSize: 8.5,
              color: theme.mutedText,
              horizontalAlign: "center"
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }

  // react/demos/nexora_glass_dashboard/components/GlassHeader.tsx
  function GlassHeader({
    theme,
    glassMode,
    pageTitle,
    subtitle,
    breadcrumb,
    searchText,
    onSearchChange,
    onToggleGlassMode,
    onBellClick
  }) {
    return /* @__PURE__ */ jsxDEV(Panel, {
      direction: "row",
      height: breadcrumb ? 42 : 52,
      padding: { left: 2, top: 0, right: 2, bottom: 0 },
      spacing: 10,
      alignItems: "center",
      justifyContent: "space-between",
      hitTest: "caption",
      children: [
        breadcrumb ? /* @__PURE__ */ jsxDEV(Panel, {
          direction: "row",
          width: 256,
          minWidth: 256,
          flexShrink: 0,
          height: 36,
          padding: 0,
          spacing: 10,
          alignItems: "center",
          hitTest: "caption",
          children: [
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 66,
              minWidth: 66,
              height: 28,
              background: theme.pillBg,
              borderColor: theme.pillBorder,
              border: { left: 1, top: 1, right: 1, bottom: 1 },
              cornerRadius: 14,
              padding: { left: 10, top: 0, right: 10, bottom: 0 },
              spacing: 4,
              alignItems: "center",
              justifyContent: "center",
              hitTest: "client",
              onClick: breadcrumb.onBack,
              children: [
                /* @__PURE__ */ jsxDEV(Icon, {
                  name: "arrow-left",
                  size: 11,
                  color: theme.brandBlue,
                  strokeWidth: 2
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Label, {
                  text: "返回",
                  fontSize: 10.5,
                  bold: true,
                  color: theme.brandBlue,
                  verticalAlign: "center"
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              padding: 0,
              spacing: 5,
              alignItems: "center",
              hitTest: "caption",
              children: [
                /* @__PURE__ */ jsxDEV(Label, {
                  text: breadcrumb.parentLabel,
                  fontSize: 11,
                  color: theme.mutedText,
                  verticalAlign: "center"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Label, {
                  text: "/",
                  fontSize: 11,
                  color: theme.subtleText,
                  verticalAlign: "center"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Label, {
                  text: breadcrumb.currentLabel,
                  fontSize: 11,
                  bold: true,
                  color: theme.bodyText,
                  verticalAlign: "center"
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this) : /* @__PURE__ */ jsxDEV(Panel, {
          direction: "column",
          width: 256,
          minWidth: 256,
          flexShrink: 0,
          height: 48,
          padding: 0,
          spacing: 2,
          justifyContent: "center",
          hitTest: "caption",
          children: [
            /* @__PURE__ */ jsxDEV(Label, {
              text: pageTitle,
              fontSize: 19,
              bold: true,
              color: theme.titleText
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Label, {
              text: subtitle,
              fontSize: 10.5,
              color: theme.mutedText
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV(Panel, {
          direction: "row",
          flexGrow: 1,
          flexBasis: 0,
          height: 48,
          padding: 0,
          alignItems: "center",
          justifyContent: "end",
          hitTest: "caption",
          children: /* @__PURE__ */ jsxDEV(Panel, {
            direction: "row",
            width: 236,
            minWidth: 236,
            height: 34,
            background: theme.pillBg,
            borderColor: theme.pillBorder,
            border: { left: 1, top: 1, right: 1, bottom: 1 },
            cornerRadius: 17,
            padding: { left: 12, top: 0, right: 10, bottom: 0 },
            spacing: 8,
            alignItems: "center",
            hitTest: "client",
            children: [
              /* @__PURE__ */ jsxDEV(Icon, {
                name: "search",
                size: 13,
                color: theme.mutedText,
                strokeWidth: 1.8
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV(TextInput, {
                flexGrow: 1,
                flexBasis: 0,
                height: 24,
                text: searchText,
                placeholder: "搜索功能、用户或订单...",
                placeholderColor: theme.subtleText,
                background: "transparent",
                borderColor: "transparent",
                focusBorderColor: "transparent",
                color: theme.bodyText,
                fontSize: 11,
                onTextChanged: onSearchChange
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this)
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV(Panel, {
          direction: "row",
          width: 370,
          minWidth: 370,
          flexShrink: 0,
          height: 48,
          padding: 0,
          spacing: 8,
          alignItems: "center",
          justifyContent: "end",
          hitTest: "client",
          children: [
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 102,
              minWidth: 102,
              height: 32,
              background: glassMode === "acrylic" ? "#4B7CF528" : theme.pillBg,
              borderColor: glassMode === "acrylic" ? theme.brandBlue : theme.pillBorder,
              border: { left: 1, top: 1, right: 1, bottom: 1 },
              cornerRadius: 16,
              padding: { left: 10, top: 0, right: 10, bottom: 0 },
              spacing: 5,
              alignItems: "center",
              justifyContent: "center",
              hitTest: "client",
              onClick: onToggleGlassMode,
              children: [
                /* @__PURE__ */ jsxDEV(Icon, {
                  name: "sparkles",
                  size: 12,
                  color: theme.brandBlue,
                  strokeWidth: 1.8
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Label, {
                  text: theme.modeLabel,
                  fontSize: 10.5,
                  bold: true,
                  color: theme.brandBlue,
                  verticalAlign: "center"
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 34,
              minWidth: 34,
              height: 34,
              background: theme.pillBg,
              borderColor: theme.pillBorder,
              border: { left: 1, top: 1, right: 1, bottom: 1 },
              cornerRadius: 17,
              padding: 0,
              alignItems: "center",
              justifyContent: "center",
              hitTest: "client",
              onClick: onBellClick,
              children: /* @__PURE__ */ jsxDEV(Icon, {
                name: "bell",
                size: 14,
                color: theme.bodyText,
                strokeWidth: 1.8
              }, undefined, false, undefined, this)
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 126,
              minWidth: 126,
              height: 36,
              background: theme.pillBg,
              borderColor: theme.pillBorder,
              border: { left: 1, top: 1, right: 1, bottom: 1 },
              cornerRadius: 18,
              padding: { left: 5, top: 0, right: 8, bottom: 0 },
              spacing: 7,
              alignItems: "center",
              hitTest: "client",
              children: [
                /* @__PURE__ */ jsxDEV(Image, {
                  src: "images/avatar_alex.png",
                  width: 26,
                  height: 26,
                  cornerRadius: 13,
                  stretch: "uniformToFill"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Panel, {
                  direction: "column",
                  flexGrow: 1,
                  flexBasis: 0,
                  padding: 0,
                  spacing: 0,
                  justifyContent: "center",
                  children: [
                    /* @__PURE__ */ jsxDEV(Label, {
                      text: "Alex Chen",
                      fontSize: 11,
                      bold: true,
                      color: theme.titleText
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(Label, {
                      text: "产品总监",
                      fontSize: 9,
                      color: theme.mutedText
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV(Icon, {
                  name: "chevron-down",
                  size: 10,
                  color: theme.mutedText
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 84,
              minWidth: 84,
              height: 32,
              padding: 0,
              spacing: 4,
              alignItems: "center",
              justifyContent: "end",
              hitTest: "client",
              children: [
                /* @__PURE__ */ jsxDEV(Panel, {
                  direction: "row",
                  width: 24,
                  minWidth: 24,
                  height: 24,
                  cornerRadius: 12,
                  background: theme.controlBg,
                  borderColor: theme.controlBorder,
                  border: { left: 1, top: 1, right: 1, bottom: 1 },
                  padding: 0,
                  alignItems: "center",
                  justifyContent: "center",
                  hitTest: "client",
                  onClick: () => windowAction("minimize"),
                  children: /* @__PURE__ */ jsxDEV(Icon, {
                    name: "minus",
                    size: 10,
                    color: theme.bodyText,
                    strokeWidth: 1.8
                  }, undefined, false, undefined, this)
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Panel, {
                  direction: "row",
                  width: 24,
                  minWidth: 24,
                  height: 24,
                  cornerRadius: 12,
                  background: theme.controlBg,
                  borderColor: theme.controlBorder,
                  border: { left: 1, top: 1, right: 1, bottom: 1 },
                  padding: 0,
                  alignItems: "center",
                  justifyContent: "center",
                  hitTest: "client",
                  onClick: () => windowAction("maximize"),
                  children: /* @__PURE__ */ jsxDEV(Icon, {
                    name: "square",
                    size: 9,
                    color: theme.bodyText,
                    strokeWidth: 1.7
                  }, undefined, false, undefined, this)
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Panel, {
                  direction: "row",
                  width: 24,
                  minWidth: 24,
                  height: 24,
                  cornerRadius: 12,
                  background: "#FEE2E2CC",
                  borderColor: "#FECACAEE",
                  border: { left: 1, top: 1, right: 1, bottom: 1 },
                  padding: 0,
                  alignItems: "center",
                  justifyContent: "center",
                  hitTest: "client",
                  onClick: () => windowAction("close"),
                  children: /* @__PURE__ */ jsxDEV(Icon, {
                    name: "x",
                    size: 10,
                    color: "#DC2626",
                    strokeWidth: 1.9
                  }, undefined, false, undefined, this)
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }

  // react/demos/nexora_glass_dashboard/components/KpiStrip.tsx
  function KpiStrip({ theme, cards, onCardClick }) {
    return /* @__PURE__ */ jsxDEV(Panel, {
      direction: "row",
      height: 98,
      minHeight: 98,
      padding: 0,
      spacing: 12,
      alignItems: "stretch",
      children: cards.map((card) => /* @__PURE__ */ jsxDEV(Panel, {
        direction: "column",
        flexGrow: 1,
        flexBasis: 0,
        background: theme.cardBg,
        backdropBlur: theme.cardBlur,
        borderColor: theme.cardBorder,
        border: { left: 1, top: 1, right: 1, bottom: 1 },
        cornerRadius: 14,
        shadowBlur: 10,
        shadowOffsetY: 3,
        shadowColor: theme.cardShadow,
        padding: { left: 10, top: 9, right: 9, bottom: 6 },
        spacing: 4,
        justifyContent: "space-between",
        onClick: onCardClick ? () => onCardClick(card.id) : undefined,
        children: [
          /* @__PURE__ */ jsxDEV(Panel, {
            direction: "row",
            height: 42,
            padding: 0,
            spacing: 6,
            alignItems: "center",
            children: [
              /* @__PURE__ */ jsxDEV(Panel, {
                direction: "row",
                width: 28,
                minWidth: 28,
                height: 28,
                cornerRadius: 14,
                background: card.iconBg,
                padding: 0,
                alignItems: "center",
                justifyContent: "center",
                children: /* @__PURE__ */ jsxDEV(Icon, {
                  name: card.icon,
                  size: 13,
                  color: card.iconColor,
                  strokeWidth: 1.9
                }, undefined, false, undefined, this)
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV(Panel, {
                direction: "column",
                flexGrow: 1,
                flexBasis: 0,
                padding: 0,
                spacing: 2,
                children: [
                  /* @__PURE__ */ jsxDEV(Label, {
                    text: card.title,
                    fontSize: 10,
                    color: theme.mutedText
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV(Panel, {
                    direction: "row",
                    height: 22,
                    padding: 0,
                    spacing: 2,
                    alignItems: "center",
                    children: [
                      /* @__PURE__ */ jsxDEV(Label, {
                        text: card.value,
                        fontSize: 13.5,
                        bold: true,
                        color: theme.titleText,
                        flexGrow: 1,
                        flexBasis: 0,
                        verticalAlign: "center"
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV(Label, {
                        text: card.delta,
                        fontSize: 9.5,
                        bold: true,
                        color: card.deltaColor,
                        width: 46,
                        minWidth: 46,
                        flexShrink: 0,
                        horizontalAlign: "end",
                        verticalAlign: "center"
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this)
                ]
              }, undefined, true, undefined, this)
            ]
          }, undefined, true, undefined, this),
          /* @__PURE__ */ jsxDEV(Panel, {
            direction: "row",
            height: 34,
            padding: 0,
            spacing: 6,
            alignItems: "end",
            children: [
              /* @__PURE__ */ jsxDEV(Label, {
                text: "较上月",
                fontSize: 9.5,
                color: theme.subtleText,
                width: 38,
                verticalAlign: "center"
              }, undefined, false, undefined, this),
              /* @__PURE__ */ jsxDEV(SparklineChart, {
                flexGrow: 1,
                flexBasis: 0,
                height: 34,
                points: card.points,
                background: "transparent",
                borderColor: "transparent",
                lineColor: card.lineColor,
                baselineColor: "transparent",
                cornerRadius: 6,
                strokeWidth: 2,
                smooth: true,
                areaFill: true,
                showBaseline: false
              }, undefined, false, undefined, this)
            ]
          }, undefined, true, undefined, this)
        ]
      }, card.id, true, undefined, this))
    }, undefined, false, undefined, this);
  }

  // react/demos/nexora_glass_dashboard/components/RevenueTrendCard.tsx
  function RevenueTrendCard({
    theme,
    range,
    onToggleRange
  }) {
    const ds = REVENUE_TREND_DATA[range];
    return /* @__PURE__ */ jsxDEV(Panel, {
      direction: "column",
      flexGrow: 1,
      flexBasis: 0,
      background: theme.cardBg,
      backdropBlur: theme.cardBlur,
      borderColor: theme.cardBorder,
      border: { left: 1, top: 1, right: 1, bottom: 1 },
      cornerRadius: 16,
      shadowBlur: 12,
      shadowOffsetY: 4,
      shadowColor: theme.cardShadow,
      padding: { left: 16, top: 12, right: 16, bottom: 10 },
      spacing: 6,
      alignItems: "stretch",
      children: [
        /* @__PURE__ */ jsxDEV(Panel, {
          direction: "row",
          height: 24,
          padding: 0,
          alignItems: "center",
          justifyContent: "space-between",
          children: [
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 240,
              minWidth: 240,
              padding: 0,
              spacing: 14,
              alignItems: "center",
              children: [
                /* @__PURE__ */ jsxDEV(Label, {
                  text: "营收趋势",
                  fontSize: 14,
                  bold: true,
                  color: theme.titleText,
                  verticalAlign: "center"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Panel, {
                  direction: "row",
                  width: 72,
                  padding: 0,
                  spacing: 5,
                  alignItems: "center",
                  children: [
                    /* @__PURE__ */ jsxDEV(Panel, {
                      width: 7,
                      height: 7,
                      cornerRadius: 4,
                      background: theme.brandBlue,
                      padding: 0
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(Label, {
                      text: "营收 (元)",
                      fontSize: 10,
                      color: theme.mutedText,
                      verticalAlign: "center"
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV(Panel, {
                  direction: "row",
                  width: 54,
                  padding: 0,
                  spacing: 5,
                  alignItems: "center",
                  children: [
                    /* @__PURE__ */ jsxDEV(Panel, {
                      width: 7,
                      height: 7,
                      cornerRadius: 4,
                      background: theme.brandCyan,
                      padding: 0
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(Label, {
                      text: "订单量",
                      fontSize: 10,
                      color: theme.mutedText,
                      verticalAlign: "center"
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 68,
              minWidth: 68,
              height: 24,
              background: theme.controlBg,
              borderColor: theme.controlBorder,
              border: { left: 1, top: 1, right: 1, bottom: 1 },
              cornerRadius: 12,
              padding: { left: 8, top: 0, right: 8, bottom: 0 },
              spacing: 4,
              alignItems: "center",
              justifyContent: "center",
              onClick: onToggleRange,
              children: [
                /* @__PURE__ */ jsxDEV(Label, {
                  text: range === "7d" ? "近7天" : "近30天",
                  fontSize: 10,
                  color: theme.bodyText,
                  verticalAlign: "center"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Icon, {
                  name: "chevron-down",
                  size: 9,
                  color: theme.mutedText
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV(Chart, {
          flexGrow: 1,
          flexBasis: 0,
          data: {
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
                showPoints: true
              },
              {
                name: "订单量",
                type: "area",
                values: ds.orders,
                color: theme.brandCyan,
                smooth: true,
                areaGradient: true,
                showPoints: true
              }
            ]
          }
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }

  // react/demos/nexora_glass_dashboard/components/UserSourceCard.tsx
  function UserSourceCard({
    theme,
    period,
    onTogglePeriod
  }) {
    const ds = USER_SOURCE_DATA[period];
    return /* @__PURE__ */ jsxDEV(Panel, {
      direction: "column",
      height: 154,
      minHeight: 154,
      background: theme.cardBg,
      backdropBlur: theme.cardBlur,
      borderColor: theme.cardBorder,
      border: { left: 1, top: 1, right: 1, bottom: 1 },
      cornerRadius: 16,
      shadowBlur: 10,
      shadowOffsetY: 3,
      shadowColor: theme.cardShadow,
      padding: { left: 16, top: 8, right: 14, bottom: 8 },
      spacing: 4,
      alignItems: "stretch",
      children: [
        /* @__PURE__ */ jsxDEV(Panel, {
          direction: "row",
          height: 24,
          padding: 0,
          alignItems: "center",
          justifyContent: "space-between",
          children: [
            /* @__PURE__ */ jsxDEV(Label, {
              text: "用户来源占比",
              fontSize: 14,
              bold: true,
              color: theme.titleText,
              verticalAlign: "center"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 58,
              minWidth: 58,
              height: 22,
              background: theme.controlBg,
              borderColor: theme.controlBorder,
              border: { left: 1, top: 1, right: 1, bottom: 1 },
              cornerRadius: 11,
              padding: { left: 8, top: 0, right: 8, bottom: 0 },
              spacing: 3,
              alignItems: "center",
              justifyContent: "center",
              onClick: onTogglePeriod,
              children: [
                /* @__PURE__ */ jsxDEV(Label, {
                  text: period === "thisMonth" ? "本月" : "上月",
                  fontSize: 10,
                  color: theme.bodyText,
                  verticalAlign: "center"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Icon, {
                  name: "chevron-down",
                  size: 9,
                  color: theme.mutedText
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV(Panel, {
          direction: "row",
          flexGrow: 1,
          flexBasis: 0,
          padding: 0,
          spacing: 10,
          alignItems: "center",
          children: [
            /* @__PURE__ */ jsxDEV(Chart, {
              width: 126,
              minWidth: 126,
              height: 116,
              data: {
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
                    sliceColors: ds.slices.map((s) => s.color)
                  }
                ]
              }
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "column",
              flexGrow: 1,
              flexBasis: 0,
              padding: 0,
              spacing: 5,
              justifyContent: "center",
              children: ds.slices.map((s) => /* @__PURE__ */ jsxDEV(Panel, {
                direction: "row",
                height: 18,
                padding: 0,
                spacing: 6,
                alignItems: "center",
                justifyContent: "space-between",
                children: [
                  /* @__PURE__ */ jsxDEV(Panel, {
                    direction: "row",
                    width: 82,
                    minWidth: 82,
                    padding: 0,
                    spacing: 6,
                    alignItems: "center",
                    children: [
                      /* @__PURE__ */ jsxDEV(Panel, {
                        width: 7,
                        height: 7,
                        cornerRadius: 4,
                        background: s.color,
                        padding: 0
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV(Label, {
                        text: s.label,
                        fontSize: 10.5,
                        color: theme.bodyText,
                        verticalAlign: "center"
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this),
                  /* @__PURE__ */ jsxDEV(Label, {
                    text: s.pct,
                    fontSize: 10.5,
                    bold: true,
                    color: theme.titleText,
                    horizontalAlign: "end",
                    verticalAlign: "center"
                  }, undefined, false, undefined, this)
                ]
              }, s.label, true, undefined, this))
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }

  // react/demos/nexora_glass_dashboard/components/ProjectProgressCard.tsx
  function ProjectProgressCard({ theme, onViewAll }) {
    const trackW = 148;
    return /* @__PURE__ */ jsxDEV(Panel, {
      direction: "column",
      height: 128,
      minHeight: 128,
      background: theme.cardBg,
      backdropBlur: theme.cardBlur,
      borderColor: theme.cardBorder,
      border: { left: 1, top: 1, right: 1, bottom: 1 },
      cornerRadius: 16,
      shadowBlur: 10,
      shadowOffsetY: 3,
      shadowColor: theme.cardShadow,
      padding: { left: 16, top: 8, right: 14, bottom: 8 },
      spacing: 6,
      alignItems: "stretch",
      children: [
        /* @__PURE__ */ jsxDEV(Panel, {
          direction: "row",
          height: 22,
          padding: 0,
          alignItems: "center",
          justifyContent: "space-between",
          children: [
            /* @__PURE__ */ jsxDEV(Label, {
              text: "项目进度",
              fontSize: 14,
              bold: true,
              color: theme.titleText,
              verticalAlign: "center"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 64,
              minWidth: 64,
              height: 20,
              padding: 0,
              spacing: 3,
              alignItems: "center",
              justifyContent: "end",
              onClick: onViewAll,
              children: [
                /* @__PURE__ */ jsxDEV(Label, {
                  text: "查看全部",
                  fontSize: 10,
                  color: theme.mutedText,
                  verticalAlign: "center"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Icon, {
                  name: "chevron-right",
                  size: 10,
                  color: theme.mutedText
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV(Panel, {
          direction: "column",
          flexGrow: 1,
          flexBasis: 0,
          padding: 0,
          spacing: 8,
          justifyContent: "center",
          children: PROJECT_PROGRESS_ITEMS.map((item) => {
            const fillW = Math.max(12, Math.round(item.percent / 100 * trackW));
            return /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              height: 18,
              padding: 0,
              spacing: 8,
              alignItems: "center",
              justifyContent: "space-between",
              children: [
                /* @__PURE__ */ jsxDEV(Label, {
                  text: item.name,
                  width: 56,
                  minWidth: 56,
                  fontSize: 11,
                  color: theme.bodyText,
                  verticalAlign: "center"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Panel, {
                  direction: "row",
                  width: trackW,
                  minWidth: trackW,
                  height: 9,
                  cornerRadius: 5,
                  background: "#E2E8F099",
                  padding: 0,
                  alignItems: "center",
                  children: /* @__PURE__ */ jsxDEV(Panel, {
                    width: fillW,
                    height: 9,
                    cornerRadius: 5,
                    gradientStart: item.startColor,
                    gradientEnd: item.endColor,
                    gradientAngle: 0,
                    padding: 0
                  }, undefined, false, undefined, this)
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Label, {
                  text: `${item.percent}%`,
                  width: 32,
                  minWidth: 32,
                  fontSize: 10.5,
                  bold: true,
                  color: theme.titleText,
                  horizontalAlign: "end",
                  verticalAlign: "center"
                }, undefined, false, undefined, this)
              ]
            }, item.id, true, undefined, this);
          })
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }

  // react/demos/nexora_glass_dashboard/components/RecentOrdersCard.tsx
  function statusBadgeStyle(status) {
    if (status === "已支付") {
      return { bg: "#DCFCE7D8", color: "#15803D", border: "#BBF7D0" };
    }
    if (status === "待发货") {
      return { bg: "#E0F2FED8", color: "#0369A1", border: "#BAE6FD" };
    }
    return { bg: "#EDE9FED8", color: "#6D28D9", border: "#DDD6FE" };
  }
  function RecentOrdersCard({
    theme,
    orders,
    channelFilter,
    selectedOrderId,
    onCycleChannel,
    onSelectOrder
  }) {
    return /* @__PURE__ */ jsxDEV(Panel, {
      direction: "column",
      flexGrow: 1,
      flexBasis: 0,
      background: theme.cardBg,
      backdropBlur: theme.cardBlur,
      borderColor: theme.cardBorder,
      border: { left: 1, top: 1, right: 1, bottom: 1 },
      cornerRadius: 16,
      shadowBlur: 12,
      shadowOffsetY: 4,
      shadowColor: theme.cardShadow,
      padding: { left: 14, top: 10, right: 14, bottom: 8 },
      spacing: 4,
      alignItems: "stretch",
      children: [
        /* @__PURE__ */ jsxDEV(Panel, {
          direction: "row",
          height: 24,
          padding: 0,
          alignItems: "center",
          justifyContent: "space-between",
          children: [
            /* @__PURE__ */ jsxDEV(Label, {
              text: "最近订单",
              fontSize: 14,
              bold: true,
              color: theme.titleText,
              verticalAlign: "center"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 80,
              minWidth: 80,
              height: 24,
              background: theme.controlBg,
              borderColor: theme.controlBorder,
              border: { left: 1, top: 1, right: 1, bottom: 1 },
              cornerRadius: 12,
              padding: { left: 8, top: 0, right: 8, bottom: 0 },
              spacing: 4,
              alignItems: "center",
              justifyContent: "center",
              onClick: onCycleChannel,
              children: [
                /* @__PURE__ */ jsxDEV(Label, {
                  text: channelFilter,
                  fontSize: 10,
                  color: theme.bodyText,
                  verticalAlign: "center"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Icon, {
                  name: "chevron-down",
                  size: 9,
                  color: theme.mutedText
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV(Panel, {
          direction: "row",
          height: 22,
          padding: { left: 8, top: 0, right: 8, bottom: 0 },
          spacing: 4,
          alignItems: "center",
          children: [
            /* @__PURE__ */ jsxDEV(Label, {
              text: "订单号",
              width: 96,
              minWidth: 96,
              fontSize: 10,
              color: theme.mutedText,
              verticalAlign: "center"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Label, {
              text: "用户",
              width: 36,
              minWidth: 36,
              fontSize: 10,
              color: theme.mutedText,
              verticalAlign: "center"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Label, {
              text: "产品",
              width: 74,
              minWidth: 74,
              fontSize: 10,
              color: theme.mutedText,
              verticalAlign: "center"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Label, {
              text: "金额",
              width: 50,
              minWidth: 50,
              fontSize: 10,
              color: theme.mutedText,
              verticalAlign: "center"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Label, {
              text: "状态",
              width: 52,
              minWidth: 52,
              fontSize: 10,
              color: theme.mutedText,
              horizontalAlign: "center",
              verticalAlign: "center"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Label, {
              text: "下单时间",
              flexGrow: 1,
              flexBasis: 0,
              minWidth: 76,
              fontSize: 10,
              color: theme.mutedText,
              horizontalAlign: "end",
              verticalAlign: "center"
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV(Panel, {
          direction: "column",
          flexGrow: 1,
          flexBasis: 0,
          padding: 0,
          spacing: 3,
          alignItems: "stretch",
          children: orders.map((ord) => {
            const isSelected = ord.id === selectedOrderId;
            const st = statusBadgeStyle(ord.status);
            return /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              height: 24,
              padding: { left: 8, top: 0, right: 8, bottom: 0 },
              spacing: 4,
              cornerRadius: 7,
              background: isSelected ? "#FFFFFFE6" : theme.cardInnerBg,
              borderColor: isSelected ? "#FFFFFF" : "#FFFFFF90",
              border: { left: 1, top: 1, right: 1, bottom: 1 },
              shadowBlur: isSelected ? 8 : 0,
              shadowOffsetY: isSelected ? 2 : 0,
              shadowColor: "#4B7CF528",
              alignItems: "center",
              onClick: () => onSelectOrder(ord.id),
              children: [
                /* @__PURE__ */ jsxDEV(Label, {
                  text: ord.id,
                  width: 96,
                  minWidth: 96,
                  fontSize: 10,
                  ellipsis: true,
                  color: theme.bodyText,
                  verticalAlign: "center"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Label, {
                  text: ord.customer,
                  width: 36,
                  minWidth: 36,
                  fontSize: 10.5,
                  color: theme.bodyText,
                  verticalAlign: "center"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Label, {
                  text: ord.product,
                  width: 74,
                  minWidth: 74,
                  fontSize: 10,
                  color: theme.bodyText,
                  ellipsis: true,
                  verticalAlign: "center"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Label, {
                  text: ord.amount,
                  width: 50,
                  minWidth: 50,
                  fontSize: 10,
                  bold: true,
                  color: theme.titleText,
                  verticalAlign: "center"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Panel, {
                  direction: "row",
                  width: 52,
                  minWidth: 52,
                  height: 22,
                  padding: 0,
                  alignItems: "center",
                  justifyContent: "center",
                  children: /* @__PURE__ */ jsxDEV(Badge, {
                    text: ord.status,
                    fontSize: 9,
                    cornerRadius: 10,
                    background: st.bg,
                    color: st.color,
                    borderColor: st.border
                  }, undefined, false, undefined, this)
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Label, {
                  text: ord.time,
                  flexGrow: 1,
                  flexBasis: 0,
                  minWidth: 76,
                  fontSize: 9.5,
                  ellipsis: true,
                  color: theme.mutedText,
                  horizontalAlign: "end",
                  verticalAlign: "center"
                }, undefined, false, undefined, this)
              ]
            }, ord.id, true, undefined, this);
          })
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }

  // react/demos/nexora_glass_dashboard/components/DataCompareCard.tsx
  function DataCompareCard({
    theme,
    range,
    onToggleRange
  }) {
    const barDs = DATA_COMPARE_BAR[range];
    const radarDs = RADAR_COMPARE_DATA[range];
    return /* @__PURE__ */ jsxDEV(Panel, {
      direction: "column",
      width: 376,
      minWidth: 376,
      flexShrink: 0,
      background: theme.cardBg,
      backdropBlur: theme.cardBlur,
      borderColor: theme.cardBorder,
      border: { left: 1, top: 1, right: 1, bottom: 1 },
      cornerRadius: 16,
      shadowBlur: 12,
      shadowOffsetY: 4,
      shadowColor: theme.cardShadow,
      padding: { left: 16, top: 12, right: 14, bottom: 8 },
      spacing: 4,
      alignItems: "stretch",
      children: [
        /* @__PURE__ */ jsxDEV(Panel, {
          direction: "row",
          height: 24,
          padding: 0,
          alignItems: "center",
          justifyContent: "space-between",
          children: [
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 206,
              minWidth: 206,
              padding: 0,
              spacing: 10,
              alignItems: "center",
              children: [
                /* @__PURE__ */ jsxDEV(Label, {
                  text: "数据对比",
                  fontSize: 14,
                  bold: true,
                  color: theme.titleText,
                  verticalAlign: "center"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Panel, {
                  direction: "row",
                  width: 64,
                  padding: 0,
                  spacing: 4,
                  alignItems: "center",
                  children: [
                    /* @__PURE__ */ jsxDEV(Panel, {
                      width: 8,
                      height: 8,
                      cornerRadius: 2,
                      background: theme.brandBlue,
                      padding: 0
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(Label, {
                      text: "营收 (元)",
                      fontSize: 9.5,
                      color: theme.mutedText,
                      verticalAlign: "center"
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV(Panel, {
                  direction: "row",
                  width: 48,
                  padding: 0,
                  spacing: 4,
                  alignItems: "center",
                  children: [
                    /* @__PURE__ */ jsxDEV(Panel, {
                      width: 8,
                      height: 8,
                      cornerRadius: 2,
                      background: theme.brandCyan,
                      padding: 0
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(Label, {
                      text: "订单量",
                      fontSize: 9.5,
                      color: theme.mutedText,
                      verticalAlign: "center"
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 68,
              minWidth: 68,
              height: 24,
              background: theme.controlBg,
              borderColor: theme.controlBorder,
              border: { left: 1, top: 1, right: 1, bottom: 1 },
              cornerRadius: 12,
              padding: { left: 8, top: 0, right: 8, bottom: 0 },
              spacing: 4,
              alignItems: "center",
              justifyContent: "center",
              onClick: onToggleRange,
              children: [
                /* @__PURE__ */ jsxDEV(Label, {
                  text: range === "7d" ? "近7天" : "近30天",
                  fontSize: 10,
                  color: theme.bodyText,
                  verticalAlign: "center"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Icon, {
                  name: "chevron-down",
                  size: 9,
                  color: theme.mutedText
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV(Panel, {
          direction: "row",
          flexGrow: 1,
          flexBasis: 0,
          padding: 0,
          spacing: 6,
          alignItems: "stretch",
          children: [
            /* @__PURE__ */ jsxDEV(Chart, {
              flexGrow: 1,
              flexBasis: 0,
              data: {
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
                    barRadius: 4
                  },
                  {
                    name: "订单",
                    type: "bar",
                    values: barDs.orders,
                    color: theme.brandCyan,
                    barRadius: 4
                  }
                ]
              }
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Chart, {
              width: 154,
              minWidth: 154,
              data: {
                categories: radarDs.categories,
                background: "transparent",
                borderColor: "transparent",
                gridColor: "#94A3B866",
                textColor: theme.bodyText,
                strokeWidth: 2,
                fontSize: 9.5,
                showLegend: false,
                yMin: 0,
                yMax: 100,
                series: [
                  {
                    name: "综合能力",
                    type: "radar",
                    values: radarDs.values,
                    color: "#6384F7"
                  }
                ]
              }
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }

  // react/demos/nexora_glass_dashboard/components/OrderDetailView.tsx
  function OrderDetailView({
    theme,
    detail,
    onActionToast
  }) {
    const donutSlices = USER_SOURCE_DATA.thisMonth.slices;
    return /* @__PURE__ */ jsxDEV(Panel, {
      direction: "column",
      flexGrow: 1,
      flexBasis: 0,
      padding: 0,
      spacing: 10,
      alignItems: "stretch",
      children: [
        /* @__PURE__ */ jsxDEV(Panel, {
          direction: "row",
          height: 42,
          padding: { left: 2, top: 0, right: 2, bottom: 0 },
          alignItems: "center",
          justifyContent: "space-between",
          children: [
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "column",
              padding: 0,
              spacing: 2,
              children: [
                /* @__PURE__ */ jsxDEV(Label, {
                  text: "订单详情",
                  fontSize: 19,
                  bold: true,
                  color: theme.titleText
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Label, {
                  text: "查看订单的详细信息",
                  fontSize: 10,
                  color: theme.mutedText
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 264,
              minWidth: 264,
              flexShrink: 0,
              padding: 0,
              spacing: 8,
              alignItems: "center",
              justifyContent: "end",
              children: [
                /* @__PURE__ */ jsxDEV(Label, {
                  text: `订单号 ${detail.orderNo}`,
                  width: 196,
                  minWidth: 196,
                  fontSize: 10.5,
                  bold: true,
                  color: theme.bodyText,
                  horizontalAlign: "end",
                  verticalAlign: "center"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Badge, {
                  text: detail.statusBadge,
                  fontSize: 9.5,
                  cornerRadius: 10,
                  background: "#DCFCE7E6",
                  color: "#15803D",
                  borderColor: "#BBF7D0"
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV(Panel, {
          direction: "row",
          flexGrow: 1,
          flexBasis: 0,
          padding: 0,
          spacing: 12,
          alignItems: "stretch",
          children: [
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "column",
              flexGrow: 1,
              flexBasis: 0,
              padding: 0,
              spacing: 10,
              alignItems: "stretch",
              children: [
                /* @__PURE__ */ jsxDEV(Panel, {
                  direction: "row",
                  height: 78,
                  minHeight: 78,
                  padding: { left: 10, top: 4, right: 10, bottom: 2 },
                  spacing: 0,
                  alignItems: "center",
                  children: detail.steps.map((step, idx) => {
                    const isActive = step.state === "active";
                    const isDone = step.state === "done";
                    return /* @__PURE__ */ jsxDEV(Panel, {
                      direction: "row",
                      flexGrow: 1,
                      flexBasis: 0,
                      padding: 0,
                      spacing: 0,
                      alignItems: "center",
                      children: [
                        /* @__PURE__ */ jsxDEV(Panel, {
                          direction: "column",
                          width: 96,
                          minWidth: 96,
                          flexShrink: 0,
                          padding: 0,
                          spacing: 4,
                          alignItems: "center",
                          children: [
                            /* @__PURE__ */ jsxDEV(Panel, {
                              direction: "row",
                              width: isActive ? 34 : 30,
                              minWidth: isActive ? 34 : 30,
                              height: isActive ? 34 : 30,
                              cornerRadius: isActive ? 17 : 15,
                              gradientStart: isActive ? "#38BDF8" : "#FFFFFFF2",
                              gradientEnd: isActive ? "#4B7CF5" : "#E8F0FEF0",
                              gradientAngle: 135,
                              background: isActive ? undefined : isDone ? "#FFFFFFEE" : "#FFFFFFD8",
                              borderColor: isActive ? "#FFFFFF" : "#FFFFFFF2",
                              border: { left: 1, top: 1, right: 1, bottom: 1 },
                              shadowBlur: isActive ? 14 : 0,
                              shadowOffsetY: isActive ? 3 : 0,
                              shadowColor: isActive ? "#4B7CF555" : "transparent",
                              padding: 0,
                              alignItems: "center",
                              justifyContent: "center",
                              children: /* @__PURE__ */ jsxDEV(Icon, {
                                name: step.icon,
                                size: 14,
                                color: isActive ? "#FFFFFF" : isDone ? theme.brandBlue : theme.mutedText,
                                strokeWidth: 1.9
                              }, undefined, false, undefined, this)
                            }, undefined, false, undefined, this),
                            /* @__PURE__ */ jsxDEV(Label, {
                              text: step.label,
                              fontSize: 11,
                              bold: isActive || isDone,
                              color: isActive || isDone ? theme.titleText : theme.mutedText,
                              horizontalAlign: "center"
                            }, undefined, false, undefined, this),
                            /* @__PURE__ */ jsxDEV(Label, {
                              text: step.time,
                              fontSize: 8.5,
                              color: theme.subtleText,
                              horizontalAlign: "center"
                            }, undefined, false, undefined, this)
                          ]
                        }, undefined, true, undefined, this),
                        idx < detail.steps.length - 1 ? /* @__PURE__ */ jsxDEV(Panel, {
                          direction: "column",
                          flexGrow: 1,
                          flexBasis: 0,
                          height: 34,
                          padding: 0,
                          justifyContent: "center",
                          alignItems: "stretch",
                          children: /* @__PURE__ */ jsxDEV(Panel, {
                            height: 2.5,
                            cornerRadius: 1.5,
                            background: isDone ? "#60A5FACC" : "#CBD5E199",
                            padding: 0
                          }, undefined, false, undefined, this)
                        }, undefined, false, undefined, this) : null
                      ]
                    }, step.label, true, undefined, this);
                  })
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Panel, {
                  direction: "column",
                  flexGrow: 1,
                  flexBasis: 0,
                  background: theme.cardBg,
                  backdropBlur: theme.cardBlur,
                  borderColor: theme.cardBorder,
                  border: { left: 1, top: 1, right: 1, bottom: 1 },
                  cornerRadius: 16,
                  shadowBlur: 12,
                  shadowOffsetY: 4,
                  shadowColor: theme.cardShadow,
                  padding: { left: 16, top: 12, right: 16, bottom: 12 },
                  spacing: 8,
                  alignItems: "stretch",
                  children: [
                    /* @__PURE__ */ jsxDEV(Panel, {
                      direction: "row",
                      height: 24,
                      padding: 0,
                      alignItems: "center",
                      justifyContent: "space-between",
                      children: [
                        /* @__PURE__ */ jsxDEV(Label, {
                          text: "商品清单",
                          fontSize: 14,
                          bold: true,
                          color: theme.titleText,
                          verticalAlign: "center"
                        }, undefined, false, undefined, this),
                        /* @__PURE__ */ jsxDEV(Label, {
                          text: `共 ${detail.items.length} 件商品`,
                          fontSize: 10.5,
                          color: theme.mutedText,
                          verticalAlign: "center"
                        }, undefined, false, undefined, this)
                      ]
                    }, undefined, true, undefined, this),
                    /* @__PURE__ */ jsxDEV(Panel, {
                      direction: "column",
                      flexGrow: 1,
                      flexBasis: 0,
                      background: theme.cardInnerBg,
                      borderColor: "#FFFFFFB8",
                      border: { left: 1, top: 1, right: 1, bottom: 1 },
                      cornerRadius: 12,
                      padding: { left: 12, top: 8, right: 12, bottom: 8 },
                      spacing: 6,
                      alignItems: "stretch",
                      children: [
                        /* @__PURE__ */ jsxDEV(Panel, {
                          direction: "row",
                          height: 20,
                          padding: 0,
                          spacing: 8,
                          alignItems: "center",
                          children: [
                            /* @__PURE__ */ jsxDEV(Label, {
                              text: "商品图",
                              width: 54,
                              minWidth: 54,
                              fontSize: 10,
                              color: theme.mutedText,
                              verticalAlign: "center"
                            }, undefined, false, undefined, this),
                            /* @__PURE__ */ jsxDEV(Label, {
                              text: "名称规格",
                              flexGrow: 1,
                              flexBasis: 0,
                              minWidth: 96,
                              fontSize: 10,
                              color: theme.mutedText,
                              verticalAlign: "center"
                            }, undefined, false, undefined, this),
                            /* @__PURE__ */ jsxDEV(Label, {
                              text: "单价 (元)",
                              width: 72,
                              minWidth: 72,
                              fontSize: 10,
                              color: theme.mutedText,
                              horizontalAlign: "end",
                              verticalAlign: "center"
                            }, undefined, false, undefined, this),
                            /* @__PURE__ */ jsxDEV(Label, {
                              text: "数量",
                              width: 40,
                              minWidth: 40,
                              fontSize: 10,
                              color: theme.mutedText,
                              horizontalAlign: "center",
                              verticalAlign: "center"
                            }, undefined, false, undefined, this),
                            /* @__PURE__ */ jsxDEV(Label, {
                              text: "小计 (元)",
                              width: 76,
                              minWidth: 76,
                              fontSize: 10,
                              color: theme.mutedText,
                              horizontalAlign: "end",
                              verticalAlign: "center"
                            }, undefined, false, undefined, this)
                          ]
                        }, undefined, true, undefined, this),
                        /* @__PURE__ */ jsxDEV(Panel, {
                          height: 1,
                          background: "#E2E8F0AA",
                          padding: 0
                        }, undefined, false, undefined, this),
                        /* @__PURE__ */ jsxDEV(Panel, {
                          direction: "column",
                          flexGrow: 1,
                          flexBasis: 0,
                          padding: 0,
                          spacing: 6,
                          alignItems: "stretch",
                          children: detail.items.map((item) => /* @__PURE__ */ jsxDEV(Panel, {
                            direction: "row",
                            height: 56,
                            minHeight: 56,
                            padding: { left: 4, top: 4, right: 4, bottom: 4 },
                            spacing: 8,
                            cornerRadius: 10,
                            background: "#FFFFFF99",
                            borderColor: "#FFFFFFD0",
                            border: { left: 1, top: 1, right: 1, bottom: 1 },
                            alignItems: "center",
                            children: [
                              /* @__PURE__ */ jsxDEV(Panel, {
                                direction: "row",
                                width: 50,
                                minWidth: 50,
                                height: 42,
                                cornerRadius: 8,
                                background: "#FFFFFFE6",
                                borderColor: "#E2E8F0CC",
                                border: { left: 1, top: 1, right: 1, bottom: 1 },
                                padding: 3,
                                alignItems: "center",
                                justifyContent: "center",
                                children: item.previewType === "sparkline" ? /* @__PURE__ */ jsxDEV(SparklineChart, {
                                  width: 42,
                                  height: 32,
                                  points: [24, 42, 34, 58, 49, 76],
                                  background: "transparent",
                                  borderColor: "transparent",
                                  lineColor: theme.brandBlue,
                                  baselineColor: "transparent",
                                  strokeWidth: 1.8,
                                  smooth: true,
                                  areaFill: true,
                                  showBaseline: false
                                }, undefined, false, undefined, this) : /* @__PURE__ */ jsxDEV(Chart, {
                                  width: 40,
                                  height: 34,
                                  data: {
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
                                        sliceColors: donutSlices.map((s) => s.color)
                                      }
                                    ]
                                  }
                                }, undefined, false, undefined, this)
                              }, undefined, false, undefined, this),
                              /* @__PURE__ */ jsxDEV(Panel, {
                                direction: "column",
                                flexGrow: 1,
                                flexBasis: 0,
                                minWidth: 96,
                                padding: 0,
                                spacing: 2,
                                justifyContent: "center",
                                children: [
                                  /* @__PURE__ */ jsxDEV(Label, {
                                    text: item.name,
                                    fontSize: 12,
                                    bold: true,
                                    color: theme.titleText
                                  }, undefined, false, undefined, this),
                                  /* @__PURE__ */ jsxDEV(Label, {
                                    text: item.spec,
                                    fontSize: 9.5,
                                    color: theme.mutedText
                                  }, undefined, false, undefined, this)
                                ]
                              }, undefined, true, undefined, this),
                              /* @__PURE__ */ jsxDEV(Label, {
                                text: item.unitPrice,
                                width: 72,
                                minWidth: 72,
                                fontSize: 11,
                                color: theme.bodyText,
                                horizontalAlign: "end",
                                verticalAlign: "center"
                              }, undefined, false, undefined, this),
                              /* @__PURE__ */ jsxDEV(Label, {
                                text: String(item.qty),
                                width: 40,
                                minWidth: 40,
                                fontSize: 11,
                                color: theme.bodyText,
                                horizontalAlign: "center",
                                verticalAlign: "center"
                              }, undefined, false, undefined, this),
                              /* @__PURE__ */ jsxDEV(Label, {
                                text: item.subtotal,
                                width: 76,
                                minWidth: 76,
                                fontSize: 11,
                                bold: true,
                                color: theme.titleText,
                                horizontalAlign: "end",
                                verticalAlign: "center"
                              }, undefined, false, undefined, this)
                            ]
                          }, item.id, true, undefined, this))
                        }, undefined, false, undefined, this)
                      ]
                    }, undefined, true, undefined, this),
                    /* @__PURE__ */ jsxDEV(Panel, {
                      direction: "column",
                      padding: 0,
                      spacing: 5,
                      alignItems: "stretch",
                      children: [
                        /* @__PURE__ */ jsxDEV(Panel, {
                          direction: "row",
                          height: 20,
                          padding: { left: 6, top: 0, right: 6, bottom: 0 },
                          alignItems: "center",
                          justifyContent: "space-between",
                          children: [
                            /* @__PURE__ */ jsxDEV(Label, {
                              text: "商品金额明细",
                              fontSize: 10.5,
                              color: theme.bodyText,
                              verticalAlign: "center"
                            }, undefined, false, undefined, this),
                            /* @__PURE__ */ jsxDEV(Label, {
                              text: detail.goodsTotal,
                              fontSize: 11,
                              bold: true,
                              color: theme.titleText,
                              verticalAlign: "center"
                            }, undefined, false, undefined, this)
                          ]
                        }, undefined, true, undefined, this),
                        /* @__PURE__ */ jsxDEV(Panel, {
                          direction: "row",
                          height: 20,
                          padding: { left: 6, top: 0, right: 6, bottom: 0 },
                          alignItems: "center",
                          justifyContent: "space-between",
                          children: [
                            /* @__PURE__ */ jsxDEV(Label, {
                              text: "运费",
                              fontSize: 10.5,
                              color: theme.mutedText,
                              verticalAlign: "center"
                            }, undefined, false, undefined, this),
                            /* @__PURE__ */ jsxDEV(Label, {
                              text: detail.shippingFee,
                              fontSize: 11,
                              color: theme.bodyText,
                              verticalAlign: "center"
                            }, undefined, false, undefined, this)
                          ]
                        }, undefined, true, undefined, this),
                        /* @__PURE__ */ jsxDEV(Panel, {
                          direction: "row",
                          height: 20,
                          padding: { left: 6, top: 0, right: 6, bottom: 0 },
                          alignItems: "center",
                          justifyContent: "space-between",
                          children: [
                            /* @__PURE__ */ jsxDEV(Label, {
                              text: "优惠",
                              fontSize: 10.5,
                              color: theme.mutedText,
                              verticalAlign: "center"
                            }, undefined, false, undefined, this),
                            /* @__PURE__ */ jsxDEV(Label, {
                              text: detail.discount,
                              fontSize: 11,
                              color: theme.bodyText,
                              verticalAlign: "center"
                            }, undefined, false, undefined, this)
                          ]
                        }, undefined, true, undefined, this),
                        /* @__PURE__ */ jsxDEV(Panel, {
                          direction: "row",
                          height: 34,
                          cornerRadius: 10,
                          background: "#E0EEFF99",
                          borderColor: "#FFFFFFDC",
                          border: { left: 1, top: 1, right: 1, bottom: 1 },
                          padding: { left: 10, top: 0, right: 10, bottom: 0 },
                          alignItems: "center",
                          justifyContent: "space-between",
                          children: [
                            /* @__PURE__ */ jsxDEV(Label, {
                              text: "实付金额",
                              fontSize: 12.5,
                              bold: true,
                              color: theme.titleText,
                              verticalAlign: "center"
                            }, undefined, false, undefined, this),
                            /* @__PURE__ */ jsxDEV(Label, {
                              text: detail.paidAmount,
                              fontSize: 14.5,
                              bold: true,
                              color: theme.titleText,
                              verticalAlign: "center"
                            }, undefined, false, undefined, this)
                          ]
                        }, undefined, true, undefined, this)
                      ]
                    }, undefined, true, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "column",
              width: 286,
              minWidth: 286,
              flexShrink: 0,
              padding: 0,
              spacing: 10,
              alignItems: "stretch",
              children: [
                /* @__PURE__ */ jsxDEV(Panel, {
                  direction: "column",
                  height: 112,
                  minHeight: 112,
                  background: theme.cardBg,
                  backdropBlur: theme.cardBlur,
                  borderColor: theme.cardBorder,
                  border: { left: 1, top: 1, right: 1, bottom: 1 },
                  cornerRadius: 16,
                  shadowBlur: 12,
                  shadowOffsetY: 4,
                  shadowColor: theme.cardShadow,
                  padding: { left: 14, top: 10, right: 14, bottom: 10 },
                  spacing: 6,
                  alignItems: "stretch",
                  children: [
                    /* @__PURE__ */ jsxDEV(Panel, {
                      direction: "row",
                      height: 22,
                      padding: 0,
                      spacing: 6,
                      alignItems: "center",
                      children: [
                        /* @__PURE__ */ jsxDEV(Icon, {
                          name: "map-pin",
                          size: 13,
                          color: theme.bodyText,
                          strokeWidth: 1.8
                        }, undefined, false, undefined, this),
                        /* @__PURE__ */ jsxDEV(Label, {
                          text: "收货地址",
                          fontSize: 12.5,
                          bold: true,
                          color: theme.titleText,
                          verticalAlign: "center"
                        }, undefined, false, undefined, this)
                      ]
                    }, undefined, true, undefined, this),
                    /* @__PURE__ */ jsxDEV(Panel, {
                      direction: "row",
                      height: 22,
                      padding: 0,
                      alignItems: "center",
                      justifyContent: "space-between",
                      children: [
                        /* @__PURE__ */ jsxDEV(Panel, {
                          direction: "row",
                          flexGrow: 1,
                          flexBasis: 0,
                          padding: 0,
                          spacing: 6,
                          alignItems: "center",
                          children: [
                            /* @__PURE__ */ jsxDEV(Icon, {
                              name: "user",
                              size: 12,
                              color: theme.mutedText,
                              strokeWidth: 1.8
                            }, undefined, false, undefined, this),
                            /* @__PURE__ */ jsxDEV(Label, {
                              text: `${detail.recipient}  ${detail.phone}`,
                              fontSize: 11,
                              bold: true,
                              color: theme.titleText,
                              verticalAlign: "center"
                            }, undefined, false, undefined, this)
                          ]
                        }, undefined, true, undefined, this),
                        detail.isDefaultAddress ? /* @__PURE__ */ jsxDEV(Badge, {
                          text: "默认地址",
                          fontSize: 9,
                          cornerRadius: 8,
                          background: "#DBEAFEE6",
                          color: theme.brandBlue,
                          borderColor: "#BFDBFE"
                        }, undefined, false, undefined, this) : null
                      ]
                    }, undefined, true, undefined, this),
                    /* @__PURE__ */ jsxDEV(Panel, {
                      direction: "column",
                      padding: { left: 18, top: 0, right: 0, bottom: 0 },
                      spacing: 2,
                      children: [
                        /* @__PURE__ */ jsxDEV(Label, {
                          text: detail.addressLine1,
                          fontSize: 10,
                          color: theme.bodyText
                        }, undefined, false, undefined, this),
                        /* @__PURE__ */ jsxDEV(Label, {
                          text: detail.addressLine2,
                          fontSize: 10,
                          color: theme.mutedText
                        }, undefined, false, undefined, this)
                      ]
                    }, undefined, true, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV(Panel, {
                  direction: "column",
                  height: 132,
                  minHeight: 132,
                  background: theme.cardBg,
                  backdropBlur: theme.cardBlur,
                  borderColor: theme.cardBorder,
                  border: { left: 1, top: 1, right: 1, bottom: 1 },
                  cornerRadius: 16,
                  shadowBlur: 12,
                  shadowOffsetY: 4,
                  shadowColor: theme.cardShadow,
                  padding: { left: 14, top: 10, right: 14, bottom: 10 },
                  spacing: 8,
                  alignItems: "stretch",
                  children: [
                    /* @__PURE__ */ jsxDEV(Panel, {
                      direction: "row",
                      height: 22,
                      padding: 0,
                      alignItems: "center",
                      justifyContent: "space-between",
                      children: [
                        /* @__PURE__ */ jsxDEV(Label, {
                          text: "物流跟踪",
                          fontSize: 12.5,
                          bold: true,
                          color: theme.titleText,
                          verticalAlign: "center"
                        }, undefined, false, undefined, this),
                        /* @__PURE__ */ jsxDEV(Label, {
                          text: detail.logisticsHint,
                          fontSize: 9.5,
                          color: theme.mutedText,
                          verticalAlign: "center"
                        }, undefined, false, undefined, this)
                      ]
                    }, undefined, true, undefined, this),
                    /* @__PURE__ */ jsxDEV(Panel, {
                      direction: "column",
                      flexGrow: 1,
                      flexBasis: 0,
                      padding: 0,
                      spacing: 8,
                      justifyContent: "center",
                      children: detail.logisticsEvents.map((ev) => /* @__PURE__ */ jsxDEV(Panel, {
                        direction: "row",
                        height: 18,
                        padding: 0,
                        spacing: 8,
                        alignItems: "center",
                        children: [
                          /* @__PURE__ */ jsxDEV(Panel, {
                            width: 8,
                            minWidth: 8,
                            height: 8,
                            cornerRadius: 4,
                            background: ev.done ? theme.brandBlue : "transparent",
                            borderColor: ev.done ? theme.brandBlue : theme.subtleText,
                            border: { left: 1.5, top: 1.5, right: 1.5, bottom: 1.5 },
                            padding: 0
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV(Label, {
                            text: ev.status,
                            width: 42,
                            minWidth: 42,
                            fontSize: 10.5,
                            bold: ev.done,
                            color: ev.done ? theme.titleText : theme.mutedText,
                            verticalAlign: "center"
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV(Label, {
                            text: ev.time,
                            width: 92,
                            minWidth: 92,
                            fontSize: 9.5,
                            color: theme.subtleText,
                            verticalAlign: "center"
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV(Label, {
                            text: ev.desc,
                            flexGrow: 1,
                            flexBasis: 0,
                            fontSize: 10,
                            color: ev.done ? theme.bodyText : theme.mutedText,
                            horizontalAlign: "end",
                            verticalAlign: "center"
                          }, undefined, false, undefined, this)
                        ]
                      }, ev.status, true, undefined, this))
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV(Panel, {
                  direction: "column",
                  flexGrow: 1,
                  flexBasis: 0,
                  background: theme.cardBg,
                  backdropBlur: theme.cardBlur,
                  borderColor: theme.cardBorder,
                  border: { left: 1, top: 1, right: 1, bottom: 1 },
                  cornerRadius: 16,
                  shadowBlur: 12,
                  shadowOffsetY: 4,
                  shadowColor: theme.cardShadow,
                  padding: { left: 14, top: 10, right: 14, bottom: 10 },
                  spacing: 8,
                  justifyContent: "start",
                  alignItems: "stretch",
                  children: [
                    /* @__PURE__ */ jsxDEV(Label, {
                      text: "支付信息",
                      fontSize: 12.5,
                      bold: true,
                      color: theme.titleText
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(Panel, {
                      direction: "column",
                      flexGrow: 1,
                      flexBasis: 0,
                      padding: 0,
                      spacing: 6,
                      justifyContent: "center",
                      alignItems: "stretch",
                      children: [
                        /* @__PURE__ */ jsxDEV(Panel, {
                          direction: "row",
                          height: 18,
                          padding: 0,
                          alignItems: "center",
                          justifyContent: "space-between",
                          children: [
                            /* @__PURE__ */ jsxDEV(Label, {
                              text: "支付方式",
                              fontSize: 10,
                              color: theme.mutedText,
                              verticalAlign: "center"
                            }, undefined, false, undefined, this),
                            /* @__PURE__ */ jsxDEV(Label, {
                              text: detail.payMethod,
                              fontSize: 10.5,
                              bold: true,
                              color: theme.titleText,
                              verticalAlign: "center"
                            }, undefined, false, undefined, this)
                          ]
                        }, undefined, true, undefined, this),
                        /* @__PURE__ */ jsxDEV(Panel, {
                          direction: "row",
                          height: 18,
                          padding: 0,
                          alignItems: "center",
                          justifyContent: "space-between",
                          children: [
                            /* @__PURE__ */ jsxDEV(Label, {
                              text: "支付时间",
                              fontSize: 10,
                              color: theme.mutedText,
                              verticalAlign: "center"
                            }, undefined, false, undefined, this),
                            /* @__PURE__ */ jsxDEV(Label, {
                              text: detail.payTime,
                              fontSize: 10,
                              color: theme.bodyText,
                              verticalAlign: "center"
                            }, undefined, false, undefined, this)
                          ]
                        }, undefined, true, undefined, this),
                        /* @__PURE__ */ jsxDEV(Panel, {
                          direction: "row",
                          height: 18,
                          padding: 0,
                          alignItems: "center",
                          justifyContent: "space-between",
                          children: [
                            /* @__PURE__ */ jsxDEV(Label, {
                              text: "支付金额",
                              fontSize: 10,
                              color: theme.mutedText,
                              verticalAlign: "center"
                            }, undefined, false, undefined, this),
                            /* @__PURE__ */ jsxDEV(Label, {
                              text: detail.payAmountText,
                              fontSize: 10.5,
                              bold: true,
                              color: theme.titleText,
                              verticalAlign: "center"
                            }, undefined, false, undefined, this)
                          ]
                        }, undefined, true, undefined, this),
                        /* @__PURE__ */ jsxDEV(Panel, {
                          direction: "row",
                          height: 18,
                          padding: 0,
                          alignItems: "center",
                          justifyContent: "space-between",
                          children: [
                            /* @__PURE__ */ jsxDEV(Label, {
                              text: "交易单号",
                              fontSize: 10,
                              color: theme.mutedText,
                              verticalAlign: "center"
                            }, undefined, false, undefined, this),
                            /* @__PURE__ */ jsxDEV(Label, {
                              text: detail.tradeNo,
                              fontSize: 9.5,
                              color: theme.bodyText,
                              verticalAlign: "center"
                            }, undefined, false, undefined, this)
                          ]
                        }, undefined, true, undefined, this)
                      ]
                    }, undefined, true, undefined, this),
                    /* @__PURE__ */ jsxDEV(Panel, {
                      direction: "row",
                      height: 28,
                      cornerRadius: 10,
                      background: "#E0EEFF88",
                      borderColor: "#FFFFFFCC",
                      border: { left: 1, top: 1, right: 1, bottom: 1 },
                      padding: 0,
                      alignItems: "center",
                      justifyContent: "center",
                      children: /* @__PURE__ */ jsxDEV(Label, {
                        text: detail.payBannerText,
                        fontSize: 10,
                        color: theme.brandBlue,
                        verticalAlign: "center"
                      }, undefined, false, undefined, this)
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV(Panel, {
                  direction: "row",
                  height: 34,
                  minHeight: 34,
                  padding: 0,
                  spacing: 8,
                  alignItems: "stretch",
                  children: [
                    /* @__PURE__ */ jsxDEV(Panel, {
                      direction: "row",
                      flexGrow: 1,
                      flexBasis: 0,
                      cornerRadius: 12,
                      gradientStart: "#60A5FA",
                      gradientEnd: "#3B82F6",
                      gradientAngle: 135,
                      shadowBlur: 10,
                      shadowOffsetY: 3,
                      shadowColor: "#3B82F644",
                      padding: 0,
                      spacing: 6,
                      alignItems: "center",
                      justifyContent: "center",
                      onClick: () => onActionToast(`正在生成订单 ${detail.orderNo} 打印预览...`),
                      children: [
                        /* @__PURE__ */ jsxDEV(Icon, {
                          name: "printer",
                          size: 13,
                          color: "#FFFFFF",
                          strokeWidth: 1.9
                        }, undefined, false, undefined, this),
                        /* @__PURE__ */ jsxDEV(Label, {
                          text: "打印订单",
                          fontSize: 11,
                          bold: true,
                          color: "#FFFFFF",
                          verticalAlign: "center"
                        }, undefined, false, undefined, this)
                      ]
                    }, undefined, true, undefined, this),
                    /* @__PURE__ */ jsxDEV(Panel, {
                      direction: "row",
                      width: 74,
                      minWidth: 74,
                      flexShrink: 0,
                      cornerRadius: 12,
                      background: theme.cardBg,
                      borderColor: theme.cardBorder,
                      border: { left: 1, top: 1, right: 1, bottom: 1 },
                      padding: 0,
                      spacing: 5,
                      alignItems: "center",
                      justifyContent: "center",
                      onClick: () => onActionToast(`已提交订单 ${detail.orderNo} 退款申请`),
                      children: [
                        /* @__PURE__ */ jsxDEV(Icon, {
                          name: "rotate-ccw",
                          size: 12,
                          color: theme.bodyText,
                          strokeWidth: 1.8
                        }, undefined, false, undefined, this),
                        /* @__PURE__ */ jsxDEV(Label, {
                          text: "退款",
                          fontSize: 10.5,
                          color: theme.bodyText,
                          verticalAlign: "center"
                        }, undefined, false, undefined, this)
                      ]
                    }, undefined, true, undefined, this),
                    /* @__PURE__ */ jsxDEV(Panel, {
                      direction: "row",
                      width: 74,
                      minWidth: 74,
                      flexShrink: 0,
                      cornerRadius: 12,
                      background: theme.cardBg,
                      borderColor: theme.cardBorder,
                      border: { left: 1, top: 1, right: 1, bottom: 1 },
                      padding: 0,
                      spacing: 5,
                      alignItems: "center",
                      justifyContent: "center",
                      onClick: () => onActionToast(`已打开订单 ${detail.orderNo} 备注编辑器`),
                      children: [
                        /* @__PURE__ */ jsxDEV(Icon, {
                          name: "edit",
                          size: 12,
                          color: theme.bodyText,
                          strokeWidth: 1.8
                        }, undefined, false, undefined, this),
                        /* @__PURE__ */ jsxDEV(Label, {
                          text: "备注",
                          fontSize: 10.5,
                          color: theme.bodyText,
                          verticalAlign: "center"
                        }, undefined, false, undefined, this)
                      ]
                    }, undefined, true, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }

  // react/demos/nexora_glass_dashboard/index.tsx
  var CHANNELS = ["全部渠道", "线上商城", "企业直购"];
  function NexoraGlassDashboardApp({
    initialTab = "dashboard"
  } = {}) {
    const [glassMode, setGlassMode] = useState("fluid");
    const [activeTab, setActiveTab] = useState(initialTab);
    const [searchText, setSearchText] = useState("");
    const [range, setRange] = useState("7d");
    const [sourcePeriod, setSourcePeriod] = useState("thisMonth");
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
        if (!q)
          return true;
        return o.id.toLowerCase().includes(q) || o.customer.toLowerCase().includes(q) || o.product.toLowerCase().includes(q) || o.status.toLowerCase().includes(q);
      });
    }, [channelFilter, searchText]);
    const activeNav = NAV_ITEMS.find((n) => n.id === activeTab) || NAV_ITEMS[0];
    const handleToggleGlassMode = () => {
      setGlassMode((prev) => {
        const next = prev === "fluid" ? "acrylic" : "fluid";
        setToastMsg(next === "acrylic" ? "已切换至「桌面透视亚克力」模式 (Window Acrylic)" : "已切换至「流光毛玻璃」模式 (Skia Backdrop Blur)");
        return next;
      });
    };
    return /* @__PURE__ */ jsxDEV(Panel, {
      direction: "column",
      flexGrow: 1,
      flexBasis: 0,
      windowChrome: glassMode === "acrylic" ? "custom" : "layered",
      windowBackdrop: glassMode === "acrylic" ? "acrylic" : "none",
      background: "transparent",
      padding: glassMode === "acrylic" ? 0 : 10,
      spacing: 0,
      alignItems: "stretch",
      children: /* @__PURE__ */ jsxDEV(Panel, {
        direction: "row",
        flexGrow: 1,
        flexBasis: 0,
        backgroundImage: glassMode === "fluid" ? "images/nexora_glass_bg.png" : "",
        background: theme.shellOverlayBg,
        borderColor: theme.shellBorder,
        border: { left: 1, top: 1, right: 1, bottom: 1 },
        cornerRadius: glassMode === "acrylic" ? 0 : 18,
        padding: 0,
        spacing: 0,
        alignItems: "stretch",
        children: [
          /* @__PURE__ */ jsxDEV(GlassSidebar, {
            theme,
            activeTab,
            onSelectTab: (id) => {
              setActiveTab(id);
              setToastMsg("");
            }
          }, undefined, false, undefined, this),
          /* @__PURE__ */ jsxDEV(Panel, {
            direction: "column",
            flexGrow: 1,
            flexBasis: 0,
            padding: { left: 14, top: 10, right: 14, bottom: 12 },
            spacing: 10,
            alignItems: "stretch",
            children: [
              /* @__PURE__ */ jsxDEV(GlassHeader, {
                theme,
                glassMode,
                pageTitle: activeNav.label,
                subtitle: "欢迎回来，Alex！以下是您的业务数据概览。",
                breadcrumb: activeTab === "orders" ? {
                  parentLabel: "订单管理",
                  currentLabel: "订单详情",
                  onBack: () => {
                    setActiveTab("dashboard");
                    setToastMsg("");
                  }
                } : undefined,
                searchText,
                onSearchChange: setSearchText,
                onToggleGlassMode: handleToggleGlassMode,
                onBellClick: () => setToastMsg("系统通知：今日营收较昨日环比增长 +12.5%")
              }, undefined, false, undefined, this),
              activeTab === "dashboard" ? /* @__PURE__ */ jsxDEV(Panel, {
                direction: "column",
                flexGrow: 1,
                flexBasis: 0,
                padding: 0,
                spacing: 12,
                alignItems: "stretch",
                children: [
                  /* @__PURE__ */ jsxDEV(KpiStrip, {
                    theme,
                    cards: kpiCards,
                    onCardClick: (id) => setToastMsg(`已聚焦 KPI 指标卡片：${id}`)
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV(Panel, {
                    direction: "row",
                    height: 292,
                    minHeight: 292,
                    padding: 0,
                    spacing: 12,
                    alignItems: "stretch",
                    children: [
                      /* @__PURE__ */ jsxDEV(RevenueTrendCard, {
                        theme,
                        range,
                        onToggleRange: () => setRange((r) => r === "7d" ? "30d" : "7d")
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV(Panel, {
                        direction: "column",
                        width: 296,
                        minWidth: 296,
                        flexShrink: 0,
                        padding: 0,
                        spacing: 10,
                        alignItems: "stretch",
                        children: [
                          /* @__PURE__ */ jsxDEV(UserSourceCard, {
                            theme,
                            period: sourcePeriod,
                            onTogglePeriod: () => setSourcePeriod((p) => p === "thisMonth" ? "lastMonth" : "thisMonth")
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV(ProjectProgressCard, {
                            theme,
                            onViewAll: () => setActiveTab("analytics")
                          }, undefined, false, undefined, this)
                        ]
                      }, undefined, true, undefined, this)
                    ]
                  }, undefined, true, undefined, this),
                  /* @__PURE__ */ jsxDEV(Panel, {
                    direction: "row",
                    flexGrow: 1,
                    flexBasis: 0,
                    padding: 0,
                    spacing: 12,
                    alignItems: "stretch",
                    children: [
                      /* @__PURE__ */ jsxDEV(RecentOrdersCard, {
                        theme,
                        orders: filteredOrders,
                        channelFilter,
                        selectedOrderId,
                        onCycleChannel: () => setChannelIdx((i) => (i + 1) % CHANNELS.length),
                        onSelectOrder: (id) => {
                          setSelectedOrderId(id);
                          setActiveTab("orders");
                          setToastMsg("");
                        }
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV(DataCompareCard, {
                        theme,
                        range,
                        onToggleRange: () => setRange((r) => r === "7d" ? "30d" : "7d")
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this)
                ]
              }, undefined, true, undefined, this) : activeTab === "orders" ? /* @__PURE__ */ jsxDEV(OrderDetailView, {
                theme,
                detail: getOrderDetail(selectedOrderId),
                onActionToast: setToastMsg
              }, undefined, false, undefined, this) : /* @__PURE__ */ jsxDEV(Panel, {
                direction: "column",
                flexGrow: 1,
                flexBasis: 0,
                background: theme.cardBg,
                backdropBlur: theme.cardBlur,
                borderColor: theme.cardBorder,
                border: { left: 1, top: 1, right: 1, bottom: 1 },
                cornerRadius: 18,
                padding: 28,
                spacing: 14,
                alignItems: "start",
                children: [
                  /* @__PURE__ */ jsxDEV(Panel, {
                    direction: "row",
                    padding: 0,
                    spacing: 10,
                    alignItems: "center",
                    children: [
                      /* @__PURE__ */ jsxDEV(Panel, {
                        direction: "row",
                        width: 40,
                        height: 40,
                        cornerRadius: 12,
                        gradientStart: "#4B7CF5",
                        gradientEnd: "#8B5CF6",
                        gradientAngle: 135,
                        padding: 0,
                        alignItems: "center",
                        justifyContent: "center",
                        children: /* @__PURE__ */ jsxDEV(Icon, {
                          name: activeNav.icon,
                          size: 18,
                          color: "#FFFFFF"
                        }, undefined, false, undefined, this)
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV(Panel, {
                        direction: "column",
                        padding: 0,
                        spacing: 2,
                        children: [
                          /* @__PURE__ */ jsxDEV(Label, {
                            text: activeNav.label,
                            fontSize: 18,
                            bold: true,
                            color: theme.titleText
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV(Label, {
                            text: `当前玻璃模式：${theme.modeLabel} · 时间粒度：${range === "7d" ? "近7天" : "近30天"}`,
                            fontSize: 11,
                            color: theme.mutedText
                          }, undefined, false, undefined, this)
                        ]
                      }, undefined, true, undefined, this)
                    ]
                  }, undefined, true, undefined, this),
                  /* @__PURE__ */ jsxDEV(Label, {
                    text: `正在预览「${activeNav.label}」毛玻璃子页面。可随时通过左侧导航栏或下方按钮返回主仪表盘。`,
                    fontSize: 12,
                    color: theme.bodyText
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV(Button, {
                    text: "返回仪表盘",
                    fontSize: 11.5,
                    cornerRadius: 10,
                    background: theme.brandBlue,
                    color: "#FFFFFF",
                    borderColor: theme.brandBlue,
                    onClick: () => setActiveTab("dashboard")
                  }, undefined, false, undefined, this)
                ]
              }, undefined, true, undefined, this),
              toastMsg ? /* @__PURE__ */ jsxDEV(Panel, {
                direction: "row",
                height: 24,
                background: theme.pillBg,
                borderColor: theme.pillBorder,
                border: { left: 1, top: 1, right: 1, bottom: 1 },
                cornerRadius: 10,
                padding: { left: 12, top: 0, right: 10, bottom: 0 },
                alignItems: "center",
                justifyContent: "space-between",
                children: [
                  /* @__PURE__ */ jsxDEV(Label, {
                    text: toastMsg,
                    fontSize: 10,
                    color: theme.brandBlue,
                    verticalAlign: "center"
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV(Panel, {
                    width: 18,
                    height: 18,
                    padding: 0,
                    alignItems: "center",
                    justifyContent: "center",
                    onClick: () => setToastMsg(""),
                    children: /* @__PURE__ */ jsxDEV(Icon, {
                      name: "x",
                      size: 10,
                      color: theme.brandBlue
                    }, undefined, false, undefined, this)
                  }, undefined, false, undefined, this)
                ]
              }, undefined, true, undefined, this) : null
            ]
          }, undefined, true, undefined, this)
        ]
      }, undefined, true, undefined, this)
    }, undefined, false, undefined, this);
  }
  setWindowTitle("Nexora - 玻璃感智能业务仪表盘");
  render(/* @__PURE__ */ jsxDEV(NexoraGlassDashboardApp, {}, undefined, false, undefined, this));
})();
