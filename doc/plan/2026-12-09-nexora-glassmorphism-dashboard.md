# Nexora Glassmorphism Frameless Dashboard & Skia Backdrop Blur (`2026-12-09`)

## 1. 目标与背景
- 在 `ai-win-ui` 中实现高保真玻璃感（Glassmorphism）无边框桌面业务仪表盘 **Nexora**（`react/demos/nexora_glass_dashboard/`），覆盖主仪表盘视图与订单详情视图（`OrderDetailView`）。
- 支持双玻璃模式一键切换：
  - **流光毛玻璃 (`fluid`)**：默认模式，使用 `windowChrome="layered"` 悬浮 18dp 圆角卡片、`images/nexora_glass_bg.png` 流体背景与 Skia 实时 `backdropBlur`。
  - **桌面透视 (`acrylic`)**：切换为 `windowChrome="custom"` + `windowBackdrop="acrylic"`（`SetWindowCompositionAttribute` `ACCENT_ENABLE_ACRYLICBLURBEHIND` + `DwmExtendFrameIntoClientArea(-1)`）。

## 2. 引擎与运行时扩展
- **实时背景模糊 & 位图背景 (`src/renderer.h`, `src/renderer_skia.cpp`, `src/box_decoration.h/.cpp`, `src/ui_panels.h`)**
  - 新增 `IRenderer::FillBackdropBlur(const Rect&, const CornerRadius&, float)`，Skia 端采用 **1/4 尺度降采样 + 脏矩形裁剪 + 零拷贝 `SkPixmap` 子集包装 + 复用离屏缓存表面 (`m_backdropScratch` / `m_backdropBlurred`)**，避免全分辨率 `SaveLayerRec` 卷积与重复快照分配。
  - `SkiaRenderer::CreateBitmapFromBytes` 预光栅化解码 PNG/JPEG 资源，并将 `m_bitmapSampling` 设为 `{SkFilterMode::kLinear, SkMipmapMode::kNone}`，避免全屏背景图重绘时的软件 Mipmap 采样开销。
  - `UiHost` 与 `SkiaRenderer::BeginFrame` 为非 `Acrylic` 的 `PresentMode::Layered` 窗口启用 Skia 脏矩形局部重绘（`SkBlendMode::kSrc` 局部清零），大幅降低 `mousemove` / 悬停 / F12 面板刷新的渲染耗时。
- **窗口与图表能力 (`src/window_chrome.h/.cpp`, `src/ui_element.h`, `src/ui_host.cpp`, `src/ui_chart.h`, `src/ui_icons.h`)**
  - 新增 `WindowBackdropRequest` 与 `WindowChrome::ApplyBackdrop(HWND)`。
  - `Chart` 新增五轴雷达图（`Radar`）与浅色玻璃态自适应 Tooltip；`SparklineChart` 新增 `smooth`、`areaFill`、`showBaseline`。
  - `ui_icons.h` 补充 `bar-chart`、`shopping-bag`、`megaphone`、`layers`、`trending-down`、`sparkles`、`arrow-left`、`map-pin`、`truck`、`printer`、`rotate-ccw`、`edit`。
- **React 协议与运行时 (`src/react/`, `react/runtime/`)**
  - 暴露第 22 个原生控件 `<Chart>` 与第 23 个原生控件 `<SparklineChart>`，以及 `windowBackdrop`、`backdropBlur`、`backgroundImage`、`chartDataJson` 等属性。

## 3. 应用页面与脚本
- **Nexora 主仪表盘 (`react/demos/nexora_glass_dashboard/`)**：可拖拽无边框顶栏（搜索、模式切换、通知、Alex Chen 个人胶囊、Win32 控制按钮）、4 张带平滑渐变面积图 KPI 卡片、`营收趋势` 双面积平滑曲线、`用户来源占比` 环形图与 5 项图例、`项目进度` 4 条渐变进度条、`最近订单` 6 列筛选表、`数据对比` 分组柱状图 + 五轴雷达图。
- **订单详情视图 (`components/OrderDetailView.tsx`, `components/GlassHeader.tsx`)**：面包屑 `← 返回` 导航、4 步订单进度条、含实时图表缩略图的 `商品清单` 与费用汇总、以及右侧 `收货地址` / `物流跟踪` / `支付信息` / 底部操作按钮。
- **脚本与单元测试 (`scripts/run_nexora_react.ps1`, `scripts/package_react_app.ps1`, `samples/react_unit_test/main.cpp`)**：新增一键运行脚本、`-App nexora` 打包支持与 `TestNexoraGlassBundleAndCharts`。

## 4. 验证记录
- `.\build.ps1 -Configuration Debug` & `.\build.ps1 -Configuration Release`：编译通过。
- `.\build\Debug\react_unit_test.exe` & `.\build\Release\react_unit_test.exe`：**7/7 PASS**。
- `.\build\Release\skia_unit_test.exe`：**4/4 PASS**。
- `.\scripts\run_ci_local.ps1 -SkipBuild`：**7/7 PASS**（耗时 `60.9s`，`CI PASSED`）。

