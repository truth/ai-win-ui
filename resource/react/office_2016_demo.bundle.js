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

  // react/demos/office_2016_demo/index.tsx
  var exports_office_2016_demo = {};
  __export(exports_office_2016_demo, {
    Office2016DemoApp: () => Office2016DemoApp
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
  // react/runtime/components.ts
  var Panel = "Panel";
  var ScrollViewer = "ScrollViewer";
  var Label = "Label";
  var Button = "Button";
  var TextInput = "TextInput";
  var Divider = "Divider";
  var Icon = "Icon";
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
    Image: 21 /* Image */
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
    stretch: { id: 80 /* Variant */, kind: 5 /* Str */ }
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
  // react/demos/office_2016_demo/theme.ts
  var OFFICE_THEMES = {
    colorful: {
      id: "colorful",
      label: "Colorful",
      titleBarBg: "#2B579A",
      titleBarText: "#FFFFFF",
      titleBarMuted: "#C8D8F0",
      titleBarHover: "#3B68AD",
      closeHoverBg: "#E81123",
      tabBarBg: "#2B579A",
      fileTabBg: "#2B579A",
      fileTabText: "#FFFFFF",
      tabText: "#E5ECF7",
      tabHoverBg: "#3B68AD",
      tabActiveBg: "#F1F1F1",
      tabActiveText: "#2B579A",
      ribbonBg: "#F1F1F1",
      ribbonBorder: "#D2D2D2",
      ribbonText: "#262626",
      ribbonGroupLabel: "#666666",
      ribbonDivider: "#D6D6D6",
      controlBg: "#FFFFFF",
      controlBorder: "#C8C8C8",
      galleryBg: "#FFFFFF",
      buttonHoverBg: "#DCE6F4",
      buttonActiveBg: "#C5D8F1",
      buttonActiveBorder: "#8AB0E2",
      accentColor: "#2B579A",
      accentSoftBg: "#E8EFF9",
      workspaceBg: "#E6E6E6",
      rulerBg: "#F3F3F3",
      rulerMarginBg: "#DCDCDC",
      rulerBorder: "#D4D4D4",
      rulerTick: "#787878",
      pageBg: "#FFFFFF",
      pageBorder: "#C6C6C6",
      pageText: "#262626",
      pageMutedText: "#595959",
      statusBarBg: "#2B579A",
      statusBarBorder: "#234982",
      statusBarText: "#FFFFFF",
      statusBarHover: "#3B68AD",
      backstageNavBg: "#2B579A",
      backstageNavHover: "#3B68AD",
      backstageNavActive: "#1F4278",
      backstageNavText: "#FFFFFF",
      backstageContentBg: "#F3F3F3",
      backstageCardBg: "#FFFFFF",
      backstageCardBorder: "#DCDCDC",
      backstageText: "#262626",
      backstageMutedText: "#666666"
    },
    white: {
      id: "white",
      label: "White",
      titleBarBg: "#FFFFFF",
      titleBarText: "#333333",
      titleBarMuted: "#666666",
      titleBarHover: "#EAEAEA",
      closeHoverBg: "#E81123",
      tabBarBg: "#FFFFFF",
      fileTabBg: "#2B579A",
      fileTabText: "#FFFFFF",
      tabText: "#444444",
      tabHoverBg: "#F0F0F0",
      tabActiveBg: "#FFFFFF",
      tabActiveText: "#2B579A",
      ribbonBg: "#FFFFFF",
      ribbonBorder: "#DCDCDC",
      ribbonText: "#262626",
      ribbonGroupLabel: "#737373",
      ribbonDivider: "#E2E2E2",
      controlBg: "#FFFFFF",
      controlBorder: "#CCCCCC",
      galleryBg: "#FFFFFF",
      buttonHoverBg: "#EAF1FB",
      buttonActiveBg: "#D2E2F7",
      buttonActiveBorder: "#8AB0E2",
      accentColor: "#2B579A",
      accentSoftBg: "#EDF3FB",
      workspaceBg: "#F3F3F3",
      rulerBg: "#FAFAFA",
      rulerMarginBg: "#E6E6E6",
      rulerBorder: "#DCDCDC",
      rulerTick: "#8C8C8C",
      pageBg: "#FFFFFF",
      pageBorder: "#CCCCCC",
      pageText: "#262626",
      pageMutedText: "#595959",
      statusBarBg: "#F3F3F3",
      statusBarBorder: "#DCDCDC",
      statusBarText: "#444444",
      statusBarHover: "#E2E2E2",
      backstageNavBg: "#2B579A",
      backstageNavHover: "#3B68AD",
      backstageNavActive: "#1F4278",
      backstageNavText: "#FFFFFF",
      backstageContentBg: "#F7F7F7",
      backstageCardBg: "#FFFFFF",
      backstageCardBorder: "#E0E0E0",
      backstageText: "#262626",
      backstageMutedText: "#666666"
    },
    darkGray: {
      id: "darkGray",
      label: "Dark Gray",
      titleBarBg: "#444444",
      titleBarText: "#F2F2F2",
      titleBarMuted: "#B8B8B8",
      titleBarHover: "#565656",
      closeHoverBg: "#E81123",
      tabBarBg: "#444444",
      fileTabBg: "#2B579A",
      fileTabText: "#FFFFFF",
      tabText: "#E0E0E0",
      tabHoverBg: "#555555",
      tabActiveBg: "#666666",
      tabActiveText: "#FFFFFF",
      ribbonBg: "#666666",
      ribbonBorder: "#3A3A3A",
      ribbonText: "#F5F5F5",
      ribbonGroupLabel: "#D0D0D0",
      ribbonDivider: "#525252",
      controlBg: "#555555",
      controlBorder: "#3D3D3D",
      galleryBg: "#545454",
      buttonHoverBg: "#757575",
      buttonActiveBg: "#4B6A9C",
      buttonActiveBorder: "#8AB0E2",
      accentColor: "#6B9BF2",
      accentSoftBg: "#495B75",
      workspaceBg: "#383838",
      rulerBg: "#525252",
      rulerMarginBg: "#424242",
      rulerBorder: "#3B3B3B",
      rulerTick: "#C4C4C4",
      pageBg: "#FFFFFF",
      pageBorder: "#262626",
      pageText: "#262626",
      pageMutedText: "#595959",
      statusBarBg: "#444444",
      statusBarBorder: "#343434",
      statusBarText: "#EAEAEA",
      statusBarHover: "#5A5A5A",
      backstageNavBg: "#333333",
      backstageNavHover: "#484848",
      backstageNavActive: "#2B579A",
      backstageNavText: "#FFFFFF",
      backstageContentBg: "#4A4A4A",
      backstageCardBg: "#565656",
      backstageCardBorder: "#3A3A3A",
      backstageText: "#F3F3F3",
      backstageMutedText: "#CCCCCC"
    }
  };
  var QUICK_STYLES = [
    {
      id: "normal",
      label: "Normal",
      previewText: "AaBbCc",
      fontSize: 12,
      bold: false,
      italic: false,
      color: "#262626",
      lineSpacing: 1.15
    },
    {
      id: "noSpacing",
      label: "No Space",
      previewText: "AaBbCc",
      fontSize: 12,
      bold: false,
      italic: false,
      color: "#262626",
      lineSpacing: 1
    },
    {
      id: "heading1",
      label: "Heading 1",
      previewText: "AaBbCc",
      fontSize: 17,
      bold: false,
      italic: false,
      color: "#2F5496",
      lineSpacing: 1.15
    },
    {
      id: "heading2",
      label: "Heading 2",
      previewText: "AaBbCc",
      fontSize: 14,
      bold: false,
      italic: false,
      color: "#2F5496",
      lineSpacing: 1.15
    },
    {
      id: "title",
      label: "Title",
      previewText: "AaBbCc",
      fontSize: 22,
      bold: false,
      italic: false,
      color: "#1F3864",
      lineSpacing: 1
    }
  ];

  // react/demos/office_2016_demo/data/documentData.ts
  var RIBBON_TABS = [
    { id: "home", label: "Home", width: 58 },
    { id: "insert", label: "Insert", width: 56 },
    { id: "design", label: "Design", width: 60 },
    { id: "layout", label: "Layout", width: 58 },
    { id: "references", label: "References", width: 78 },
    { id: "review", label: "Review", width: 58 },
    { id: "view", label: "View", width: 52 }
  ];
  var FONT_FAMILIES = ["Calibri", "Segoe UI", "Georgia", "Consolas"];
  var FONT_SIZES = [11, 12, 14, 18, 22];
  var FONT_COLORS = [
    { label: "Automatic", value: "#262626" },
    { label: "Word Blue", value: "#2F5496" },
    { label: "Accent Red", value: "#C00000" },
    { label: "Forest Green", value: "#217346" }
  ];
  var INITIAL_PARAGRAPHS = [
    {
      id: "p1",
      text: "2026 Product Architecture & UI Design Brief",
      styleId: "title",
      fontFamily: "Calibri",
      fontSize: 22,
      bold: false,
      italic: false,
      underline: false,
      color: "#1F3864",
      align: "left",
      bulleted: false,
      lineSpacing: 1
    },
    {
      id: "p2",
      text: "1. Executive Summary",
      styleId: "heading1",
      fontFamily: "Calibri",
      fontSize: 17,
      bold: false,
      italic: false,
      underline: false,
      color: "#2F5496",
      align: "left",
      bulleted: false,
      lineSpacing: 1.15
    },
    {
      id: "p3",
      text: "Office 2016 introduced the Colorful theme language with crisp flat ribbon surfaces, subtle 1px structural dividers, and clear visual hierarchy between the top command chrome and the white document canvas.",
      styleId: "normal",
      fontFamily: "Calibri",
      fontSize: 12,
      bold: false,
      italic: false,
      underline: false,
      color: "#262626",
      align: "left",
      bulleted: false,
      lineSpacing: 1.15
    },
    {
      id: "p4",
      text: "2. Key Ribbon & Workspace Capabilities",
      styleId: "heading2",
      fontFamily: "Calibri",
      fontSize: 14,
      bold: false,
      italic: false,
      underline: false,
      color: "#2F5496",
      align: "left",
      bulleted: false,
      lineSpacing: 1.15
    },
    {
      id: "p5",
      text: "Quick Access Toolbar (QAT) with instant Save, Undo, and Redo state tracking.",
      styleId: "normal",
      fontFamily: "Calibri",
      fontSize: 12,
      bold: false,
      italic: false,
      underline: false,
      color: "#262626",
      align: "left",
      bulleted: true,
      lineSpacing: 1.15
    },
    {
      id: "p6",
      text: "Live Quick Styles gallery, Font formatting (Bold, Italic, Underline, Color, Highlight), and Paragraph alignment.",
      styleId: "normal",
      fontFamily: "Calibri",
      fontSize: 12,
      bold: false,
      italic: false,
      underline: false,
      color: "#262626",
      align: "left",
      bulleted: true,
      lineSpacing: 1.15
    },
    {
      id: "p7",
      text: "3. Milestone Deliverables",
      styleId: "heading2",
      fontFamily: "Calibri",
      fontSize: 14,
      bold: false,
      italic: false,
      underline: false,
      color: "#2F5496",
      align: "left",
      bulleted: false,
      lineSpacing: 1.15
    },
    {
      id: "p8",
      text: "Workstream Summary Table",
      styleId: "normal",
      fontFamily: "Calibri",
      fontSize: 11,
      bold: false,
      italic: false,
      underline: false,
      color: "#262626",
      align: "left",
      bulleted: false,
      lineSpacing: 1.15,
      kind: "table",
      tableRows: [
        ["Workstream", "Owner", "Status"],
        ["Ribbon Command Chrome", "UI Architecture", "Completed"],
        ["Skia Subpixel Text & Layout", "Rendering Team", "Verified"]
      ]
    },
    {
      id: "p9",
      text: "Tip: Select any paragraph below to inspect styles, test Undo/Redo, or switch Office Themes (Colorful, White, Dark Gray).",
      styleId: "normal",
      fontFamily: "Calibri",
      fontSize: 12,
      bold: false,
      italic: true,
      underline: false,
      color: "#595959",
      align: "left",
      bulleted: false,
      lineSpacing: 1.15,
      kind: "callout"
    }
  ];
  var BACKSTAGE_MENU = [
    { id: "info", label: "Info" },
    { id: "new", label: "New" },
    { id: "open", label: "Open" },
    { id: "save", label: "Save" },
    { id: "print", label: "Print" },
    { id: "account", label: "Account" }
  ];
  var DOCUMENT_TEMPLATES = [
    {
      id: "blank",
      title: "Blank document",
      subtitle: "Clean Word 2016 A4 canvas",
      accent: "#2B579A"
    },
    {
      id: "report",
      title: "Modern Design Brief",
      subtitle: "Structured headings & summary",
      accent: "#2F5496"
    },
    {
      id: "memo",
      title: "Executive Memo",
      subtitle: "Concise team announcement",
      accent: "#217346"
    }
  ];

  // react/demos/office_2016_demo/components/TitleBar.tsx
  function TitleBar({
    theme,
    documentTitle,
    dirty,
    canUndo,
    canRedo,
    ribbonCollapsed,
    onSave,
    onUndo,
    onRedo,
    onCycleTheme,
    onToggleRibbon
  }) {
    return /* @__PURE__ */ jsxDEV(Panel, {
      direction: "row",
      height: 32,
      background: theme.titleBarBg,
      padding: { left: 8, top: 0, right: 0, bottom: 0 },
      spacing: 6,
      alignItems: "center",
      justifyContent: "space-between",
      hitTest: "caption",
      children: [
        /* @__PURE__ */ jsxDEV(Panel, {
          direction: "row",
          width: 210,
          minWidth: 210,
          flexShrink: 0,
          height: 32,
          padding: 0,
          spacing: 2,
          alignItems: "center",
          hitTest: "client",
          children: [
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 22,
              minWidth: 22,
              height: 22,
              cornerRadius: 2,
              background: theme.accentColor === theme.titleBarBg ? theme.titleBarHover : theme.accentColor,
              alignItems: "center",
              justifyContent: "center",
              padding: 0,
              hitTest: "client",
              children: /* @__PURE__ */ jsxDEV(Label, {
                text: "W",
                fontSize: 11,
                bold: true,
                color: "#FFFFFF",
                verticalAlign: "center",
                horizontalAlign: "center"
              }, undefined, false, undefined, this)
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 24,
              minWidth: 24,
              height: 24,
              cornerRadius: 2,
              padding: 0,
              alignItems: "center",
              justifyContent: "center",
              hitTest: "client",
              onClick: onSave,
              children: /* @__PURE__ */ jsxDEV(Icon, {
                name: "save",
                size: 13,
                color: theme.titleBarText,
                strokeWidth: 1.7
              }, undefined, false, undefined, this)
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 24,
              minWidth: 24,
              height: 24,
              cornerRadius: 2,
              padding: 0,
              alignItems: "center",
              justifyContent: "center",
              hitTest: "client",
              onClick: canUndo ? onUndo : undefined,
              children: /* @__PURE__ */ jsxDEV(Icon, {
                name: "undo",
                size: 13,
                color: canUndo ? theme.titleBarText : theme.titleBarMuted,
                strokeWidth: 1.7
              }, undefined, false, undefined, this)
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 24,
              minWidth: 24,
              height: 24,
              cornerRadius: 2,
              padding: 0,
              alignItems: "center",
              justifyContent: "center",
              hitTest: "client",
              onClick: canRedo ? onRedo : undefined,
              children: /* @__PURE__ */ jsxDEV(Icon, {
                name: "redo",
                size: 13,
                color: canRedo ? theme.titleBarText : theme.titleBarMuted,
                strokeWidth: 1.7
              }, undefined, false, undefined, this)
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 16,
              minWidth: 16,
              height: 24,
              padding: 0,
              alignItems: "center",
              justifyContent: "center",
              hitTest: "client",
              children: /* @__PURE__ */ jsxDEV(Icon, {
                name: "chevron-down",
                size: 9,
                color: theme.titleBarMuted,
                strokeWidth: 1.8
              }, undefined, false, undefined, this)
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Divider, {
              vertical: true,
              height: 14,
              thickness: 1,
              color: theme.titleBarMuted,
              margin: { left: 2, top: 0, right: 4, bottom: 0 }
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Label, {
              text: dirty ? "Unsaved" : "Saved",
              fontSize: 10,
              color: theme.titleBarMuted,
              verticalAlign: "center"
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV(Panel, {
          direction: "row",
          flexGrow: 1,
          flexBasis: 0,
          minWidth: 160,
          height: 32,
          padding: 0,
          alignItems: "center",
          justifyContent: "center",
          hitTest: "caption",
          children: /* @__PURE__ */ jsxDEV(Label, {
            text: `${documentTitle}${dirty ? "*" : ""} - Word`,
            fontSize: 12,
            color: theme.titleBarText,
            horizontalAlign: "center",
            verticalAlign: "center"
          }, undefined, false, undefined, this)
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV(Panel, {
          direction: "row",
          width: 330,
          minWidth: 330,
          flexShrink: 0,
          height: 32,
          padding: 0,
          spacing: 2,
          alignItems: "center",
          justifyContent: "end",
          hitTest: "client",
          children: [
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 122,
              minWidth: 122,
              height: 22,
              padding: { left: 8, top: 0, right: 8, bottom: 0 },
              spacing: 5,
              cornerRadius: 2,
              background: theme.titleBarHover,
              alignItems: "center",
              justifyContent: "center",
              hitTest: "client",
              onClick: onCycleTheme,
              children: [
                /* @__PURE__ */ jsxDEV(Icon, {
                  name: "palette",
                  size: 12,
                  color: theme.titleBarText,
                  strokeWidth: 1.7
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Label, {
                  text: `Theme: ${theme.label}`,
                  fontSize: 10,
                  color: theme.titleBarText,
                  verticalAlign: "center"
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 70,
              minWidth: 70,
              height: 22,
              padding: { left: 6, top: 0, right: 6, bottom: 0 },
              spacing: 4,
              cornerRadius: 2,
              alignItems: "center",
              justifyContent: "center",
              hitTest: "client",
              children: [
                /* @__PURE__ */ jsxDEV(Icon, {
                  name: "user",
                  size: 11,
                  color: theme.titleBarText,
                  strokeWidth: 1.7
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Label, {
                  text: "Sign in",
                  fontSize: 10,
                  color: theme.titleBarMuted,
                  verticalAlign: "center"
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 28,
              minWidth: 28,
              height: 32,
              padding: 0,
              alignItems: "center",
              justifyContent: "center",
              hitTest: "client",
              onClick: onToggleRibbon,
              children: /* @__PURE__ */ jsxDEV(Icon, {
                name: ribbonCollapsed ? "chevron-down" : "chevron-up",
                size: 12,
                color: theme.titleBarText,
                strokeWidth: 1.7
              }, undefined, false, undefined, this)
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 34,
              minWidth: 34,
              height: 32,
              padding: 0,
              alignItems: "center",
              justifyContent: "center",
              hitTest: "client",
              onClick: () => windowAction("minimize"),
              children: /* @__PURE__ */ jsxDEV(Icon, {
                name: "minus",
                size: 11,
                color: theme.titleBarText,
                strokeWidth: 1.6
              }, undefined, false, undefined, this)
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 34,
              minWidth: 34,
              height: 32,
              padding: 0,
              alignItems: "center",
              justifyContent: "center",
              hitTest: "client",
              onClick: () => windowAction("maximize"),
              children: /* @__PURE__ */ jsxDEV(Icon, {
                name: "square",
                size: 10,
                color: theme.titleBarText,
                strokeWidth: 1.6
              }, undefined, false, undefined, this)
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 36,
              minWidth: 36,
              height: 32,
              padding: 0,
              alignItems: "center",
              justifyContent: "center",
              hitTest: "client",
              onClick: () => windowAction("close"),
              children: /* @__PURE__ */ jsxDEV(Icon, {
                name: "x",
                size: 11,
                color: theme.titleBarText,
                strokeWidth: 1.7
              }, undefined, false, undefined, this)
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }

  // react/demos/office_2016_demo/components/RibbonBar.tsx
  function RibbonSmallBtn({
    theme,
    label,
    icon,
    active,
    bold,
    italic,
    underline,
    strikethrough,
    swatchColor,
    textColor,
    width,
    justify = "center",
    onClick
  }) {
    const fg = textColor || theme.ribbonText;
    return /* @__PURE__ */ jsxDEV(Panel, {
      direction: "row",
      height: 24,
      width,
      minWidth: width,
      padding: { left: justify === "start" ? 6 : 4, top: 0, right: 4, bottom: 0 },
      spacing: 5,
      cornerRadius: 2,
      background: active ? theme.buttonActiveBg : "transparent",
      borderColor: active ? theme.buttonActiveBorder : "transparent",
      border: { left: 1, top: 1, right: 1, bottom: 1 },
      alignItems: "center",
      justifyContent: justify,
      onClick,
      children: [
        icon ? /* @__PURE__ */ jsxDEV(Icon, {
          name: icon,
          size: 12,
          color: fg,
          strokeWidth: 1.7
        }, undefined, false, undefined, this) : null,
        label && (underline || strikethrough || swatchColor) ? /* @__PURE__ */ jsxDEV(Panel, {
          direction: "column",
          width: 14,
          height: 18,
          padding: 0,
          spacing: 0,
          alignItems: "center",
          justifyContent: "center",
          children: [
            /* @__PURE__ */ jsxDEV(Label, {
              text: label,
              fontSize: 11,
              bold,
              italic,
              color: fg,
              verticalAlign: "center",
              horizontalAlign: "center"
            }, undefined, false, undefined, this),
            underline ? /* @__PURE__ */ jsxDEV(Panel, {
              width: 10,
              height: 1,
              background: fg,
              padding: 0
            }, undefined, false, undefined, this) : null,
            strikethrough ? /* @__PURE__ */ jsxDEV(Panel, {
              width: 12,
              height: 1,
              background: fg,
              padding: 0
            }, undefined, false, undefined, this) : null,
            swatchColor ? /* @__PURE__ */ jsxDEV(Panel, {
              width: 14,
              height: 3,
              background: swatchColor,
              padding: 0
            }, undefined, false, undefined, this) : null
          ]
        }, undefined, true, undefined, this) : label ? /* @__PURE__ */ jsxDEV(Label, {
          text: label,
          fontSize: 11,
          bold,
          italic,
          color: fg,
          verticalAlign: "center"
        }, undefined, false, undefined, this) : null
      ]
    }, undefined, true, undefined, this);
  }
  function RibbonLargeBtn({ theme, icon, label, width = 50, active, onClick }) {
    return /* @__PURE__ */ jsxDEV(Panel, {
      direction: "column",
      width,
      minWidth: width,
      height: 68,
      padding: { left: 2, top: 6, right: 2, bottom: 4 },
      spacing: 4,
      cornerRadius: 2,
      background: active ? theme.buttonActiveBg : "transparent",
      borderColor: active ? theme.buttonActiveBorder : "transparent",
      border: { left: 1, top: 1, right: 1, bottom: 1 },
      alignItems: "center",
      justifyContent: "center",
      onClick,
      children: [
        /* @__PURE__ */ jsxDEV(Icon, {
          name: icon,
          size: 20,
          color: theme.accentColor,
          strokeWidth: 1.7
        }, undefined, false, undefined, this),
        /* @__PURE__ */ jsxDEV(Label, {
          text: label,
          fontSize: 10,
          color: theme.ribbonText,
          horizontalAlign: "center",
          verticalAlign: "center"
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }
  function RibbonGroup({
    theme,
    title,
    width,
    showLauncher = false,
    onLauncherClick,
    children
  }) {
    return /* @__PURE__ */ jsxDEV(Panel, {
      direction: "row",
      width,
      minWidth: width,
      flexShrink: 0,
      height: 92,
      padding: 0,
      spacing: 0,
      alignItems: "stretch",
      children: [
        /* @__PURE__ */ jsxDEV(Panel, {
          direction: "column",
          width: width - 1,
          minWidth: width - 1,
          padding: { left: 6, top: 4, right: 6, bottom: 2 },
          spacing: 2,
          alignItems: "stretch",
          justifyContent: "space-between",
          children: [
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              flexGrow: 1,
              flexBasis: 0,
              padding: 0,
              spacing: 4,
              alignItems: "center",
              children
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              height: 15,
              padding: 0,
              spacing: 0,
              alignItems: "center",
              justifyContent: "space-between",
              children: [
                /* @__PURE__ */ jsxDEV(Panel, {
                  width: 12,
                  height: 14,
                  padding: 0
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Panel, {
                  flexGrow: 1,
                  flexBasis: 0,
                  height: 14,
                  padding: 0,
                  alignItems: "center",
                  justifyContent: "center",
                  children: /* @__PURE__ */ jsxDEV(Label, {
                    text: title,
                    fontSize: 10,
                    color: theme.ribbonGroupLabel,
                    horizontalAlign: "center",
                    verticalAlign: "center"
                  }, undefined, false, undefined, this)
                }, undefined, false, undefined, this),
                showLauncher ? /* @__PURE__ */ jsxDEV(Panel, {
                  width: 12,
                  height: 14,
                  padding: 0,
                  alignItems: "center",
                  justifyContent: "center",
                  onClick: onLauncherClick,
                  children: /* @__PURE__ */ jsxDEV(Icon, {
                    name: "arrow-up-right",
                    size: 8,
                    color: theme.ribbonGroupLabel,
                    strokeWidth: 1.6
                  }, undefined, false, undefined, this)
                }, undefined, false, undefined, this) : /* @__PURE__ */ jsxDEV(Panel, {
                  width: 12,
                  height: 14,
                  padding: 0
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV(Divider, {
          vertical: true,
          height: 76,
          thickness: 1,
          color: theme.ribbonDivider,
          margin: { left: 0, top: 8, right: 0, bottom: 8 }
        }, undefined, false, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }
  function RibbonBar(props) {
    const { theme, activeTab, collapsed, selectedParagraph } = props;
    return /* @__PURE__ */ jsxDEV(Panel, {
      direction: "column",
      padding: 0,
      spacing: 0,
      alignItems: "stretch",
      children: [
        /* @__PURE__ */ jsxDEV(Panel, {
          direction: "row",
          height: 28,
          background: theme.tabBarBg,
          padding: { left: 0, top: 0, right: 8, bottom: 0 },
          spacing: 6,
          alignItems: "end",
          justifyContent: "space-between",
          children: [
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 488,
              minWidth: 488,
              flexShrink: 0,
              height: 28,
              padding: 0,
              spacing: 1,
              alignItems: "end",
              children: [
                /* @__PURE__ */ jsxDEV(Panel, {
                  direction: "row",
                  width: 56,
                  minWidth: 56,
                  height: 27,
                  padding: 0,
                  background: theme.fileTabBg,
                  alignItems: "center",
                  justifyContent: "center",
                  onClick: props.onOpenFileBackstage,
                  children: /* @__PURE__ */ jsxDEV(Label, {
                    text: "File",
                    fontSize: 12,
                    color: theme.fileTabText,
                    verticalAlign: "center",
                    horizontalAlign: "center"
                  }, undefined, false, undefined, this)
                }, undefined, false, undefined, this),
                RIBBON_TABS.map((tab) => {
                  const isActive = !collapsed && tab.id === activeTab;
                  return /* @__PURE__ */ jsxDEV(Panel, {
                    direction: "row",
                    width: tab.width,
                    minWidth: tab.width,
                    height: isActive ? 28 : 26,
                    padding: 0,
                    background: isActive ? theme.ribbonBg : "transparent",
                    borderColor: isActive ? theme.ribbonBorder : "transparent",
                    border: { left: isActive ? 1 : 0, top: isActive ? 1 : 0, right: isActive ? 1 : 0, bottom: 0 },
                    alignItems: "center",
                    justifyContent: "center",
                    onClick: () => props.onSelectTab(tab.id),
                    children: /* @__PURE__ */ jsxDEV(Label, {
                      text: tab.label,
                      fontSize: 11.5,
                      color: isActive ? theme.tabActiveText : theme.tabText,
                      verticalAlign: "center",
                      horizontalAlign: "center"
                    }, undefined, false, undefined, this)
                  }, tab.id, false, undefined, this);
                })
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 272,
              minWidth: 272,
              flexShrink: 0,
              height: 26,
              padding: 0,
              spacing: 8,
              alignItems: "center",
              justifyContent: "end",
              children: [
                /* @__PURE__ */ jsxDEV(Panel, {
                  direction: "row",
                  width: 198,
                  minWidth: 198,
                  height: 22,
                  padding: { left: 4, top: 0, right: 4, bottom: 0 },
                  spacing: 5,
                  alignItems: "center",
                  onClick: props.onToggleFindPane,
                  children: [
                    /* @__PURE__ */ jsxDEV(Icon, {
                      name: "lightbulb",
                      size: 13,
                      color: theme.tabText,
                      strokeWidth: 1.7
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(Label, {
                      text: "Tell me what you want to do...",
                      fontSize: 11,
                      italic: true,
                      color: theme.titleBarMuted,
                      verticalAlign: "center"
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV(Panel, {
                  direction: "row",
                  width: 62,
                  minWidth: 62,
                  height: 22,
                  padding: { left: 6, top: 0, right: 6, bottom: 0 },
                  spacing: 4,
                  cornerRadius: 2,
                  background: theme.titleBarHover,
                  alignItems: "center",
                  justifyContent: "center",
                  onClick: () => props.onStatusHint("Share link copied for Document1.docx"),
                  children: [
                    /* @__PURE__ */ jsxDEV(Icon, {
                      name: "share",
                      size: 11,
                      color: theme.tabText,
                      strokeWidth: 1.7
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(Label, {
                      text: "Share",
                      fontSize: 10.5,
                      color: theme.tabText,
                      verticalAlign: "center"
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this),
        !collapsed ? /* @__PURE__ */ jsxDEV(Panel, {
          direction: "row",
          height: 94,
          background: theme.ribbonBg,
          borderColor: theme.ribbonBorder,
          border: { left: 0, top: 0, right: 0, bottom: 1 },
          padding: { left: 4, top: 0, right: 6, bottom: 0 },
          spacing: 0,
          alignItems: "stretch",
          children: [
            activeTab === "home" ? /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              flexGrow: 1,
              flexBasis: 0,
              padding: 0,
              spacing: 0,
              alignItems: "stretch",
              children: [
                /* @__PURE__ */ jsxDEV(RibbonGroup, {
                  theme,
                  title: "Clipboard",
                  width: 126,
                  showLauncher: true,
                  onLauncherClick: () => props.onStatusHint("Clipboard history ready"),
                  children: [
                    /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                      theme,
                      icon: "clipboard",
                      label: props.hasClipboard ? "Paste*" : "Paste",
                      width: 44,
                      active: props.hasClipboard,
                      onClick: props.onPasteParagraph
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(Panel, {
                      direction: "column",
                      width: 64,
                      padding: 0,
                      spacing: 1,
                      justifyContent: "center",
                      children: [
                        /* @__PURE__ */ jsxDEV(RibbonSmallBtn, {
                          theme,
                          icon: "scissors",
                          label: "Cut",
                          width: 64,
                          justify: "start",
                          onClick: props.onCutParagraph
                        }, undefined, false, undefined, this),
                        /* @__PURE__ */ jsxDEV(RibbonSmallBtn, {
                          theme,
                          icon: "copy",
                          label: "Copy",
                          width: 64,
                          justify: "start",
                          onClick: props.onCopyParagraph
                        }, undefined, false, undefined, this),
                        /* @__PURE__ */ jsxDEV(RibbonSmallBtn, {
                          theme,
                          icon: "paintbrush",
                          label: "Painter",
                          width: 64,
                          justify: "start",
                          onClick: props.onFormatPainterReset
                        }, undefined, false, undefined, this)
                      ]
                    }, undefined, true, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV(RibbonGroup, {
                  theme,
                  title: "Font",
                  width: 216,
                  showLauncher: true,
                  onLauncherClick: () => props.onStatusHint("Font dialog opened"),
                  children: /* @__PURE__ */ jsxDEV(Panel, {
                    direction: "column",
                    width: 202,
                    padding: 0,
                    spacing: 4,
                    justifyContent: "center",
                    children: [
                      /* @__PURE__ */ jsxDEV(Panel, {
                        direction: "row",
                        width: 202,
                        padding: 0,
                        spacing: 3,
                        alignItems: "center",
                        children: [
                          /* @__PURE__ */ jsxDEV(Panel, {
                            direction: "row",
                            width: 102,
                            minWidth: 102,
                            height: 24,
                            padding: { left: 7, top: 0, right: 5, bottom: 0 },
                            background: theme.controlBg,
                            borderColor: theme.controlBorder,
                            border: { left: 1, top: 1, right: 1, bottom: 1 },
                            alignItems: "center",
                            justifyContent: "space-between",
                            onClick: props.onCycleFontFamily,
                            children: [
                              /* @__PURE__ */ jsxDEV(Label, {
                                text: selectedParagraph.fontFamily,
                                fontSize: 11,
                                color: theme.ribbonText,
                                verticalAlign: "center"
                              }, undefined, false, undefined, this),
                              /* @__PURE__ */ jsxDEV(Icon, {
                                name: "chevron-down",
                                size: 9,
                                color: theme.ribbonGroupLabel,
                                strokeWidth: 1.7
                              }, undefined, false, undefined, this)
                            ]
                          }, undefined, true, undefined, this),
                          /* @__PURE__ */ jsxDEV(Panel, {
                            direction: "row",
                            width: 40,
                            minWidth: 40,
                            height: 24,
                            padding: { left: 6, top: 0, right: 4, bottom: 0 },
                            background: theme.controlBg,
                            borderColor: theme.controlBorder,
                            border: { left: 1, top: 1, right: 1, bottom: 1 },
                            alignItems: "center",
                            justifyContent: "space-between",
                            onClick: props.onCycleFontSize,
                            children: [
                              /* @__PURE__ */ jsxDEV(Label, {
                                text: `${selectedParagraph.fontSize}`,
                                fontSize: 11,
                                color: theme.ribbonText,
                                verticalAlign: "center"
                              }, undefined, false, undefined, this),
                              /* @__PURE__ */ jsxDEV(Icon, {
                                name: "chevron-down",
                                size: 9,
                                color: theme.ribbonGroupLabel,
                                strokeWidth: 1.7
                              }, undefined, false, undefined, this)
                            ]
                          }, undefined, true, undefined, this),
                          /* @__PURE__ */ jsxDEV(RibbonSmallBtn, {
                            theme,
                            label: "A^",
                            width: 26,
                            onClick: () => props.onStepFontSize(1)
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV(RibbonSmallBtn, {
                            theme,
                            label: "Av",
                            width: 26,
                            onClick: () => props.onStepFontSize(-1)
                          }, undefined, false, undefined, this)
                        ]
                      }, undefined, true, undefined, this),
                      /* @__PURE__ */ jsxDEV(Panel, {
                        direction: "row",
                        width: 202,
                        padding: 0,
                        spacing: 2,
                        alignItems: "center",
                        children: [
                          /* @__PURE__ */ jsxDEV(RibbonSmallBtn, {
                            theme,
                            label: "B",
                            bold: true,
                            width: 24,
                            active: selectedParagraph.bold,
                            onClick: props.onToggleBold
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV(RibbonSmallBtn, {
                            theme,
                            label: "I",
                            italic: true,
                            width: 24,
                            active: selectedParagraph.italic,
                            onClick: props.onToggleItalic
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV(RibbonSmallBtn, {
                            theme,
                            label: "U",
                            underline: true,
                            width: 24,
                            active: selectedParagraph.underline,
                            onClick: props.onToggleUnderline
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV(RibbonSmallBtn, {
                            theme,
                            label: "ab",
                            strikethrough: true,
                            width: 26,
                            active: Boolean(selectedParagraph.strikethrough),
                            onClick: props.onToggleStrikethrough
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV(Divider, {
                            vertical: true,
                            height: 18,
                            thickness: 1,
                            color: theme.ribbonDivider,
                            margin: { left: 2, top: 0, right: 2, bottom: 0 }
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV(RibbonSmallBtn, {
                            theme,
                            label: "A",
                            bold: true,
                            swatchColor: selectedParagraph.color,
                            width: 28,
                            onClick: props.onCycleFontColor
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV(RibbonSmallBtn, {
                            theme,
                            label: "ab",
                            swatchColor: "#F7D856",
                            width: 28,
                            active: Boolean(selectedParagraph.highlight),
                            onClick: props.onToggleTextHighlight
                          }, undefined, false, undefined, this)
                        ]
                      }, undefined, true, undefined, this)
                    ]
                  }, undefined, true, undefined, this)
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(RibbonGroup, {
                  theme,
                  title: "Paragraph",
                  width: 168,
                  showLauncher: true,
                  onLauncherClick: () => props.onStatusHint("Paragraph indentation settings"),
                  children: /* @__PURE__ */ jsxDEV(Panel, {
                    direction: "column",
                    width: 154,
                    padding: 0,
                    spacing: 4,
                    justifyContent: "center",
                    children: [
                      /* @__PURE__ */ jsxDEV(Panel, {
                        direction: "row",
                        width: 154,
                        padding: 0,
                        spacing: 3,
                        alignItems: "center",
                        children: [
                          /* @__PURE__ */ jsxDEV(RibbonSmallBtn, {
                            theme,
                            icon: "list-bullet",
                            width: 28,
                            active: selectedParagraph.bulleted,
                            onClick: props.onToggleBullet
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV(RibbonSmallBtn, {
                            theme,
                            icon: "list-ordered",
                            width: 28,
                            active: Boolean(selectedParagraph.numbered),
                            onClick: props.onToggleNumbered
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV(RibbonSmallBtn, {
                            theme,
                            icon: "line-spacing",
                            label: `${selectedParagraph.lineSpacing}`,
                            width: 56,
                            onClick: props.onCycleLineSpacing
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV(RibbonSmallBtn, {
                            theme,
                            label: "¶",
                            width: 26,
                            active: props.showParagraphMarks,
                            onClick: props.onToggleParagraphMarks
                          }, undefined, false, undefined, this)
                        ]
                      }, undefined, true, undefined, this),
                      /* @__PURE__ */ jsxDEV(Panel, {
                        direction: "row",
                        width: 154,
                        padding: 0,
                        spacing: 3,
                        alignItems: "center",
                        children: [
                          /* @__PURE__ */ jsxDEV(RibbonSmallBtn, {
                            theme,
                            icon: "align-left",
                            width: 28,
                            active: selectedParagraph.align === "left",
                            onClick: () => props.onSetAlign("left")
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV(RibbonSmallBtn, {
                            theme,
                            icon: "align-center",
                            width: 28,
                            active: selectedParagraph.align === "center",
                            onClick: () => props.onSetAlign("center")
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV(RibbonSmallBtn, {
                            theme,
                            icon: "align-right",
                            width: 28,
                            active: selectedParagraph.align === "right",
                            onClick: () => props.onSetAlign("right")
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV(RibbonSmallBtn, {
                            theme,
                            icon: "align-justify",
                            width: 28,
                            active: selectedParagraph.align === "justify",
                            onClick: () => props.onSetAlign("justify")
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV(RibbonSmallBtn, {
                            theme,
                            icon: "sliders",
                            width: 26,
                            onClick: () => props.onStatusHint("Paragraph borders & shading")
                          }, undefined, false, undefined, this)
                        ]
                      }, undefined, true, undefined, this)
                    ]
                  }, undefined, true, undefined, this)
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(RibbonGroup, {
                  theme,
                  title: "Styles",
                  width: 386,
                  showLauncher: true,
                  onLauncherClick: () => props.onStatusHint("Opened Quick Styles gallery"),
                  children: /* @__PURE__ */ jsxDEV(Panel, {
                    direction: "row",
                    width: 372,
                    minWidth: 372,
                    height: 62,
                    padding: { left: 3, top: 2, right: 0, bottom: 2 },
                    spacing: 3,
                    background: theme.galleryBg,
                    borderColor: theme.controlBorder,
                    border: { left: 1, top: 1, right: 1, bottom: 1 },
                    alignItems: "center",
                    children: [
                      QUICK_STYLES.map((st) => {
                        const isSelected = selectedParagraph.styleId === st.id;
                        return /* @__PURE__ */ jsxDEV(Panel, {
                          direction: "column",
                          width: 67,
                          minWidth: 67,
                          height: 54,
                          padding: { left: 2, top: 4, right: 2, bottom: 3 },
                          spacing: 2,
                          background: theme.controlBg,
                          borderColor: isSelected ? theme.accentColor : "transparent",
                          border: {
                            left: isSelected ? 2 : 1,
                            top: isSelected ? 2 : 1,
                            right: isSelected ? 2 : 1,
                            bottom: isSelected ? 2 : 1
                          },
                          alignItems: "center",
                          justifyContent: "space-between",
                          onClick: () => props.onApplyQuickStyle(st.id),
                          children: [
                            /* @__PURE__ */ jsxDEV(Label, {
                              text: st.previewText,
                              fontSize: st.id === "title" ? 13 : st.id === "heading1" ? 12 : 11,
                              color: st.color,
                              horizontalAlign: "center",
                              verticalAlign: "center"
                            }, undefined, false, undefined, this),
                            /* @__PURE__ */ jsxDEV(Label, {
                              text: st.label,
                              fontSize: 9,
                              color: theme.ribbonGroupLabel,
                              horizontalAlign: "center",
                              verticalAlign: "center"
                            }, undefined, false, undefined, this)
                          ]
                        }, st.id, true, undefined, this);
                      }),
                      /* @__PURE__ */ jsxDEV(Panel, {
                        direction: "column",
                        width: 16,
                        minWidth: 16,
                        height: 56,
                        padding: 0,
                        spacing: 0,
                        borderColor: theme.controlBorder,
                        border: { left: 1, top: 0, right: 0, bottom: 0 },
                        alignItems: "center",
                        justifyContent: "space-between",
                        children: [
                          /* @__PURE__ */ jsxDEV(Panel, {
                            width: 15,
                            height: 18,
                            padding: 0,
                            alignItems: "center",
                            justifyContent: "center",
                            children: /* @__PURE__ */ jsxDEV(Icon, {
                              name: "chevron-up",
                              size: 8,
                              color: theme.ribbonGroupLabel
                            }, undefined, false, undefined, this)
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV(Panel, {
                            width: 15,
                            height: 18,
                            padding: 0,
                            alignItems: "center",
                            justifyContent: "center",
                            children: /* @__PURE__ */ jsxDEV(Icon, {
                              name: "chevron-down",
                              size: 8,
                              color: theme.ribbonGroupLabel
                            }, undefined, false, undefined, this)
                          }, undefined, false, undefined, this),
                          /* @__PURE__ */ jsxDEV(Panel, {
                            width: 15,
                            height: 18,
                            padding: 0,
                            alignItems: "center",
                            justifyContent: "center",
                            children: /* @__PURE__ */ jsxDEV(Icon, {
                              name: "more-horizontal",
                              size: 8,
                              color: theme.ribbonGroupLabel
                            }, undefined, false, undefined, this)
                          }, undefined, false, undefined, this)
                        ]
                      }, undefined, true, undefined, this)
                    ]
                  }, undefined, true, undefined, this)
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(RibbonGroup, {
                  theme,
                  title: "Editing",
                  width: 86,
                  children: /* @__PURE__ */ jsxDEV(Panel, {
                    direction: "column",
                    width: 72,
                    padding: 0,
                    spacing: 1,
                    justifyContent: "center",
                    children: [
                      /* @__PURE__ */ jsxDEV(RibbonSmallBtn, {
                        theme,
                        icon: "search",
                        label: "Find",
                        width: 72,
                        justify: "start",
                        active: props.showNavPane || Boolean(props.highlightKeyword),
                        onClick: props.onToggleFindPane
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV(RibbonSmallBtn, {
                        theme,
                        icon: "replace",
                        label: "Replace",
                        width: 72,
                        justify: "start",
                        onClick: props.onReplaceAction
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV(RibbonSmallBtn, {
                        theme,
                        icon: "check",
                        label: "Select",
                        width: 72,
                        justify: "start",
                        onClick: props.onSelectFirstAction
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this)
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this) : null,
            activeTab === "insert" ? /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              flexGrow: 1,
              flexBasis: 0,
              padding: 0,
              spacing: 0,
              alignItems: "stretch",
              children: [
                /* @__PURE__ */ jsxDEV(RibbonGroup, {
                  theme,
                  title: "Tables & Blocks",
                  width: 132,
                  children: [
                    /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                      theme,
                      icon: "table",
                      label: "Table",
                      width: 54,
                      onClick: props.onInsertTableBlock
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                      theme,
                      icon: "message-square",
                      label: "Callout",
                      width: 54,
                      onClick: props.onInsertCallout
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV(RibbonGroup, {
                  theme,
                  title: "Illustrations",
                  width: 196,
                  children: [
                    /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                      theme,
                      icon: "image",
                      label: "Pictures",
                      width: 58
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                      theme,
                      icon: "square",
                      label: "Shapes",
                      width: 56
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                      theme,
                      icon: "activity",
                      label: "SmartArt",
                      width: 58
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV(RibbonGroup, {
                  theme,
                  title: "Header & Footer",
                  width: 140,
                  children: [
                    /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                      theme,
                      icon: "file-text",
                      label: "Header",
                      width: 56
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                      theme,
                      icon: "book",
                      label: "Text Box",
                      width: 60
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this) : null,
            activeTab === "design" ? /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              flexGrow: 1,
              flexBasis: 0,
              padding: 0,
              spacing: 0,
              alignItems: "stretch",
              children: [
                /* @__PURE__ */ jsxDEV(RibbonGroup, {
                  theme,
                  title: "Document Formatting",
                  width: 204,
                  children: [
                    /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                      theme,
                      icon: "palette",
                      label: "Themes",
                      width: 58,
                      onClick: props.onCycleTheme
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                      theme,
                      icon: "file-text",
                      label: "Title",
                      width: 56,
                      onClick: () => props.onApplyQuickStyle("title")
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                      theme,
                      icon: "book",
                      label: "Heading 1",
                      width: 64,
                      onClick: () => props.onApplyQuickStyle("heading1")
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV(RibbonGroup, {
                  theme,
                  title: "Page Background",
                  width: 150,
                  children: [
                    /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                      theme,
                      icon: "grid",
                      label: "Watermark",
                      width: 64
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                      theme,
                      icon: "star",
                      label: "Page Color",
                      width: 64
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this) : null,
            activeTab === "layout" ? /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              flexGrow: 1,
              flexBasis: 0,
              padding: 0,
              spacing: 0,
              alignItems: "stretch",
              children: [
                /* @__PURE__ */ jsxDEV(RibbonGroup, {
                  theme,
                  title: "Page Setup",
                  width: 194,
                  children: [
                    /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                      theme,
                      icon: "square",
                      label: "Normal",
                      width: 56,
                      active: props.marginPreset === "normal",
                      onClick: () => props.onSetMargins("normal")
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                      theme,
                      icon: "square",
                      label: "Narrow",
                      width: 56,
                      active: props.marginPreset === "narrow",
                      onClick: () => props.onSetMargins("narrow")
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                      theme,
                      icon: "square",
                      label: "Wide",
                      width: 56,
                      active: props.marginPreset === "wide",
                      onClick: () => props.onSetMargins("wide")
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV(RibbonGroup, {
                  theme,
                  title: "Paragraph Spacing",
                  width: 92,
                  children: /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                    theme,
                    icon: "line-spacing",
                    label: "Spacing",
                    width: 64,
                    onClick: props.onCycleLineSpacing
                  }, undefined, false, undefined, this)
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this) : null,
            activeTab === "references" ? /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              flexGrow: 1,
              flexBasis: 0,
              padding: 0,
              spacing: 0,
              alignItems: "stretch",
              children: [
                /* @__PURE__ */ jsxDEV(RibbonGroup, {
                  theme,
                  title: "Table of Contents",
                  width: 154,
                  children: [
                    /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                      theme,
                      icon: "sidebar",
                      label: "Contents",
                      width: 62,
                      active: props.showNavPane,
                      onClick: props.onToggleNavPane
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                      theme,
                      icon: "plus",
                      label: "Add Text",
                      width: 62
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV(RibbonGroup, {
                  theme,
                  title: "Footnotes & Citations",
                  width: 154,
                  children: [
                    /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                      theme,
                      icon: "file-text",
                      label: "Footnote",
                      width: 62
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                      theme,
                      icon: "book-open",
                      label: "Citation",
                      width: 62
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this) : null,
            activeTab === "review" ? /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              flexGrow: 1,
              flexBasis: 0,
              padding: 0,
              spacing: 0,
              alignItems: "stretch",
              children: [
                /* @__PURE__ */ jsxDEV(RibbonGroup, {
                  theme,
                  title: "Proofing",
                  width: 154,
                  children: [
                    /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                      theme,
                      icon: "check-circle",
                      label: "Spelling",
                      width: 62,
                      onClick: () => props.onStatusHint("Spelling & grammar check complete: No issues found")
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                      theme,
                      icon: "file-text",
                      label: "Word Count",
                      width: 66,
                      onClick: () => props.onStatusHint("Word count inspected in Status Bar")
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV(RibbonGroup, {
                  theme,
                  title: "Tracking",
                  width: 140,
                  children: [
                    /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                      theme,
                      icon: "message-square",
                      label: "Comment",
                      width: 60,
                      onClick: props.onInsertCallout
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                      theme,
                      icon: "sidebar",
                      label: "Nav Pane",
                      width: 60,
                      active: props.showNavPane,
                      onClick: props.onToggleNavPane
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this) : null,
            activeTab === "view" ? /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              flexGrow: 1,
              flexBasis: 0,
              padding: 0,
              spacing: 0,
              alignItems: "stretch",
              children: [
                /* @__PURE__ */ jsxDEV(RibbonGroup, {
                  theme,
                  title: "Show",
                  width: 156,
                  children: [
                    /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                      theme,
                      icon: "grid",
                      label: "Ruler",
                      width: 62,
                      active: props.showRuler,
                      onClick: props.onToggleRuler
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                      theme,
                      icon: "sidebar",
                      label: "Nav Pane",
                      width: 68,
                      active: props.showNavPane,
                      onClick: props.onToggleNavPane
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV(RibbonGroup, {
                  theme,
                  title: "Zoom",
                  width: 92,
                  children: /* @__PURE__ */ jsxDEV(RibbonLargeBtn, {
                    theme,
                    icon: "search",
                    label: "100%",
                    width: 64,
                    onClick: props.onZoomReset
                  }, undefined, false, undefined, this)
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this) : null
          ]
        }, undefined, true, undefined, this) : null
      ]
    }, undefined, true, undefined, this);
  }

  // react/demos/office_2016_demo/components/BackstageView.tsx
  function BackstageView({
    theme,
    activeSection,
    documentTitle,
    wordCount,
    paragraphCount,
    dirty,
    onSelectSection,
    onSelectTheme,
    onNewFromTemplate,
    onSave,
    onCloseBackstage
  }) {
    return /* @__PURE__ */ jsxDEV(Panel, {
      direction: "row",
      flexGrow: 1,
      flexBasis: 0,
      padding: 0,
      spacing: 0,
      alignItems: "stretch",
      children: [
        /* @__PURE__ */ jsxDEV(Panel, {
          direction: "column",
          width: 186,
          background: theme.backstageNavBg,
          padding: { left: 0, top: 14, right: 0, bottom: 16 },
          spacing: 2,
          alignItems: "stretch",
          children: [
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              height: 42,
              padding: { left: 18, top: 0, right: 12, bottom: 0 },
              spacing: 10,
              alignItems: "center",
              onClick: onCloseBackstage,
              children: [
                /* @__PURE__ */ jsxDEV(Icon, {
                  name: "chevron-left",
                  size: 16,
                  color: theme.backstageNavText
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Label, {
                  text: "Back to Document",
                  fontSize: 12,
                  color: theme.backstageNavText
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV(Divider, {
              thickness: 1,
              color: theme.backstageNavHover,
              margin: { left: 16, top: 4, right: 16, bottom: 6 }
            }, undefined, false, undefined, this),
            BACKSTAGE_MENU.map((item) => {
              const isActive = item.id === activeSection;
              return /* @__PURE__ */ jsxDEV(Panel, {
                direction: "row",
                height: 38,
                padding: { left: 22, top: 0, right: 14, bottom: 0 },
                background: isActive ? theme.backstageNavActive : "transparent",
                alignItems: "center",
                onClick: () => {
                  if (item.id === "save") {
                    onSave();
                  } else {
                    onSelectSection(item.id);
                  }
                },
                children: /* @__PURE__ */ jsxDEV(Label, {
                  text: item.label,
                  fontSize: 13,
                  bold: isActive,
                  color: theme.backstageNavText
                }, undefined, false, undefined, this)
              }, item.id, false, undefined, this);
            })
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV(Panel, {
          direction: "column",
          flexGrow: 1,
          flexBasis: 0,
          background: theme.backstageContentBg,
          padding: { left: 32, top: 26, right: 32, bottom: 24 },
          spacing: 18,
          alignItems: "stretch",
          children: [
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              padding: 0,
              alignItems: "center",
              justifyContent: "space-between",
              children: [
                /* @__PURE__ */ jsxDEV(Label, {
                  text: activeSection === "new" ? "New" : activeSection === "account" ? "Account" : activeSection === "print" ? "Print" : activeSection === "open" ? "Open" : "Info",
                  fontSize: 24,
                  color: theme.backstageText
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Button, {
                  text: "Close Backstage",
                  fontSize: 11,
                  background: theme.accentColor,
                  color: "#FFFFFF",
                  borderColor: theme.accentColor,
                  cornerRadius: 2,
                  onClick: onCloseBackstage
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            activeSection === "new" ? /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              padding: 0,
              spacing: 14,
              alignItems: "stretch",
              children: DOCUMENT_TEMPLATES.map((tpl) => /* @__PURE__ */ jsxDEV(Panel, {
                direction: "column",
                width: 190,
                height: 176,
                background: theme.backstageCardBg,
                borderColor: theme.backstageCardBorder,
                border: { left: 1, top: 1, right: 1, bottom: 1 },
                padding: 14,
                spacing: 8,
                onClick: () => onNewFromTemplate(tpl.id),
                children: [
                  /* @__PURE__ */ jsxDEV(Panel, {
                    direction: "column",
                    flexGrow: 1,
                    flexBasis: 0,
                    background: "#FAFAFA",
                    borderColor: "#E2E2E2",
                    border: { left: 1, top: 1, right: 1, bottom: 1 },
                    padding: 10,
                    spacing: 4,
                    children: [
                      /* @__PURE__ */ jsxDEV(Panel, {
                        height: 6,
                        width: 72,
                        background: tpl.accent,
                        padding: 0
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV(Panel, {
                        height: 4,
                        width: 110,
                        background: "#D4D4D4",
                        padding: 0
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV(Panel, {
                        height: 4,
                        width: 96,
                        background: "#E0E0E0",
                        padding: 0
                      }, undefined, false, undefined, this),
                      /* @__PURE__ */ jsxDEV(Panel, {
                        height: 4,
                        width: 104,
                        background: "#E0E0E0",
                        padding: 0
                      }, undefined, false, undefined, this)
                    ]
                  }, undefined, true, undefined, this),
                  /* @__PURE__ */ jsxDEV(Label, {
                    text: tpl.title,
                    fontSize: 12,
                    bold: true,
                    color: theme.backstageText
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV(Label, {
                    text: tpl.subtitle,
                    fontSize: 10,
                    color: theme.backstageMutedText
                  }, undefined, false, undefined, this)
                ]
              }, tpl.id, true, undefined, this))
            }, undefined, false, undefined, this) : activeSection === "account" ? /* @__PURE__ */ jsxDEV(Panel, {
              direction: "column",
              background: theme.backstageCardBg,
              borderColor: theme.backstageCardBorder,
              border: { left: 1, top: 1, right: 1, bottom: 1 },
              padding: 20,
              spacing: 14,
              children: [
                /* @__PURE__ */ jsxDEV(Label, {
                  text: "Office Theme",
                  fontSize: 14,
                  bold: true,
                  color: theme.backstageText
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Label, {
                  text: "Choose the official Office 2016 visual theme applied across the title bar, ribbon, and status bar.",
                  fontSize: 11,
                  color: theme.backstageMutedText
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Panel, {
                  direction: "row",
                  padding: 0,
                  spacing: 10,
                  alignItems: "center",
                  children: ["colorful", "white", "darkGray"].map((tid) => {
                    const t = OFFICE_THEMES[tid];
                    const isSelected = theme.id === tid;
                    return /* @__PURE__ */ jsxDEV(Panel, {
                      direction: "row",
                      height: 36,
                      padding: { left: 14, top: 0, right: 14, bottom: 0 },
                      spacing: 8,
                      background: isSelected ? theme.accentSoftBg : theme.backstageCardBg,
                      borderColor: isSelected ? theme.accentColor : theme.backstageCardBorder,
                      border: {
                        left: isSelected ? 2 : 1,
                        top: isSelected ? 2 : 1,
                        right: isSelected ? 2 : 1,
                        bottom: isSelected ? 2 : 1
                      },
                      alignItems: "center",
                      onClick: () => onSelectTheme(tid),
                      children: [
                        /* @__PURE__ */ jsxDEV(Panel, {
                          width: 14,
                          height: 14,
                          background: t.titleBarBg,
                          borderColor: "#999999",
                          border: { left: 1, top: 1, right: 1, bottom: 1 },
                          padding: 0
                        }, undefined, false, undefined, this),
                        /* @__PURE__ */ jsxDEV(Label, {
                          text: t.label,
                          fontSize: 12,
                          bold: isSelected,
                          color: theme.backstageText
                        }, undefined, false, undefined, this)
                      ]
                    }, tid, true, undefined, this);
                  })
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this) : /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              padding: 0,
              spacing: 18,
              alignItems: "stretch",
              children: [
                /* @__PURE__ */ jsxDEV(Panel, {
                  direction: "column",
                  flexGrow: 1,
                  flexBasis: 0,
                  background: theme.backstageCardBg,
                  borderColor: theme.backstageCardBorder,
                  border: { left: 1, top: 1, right: 1, bottom: 1 },
                  padding: 20,
                  spacing: 10,
                  children: [
                    /* @__PURE__ */ jsxDEV(Label, {
                      text: documentTitle,
                      fontSize: 16,
                      bold: true,
                      color: theme.backstageText
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(Label, {
                      text: dirty ? "Status: Modified (unsaved changes)" : "Status: Saved locally",
                      fontSize: 11,
                      color: theme.backstageMutedText
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(Divider, {
                      thickness: 1,
                      color: theme.backstageCardBorder,
                      margin: { left: 0, top: 4, right: 0, bottom: 4 }
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(Label, {
                      text: `Words: ${wordCount}`,
                      fontSize: 12,
                      color: theme.backstageText
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(Label, {
                      text: `Paragraphs: ${paragraphCount}`,
                      fontSize: 12,
                      color: theme.backstageText
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(Label, {
                      text: `Active Theme: ${theme.label} (Office 2016)`,
                      fontSize: 12,
                      color: theme.backstageText
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this),
                /* @__PURE__ */ jsxDEV(Panel, {
                  direction: "column",
                  width: 240,
                  background: theme.backstageCardBg,
                  borderColor: theme.backstageCardBorder,
                  border: { left: 1, top: 1, right: 1, bottom: 1 },
                  padding: 20,
                  spacing: 10,
                  children: [
                    /* @__PURE__ */ jsxDEV(Label, {
                      text: "Quick Actions",
                      fontSize: 13,
                      bold: true,
                      color: theme.backstageText
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(Button, {
                      text: "Save Document",
                      fontSize: 11,
                      background: theme.accentColor,
                      color: "#FFFFFF",
                      borderColor: theme.accentColor,
                      cornerRadius: 2,
                      onClick: onSave
                    }, undefined, false, undefined, this),
                    /* @__PURE__ */ jsxDEV(Button, {
                      text: "Change Office Theme",
                      fontSize: 11,
                      background: theme.backstageCardBg,
                      color: theme.backstageText,
                      borderColor: theme.backstageCardBorder,
                      cornerRadius: 2,
                      onClick: () => onSelectSection("account")
                    }, undefined, false, undefined, this)
                  ]
                }, undefined, true, undefined, this)
              ]
            }, undefined, true, undefined, this)
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }

  // react/demos/office_2016_demo/components/DocumentWorkspace.tsx
  function DocumentWorkspace({
    theme,
    paragraphs,
    selectedId,
    showRuler,
    showNavPane,
    showParagraphMarks,
    marginPreset,
    viewMode,
    zoomPercent,
    highlightKeyword,
    onSelectParagraph,
    onUpdateParagraphText,
    onChangeHighlightKeyword,
    onCloseNavPane
  }) {
    const scale = zoomPercent / 100;
    const pageWidth = viewMode === "web" ? Math.round(760 * scale) : Math.round(650 * scale);
    const pagePadH = marginPreset === "narrow" ? Math.round(28 * scale) : marginPreset === "wide" ? Math.round(68 * scale) : Math.round(48 * scale);
    const pagePadV = marginPreset === "narrow" ? Math.round(24 * scale) : Math.round(38 * scale);
    const printableWidth = Math.max(120, pageWidth - pagePadH * 2);
    const selectedPara = paragraphs.find((p) => p.id === selectedId) || paragraphs[0];
    const headingItems = paragraphs.filter((p) => p.styleId === "title" || p.styleId === "heading1" || p.styleId === "heading2");
    let numberCounter = 0;
    return /* @__PURE__ */ jsxDEV(Panel, {
      direction: "row",
      flexGrow: 1,
      flexBasis: 0,
      background: theme.workspaceBg,
      padding: 0,
      spacing: 0,
      alignItems: "stretch",
      children: [
        showNavPane ? /* @__PURE__ */ jsxDEV(Panel, {
          direction: "column",
          width: 216,
          minWidth: 216,
          flexShrink: 0,
          background: theme.ribbonBg,
          borderColor: theme.ribbonBorder,
          border: { left: 0, top: 0, right: 1, bottom: 0 },
          padding: { left: 10, top: 10, right: 10, bottom: 10 },
          spacing: 10,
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
                  text: "Navigation",
                  fontSize: 13,
                  color: theme.accentColor,
                  bold: true,
                  verticalAlign: "center"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Panel, {
                  width: 20,
                  height: 20,
                  padding: 0,
                  alignItems: "center",
                  justifyContent: "center",
                  onClick: onCloseNavPane,
                  children: /* @__PURE__ */ jsxDEV(Icon, {
                    name: "x",
                    size: 11,
                    color: theme.ribbonGroupLabel
                  }, undefined, false, undefined, this)
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              height: 26,
              background: theme.controlBg,
              borderColor: theme.controlBorder,
              border: { left: 1, top: 1, right: 1, bottom: 1 },
              padding: { left: 6, top: 0, right: 6, bottom: 0 },
              spacing: 4,
              alignItems: "center",
              children: [
                /* @__PURE__ */ jsxDEV(Icon, {
                  name: "search",
                  size: 11,
                  color: theme.ribbonGroupLabel
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(TextInput, {
                  flexGrow: 1,
                  flexBasis: 0,
                  height: 22,
                  placeholder: "Search document",
                  placeholderColor: theme.ribbonGroupLabel,
                  background: theme.controlBg,
                  borderColor: theme.controlBg,
                  focusBorderColor: theme.controlBg,
                  color: theme.ribbonText,
                  fontSize: 11,
                  text: highlightKeyword,
                  onTextChanged: onChangeHighlightKeyword
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV(Label, {
              text: "Headings",
              fontSize: 11,
              bold: true,
              color: theme.accentColor
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "column",
              flexGrow: 1,
              flexBasis: 0,
              padding: 0,
              spacing: 3,
              alignItems: "stretch",
              children: headingItems.map((h) => {
                const isSelected = h.id === selectedId;
                const indent = h.styleId === "heading2" ? 14 : h.styleId === "heading1" ? 6 : 0;
                return /* @__PURE__ */ jsxDEV(Panel, {
                  direction: "row",
                  height: 24,
                  padding: { left: 6 + indent, top: 0, right: 6, bottom: 0 },
                  background: isSelected ? theme.buttonActiveBg : "transparent",
                  cornerRadius: 2,
                  alignItems: "center",
                  onClick: () => onSelectParagraph(h.id),
                  children: /* @__PURE__ */ jsxDEV(Label, {
                    text: h.text,
                    fontSize: 10.5,
                    bold: h.styleId === "title",
                    color: theme.ribbonText,
                    ellipsis: true,
                    verticalAlign: "center"
                  }, undefined, false, undefined, this)
                }, h.id, false, undefined, this);
              })
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this) : null,
        /* @__PURE__ */ jsxDEV(Panel, {
          direction: "column",
          flexGrow: 1,
          flexBasis: 0,
          background: theme.workspaceBg,
          padding: 0,
          spacing: 0,
          alignItems: "stretch",
          children: [
            showRuler && viewMode !== "read" ? /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              height: 22,
              background: theme.rulerBg,
              borderColor: theme.rulerBorder,
              border: { left: 0, top: 0, right: 0, bottom: 1 },
              padding: 0,
              alignItems: "center",
              justifyContent: "center",
              children: /* @__PURE__ */ jsxDEV(Panel, {
                direction: "row",
                width: pageWidth,
                minWidth: pageWidth,
                height: 16,
                borderColor: theme.rulerBorder,
                border: { left: 1, top: 0, right: 1, bottom: 0 },
                padding: 0,
                spacing: 0,
                alignItems: "center",
                children: [
                  /* @__PURE__ */ jsxDEV(Panel, {
                    width: pagePadH,
                    minWidth: pagePadH,
                    height: 16,
                    background: theme.rulerMarginBg,
                    padding: 0
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV(Panel, {
                    direction: "row",
                    width: printableWidth,
                    minWidth: printableWidth,
                    height: 16,
                    background: "#FFFFFF",
                    padding: { left: 4, top: 0, right: 4, bottom: 0 },
                    alignItems: "center",
                    justifyContent: "space-between",
                    children: ["0", "1", "2", "3", "4", "5", "6"].map((mark) => /* @__PURE__ */ jsxDEV(Panel, {
                      direction: "row",
                      width: 18,
                      padding: 0,
                      spacing: 3,
                      alignItems: "center",
                      children: [
                        /* @__PURE__ */ jsxDEV(Panel, {
                          width: 1,
                          height: 6,
                          background: theme.rulerTick,
                          padding: 0
                        }, undefined, false, undefined, this),
                        /* @__PURE__ */ jsxDEV(Label, {
                          text: mark,
                          fontSize: 9,
                          color: theme.rulerTick,
                          verticalAlign: "center"
                        }, undefined, false, undefined, this)
                      ]
                    }, mark, true, undefined, this))
                  }, undefined, false, undefined, this),
                  /* @__PURE__ */ jsxDEV(Panel, {
                    width: pagePadH,
                    minWidth: pagePadH,
                    height: 16,
                    background: theme.rulerMarginBg,
                    padding: 0
                  }, undefined, false, undefined, this)
                ]
              }, undefined, true, undefined, this)
            }, undefined, false, undefined, this) : null,
            /* @__PURE__ */ jsxDEV(ScrollViewer, {
              flexGrow: 1,
              flexBasis: 0,
              scrollY: true,
              showScrollbars: true,
              background: theme.workspaceBg,
              children: /* @__PURE__ */ jsxDEV(Panel, {
                direction: "column",
                padding: { left: 20, top: 18, right: 20, bottom: 24 },
                spacing: 12,
                alignItems: "center",
                children: /* @__PURE__ */ jsxDEV(Panel, {
                  direction: "column",
                  width: pageWidth,
                  minHeight: 490,
                  background: theme.pageBg,
                  borderColor: theme.pageBorder,
                  border: { left: 1, top: 1, right: 1, bottom: 1 },
                  shadowBlur: 10,
                  shadowOffsetX: 0,
                  shadowOffsetY: 2,
                  shadowColor: "#00000018",
                  padding: {
                    left: pagePadH,
                    top: pagePadV,
                    right: pagePadH,
                    bottom: pagePadV
                  },
                  spacing: 8,
                  alignItems: "stretch",
                  children: paragraphs.map((para) => {
                    if (para.numbered) {
                      numberCounter += 1;
                    } else {
                      numberCounter = 0;
                    }
                    const isSelected = para.id === selectedId;
                    const scaledFont = Math.max(10, Math.round(para.fontSize * scale));
                    const matchesFind = Boolean(highlightKeyword) && para.text.toLowerCase().includes(highlightKeyword.toLowerCase());
                    if (para.kind === "table" && para.tableRows && para.tableRows.length > 0) {
                      const cols = para.tableRows[0].length;
                      const tableW = pageWidth - pagePadH * 2 - 2;
                      const colW = Math.floor(tableW / cols);
                      return /* @__PURE__ */ jsxDEV(Panel, {
                        direction: "column",
                        width: tableW,
                        padding: 0,
                        spacing: 0,
                        borderColor: isSelected ? theme.accentColor : "#C5D2E3",
                        border: {
                          left: isSelected ? 2 : 1,
                          top: 1,
                          right: 1,
                          bottom: 1
                        },
                        onClick: () => onSelectParagraph(para.id),
                        children: para.tableRows.map((row, rIdx) => {
                          const isHdr = rIdx === 0;
                          const rowBg = isHdr ? "#2B579A" : rIdx % 2 === 1 ? "#EDF2FA" : "#FFFFFF";
                          return /* @__PURE__ */ jsxDEV(Panel, {
                            direction: "row",
                            width: tableW - 2,
                            height: 26,
                            background: rowBg,
                            borderColor: "#D4DCE8",
                            border: { left: 0, top: isHdr ? 0 : 1, right: 0, bottom: 0 },
                            padding: 0,
                            spacing: 0,
                            alignItems: "center",
                            children: row.map((cell, cIdx) => /* @__PURE__ */ jsxDEV(Panel, {
                              direction: "row",
                              width: colW,
                              minWidth: colW,
                              height: 25,
                              padding: { left: 10, top: 0, right: 8, bottom: 0 },
                              borderColor: "#D4DCE8",
                              border: { left: cIdx > 0 ? 1 : 0, top: 0, right: 0, bottom: 0 },
                              alignItems: "center",
                              children: /* @__PURE__ */ jsxDEV(Label, {
                                text: cell,
                                width: colW - 18,
                                fontSize: 10.5,
                                bold: isHdr,
                                color: isHdr ? "#FFFFFF" : "#262626",
                                verticalAlign: "center"
                              }, undefined, false, undefined, this)
                            }, `c_${cIdx}`, false, undefined, this))
                          }, `r_${rIdx}`, false, undefined, this);
                        })
                      }, para.id, false, undefined, this);
                    }
                    const bg = matchesFind || para.highlight ? "#FFF3BF" : para.kind === "callout" ? "#F5F8FD" : isSelected ? "#F7FAFF" : "transparent";
                    const borderL = para.kind === "callout" ? 3 : isSelected ? 2 : 0;
                    const borderColor = para.kind === "callout" ? theme.accentColor : isSelected ? "#93B4E8" : "transparent";
                    const lineExtraPad = para.lineSpacing >= 1.4 ? 6 : para.lineSpacing >= 1.15 ? 3 : 0;
                    const hAlign = para.align === "center" ? "center" : para.align === "right" ? "end" : "start";
                    const itemPadL = para.kind === "callout" ? 12 : isSelected ? 8 : 4;
                    const itemPadR = 6;
                    const innerRowWidth = pageWidth - pagePadH * 2 - itemPadL - itemPadR - borderL - 2;
                    const hasMarker = para.bulleted || Boolean(para.numbered);
                    const textColWidth = hasMarker ? innerRowWidth - 26 : innerRowWidth;
                    const displayText = showParagraphMarks ? `${para.text} ¶` : para.text;
                    return /* @__PURE__ */ jsxDEV(Panel, {
                      direction: "row",
                      padding: {
                        left: itemPadL,
                        top: 4 + lineExtraPad,
                        right: itemPadR,
                        bottom: 4 + lineExtraPad
                      },
                      spacing: 8,
                      background: bg,
                      borderColor,
                      border: { left: borderL, top: 0, right: 0, bottom: 0 },
                      alignItems: "start",
                      onClick: () => onSelectParagraph(para.id),
                      children: [
                        para.bulleted ? /* @__PURE__ */ jsxDEV(Label, {
                          text: "•",
                          width: 18,
                          fontSize: scaledFont,
                          bold: true,
                          color: theme.accentColor
                        }, undefined, false, undefined, this) : para.numbered ? /* @__PURE__ */ jsxDEV(Label, {
                          text: `${numberCounter}.`,
                          width: 18,
                          fontSize: scaledFont,
                          bold: true,
                          color: theme.accentColor
                        }, undefined, false, undefined, this) : null,
                        /* @__PURE__ */ jsxDEV(Panel, {
                          direction: "column",
                          width: textColWidth,
                          minWidth: textColWidth,
                          padding: 0,
                          spacing: 2,
                          children: [
                            /* @__PURE__ */ jsxDEV(Label, {
                              text: displayText,
                              fontSize: scaledFont,
                              bold: para.bold,
                              italic: para.italic,
                              color: para.strikethrough ? "#888888" : para.color,
                              horizontalAlign: hAlign
                            }, undefined, false, undefined, this),
                            para.underline ? /* @__PURE__ */ jsxDEV(Panel, {
                              height: 1,
                              background: para.color,
                              padding: 0
                            }, undefined, false, undefined, this) : null,
                            para.strikethrough ? /* @__PURE__ */ jsxDEV(Panel, {
                              height: 1,
                              background: "#999999",
                              padding: 0
                            }, undefined, false, undefined, this) : null
                          ]
                        }, undefined, true, undefined, this)
                      ]
                    }, para.id, true, undefined, this);
                  })
                }, undefined, false, undefined, this)
              }, undefined, false, undefined, this)
            }, undefined, false, undefined, this),
            selectedPara ? /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              height: 34,
              background: theme.ribbonBg,
              borderColor: theme.ribbonBorder,
              border: { left: 0, top: 1, right: 0, bottom: 0 },
              padding: { left: 12, top: 0, right: 12, bottom: 0 },
              spacing: 8,
              alignItems: "center",
              children: [
                /* @__PURE__ */ jsxDEV(Label, {
                  text: "Edit selected:",
                  fontSize: 10.5,
                  bold: true,
                  color: theme.accentColor,
                  verticalAlign: "center"
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(TextInput, {
                  flexGrow: 1,
                  flexBasis: 0,
                  height: 26,
                  text: selectedPara.text,
                  fontSize: 10.5,
                  background: theme.controlBg,
                  borderColor: theme.controlBorder,
                  focusBorderColor: theme.accentColor,
                  color: theme.ribbonText,
                  cornerRadius: 2,
                  onTextChanged: (val) => onUpdateParagraphText(selectedPara.id, val)
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this) : null
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }

  // react/demos/office_2016_demo/components/StatusBar.tsx
  function StatusBar({
    theme,
    wordCount,
    selectedStyleLabel,
    statusMessage,
    viewMode,
    zoomPercent,
    onSetViewMode,
    onZoomOut,
    onZoomIn,
    onZoomReset
  }) {
    const clampedRatio = Math.max(0, Math.min(1, (zoomPercent - 70) / 70));
    const leftTrackW = Math.round(clampedRatio * 78);
    return /* @__PURE__ */ jsxDEV(Panel, {
      direction: "row",
      height: 24,
      background: theme.statusBarBg,
      borderColor: theme.statusBarBorder,
      border: { left: 0, top: 1, right: 0, bottom: 0 },
      padding: { left: 10, top: 0, right: 8, bottom: 0 },
      spacing: 12,
      alignItems: "center",
      justifyContent: "space-between",
      children: [
        /* @__PURE__ */ jsxDEV(Panel, {
          direction: "row",
          flexGrow: 1,
          flexBasis: 0,
          height: 22,
          padding: 0,
          spacing: 14,
          alignItems: "center",
          children: [
            /* @__PURE__ */ jsxDEV(Label, {
              text: "Page 1 of 1",
              fontSize: 10,
              color: theme.statusBarText,
              verticalAlign: "center"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Label, {
              text: `${wordCount} words`,
              fontSize: 10,
              color: theme.statusBarText,
              verticalAlign: "center"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Label, {
              text: "English (United States)",
              fontSize: 10,
              color: theme.statusBarText,
              verticalAlign: "center"
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Label, {
              text: `Style: ${selectedStyleLabel}`,
              fontSize: 10,
              color: theme.statusBarText,
              verticalAlign: "center"
            }, undefined, false, undefined, this),
            statusMessage ? /* @__PURE__ */ jsxDEV(Label, {
              text: `• ${statusMessage}`,
              fontSize: 10,
              color: theme.statusBarText,
              verticalAlign: "center"
            }, undefined, false, undefined, this) : null
          ]
        }, undefined, true, undefined, this),
        /* @__PURE__ */ jsxDEV(Panel, {
          direction: "row",
          width: 294,
          minWidth: 294,
          flexShrink: 0,
          height: 22,
          padding: 0,
          spacing: 2,
          alignItems: "center",
          justifyContent: "end",
          children: [
            [
              { id: "read", icon: "book-open" },
              { id: "print", icon: "file" },
              { id: "web", icon: "grid" }
            ].map((vm) => {
              const isActive = vm.id === viewMode;
              return /* @__PURE__ */ jsxDEV(Panel, {
                direction: "row",
                width: 28,
                minWidth: 28,
                height: 22,
                padding: 0,
                background: isActive ? theme.statusBarHover : "transparent",
                alignItems: "center",
                justifyContent: "center",
                onClick: () => onSetViewMode(vm.id),
                children: /* @__PURE__ */ jsxDEV(Icon, {
                  name: vm.icon,
                  size: 12,
                  color: theme.statusBarText,
                  strokeWidth: 1.6
                }, undefined, false, undefined, this)
              }, vm.id, false, undefined, this);
            }),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 22,
              minWidth: 22,
              height: 22,
              padding: 0,
              alignItems: "center",
              justifyContent: "center",
              onClick: onZoomOut,
              children: /* @__PURE__ */ jsxDEV(Icon, {
                name: "minus",
                size: 10,
                color: theme.statusBarText,
                strokeWidth: 1.8
              }, undefined, false, undefined, this)
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 88,
              minWidth: 88,
              height: 22,
              padding: 0,
              spacing: 0,
              alignItems: "center",
              onClick: onZoomReset,
              children: [
                /* @__PURE__ */ jsxDEV(Panel, {
                  width: leftTrackW,
                  height: 1,
                  background: theme.statusBarText,
                  padding: 0
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Panel, {
                  width: 4,
                  height: 10,
                  background: theme.statusBarText,
                  cornerRadius: 1,
                  padding: 0
                }, undefined, false, undefined, this),
                /* @__PURE__ */ jsxDEV(Panel, {
                  flexGrow: 1,
                  flexBasis: 0,
                  height: 1,
                  background: theme.statusBarText,
                  padding: 0
                }, undefined, false, undefined, this)
              ]
            }, undefined, true, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 22,
              minWidth: 22,
              height: 22,
              padding: 0,
              alignItems: "center",
              justifyContent: "center",
              onClick: onZoomIn,
              children: /* @__PURE__ */ jsxDEV(Icon, {
                name: "plus",
                size: 10,
                color: theme.statusBarText,
                strokeWidth: 1.8
              }, undefined, false, undefined, this)
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(Panel, {
              direction: "row",
              width: 42,
              minWidth: 42,
              height: 22,
              padding: 0,
              alignItems: "center",
              justifyContent: "center",
              onClick: onZoomReset,
              children: /* @__PURE__ */ jsxDEV(Label, {
                text: `${zoomPercent}%`,
                fontSize: 10,
                color: theme.statusBarText,
                horizontalAlign: "center",
                verticalAlign: "center"
              }, undefined, false, undefined, this)
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }

  // react/demos/office_2016_demo/index.tsx
  var THEME_ORDER = ["colorful", "white", "darkGray"];
  function Office2016DemoApp() {
    const [themeId, setThemeId] = useState("colorful");
    const [documentTitle, setDocumentTitle] = useState("Document1");
    const [paragraphs, setParagraphs] = useState(INITIAL_PARAGRAPHS);
    const [past, setPast] = useState([]);
    const [future, setFuture] = useState([]);
    const [selectedId, setSelectedId] = useState("p3");
    const [dirty, setDirty] = useState(false);
    const [activeTab, setActiveTab] = useState("home");
    const [ribbonCollapsed, setRibbonCollapsed] = useState(false);
    const [backstageOpen, setBackstageOpen] = useState(false);
    const [backstageSection, setBackstageSection] = useState("info");
    const [clipboard, setClipboard] = useState(null);
    const [showRuler, setShowRuler] = useState(true);
    const [showNavPane, setShowNavPane] = useState(false);
    const [showParagraphMarks, setShowParagraphMarks] = useState(false);
    const [marginPreset, setMarginPreset] = useState("normal");
    const [viewMode, setViewMode] = useState("print");
    const [zoomPercent, setZoomPercent] = useState(100);
    const [highlightKeyword, setHighlightKeyword] = useState("");
    const [statusMessage, setStatusMessage] = useState("Ready");
    const theme = OFFICE_THEMES[themeId];
    const selectedParagraph = useMemo(() => {
      return paragraphs.find((p) => p.id === selectedId) || paragraphs[0];
    }, [paragraphs, selectedId]);
    const wordCount = useMemo(() => {
      return paragraphs.reduce((acc, p) => {
        const words = p.text.trim().split(/\s+/).filter(Boolean);
        return acc + words.length;
      }, 0);
    }, [paragraphs]);
    const selectedStyleLabel = useMemo(() => {
      const preset = QUICK_STYLES.find((s) => s.id === selectedParagraph.styleId);
      return preset ? preset.label : "Normal";
    }, [selectedParagraph]);
    const commitParagraphs = (next, msg) => {
      setPast((prev) => [...prev.slice(-19), paragraphs]);
      setFuture([]);
      setParagraphs(next);
      setDirty(true);
      if (msg)
        setStatusMessage(msg);
    };
    const updateSelected = (updater, msg) => {
      const next = paragraphs.map((p) => p.id === selectedParagraph.id ? updater(p) : p);
      commitParagraphs(next, msg);
    };
    const handleUndo = () => {
      if (past.length === 0)
        return;
      const prev = past[past.length - 1];
      setPast(past.slice(0, -1));
      setFuture((f) => [paragraphs, ...f]);
      setParagraphs(prev);
      setStatusMessage("Undid last action");
    };
    const handleRedo = () => {
      if (future.length === 0)
        return;
      const next = future[0];
      setFuture(future.slice(1));
      setPast((p) => [...p, paragraphs]);
      setParagraphs(next);
      setStatusMessage("Redid action");
    };
    const handleCycleTheme = () => {
      const idx = THEME_ORDER.indexOf(themeId);
      const nextId = THEME_ORDER[(idx + 1) % THEME_ORDER.length];
      setThemeId(nextId);
      setStatusMessage(`Office Theme: ${OFFICE_THEMES[nextId].label}`);
    };
    const handleSave = () => {
      setDirty(false);
      setStatusMessage(`Saved ${documentTitle}.docx`);
    };
    const handleApplyQuickStyle = (styleId) => {
      const preset = QUICK_STYLES.find((s) => s.id === styleId);
      if (!preset)
        return;
      updateSelected((p) => ({
        ...p,
        styleId: preset.id,
        fontSize: preset.fontSize,
        bold: preset.bold,
        italic: preset.italic,
        underline: false,
        strikethrough: false,
        color: preset.color,
        lineSpacing: preset.lineSpacing
      }), `Applied style: ${preset.label}`);
    };
    const handleStepFontSize = (delta) => {
      const nextSize = Math.max(9, Math.min(32, selectedParagraph.fontSize + delta * 2));
      updateSelected((p) => ({ ...p, fontSize: nextSize }), `Font size: ${nextSize}pt`);
    };
    const handleNewFromTemplate = (templateId) => {
      if (templateId === "blank") {
        setDocumentTitle("Document2");
        setParagraphs([
          {
            id: "b1",
            text: "Untitled Document",
            styleId: "title",
            fontFamily: "Calibri",
            fontSize: 22,
            bold: false,
            italic: false,
            underline: false,
            color: "#1F3864",
            align: "left",
            bulleted: false,
            lineSpacing: 1
          },
          {
            id: "b2",
            text: "Start writing your content here. Use the Home ribbon to change fonts, colors, alignment, or Quick Styles.",
            styleId: "normal",
            fontFamily: "Calibri",
            fontSize: 12,
            bold: false,
            italic: false,
            underline: false,
            color: "#262626",
            align: "left",
            bulleted: false,
            lineSpacing: 1.15
          }
        ]);
        setSelectedId("b2");
      } else if (templateId === "memo") {
        setDocumentTitle("TeamMemo");
        setParagraphs([
          {
            id: "m1",
            text: "Executive Team Memo",
            styleId: "title",
            fontFamily: "Calibri",
            fontSize: 22,
            bold: false,
            italic: false,
            underline: false,
            color: "#217346",
            align: "left",
            bulleted: false,
            lineSpacing: 1
          },
          {
            id: "m2",
            text: "To: Engineering & Design Leads | Date: Dec 2026",
            styleId: "heading2",
            fontFamily: "Calibri",
            fontSize: 14,
            bold: false,
            italic: false,
            underline: false,
            color: "#2F5496",
            align: "left",
            bulleted: false,
            lineSpacing: 1.15
          },
          {
            id: "m3",
            text: "All Q4 desktop UI milestones are on track using the native Skia + React JSX pipeline.",
            styleId: "normal",
            fontFamily: "Calibri",
            fontSize: 12,
            bold: false,
            italic: false,
            underline: false,
            color: "#262626",
            align: "left",
            bulleted: false,
            lineSpacing: 1.15
          }
        ]);
        setSelectedId("m3");
      } else {
        setDocumentTitle("Document1");
        setParagraphs(INITIAL_PARAGRAPHS);
        setSelectedId("p3");
      }
      setPast([]);
      setFuture([]);
      setDirty(false);
      setBackstageOpen(false);
      setStatusMessage(`Created from ${templateId} template`);
    };
    return /* @__PURE__ */ jsxDEV(Panel, {
      direction: "column",
      flexGrow: 1,
      flexBasis: 0,
      windowChrome: "custom",
      padding: 0,
      spacing: 0,
      alignItems: "stretch",
      background: theme.workspaceBg,
      children: [
        /* @__PURE__ */ jsxDEV(TitleBar, {
          theme,
          documentTitle,
          dirty,
          canUndo: past.length > 0,
          canRedo: future.length > 0,
          ribbonCollapsed,
          onSave: handleSave,
          onUndo: handleUndo,
          onRedo: handleRedo,
          onCycleTheme: handleCycleTheme,
          onToggleRibbon: () => setRibbonCollapsed((c) => !c)
        }, undefined, false, undefined, this),
        backstageOpen ? /* @__PURE__ */ jsxDEV(BackstageView, {
          theme,
          activeSection: backstageSection,
          documentTitle,
          wordCount,
          paragraphCount: paragraphs.length,
          dirty,
          onSelectSection: setBackstageSection,
          onSelectTheme: (tid) => {
            setThemeId(tid);
            setStatusMessage(`Office Theme: ${OFFICE_THEMES[tid].label}`);
          },
          onNewFromTemplate: handleNewFromTemplate,
          onSave: handleSave,
          onCloseBackstage: () => setBackstageOpen(false)
        }, undefined, false, undefined, this) : /* @__PURE__ */ jsxDEV(Panel, {
          direction: "column",
          flexGrow: 1,
          flexBasis: 0,
          padding: 0,
          spacing: 0,
          alignItems: "stretch",
          children: [
            /* @__PURE__ */ jsxDEV(RibbonBar, {
              theme,
              activeTab,
              collapsed: ribbonCollapsed,
              selectedParagraph,
              hasClipboard: clipboard !== null,
              showRuler,
              showNavPane,
              showParagraphMarks,
              marginPreset,
              highlightKeyword,
              onOpenFileBackstage: () => {
                setBackstageSection("info");
                setBackstageOpen(true);
              },
              onSelectTab: (tab) => {
                setActiveTab(tab);
                setRibbonCollapsed(false);
              },
              onCopyParagraph: () => {
                setClipboard({ ...selectedParagraph });
                setStatusMessage("Copied paragraph to clipboard");
              },
              onCutParagraph: () => {
                if (paragraphs.length <= 1) {
                  setStatusMessage("Cannot cut the only paragraph");
                  return;
                }
                setClipboard({ ...selectedParagraph });
                const remaining = paragraphs.filter((p) => p.id !== selectedParagraph.id);
                setSelectedId(remaining[0].id);
                commitParagraphs(remaining, "Cut paragraph to clipboard");
              },
              onPasteParagraph: () => {
                if (!clipboard) {
                  setStatusMessage("Clipboard empty (Copy a paragraph first)");
                  return;
                }
                const newId = `p_${Date.now()}`;
                const copy = { ...clipboard, id: newId };
                const idx = paragraphs.findIndex((p) => p.id === selectedParagraph.id);
                const next = [
                  ...paragraphs.slice(0, idx + 1),
                  copy,
                  ...paragraphs.slice(idx + 1)
                ];
                setSelectedId(newId);
                commitParagraphs(next, "Pasted paragraph");
              },
              onFormatPainterReset: () => handleApplyQuickStyle("normal"),
              onCycleFontFamily: () => {
                const idx = FONT_FAMILIES.indexOf(selectedParagraph.fontFamily);
                const nextFont = FONT_FAMILIES[(idx + 1) % FONT_FAMILIES.length];
                updateSelected((p) => ({ ...p, fontFamily: nextFont }), `Font: ${nextFont}`);
              },
              onCycleFontSize: () => {
                const idx = FONT_SIZES.indexOf(selectedParagraph.fontSize);
                const nextSize = FONT_SIZES[(idx + 1) % FONT_SIZES.length];
                updateSelected((p) => ({ ...p, fontSize: nextSize }), `Font size: ${nextSize}pt`);
              },
              onStepFontSize: handleStepFontSize,
              onToggleBold: () => updateSelected((p) => ({ ...p, bold: !p.bold }), "Toggled Bold"),
              onToggleItalic: () => updateSelected((p) => ({ ...p, italic: !p.italic }), "Toggled Italic"),
              onToggleUnderline: () => updateSelected((p) => ({ ...p, underline: !p.underline }), "Toggled Underline"),
              onToggleStrikethrough: () => updateSelected((p) => ({ ...p, strikethrough: !p.strikethrough }), "Toggled Strikethrough"),
              onCycleFontColor: () => {
                const idx = FONT_COLORS.findIndex((c) => c.value === selectedParagraph.color);
                const nextColor = FONT_COLORS[(idx + 1) % FONT_COLORS.length];
                updateSelected((p) => ({ ...p, color: nextColor.value }), `Font color: ${nextColor.label}`);
              },
              onToggleTextHighlight: () => updateSelected((p) => ({ ...p, highlight: !p.highlight }), "Toggled Text Highlight"),
              onSetAlign: (align) => updateSelected((p) => ({ ...p, align }), `Aligned ${align}`),
              onToggleBullet: () => updateSelected((p) => ({ ...p, bulleted: !p.bulleted, numbered: false }), "Toggled Bullets"),
              onToggleNumbered: () => updateSelected((p) => ({ ...p, numbered: !p.numbered, bulleted: false }), "Toggled Numbering"),
              onCycleLineSpacing: () => {
                const nextSpacing = selectedParagraph.lineSpacing === 1 ? 1.15 : selectedParagraph.lineSpacing === 1.15 ? 1.5 : 1;
                updateSelected((p) => ({ ...p, lineSpacing: nextSpacing }), `Line spacing: ${nextSpacing}x`);
              },
              onToggleParagraphMarks: () => {
                setShowParagraphMarks((m) => !m);
                setStatusMessage(showParagraphMarks ? "Hid formatting marks" : "Showing ¶ formatting marks");
              },
              onApplyQuickStyle: handleApplyQuickStyle,
              onToggleFindPane: () => {
                const nextOpen = !showNavPane;
                setShowNavPane(nextOpen);
                if (nextOpen && !highlightKeyword) {
                  setHighlightKeyword("Office");
                } else if (!nextOpen) {
                  setHighlightKeyword("");
                }
                setStatusMessage(nextOpen ? "Opened Navigation Pane" : "Closed Navigation Pane");
              },
              onReplaceAction: () => {
                const updated = paragraphs.map((p) => ({
                  ...p,
                  text: p.text.replace(/Office 2016/g, "Office 2016 Word")
                }));
                commitParagraphs(updated, "Replaced 'Office 2016' occurrences");
              },
              onSelectFirstAction: () => {
                setSelectedId(paragraphs[0].id);
                setStatusMessage("Selected document title paragraph");
              },
              onInsertCallout: () => {
                const newId = `c_${Date.now()}`;
                const callout = {
                  id: newId,
                  text: "Note: Inserted callout block styled with Office 2016 accent border.",
                  styleId: "normal",
                  fontFamily: "Calibri",
                  fontSize: 12,
                  bold: false,
                  italic: true,
                  underline: false,
                  color: "#2F5496",
                  align: "left",
                  bulleted: false,
                  lineSpacing: 1.15,
                  kind: "callout"
                };
                setSelectedId(newId);
                commitParagraphs([...paragraphs, callout], "Inserted Callout block");
              },
              onInsertTableBlock: () => {
                const newId = `t_${Date.now()}`;
                const tbl = {
                  id: newId,
                  text: "Inserted Summary Table",
                  styleId: "normal",
                  fontFamily: "Calibri",
                  fontSize: 11,
                  bold: false,
                  italic: false,
                  underline: false,
                  color: "#262626",
                  align: "left",
                  bulleted: false,
                  lineSpacing: 1.15,
                  kind: "table",
                  tableRows: [
                    ["Item", "Owner", "Timeline"],
                    ["Office 2016 UI Review", "Design Lead", "Q4 2026"],
                    ["Release Package", "Build Team", "Ready"]
                  ]
                };
                setSelectedId(newId);
                commitParagraphs([...paragraphs, tbl], "Inserted Banded Table");
              },
              onCycleTheme: handleCycleTheme,
              onSetMargins: (preset) => {
                setMarginPreset(preset);
                setStatusMessage(`Page margins: ${preset}`);
              },
              onToggleRuler: () => setShowRuler((r) => !r),
              onToggleNavPane: () => setShowNavPane((n) => !n),
              onZoomReset: () => {
                setZoomPercent(100);
                setStatusMessage("Zoom reset to 100%");
              },
              onStatusHint: (msg) => setStatusMessage(msg)
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(DocumentWorkspace, {
              theme,
              paragraphs,
              selectedId: selectedParagraph.id,
              showRuler,
              showNavPane,
              showParagraphMarks,
              marginPreset,
              viewMode,
              zoomPercent,
              highlightKeyword,
              onSelectParagraph: setSelectedId,
              onUpdateParagraphText: (id, text) => {
                const next = paragraphs.map((p) => p.id === id ? { ...p, text } : p);
                setParagraphs(next);
                setDirty(true);
              },
              onChangeHighlightKeyword: setHighlightKeyword,
              onCloseNavPane: () => setShowNavPane(false)
            }, undefined, false, undefined, this),
            /* @__PURE__ */ jsxDEV(StatusBar, {
              theme,
              wordCount,
              selectedStyleLabel,
              statusMessage,
              viewMode,
              zoomPercent,
              onSetViewMode: (mode) => {
                setViewMode(mode);
                setStatusMessage(`View mode: ${mode}`);
              },
              onZoomOut: () => setZoomPercent((z) => Math.max(70, z - 10)),
              onZoomIn: () => setZoomPercent((z) => Math.min(140, z + 10)),
              onZoomReset: () => setZoomPercent(100)
            }, undefined, false, undefined, this)
          ]
        }, undefined, true, undefined, this)
      ]
    }, undefined, true, undefined, this);
  }
  setWindowTitle("Document1 - Word (Office 2016)");
  render(/* @__PURE__ */ jsxDEV(Office2016DemoApp, {}, undefined, false, undefined, this));
})();
