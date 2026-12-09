#include "react_bridge_iface.h"
#include "react_host_bridge.h"
#include "react_js_runtime.h"
#include "react_node_registry.h"
#include "react_protocol.h"
#include "layout_engine.h"
#include "ui.h"
#include "zip_resource_provider.h"

#include <cassert>
#include <cstdio>
#include <filesystem>
#include <fstream>
#include <memory>
#include <sstream>
#include <string>
#include <vector>

namespace {

class FakeSurface final : public ai_win_ui::IReactHostSurface {
public:
    FakeSurface() {
        m_context.dpi = 96;
        m_context.dpiScale = 1.0f;
        m_context.viewportWidth = 1000.0f;
        m_context.viewportHeight = 700.0f;
        m_layoutEngine = CreateDefaultLayoutEngine();
        m_context.layoutEngine = m_layoutEngine.get();
    }

    HWND GetHwnd() const override { return nullptr; }
    UIContext& Context() override { return m_context; }
    Theme* GetTheme() const override { return nullptr; }
    StyleCatalog* GetStyleCatalog() const override { return nullptr; }
    IResourceProvider* GetResourceProvider() const override { return resourceProvider; }
    IResourceProvider* resourceProvider = nullptr;

    void SetRootElement(std::unique_ptr<UIElement> root) override {
        m_root = std::move(root);
        if (m_root) {
            m_root->SetContext(&m_context);
        }
    }
    UIElement* RootElement() const override { return m_root.get(); }

    void NotifySubtreeRemoving(UIElement* subtree) override {
        ++notifyRemovingCount;
        lastRemovedSubtree = subtree;
    }

    void BeginBatchUpdate() override { ++batchDepth; }
    void EndBatchUpdate(bool requestLayout) override {
        if (batchDepth > 0) --batchDepth;
        if (requestLayout) {
            ++layoutCount;
            if (m_root) {
                m_root->Measure(1000.0f, 700.0f);
                m_root->Arrange(Rect::Make(0.0f, 0.0f, 1000.0f, 700.0f));
            }
        } else {
            ++paintOnlyCount;
        }
    }

    void SetWindowTitle(const std::wstring& title) override { lastTitle = title; }
    void RequestOpenDemo(const std::wstring&, const std::wstring&, const std::wstring&) override {}
    void NotifyFirstReactCommitReady() override { ++firstCommitReadyCount; }

    std::unique_ptr<UIElement> m_root;
    std::unique_ptr<ILayoutEngine> m_layoutEngine;
    UIContext m_context{};
    int batchDepth = 0;
    int layoutCount = 0;
    int paintOnlyCount = 0;
    int notifyRemovingCount = 0;
    int firstCommitReadyCount = 0;
    UIElement* lastRemovedSubtree = nullptr;
    std::wstring lastTitle;
};

std::string LoadBundleFile(const char* relPath) {
    const std::filesystem::path candidates[] = {
        std::filesystem::path(relPath),
        std::filesystem::path("..") / relPath,
        std::filesystem::path("../..") / relPath,
    };
    for (const auto& p : candidates) {
        if (std::filesystem::exists(p)) {
            std::ifstream ifs(p, std::ios::binary);
            std::ostringstream oss;
            oss << ifs.rdbuf();
            return oss.str();
        }
    }
    return {};
}

std::string LoadShowcaseBundle() {
    return LoadBundleFile("resource/react/react_demo.bundle.js");
}

bool TestEventSeqSuppressionAndRegistry() {
    using namespace ai_win_ui::react;
    auto check = [](bool cond, const char* msg) -> bool {
        if (!cond) std::printf("[FAIL] %s\n", msg);
        return cond;
    };
    FakeSurface surface;
    std::vector<UiEvent> capturedEvents;
    ReactNodeRegistry reg(surface, [&](UiEvent&& ev) { capturedEvents.push_back(std::move(ev)); });

    // Build root Panel (id=1), TextInput (id=2), fixed-size Label (id=3), TreeView (id=4) + TreeItem (id=5)
    {
        MutationBatch b;
        b.needsLayout = false;
        b.ops.push_back({MutationOpType::CreateNode, 1, 0, 0, 0, 0, static_cast<uint16_t>(NodeTypeId::Panel)});
        b.ops.push_back({MutationOpType::CreateNode, 2, 0, 0, 0, 0, static_cast<uint16_t>(NodeTypeId::TextInput)});
        MutationOp setTiText;
        setTiText.type = MutationOpType::SetPropStr;
        setTiText.nodeId = 2;
        setTiText.propId = static_cast<uint16_t>(PropId::Text);
        setTiText.strVal = "init";
        b.ops.push_back(std::move(setTiText));

        MutationOp setEv;
        setEv.type = MutationOpType::SetEventMask;
        setEv.nodeId = 2;
        setEv.uintArg = EventMask::TextChanged;
        b.ops.push_back(setEv);

        b.ops.push_back({MutationOpType::CreateNode, 3, 0, 0, 0, 0, static_cast<uint16_t>(NodeTypeId::Label)});
        MutationOp wOp{MutationOpType::SetPropNum, 3, 0, 0, 0, 0, 0, static_cast<uint16_t>(PropId::Width)};
        wOp.numVal = 120.0;
        b.ops.push_back(wOp);
        MutationOp hOp{MutationOpType::SetPropNum, 3, 0, 0, 0, 0, 0, static_cast<uint16_t>(PropId::Height)};
        hOp.numVal = 24.0;
        b.ops.push_back(hOp);

        b.ops.push_back({MutationOpType::CreateNode, 4, 0, 0, 0, 0, static_cast<uint16_t>(NodeTypeId::TreeView)});
        b.ops.push_back({MutationOpType::CreateNode, 5, 0, 0, 0, 0, static_cast<uint16_t>(NodeTypeId::TreeItem)});
        MutationOp hdrOp;
        hdrOp.type = MutationOpType::SetPropStr;
        hdrOp.nodeId = 5;
        hdrOp.propId = static_cast<uint16_t>(PropId::Header);
        hdrOp.strVal = "NodeA";
        b.ops.push_back(std::move(hdrOp));

        b.ops.push_back({MutationOpType::AppendChild, 5, 4});
        b.ops.push_back({MutationOpType::AppendChild, 2, 1});
        b.ops.push_back({MutationOpType::AppendChild, 3, 1});
        b.ops.push_back({MutationOpType::AppendChild, 4, 1});
        b.ops.push_back({MutationOpType::SetRoot, 1});
        reg.ApplyBatch(std::move(b));
    }

    auto* rootPanel = dynamic_cast<Panel*>(surface.RootElement());
    if (!check(rootPanel != nullptr, "rootPanel != nullptr")) return false;
    // Pitfall check: React Panel defaults padding to 0
    if (!check(rootPanel->padding.left == 0.0f && rootPanel->padding.top == 0.0f, "panel padding == 0")) return false;
    if (!check(surface.firstCommitReadyCount == 1, "firstCommitReadyCount == 1")) return false;

    auto* ti = dynamic_cast<TextInput*>(reg.FindNode(2));
    if (!check(ti != nullptr && ti->Text() == L"init", "ti->Text() == init")) return false;

    // Simulate 3 fast optimistic keystrokes on UI thread
    ti->OnChar(L'X');
    ti->OnChar(L'Y');
    ti->OnChar(L'Z');
    if (!check(capturedEvents.size() == 3, "capturedEvents.size() == 3")) return false;
    if (!check(reg.CurrentEventSeq(2) == 3, "CurrentEventSeq(2) == 3")) return false;

    // Visual-only update on fixed-size Label must NOT trigger Yoga layout
    const int layoutBefore = surface.layoutCount;
    const int paintBefore = surface.paintOnlyCount;
    {
        MutationBatch visBatch;
        visBatch.needsLayout = false;
        MutationOp t;
        t.type = MutationOpType::SetPropStr;
        t.nodeId = 3;
        t.propId = static_cast<uint16_t>(PropId::Text);
        t.strVal = "Ticks: 99";
        visBatch.ops.push_back(std::move(t));
        reg.ApplyBatch(std::move(visBatch));
    }
    if (!check(surface.layoutCount == layoutBefore, "layoutCount unchanged on fixed label")) return false;
    if (!check(surface.paintOnlyCount == paintBefore + 1, "paintOnlyCount incremented")) return false;

    // Stale JS echo (ackSeq = 1 < currentEventSeq = 3) MUST be discarded!
    {
        MutationBatch stale;
        MutationOp op;
        op.type = MutationOpType::SetPropStr;
        op.nodeId = 2;
        op.propId = static_cast<uint16_t>(PropId::Text);
        op.strVal = "initX";
        op.ackSeq = 1;
        stale.ops.push_back(std::move(op));
        reg.ApplyBatch(std::move(stale));
    }
    if (!check(ti->Text() == L"initXYZ", "stale echo rejected")) return false;

    // Valid JS programmatic reset (ackSeq = 3 >= currentEventSeq = 3) MUST apply!
    {
        MutationBatch valid;
        MutationOp op;
        op.type = MutationOpType::SetPropStr;
        op.nodeId = 2;
        op.propId = static_cast<uint16_t>(PropId::Text);
        op.strVal = "";
        op.ackSeq = 3;
        valid.ops.push_back(std::move(op));
        reg.ApplyBatch(std::move(valid));
    }
    if (!check(ti->Text().empty(), "valid reset applied")) return false;

    // Verify InsertBefore reorders existing native siblings in-place
    {
        MutationBatch addSibs;
        addSibs.ops.push_back({MutationOpType::CreateNode, 6, 0, 0, 0, 0, static_cast<uint16_t>(NodeTypeId::Label)});
        addSibs.ops.push_back({MutationOpType::CreateNode, 7, 0, 0, 0, 0, static_cast<uint16_t>(NodeTypeId::Label)});
        addSibs.ops.push_back({MutationOpType::AppendChild, 6, 1});
        addSibs.ops.push_back({MutationOpType::AppendChild, 7, 1});
        reg.ApplyBatch(std::move(addSibs));

        UIElement* n6 = reg.FindNode(6);
        UIElement* n7 = reg.FindNode(7);
        const auto& kidsBefore = rootPanel->Children();
        if (!check(kidsBefore.size() >= 2 &&
                   kidsBefore[kidsBefore.size() - 2].get() == n6 &&
                   kidsBefore[kidsBefore.size() - 1].get() == n7,
                   "append order [n6, n7]")) {
            return false;
        }

        MutationBatch reorder;
        reorder.ops.push_back({MutationOpType::InsertBefore, 7, 1, 6});
        reg.ApplyBatch(std::move(reorder));

        const auto& kidsAfter = rootPanel->Children();
        if (!check(kidsAfter.size() >= 2 &&
                   kidsAfter[kidsAfter.size() - 2].get() == n7 &&
                   kidsAfter[kidsAfter.size() - 1].get() == n6,
                   "InsertBefore reordered [n7, n6]")) {
            return false;
        }
    }

    // Destroy subtree notifies surface before erasing node
    const int remBefore = surface.notifyRemovingCount;
    {
        MutationBatch del;
        del.ops.push_back({MutationOpType::DestroyNode, 5});
        reg.ApplyBatch(std::move(del));
    }
    if (!check(surface.notifyRemovingCount > remBefore, "notifyRemovingCount incremented")) return false;
    if (!check(reg.FindNode(5) == nullptr, "FindNode(5) == nullptr")) return false;

    std::printf("[PASS] TestEventSeqSuppressionAndRegistry\n");
    return true;
}

bool TestShowcaseBundleExecutionAndDiff() {
    using namespace ai_win_ui::react;
    auto check = [](bool cond, const char* msg) -> bool {
        if (!cond) std::printf("[FAIL] %s\n", msg);
        return cond;
    };
    const std::string bundle = LoadShowcaseBundle();
    if (bundle.empty()) {
        std::printf("[FAIL] Missing resource/react/react_demo.bundle.js\n");
        return false;
    }

    FakeSurface surface;
    std::vector<UiEvent> emitted;
    ReactNodeRegistry reg(surface, [&](UiEvent&& ev) { emitted.push_back(std::move(ev)); });
    ReactJsRuntime js([&](MutationBatch&& batch) {
        reg.ApplyBatch(std::move(batch));
    });

    if (!check(js.InitSynchronouslyForTest(), "InitSynchronouslyForTest")) return false;
    if (!check(js.EvalSynchronouslyForTest(bundle, "react_demo.bundle.js"), "EvalSynchronouslyForTest")) return false;

    if (!check(surface.RootElement() != nullptr, "surface.RootElement() != nullptr")) return false;
    if (reg.NodeCount() < 20) {
        std::printf("[FAIL] Expected >=20 mounted native nodes, got %zu\n", reg.NodeCount());
        return false;
    }
    if (!check(surface.layoutCount >= 1, "surface.layoutCount >= 1")) return false;
    if (surface.lastTitle.find(L"React JSX Showcase") == std::wstring::npos) {
        std::printf("[FAIL] Expected window title updated via useEffect\n");
        return false;
    }

    // Exercise TextInput event round-trip
    UIElement* tiEl = surface.RootElement()->FindElementByName("optTextInput");
    auto* ti = dynamic_cast<TextInput*>(tiEl);
    if (!ti) {
        std::printf("[FAIL] Could not find named TextInput optTextInput\n");
        return false;
    }
    const size_t lenBefore = ti->Text().size();
    ti->OnChar(L'!');
    if (!check(!emitted.empty(), "TextChanged event emitted")) return false;
    if (!check(ti->Text().size() == lenBefore + 1, "Optimistic input applied")) return false;

    const int layoutsBeforeEvent = surface.layoutCount;
    const int paintsBeforeEvent = surface.paintOnlyCount;
    js.DispatchEventSynchronouslyForTest(emitted.back());
    // Dispatching TextChanged updates fixed-width/height Chars label (visual-only!)
    if (!check(surface.paintOnlyCount > paintsBeforeEvent && surface.layoutCount == layoutsBeforeEvent,
               "Visual-only commit skipped Yoga layout")) {
        std::printf("  paintOnly %d->%d, layout %d->%d\n",
            paintsBeforeEvent, surface.paintOnlyCount, layoutsBeforeEvent, surface.layoutCount);
        return false;
    }

    // Exercise keyed list reconciliation via Only Open filter + Reverse + Add Item clicks
    Checkbox* onlyOpenCb = nullptr;
    Button* reverseBtn = nullptr;
    Button* addBtn = nullptr;
    Panel* taskListPanel = nullptr;
    {
        auto findKeyedCard = [&](auto& self, UIElement* node) -> void {
            if (taskListPanel || !node) return;
            const auto& ch = node->Children();
            if (ch.size() >= 2) {
                auto* hdrRow = dynamic_cast<Panel*>(ch[0].get());
                auto* listPanel = dynamic_cast<Panel*>(ch[1].get());
                if (hdrRow && listPanel && hdrRow->Children().size() >= 2) {
                    auto* actionsPanel = dynamic_cast<Panel*>(hdrRow->Children()[1].get());
                    if (actionsPanel && actionsPanel->Children().size() == 3 &&
                        dynamic_cast<Checkbox*>(actionsPanel->Children()[0].get()) &&
                        dynamic_cast<Button*>(actionsPanel->Children()[1].get()) &&
                        dynamic_cast<Button*>(actionsPanel->Children()[2].get())) {
                        onlyOpenCb = static_cast<Checkbox*>(actionsPanel->Children()[0].get());
                        reverseBtn = static_cast<Button*>(actionsPanel->Children()[1].get());
                        addBtn = static_cast<Button*>(actionsPanel->Children()[2].get());
                        taskListPanel = listPanel;
                        return;
                    }
                }
            }
            for (const auto& c : ch) {
                self(self, c.get());
            }
        };
        findKeyedCard(findKeyedCard, surface.RootElement());
    }
    if (!check(onlyOpenCb && reverseBtn && addBtn && taskListPanel, "Located keyed task card controls")) {
        return false;
    }
    if (!check(taskListPanel->Children().size() == 4, "Initial pageTasks size == 4")) {
        return false;
    }

    auto clickCenter = [&](UIElement* el) {
        const Rect b = el->Bounds();
        const float cx = (b.left + b.right) * 0.5f;
        const float cy = (b.top + b.bottom) * 0.5f;
        el->OnMouseDown(cx, cy);
        el->OnMouseUp(cx, cy);
    };

    // Toggle "Only Open" -> filters to open tasks [5, 7]
    const size_t evBeforeFilter = emitted.size();
    clickCenter(onlyOpenCb);
    if (!check(emitted.size() == evBeforeFilter + 1, "Only Open toggle emitted")) {
        return false;
    }
    js.DispatchEventSynchronouslyForTest(emitted.back());
    if (!check(taskListPanel->Children().size() == 2, "Filtered open pageTasks size == 2")) {
        return false;
    }

    // Reverse -> swaps existing native panels [5, 7] -> [7, 5] via InsertBefore
    UIElement* rowKey5 = taskListPanel->Children()[0].get();
    UIElement* rowKey7 = taskListPanel->Children()[1].get();
    const size_t evBeforeRev = emitted.size();
    clickCenter(reverseBtn);
    if (!check(emitted.size() == evBeforeRev + 1, "Reverse button click emitted")) {
        return false;
    }
    js.DispatchEventSynchronouslyForTest(emitted.back());
    if (!check(taskListPanel->Children().size() == 2, "Reversed pageTasks size == 2") ||
        !check(taskListPanel->Children()[0].get() == rowKey7 &&
               taskListPanel->Children()[1].get() == rowKey5,
               "Keyed reconciler reused & reordered row panels [7, 5]")) {
        return false;
    }

    // Add Item prepends open task key=8 -> [8, 7, 5]; existing row7/row5 shift to [1, 2]
    const size_t nodesBeforeAdd = reg.NodeCount();
    const size_t evBeforeAdd = emitted.size();
    clickCenter(addBtn);
    if (!check(emitted.size() == evBeforeAdd + 1, "Add Item button click emitted")) {
        return false;
    }
    js.DispatchEventSynchronouslyForTest(emitted.back());
    if (!check(taskListPanel->Children().size() == 3, "Post-add pageTasks size == 3") ||
        !check(taskListPanel->Children()[1].get() == rowKey7 &&
               taskListPanel->Children()[2].get() == rowKey5,
               "Add Item preserved keyed rows [7, 5] at indices 1, 2") ||
        !check(reg.NodeCount() > nodesBeforeAdd,
               "New keyed task row mounted in registry")) {
        return false;
    }

    // Exercise QuickJS timers cleanly and teardown with zero GC leaks
    js.StepTimersAndJobsSynchronouslyForTest(20);
    js.ShutdownSynchronouslyForTest();

    std::printf("[PASS] TestShowcaseBundleExecutionAndDiff (nodes=%zu)\n", reg.NodeCount());
    return true;
}

bool TestStockTerminalBundleAndFinancialChart() {
    using namespace ai_win_ui::react;
    auto check = [](bool cond, const char* msg) -> bool {
        if (!cond) std::printf("[FAIL] %s\n", msg);
        return cond;
    };

    const std::string bundle = LoadBundleFile("resource/react/stock_terminal.bundle.js");
    if (bundle.empty()) {
        std::printf("[FAIL] Missing resource/react/stock_terminal.bundle.js\n");
        return false;
    }

    FakeSurface surface;
    std::vector<UiEvent> emitted;
    ReactNodeRegistry reg(surface, [&](UiEvent&& ev) { emitted.push_back(std::move(ev)); });
    ReactJsRuntime js([&](MutationBatch&& batch) {
        reg.ApplyBatch(std::move(batch));
    });

    if (!check(js.InitSynchronouslyForTest(), "stock InitSynchronouslyForTest")) return false;
    if (!check(js.EvalSynchronouslyForTest(bundle, "stock_terminal.bundle.js"), "stock EvalSynchronouslyForTest")) {
        return false;
    }

    auto* fc = dynamic_cast<FinancialChart*>(surface.RootElement() ? surface.RootElement()->FindElementByName("stock_chart") : nullptr);
    if (!check(fc != nullptr, "stock_chart FinancialChart* located")) return false;
    if (!check(fc->GetChartMode() == FinancialChartMode::TimeSharing, "initial mode is TimeSharing")) return false;
    if (!check(fc->PointCount() >= 200, "initial PointCount >= 200")) return false;
    if (!check(surface.lastTitle.find(L"同花顺金融终端") != std::wstring::npos, "window title synced")) return false;

    // 500ms tick updates price, ticks and appends 1 point WITHOUT triggering Yoga relayout.
    const int layoutBeforeTick = surface.layoutCount;
    const size_t pointsBeforeTick = fc->PointCount();
    js.StepTimersAndJobsSynchronouslyForTest(550);
    if (!check(fc->PointCount() == pointsBeforeTick + 1, "500ms tick appended chart point")) {
        return false;
    }
    if (surface.layoutCount != layoutBeforeTick) {
        std::printf("[FAIL] 500ms tick triggered Yoga layout (%d -> %d)\n", layoutBeforeTick, surface.layoutCount);
        return false;
    }

    // Locate period bar -> 2nd child is Day K button ("日K")
    Button* dayKBtn = nullptr;
    auto findPeriodBar = [&](auto& self, UIElement* node) -> void {
        if (dayKBtn || !node) return;
        const auto& ch = node->Children();
        for (size_t i = 0; i + 1 < ch.size(); ++i) {
            if (ch[i + 1].get() == fc) {
                if (auto* periodBar = dynamic_cast<Panel*>(ch[i].get())) {
                    if (periodBar->Children().size() >= 2) {
                        dayKBtn = dynamic_cast<Button*>(periodBar->Children()[1].get());
                    }
                }
                return;
            }
        }
        for (const auto& c : ch) self(self, c.get());
    };
    findPeriodBar(findPeriodBar, surface.RootElement());
    if (!check(dayKBtn != nullptr, "located Day K button")) return false;

    const Rect b = dayKBtn->Bounds();
    const float cx = (b.left + b.right) * 0.5f;
    const float cy = (b.top + b.bottom) * 0.5f;
    const size_t evBeforeClick = emitted.size();
    dayKBtn->OnMouseDown(cx, cy);
    dayKBtn->OnMouseUp(cx, cy);
    if (!check(emitted.size() == evBeforeClick + 1, "Day K click emitted")) return false;
    js.DispatchEventSynchronouslyForTest(emitted.back());

    if (!check(fc->GetChartMode() == FinancialChartMode::Candlestick, "switched to Candlestick")) return false;
    if (!check(fc->CandleCount() == 90, "loaded 90 Day K candles")) return false;

    // Hotkey 'T' switches theme cleanly
    if (!check(!fc->modernTheme, "initial chart theme is classic")) return false;
    UiEvent keyT{};
    keyT.nodeId = 0;
    keyT.type = EventTypeId::KeyDown;
    keyT.intVal = 'T';
    keyT.boolVal = false;
    js.DispatchEventSynchronouslyForTest(keyT);
    if (!check(fc->modernTheme, "hotkey T toggled Modern theme")) return false;

    js.ShutdownSynchronouslyForTest();
    std::printf("[PASS] TestStockTerminalBundleAndFinancialChart (nodes=%zu, candles=%zu)\n",
                reg.NodeCount(), fc->CandleCount());
    return true;
}

bool TestStudentDashboardBundleExecution() {
    using namespace ai_win_ui::react;
    auto check = [](bool cond, const char* msg) -> bool {
        if (!cond) std::printf("[FAIL] %s\n", msg);
        return cond;
    };

    const std::string bundle = LoadBundleFile("resource/react/student_dashboard.bundle.js");
    if (bundle.empty()) {
        std::printf("[FAIL] Missing resource/react/student_dashboard.bundle.js\n");
        return false;
    }

    FakeSurface surface;
    std::vector<UiEvent> emitted;
    ReactNodeRegistry reg(surface, [&](UiEvent&& ev) { emitted.push_back(std::move(ev)); });
    ReactJsRuntime js([&](MutationBatch&& batch) {
        reg.ApplyBatch(std::move(batch));
    });

    if (!check(js.InitSynchronouslyForTest(), "student InitSynchronouslyForTest")) return false;
    if (!check(js.EvalSynchronouslyForTest(bundle, "student_dashboard.bundle.js"), "student EvalSynchronouslyForTest")) {
        return false;
    }

    if (!check(surface.RootElement() != nullptr, "surface has student root element")) return false;
    if (!check(surface.lastTitle == L"Dashboard for student - Light mode", "window title set correctly")) return false;
    if (!check(reg.NodeCount() > 50, "student dashboard mounted rich node tree (>50 nodes)")) return false;

    // Arrange at typical 1.25x logical viewport and check zero collapsed leaves
    surface.RootElement()->Measure(1024.0f, 650.0f);
    surface.RootElement()->Arrange(Rect::Make(0.0f, 0.0f, 1024.0f, 650.0f));

    CircularProgress* foundCp = nullptr;
    Image* foundImg = nullptr;
    Label* lessonsLabel = nullptr;
    int zeroBoxLeaves = 0;
    auto findWidgets = [&](auto&& self, UIElement* el) -> void {
        if (!el) return;
        if (auto* cp = dynamic_cast<CircularProgress*>(el)) {
            if (!foundCp) foundCp = cp;
            if (cp->Bounds().Width() <= 0.0f || cp->Bounds().Height() <= 0.0f) ++zeroBoxLeaves;
        }
        if (auto* img = dynamic_cast<Image*>(el)) {
            if (!foundImg) foundImg = img;
            if (img->Bounds().Width() <= 0.0f || img->Bounds().Height() <= 0.0f) ++zeroBoxLeaves;
        }
        if (auto* lbl = dynamic_cast<Label*>(el)) {
            if (!lbl->Text().empty() && (lbl->Bounds().Width() <= 0.0f || lbl->Bounds().Height() <= 0.0f)) {
                ++zeroBoxLeaves;
            }
            if (lbl->Text() == L"Lessons") lessonsLabel = lbl;
        }
        for (const auto& child : el->Children()) {
            self(self, child.get());
        }
    };
    findWidgets(findWidgets, surface.RootElement());

    if (!check(foundCp != nullptr, "found CircularProgress widget in student dashboard")) return false;
    if (!check(foundImg != nullptr, "found Image widget in student dashboard")) return false;
    if (!check(zeroBoxLeaves == 0, "student dashboard zero collapsed content nodes")) return false;
    if (!check(lessonsLabel != nullptr, "found Lessons sidebar label")) return false;

    // Simulate clicking inside the Lessons label (child of clickable sidebar Panel)
    const Rect lb = lessonsLabel->Bounds();
    const float lx = (lb.left + lb.right) * 0.5f;
    const float ly = (lb.top + lb.bottom) * 0.5f;
    const size_t evBefore = emitted.size();
    UIElement* captureTarget = surface.RootElement()->FindHitElementAt(lx, ly);
    surface.RootElement()->OnMouseDown(lx, ly);
    bool handledUp = captureTarget ? captureTarget->OnMouseUp(lx, ly) : false;
    if (!handledUp) {
        surface.RootElement()->OnMouseUp(lx, ly);
    }
    if (!check(emitted.size() == evBefore + 1, "sidebar Panel click emitted through child label")) return false;
    js.DispatchEventSynchronouslyForTest(emitted.back());
    if (!check(surface.lastTitle == L"Dashboard for student - lessons", "clicking Lessons updated title")) return false;

    js.StepTimersAndJobsSynchronouslyForTest(10);
    js.ShutdownSynchronouslyForTest();

    std::printf("[PASS] TestStudentDashboardBundleExecution (nodes=%zu)\n", reg.NodeCount());
    return true;
}

std::vector<uint8_t> BuildSingleEntryStoredZip(const std::string& entryName, const std::string& content) {
    auto write16 = [](std::vector<uint8_t>& buf, uint16_t v) {
        buf.push_back(static_cast<uint8_t>(v & 0xFF));
        buf.push_back(static_cast<uint8_t>((v >> 8) & 0xFF));
    };
    auto write32 = [](std::vector<uint8_t>& buf, uint32_t v) {
        buf.push_back(static_cast<uint8_t>(v & 0xFF));
        buf.push_back(static_cast<uint8_t>((v >> 8) & 0xFF));
        buf.push_back(static_cast<uint8_t>((v >> 16) & 0xFF));
        buf.push_back(static_cast<uint8_t>((v >> 24) & 0xFF));
    };
    uint32_t crc = 0xFFFFFFFFu;
    for (unsigned char ch : content) {
        crc ^= ch;
        for (int b = 0; b < 8; ++b) {
            crc = (crc & 1u) ? ((crc >> 1) ^ 0xEDB88320u) : (crc >> 1);
        }
    }
    crc ^= 0xFFFFFFFFu;

    const uint32_t sz = static_cast<uint32_t>(content.size());
    const uint16_t nameLen = static_cast<uint16_t>(entryName.size());
    std::vector<uint8_t> zip;

    // Local file header
    write32(zip, 0x04034b50u);
    write16(zip, 20);
    write16(zip, 0);
    write16(zip, 0);
    write16(zip, 0);
    write16(zip, 0);
    write32(zip, crc);
    write32(zip, sz);
    write32(zip, sz);
    write16(zip, nameLen);
    write16(zip, 0);
    zip.insert(zip.end(), entryName.begin(), entryName.end());
    zip.insert(zip.end(), content.begin(), content.end());

    const uint32_t cdOffset = static_cast<uint32_t>(zip.size());
    // Central directory header
    write32(zip, 0x02014b50u);
    write16(zip, 20);
    write16(zip, 20);
    write16(zip, 0);
    write16(zip, 0);
    write16(zip, 0);
    write16(zip, 0);
    write32(zip, crc);
    write32(zip, sz);
    write32(zip, sz);
    write16(zip, nameLen);
    write16(zip, 0);
    write16(zip, 0);
    write16(zip, 0);
    write16(zip, 0);
    write32(zip, 0);
    write32(zip, 0);
    zip.insert(zip.end(), entryName.begin(), entryName.end());

    const uint32_t cdSize = static_cast<uint32_t>(zip.size()) - cdOffset;
    // EOCD
    write32(zip, 0x06054b50u);
    write16(zip, 0);
    write16(zip, 0);
    write16(zip, 1);
    write16(zip, 1);
    write32(zip, cdSize);
    write32(zip, cdOffset);
    write16(zip, 0);
    return zip;
}

bool TestMemoryZipAndInlineReactBundle() {
    auto check = [](bool cond, const char* msg) -> bool {
        if (!cond) {
            std::printf("  [FAIL] %s\n", msg);
            return false;
        }
        return true;
    };
    const std::string fakeBundle = "var __zipLoaded = 1;";
    const std::vector<uint8_t> zipBytes =
        BuildSingleEntryStoredZip("react/in_mem.bundle.js", fakeBundle);

    ZipResourceProvider memZip(zipBytes.data(), zipBytes.size());
    if (!check(memZip.IsValid(), "in-memory ZipResourceProvider is valid")) return false;
    if (!check(memZip.Exists("react/in_mem.bundle.js"), "in-memory ZIP finds react bundle")) return false;
    if (!check(memZip.LoadText("react/in_mem.bundle.js") == fakeBundle, "in-memory ZIP LoadText parity")) return false;

    // Verify ReactHostBridge inline bundle path + teardown without disk files
    FakeSurface surface;
    surface.resourceProvider = &memZip;
    ai_win_ui::react::ReactHostBridge inlineBridge(surface, "inline.bundle.js", "var __ok = 1;", false);
    inlineBridge.OnHostDestroyed();

    // Verify ReactHostBridge ZIP resource-provider fallback path
    ai_win_ui::react::ReactHostBridge zipBridge(surface, "react/in_mem.bundle.js", "", false);
    zipBridge.OnHostDestroyed();

    std::printf("[PASS] TestMemoryZipAndInlineReactBundle (zipBytes=%zu)\n", zipBytes.size());
    return true;
}

bool TestCircularProgressAndImageNodes() {
    auto check = [](bool cond, const char* msg) -> bool {
        if (!cond) {
            std::printf("  [FAIL] %s\n", msg);
            return false;
        }
        return true;
    };

    FakeSurface surface;
    ai_win_ui::react::ReactNodeRegistry registry(surface, nullptr);

    ai_win_ui::react::MutationBatch b;
    b.needsLayout = true;
    b.ops.push_back({ai_win_ui::react::MutationOpType::CreateNode, 1, 0, 0, 0, 0, static_cast<uint16_t>(ai_win_ui::react::NodeTypeId::Panel)});
    b.ops.push_back({ai_win_ui::react::MutationOpType::SetRoot, 1});

    // CircularProgress node
    b.ops.push_back({ai_win_ui::react::MutationOpType::CreateNode, 2, 0, 0, 0, 0, static_cast<uint16_t>(ai_win_ui::react::NodeTypeId::CircularProgress)});
    {
        ai_win_ui::react::MutationOp op;
        op.type = ai_win_ui::react::MutationOpType::SetPropNum;
        op.nodeId = 2;
        op.propId = static_cast<uint16_t>(ai_win_ui::react::PropId::Value);
        op.numVal = 85.0;
        b.ops.push_back(std::move(op));
    }
    {
        ai_win_ui::react::MutationOp op;
        op.type = ai_win_ui::react::MutationOpType::SetPropNum;
        op.nodeId = 2;
        op.propId = static_cast<uint16_t>(ai_win_ui::react::PropId::Size);
        op.numVal = 64.0;
        b.ops.push_back(std::move(op));
    }
    {
        ai_win_ui::react::MutationOp op;
        op.type = ai_win_ui::react::MutationOpType::SetPropNum;
        op.nodeId = 2;
        op.propId = static_cast<uint16_t>(ai_win_ui::react::PropId::ThicknessVal);
        op.numVal = 6.0;
        b.ops.push_back(std::move(op));
    }
    {
        ai_win_ui::react::MutationOp op;
        op.type = ai_win_ui::react::MutationOpType::SetPropBool;
        op.nodeId = 2;
        op.propId = static_cast<uint16_t>(ai_win_ui::react::PropId::ShowValueText);
        op.boolVal = true;
        b.ops.push_back(std::move(op));
    }
    b.ops.push_back({ai_win_ui::react::MutationOpType::AppendChild, 2, 1});

    // Image node
    b.ops.push_back({ai_win_ui::react::MutationOpType::CreateNode, 3, 0, 0, 0, 0, static_cast<uint16_t>(ai_win_ui::react::NodeTypeId::Image)});
    {
        ai_win_ui::react::MutationOp op;
        op.type = ai_win_ui::react::MutationOpType::SetPropNum;
        op.nodeId = 3;
        op.propId = static_cast<uint16_t>(ai_win_ui::react::PropId::CornerRadius);
        op.numVal = 14.0;
        b.ops.push_back(std::move(op));
    }
    {
        ai_win_ui::react::MutationOp op;
        op.type = ai_win_ui::react::MutationOpType::SetPropStr;
        op.nodeId = 3;
        op.propId = static_cast<uint16_t>(ai_win_ui::react::PropId::Variant);
        op.strVal = "uniform";
        b.ops.push_back(std::move(op));
    }
    b.ops.push_back({ai_win_ui::react::MutationOpType::AppendChild, 3, 1});

    registry.ApplyBatch(std::move(b));

    UIElement* cpEl = registry.FindNode(2);
    if (!check(cpEl != nullptr, "node 2 exists")) return false;
    auto* cp = dynamic_cast<CircularProgress*>(cpEl);
    if (!check(cp != nullptr, "node 2 is CircularProgress")) return false;
    if (!check(cp->value == 85.0f, "cp->value == 85.0")) return false;
    if (!check(cp->size == 64.0f, "cp->size == 64.0")) return false;
    if (!check(cp->thickness == 6.0f, "cp->thickness == 6.0")) return false;
    if (!check(cp->showText == true, "cp->showText == true")) return false;

    UIElement* imgEl = registry.FindNode(3);
    if (!check(imgEl != nullptr, "node 3 exists")) return false;
    auto* img = dynamic_cast<Image*>(imgEl);
    if (!check(img != nullptr, "node 3 is Image")) return false;
    if (!check(img->cornerRadius == 14.0f, "img->cornerRadius == 14.0")) return false;

    std::printf("[PASS] TestCircularProgressAndImageNodes\n");
    return true;
}

bool TestNexoraGlassBundleAndCharts() {
    using namespace ai_win_ui::react;
    auto check = [](bool cond, const char* msg) -> bool {
        if (!cond) {
            std::printf("  [FAIL] %s\n", msg);
            return false;
        }
        return true;
    };

    const std::string bundle = LoadBundleFile("resource/react/nexora_glass_dashboard.bundle.js");
    if (bundle.empty()) {
        std::printf("[FAIL] Missing resource/react/nexora_glass_dashboard.bundle.js\n");
        return false;
    }

    FakeSurface surface;
    std::vector<UiEvent> emitted;
    ai_win_ui::react::ReactNodeRegistry reg(
        surface, [&](ai_win_ui::react::UiEvent&& ev) { emitted.push_back(std::move(ev)); });
    ai_win_ui::react::ReactJsRuntime js([&](ai_win_ui::react::MutationBatch&& batch) {
        reg.ApplyBatch(std::move(batch));
    });

    if (!check(js.InitSynchronouslyForTest(), "nexora InitSynchronouslyForTest")) return false;
    if (!check(js.EvalSynchronouslyForTest(bundle, "nexora_glass_dashboard.bundle.js"),
               "nexora EvalSynchronouslyForTest")) {
        return false;
    }

    UIElement* root = surface.RootElement();
    if (!check(root != nullptr, "nexora root element exists")) return false;
    if (!check(root->GetWindowChromeRequest() == UIElement::WindowChromeRequest::Layered,
               "nexora root requests layered chrome for true rounded corners")) {
        return false;
    }
    if (!check(root->GetWindowBackdropRequest() == UIElement::WindowBackdropRequest::None,
               "nexora starts in fluid backdrop mode")) {
        return false;
    }

    auto* cardPanel = !root->Children().empty()
        ? dynamic_cast<Panel*>(root->Children().front().get())
        : nullptr;
    if (!check(cardPanel != nullptr && cardPanel->backgroundImage == "images/nexora_glass_bg.png",
               "nexora floating card backgroundImage == images/nexora_glass_bg.png")) {
        return false;
    }
    if (!check(cardPanel->cornerRadius >= 16.0f,
               "nexora floating card has rounded corners")) {
        return false;
    }

    root->Measure(1024.0f, 672.0f);
    root->Arrange(Rect::Make(0.0f, 0.0f, 1024.0f, 672.0f));

    int blurPanels = 0;
    int chartCount = 0;
    int sparklineCount = 0;
    bool hasRadarChart = false;
    bool hasDonutChart = false;
    int zeroLeaves = 0;

    auto walk = [&](auto&& self, UIElement* el) -> void {
        if (!el) return;
        if (auto* p = dynamic_cast<Panel*>(el)) {
            if (p->backdropBlur > 0.5f) ++blurPanels;
        }
        if (auto* c = dynamic_cast<Chart*>(el)) {
            ++chartCount;
            if (c->HasRadar()) hasRadarChart = true;
            if (c->HasPieOrDonut()) hasDonutChart = true;
            if (c->Bounds().Width() <= 0.0f || c->Bounds().Height() <= 0.0f) ++zeroLeaves;
        }
        if (auto* sp = dynamic_cast<SparklineChart*>(el)) {
            ++sparklineCount;
            if (sp->Bounds().Width() <= 0.0f || sp->Bounds().Height() <= 0.0f) ++zeroLeaves;
        }
        if (auto* lbl = dynamic_cast<Label*>(el)) {
            if (!lbl->Text().empty() &&
                (lbl->Bounds().Width() <= 0.0f || lbl->Bounds().Height() <= 0.0f)) {
                ++zeroLeaves;
            }
        }
        for (const auto& ch : el->Children()) {
            self(self, ch.get());
        }
    };
    walk(walk, root);

    if (!check(blurPanels >= 8, "nexora mounted >= 8 backdropBlur glass panels")) return false;
    if (!check(sparklineCount == 4, "nexora mounted 4 KPI SparklineCharts")) return false;
    if (!check(chartCount == 4, "nexora mounted 4 Charts (trend, donut, bar, radar)")) return false;
    if (!check(hasRadarChart, "nexora contains Radar chart")) return false;
    if (!check(hasDonutChart, "nexora contains Donut chart")) return false;
    if (!check(zeroLeaves == 0, "nexora has zero collapsed widgets/labels")) return false;

    std::printf("[PASS] TestNexoraGlassBundleAndCharts (nodes=%zu, blurPanels=%d, charts=%d, sparklines=%d)\n",
                reg.NodeCount(), blurPanels, chartCount, sparklineCount);
    return true;
}

} // namespace

int main() {
    if (!TestCircularProgressAndImageNodes()) {
        std::printf("FAILED: TestCircularProgressAndImageNodes\n");
        return 1;
    }
    if (!TestEventSeqSuppressionAndRegistry()) {
        std::printf("FAILED: TestEventSeqSuppressionAndRegistry\n");
        return 1;
    }
    if (!TestShowcaseBundleExecutionAndDiff()) {
        std::printf("FAILED: TestShowcaseBundleExecutionAndDiff\n");
        return 1;
    }
    if (!TestStockTerminalBundleAndFinancialChart()) {
        std::printf("FAILED: TestStockTerminalBundleAndFinancialChart\n");
        return 1;
    }
    if (!TestStudentDashboardBundleExecution()) {
        std::printf("FAILED: TestStudentDashboardBundleExecution\n");
        return 1;
    }
    if (!TestMemoryZipAndInlineReactBundle()) {
        std::printf("FAILED: TestMemoryZipAndInlineReactBundle\n");
        return 1;
    }
    if (!TestNexoraGlassBundleAndCharts()) {
        std::printf("FAILED: TestNexoraGlassBundleAndCharts\n");
        return 1;
    }
    std::printf("ALL REACT UNIT TESTS PASSED\n");
    return 0;
}

