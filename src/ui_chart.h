#pragma once
// Chart: multi-series line / bar / area / pie / donut chart with axes, grid, legend and hover tooltip.
// Visual Rendering v2 + Modern Components v2: smooth spline curves, vertical area gradients, pill bars,
// highlight badges, dashed grids, and Pie / Donut ring charts with center summary labels.
#include "ui_element.h"

#include <algorithm>
#include <cmath>
#include <cstdio>
#include <cwchar>
#include <limits>
#include <string>
#include <utility>
#include <vector>

struct ChartSeries {
    enum class Type { Line, Bar, Area, Pie, Donut, Radar };

    std::wstring name;
    Type type = Type::Line;
    std::vector<float> values;
    // Optional numeric X coordinates (Line/Area only). Empty => category index.
    std::vector<float> xs;
    Color color{};
    bool hasColor = false;
    bool visible = true;

    // Visual Rendering v2 additions
    bool smooth = false;
    bool areaGradient = true;
    float barRadius = 6.0f;
    int highlightIndex = -1;
    Color highlightColor{};
    bool hasHighlightColor = false;
    Color barTrackColor{};
    bool hasBarTrack = false;
    bool showPoints = true;
    std::vector<Color> sliceColors;
};

class Chart : public UIElement {
public:
    Chart() = default;

    // ---- data -------------------------------------------------------------
    void AddSeries(ChartSeries series) {
        m_series.push_back(std::move(series));
        UpdateSummary();
    }
    void ClearSeries() {
        m_series.clear();
        UpdateSummary();
    }
    size_t SeriesCount() const { return m_series.size(); }
    ChartSeries* SeriesAt(size_t index) {
        return index < m_series.size() ? &m_series[index] : nullptr;
    }
    bool SetSeriesValues(size_t index, std::vector<float> values) {
        if (index >= m_series.size()) return false;
        m_series[index].values = std::move(values);
        UpdateSummary();
        return true;
    }
    bool SetSeriesVisible(size_t index, bool visible) {
        if (index >= m_series.size()) return false;
        m_series[index].visible = visible;
        return true;
    }
    void SetCategories(std::vector<std::wstring> categories) {
        m_categories = std::move(categories);
    }
    void SetYRange(float minValue, float maxValue) {
        m_manualRange = true;
        m_yMin = minValue;
        m_yMax = maxValue;
    }
    void ClearYRange() { m_manualRange = false; }

    // ---- appearance -------------------------------------------------------
    Color background = ColorFromHex(0x121B25);
    Color borderColor = ColorFromHex(0x2C3A47);
    Color gridColor = ColorFromHex(0x233140);
    Color axisColor = ColorFromHex(0x4A5C6E);
    Color textColor = ColorFromHex(0x9FB0C0);
    Color tooltipBackground = ColorFromHex(0x1D2A38);
    float cornerRadius = 10.0f;
    float strokeWidth = 2.2f;
    float fontSize = 12.0f;
    bool showLegend = true;
    bool showGrid = true;
    bool showTooltip = true;
    bool smooth = false;
    bool dashedGrid = true;
    bool showAxes = false;

    // Pie / Donut options
    float innerRadiusRatio = 0.62f;
    std::wstring centerTitle;
    std::wstring centerValue;

protected:
    float MeasurePreferredWidth(float availableWidth) const override {
        return std::min(availableWidth, ScaleValue(360.0f));
    }
    float MeasurePreferredHeight(float width) const override {
        (void)width;
        return ScaleValue(220.0f);
    }

public:
    bool HasPieOrDonut() const {
        for (const auto& s : m_series) {
            if (s.visible && (s.type == ChartSeries::Type::Pie || s.type == ChartSeries::Type::Donut)) {
                return true;
            }
        }
        return false;
    }

    bool HasRadar() const {
        for (const auto& s : m_series) {
            if (s.visible && s.type == ChartSeries::Type::Radar) {
                return true;
            }
        }
        return false;
    }

    // ---- rendering --------------------------------------------------------
    void Render(IRenderer& renderer) override {
        if (!renderer.IntersectsDirtyRect(m_bounds)) return;

        const float radius = ScaleValue(cornerRadius);
        if (background.a > 0.001f) {
            renderer.FillRoundedRect(m_bounds, background, radius);
        }
        if (borderColor.a > 0.001f) {
            renderer.DrawRoundedRect(m_bounds, borderColor, 1.0f, radius);
        }

        BuildLayout();
        DrawLegend(renderer);

        if (m_plot.Width() <= 2.0f || m_plot.Height() <= 2.0f) return;

        if (HasPieOrDonut()) {
            DrawPieOrDonut(renderer);
            return;
        }
        if (HasRadar()) {
            DrawRadar(renderer);
            return;
        }

        DrawYAxisAndGrid(renderer);
        DrawXAxis(renderer);

        // Areas first, then bars, then lines so lines stay readable.
        for (size_t i = 0; i < m_series.size(); ++i) {
            if (m_series[i].visible && m_series[i].type == ChartSeries::Type::Area) DrawArea(renderer, i);
        }
        DrawBars(renderer);
        for (size_t i = 0; i < m_series.size(); ++i) {
            const auto t = m_series[i].type;
            if (m_series[i].visible && (t == ChartSeries::Type::Line || t == ChartSeries::Type::Area)) {
                DrawLine(renderer, i);
            }
        }

        if (m_hoverIndex >= 0 && showTooltip) {
            const float x = PointX(m_hoverSeries, static_cast<size_t>(m_hoverIndex));
            renderer.DrawDashedLine(PointF{x, m_plot.top}, PointF{x, m_plot.bottom}, axisColor, 1.0f, 3.0f, 3.0f);
        }
    }

    void RenderOverlay(IRenderer& renderer) override {
        UIElement::RenderOverlay(renderer);
        if (m_hoverIndex < 0 || !showTooltip) return;
        DrawTooltip(renderer);
    }

    // ---- input ------------------------------------------------------------
    bool OnMouseMove(float x, float y) override {
        int newIndex = -1;
        if (x >= m_plot.left && x <= m_plot.right && y >= m_plot.top && y <= m_plot.bottom) {
            if (HasPieOrDonut()) {
                newIndex = HitPieSlice(x, y);
            } else {
                newIndex = NearestIndex(x);
            }
        }
        const bool changed = newIndex != m_hoverIndex ||
            (newIndex >= 0 && (x != m_mouseX || y != m_mouseY));
        m_hoverIndex = newIndex;
        m_mouseX = x;
        m_mouseY = y;
        if (changed) {
            InvalidateSelf(24.0f);
        }
        return changed;
    }

    bool OnMouseLeave() override {
        const bool baseChanged = UIElement::OnMouseLeave();
        const bool changed = m_hoverIndex >= 0;
        m_hoverIndex = -1;
        if (changed) {
            InvalidateSelf(24.0f);
        }
        return changed || baseChanged;
    }

    bool OnMouseDown(float x, float y) override {
        if (!HasPieOrDonut()) {
            for (size_t i = 0; i < m_legendRects.size() && i < m_series.size(); ++i) {
                const Rect& r = m_legendRects[i];
                if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) {
                    m_series[i].visible = !m_series[i].visible;
                    m_hoverIndex = -1;
                    return true;
                }
            }
        }
        return false;
    }

    // ---- helpers exposed for tests / parser ------------------------------
    static float NiceScale(float lo, float hi, int targetTicks, float& niceLo, float& niceHi) {
        if (!(hi > lo)) {
            hi = lo + 1.0f;
        }
        const float range = NiceNumber(hi - lo, false);
        const float step = NiceNumber(range / static_cast<float>(std::max(2, targetTicks - 1)), true);
        niceLo = std::floor(lo / step) * step;
        niceHi = std::ceil(hi / step) * step;
        return step;
    }

    static Color DefaultPaletteColor(size_t index) {
        static const unsigned palette[] = {
            0x2764FF, 0x10B981, 0xF59E0B, 0x8B5CF6, 0xEC4899, 0x06B6D4};
        return ColorFromHex(palette[index % (sizeof(palette) / sizeof(palette[0]))]);
    }

private:
    static float NiceNumber(float x, bool round) {
        if (x <= 0.0f) return 1.0f;
        const float exp10 = std::floor(std::log10(x));
        const float f = x / std::pow(10.0f, exp10);
        float nf;
        if (round) {
            nf = f < 1.5f ? 1.0f : f < 3.0f ? 2.0f : f < 7.0f ? 5.0f : 10.0f;
        } else {
            nf = f <= 1.0f ? 1.0f : f <= 2.0f ? 2.0f : f <= 5.0f ? 5.0f : 10.0f;
        }
        return nf * std::pow(10.0f, exp10);
    }

    static std::wstring FormatNumber(float value, float step) {
        int decimals = 0;
        if (step > 0.0f && step < 1.0f) {
            decimals = std::min(6, static_cast<int>(std::ceil(-std::log10(step))));
        }
        wchar_t buf[48];
        swprintf(buf, 48, L"%.*f", decimals, static_cast<double>(value));
        return buf;
    }

    Color SeriesColor(size_t i) const {
        return m_series[i].hasColor ? m_series[i].color : DefaultPaletteColor(i);
    }

    Color SliceColor(const ChartSeries& s, size_t idx) const {
        if (idx < s.sliceColors.size()) return s.sliceColors[idx];
        return DefaultPaletteColor(idx);
    }

    size_t MaxPointCount() const {
        size_t n = m_categories.size();
        for (const auto& s : m_series) n = std::max(n, s.values.size());
        return n;
    }

    bool UseNumericX() const {
        if (!m_categories.empty()) return false;
        bool any = false;
        for (const auto& s : m_series) {
            if (s.type == ChartSeries::Type::Bar) return false;
            if (s.visible && !s.xs.empty()) any = true;
        }
        return any;
    }

    void UpdateSummary() {
        size_t points = 0;
        for (const auto& s : m_series) points += s.values.size();
        m_uiaHelpText = "Chart: " + std::to_string(m_series.size()) + " series, " +
                        std::to_string(points) + " points";
    }

    float TextW(const std::wstring& text) const {
        return MeasureTextValue(text, fontSize, 10000.0f, TextWrapMode::NoWrap).width;
    }
    float TextH() const {
        return MeasureTextValue(L"Ag", fontSize, 10000.0f, TextWrapMode::NoWrap).height;
    }

    void DrawText(IRenderer& renderer, const std::wstring& text, const Rect& rect,
                  const Color& color, TextHorizontalAlign align, uint16_t weight = 400, float customFontSize = 0.0f) const {
        TextRenderOptions opts;
        opts.wrap = TextWrapMode::NoWrap;
        opts.horizontalAlign = align;
        opts.verticalAlign = TextVerticalAlign::Center;
        opts.fontWeight = weight;
        opts.bold = (weight >= 600);
        const float fs = customFontSize > 0.0f ? customFontSize : fontSize;
        renderer.DrawTextW(text.c_str(), static_cast<UINT32>(text.size()), rect, color,
                           ScaleValue(fs), opts);
    }

    void BuildLayout() {
        const float pad = ScaleValue(6.0f);
        const float th = TextH();
        const float gap = ScaleValue(6.0f);

        m_legendRects.clear();
        float top = m_bounds.top + pad;
        if (showLegend && !m_series.empty()) {
            float x = m_bounds.left + pad;
            const float sw = ScaleValue(10.0f);
            if (HasPieOrDonut()) {
                const size_t n = std::max(m_categories.size(), m_series.front().values.size());
                for (size_t i = 0; i < n; ++i) {
                    const std::wstring lbl = i < m_categories.size() ? m_categories[i] : std::to_wstring(i + 1);
                    const float w = sw + gap + TextW(lbl) + ScaleValue(12.0f);
                    m_legendRects.push_back(Rect::Make(x, top, x + w, top + th + gap));
                    x += w;
                }
            } else {
                for (const auto& s : m_series) {
                    const float w = sw + gap + TextW(s.name) + ScaleValue(14.0f);
                    m_legendRects.push_back(Rect::Make(x, top, x + w, top + th + gap));
                    x += w;
                }
            }
            top += th + gap + ScaleValue(4.0f);
        }

        if (HasPieOrDonut() || HasRadar()) {
            m_plot = Rect::Make(m_bounds.left + pad, top, m_bounds.right - pad, m_bounds.bottom - pad);
            return;
        }

        float lo = std::numeric_limits<float>::max();
        float hi = std::numeric_limits<float>::lowest();
        bool zeroBase = false;
        for (const auto& s : m_series) {
            if (!s.visible) continue;
            if (s.type != ChartSeries::Type::Line) zeroBase = true;
            for (float v : s.values) {
                if (!std::isfinite(v)) continue;
                lo = std::min(lo, v);
                hi = std::max(hi, v);
            }
        }
        if (lo > hi) { lo = 0.0f; hi = 1.0f; }
        if (zeroBase) { lo = std::min(lo, 0.0f); hi = std::max(hi, 0.0f); }
        if (m_manualRange) { lo = m_yMin; hi = m_yMax; }
        m_yStep = NiceScale(lo, hi, 5, m_yLo, m_yHi);
        if (m_manualRange) { m_yLo = lo; m_yHi = hi; }

        float labelW = 0.0f;
        for (float v = m_yLo; v <= m_yHi + m_yStep * 0.001f; v += m_yStep) {
            labelW = std::max(labelW, TextW(FormatNumber(v, m_yStep)));
        }
        const float left = m_bounds.left + pad + labelW + gap;
        const float bottom = m_bounds.bottom - pad - th - gap;
        m_plot = Rect::Make(left, top + ScaleValue(6.0f), m_bounds.right - pad, bottom);

        m_numericX = UseNumericX();
        if (m_numericX) {
            float xlo = std::numeric_limits<float>::max();
            float xhi = std::numeric_limits<float>::lowest();
            for (const auto& s : m_series) {
                if (!s.visible) continue;
                for (float x : s.xs) { xlo = std::min(xlo, x); xhi = std::max(xhi, x); }
            }
            if (xlo > xhi) { xlo = 0.0f; xhi = 1.0f; }
            m_xStep = NiceScale(xlo, xhi, 6, m_xLo, m_xHi);
        }
    }

    float ValueToY(float v) const {
        const float t = (m_yHi > m_yLo) ? (v - m_yLo) / (m_yHi - m_yLo) : 0.0f;
        return m_plot.bottom - std::clamp(t, 0.0f, 1.0f) * m_plot.Height();
    }

    float CategoryX(size_t i) const {
        const size_t n = std::max<size_t>(1, MaxPointCount());
        return m_plot.left + (static_cast<float>(i) + 0.5f) * m_plot.Width() / static_cast<float>(n);
    }

    float PointX(size_t seriesIndex, size_t i) const {
        if (m_numericX && seriesIndex < m_series.size() && i < m_series[seriesIndex].xs.size()) {
            const float t = (m_xHi > m_xLo) ? (m_series[seriesIndex].xs[i] - m_xLo) / (m_xHi - m_xLo) : 0.0f;
            return m_plot.left + std::clamp(t, 0.0f, 1.0f) * m_plot.Width();
        }
        return CategoryX(i);
    }

    int NearestIndex(float x) {
        m_hoverSeries = 0;
        for (size_t s = 0; s < m_series.size(); ++s) {
            if (m_series[s].visible && !m_series[s].values.empty()) { m_hoverSeries = s; break; }
        }
        if (m_series.empty()) return -1;
        const size_t n = m_series[m_hoverSeries].values.size();
        int best = -1;
        float bestDist = std::numeric_limits<float>::max();
        for (size_t i = 0; i < n; ++i) {
            const float d = std::abs(PointX(m_hoverSeries, i) - x);
            if (d < bestDist) { bestDist = d; best = static_cast<int>(i); }
        }
        return best;
    }

    int HitPieSlice(float x, float y) {
        size_t sIdx = 0;
        for (size_t i = 0; i < m_series.size(); ++i) {
            if (m_series[i].visible && (m_series[i].type == ChartSeries::Type::Pie || m_series[i].type == ChartSeries::Type::Donut)) {
                sIdx = i;
                break;
            }
        }
        if (sIdx >= m_series.size()) return -1;
        m_hoverSeries = sIdx;
        const auto& s = m_series[sIdx];
        float total = 0.0f;
        for (float v : s.values) {
            if (std::isfinite(v) && v > 0.0f) total += v;
        }
        if (total <= 0.0f) return -1;

        const float cx = (m_plot.left + m_plot.right) * 0.5f;
        const float cy = (m_plot.top + m_plot.bottom) * 0.5f;
        const float outerR = std::max(8.0f, std::min(m_plot.Width(), m_plot.Height()) * 0.46f);
        const float innerR = (s.type == ChartSeries::Type::Donut) ? (outerR * std::clamp(innerRadiusRatio, 0.2f, 0.85f)) : 0.0f;

        const float dx = x - cx;
        const float dy = y - cy;
        const float dist = std::sqrt(dx * dx + dy * dy);
        if (dist < innerR || dist > outerR + ScaleValue(6.0f)) return -1;

        constexpr float kPi = 3.14159265f;
        float ang = std::atan2(dy, dx) + kPi * 0.5f;
        if (ang < 0.0f) ang += 2.0f * kPi;
        const float frac = ang / (2.0f * kPi);

        float accum = 0.0f;
        for (size_t i = 0; i < s.values.size(); ++i) {
            const float v = std::max(0.0f, s.values[i]);
            const float next = accum + v / total;
            if (frac >= accum && frac <= next) {
                return static_cast<int>(i);
            }
            accum = next;
        }
        return -1;
    }

    void DrawPieOrDonut(IRenderer& renderer) const {
        size_t sIdx = 0;
        for (size_t i = 0; i < m_series.size(); ++i) {
            if (m_series[i].visible && (m_series[i].type == ChartSeries::Type::Pie || m_series[i].type == ChartSeries::Type::Donut)) {
                sIdx = i;
                break;
            }
        }
        if (sIdx >= m_series.size()) return;
        const auto& s = m_series[sIdx];
        float total = 0.0f;
        for (float v : s.values) {
            if (std::isfinite(v) && v > 0.0f) total += v;
        }
        if (total <= 0.0f) return;

        const float cx = (m_plot.left + m_plot.right) * 0.5f;
        const float cy = (m_plot.top + m_plot.bottom) * 0.5f;
        const float baseOuterR = std::max(10.0f, std::min(m_plot.Width(), m_plot.Height()) * 0.45f);
        const bool isDonut = (s.type == ChartSeries::Type::Donut);
        const float innerR = isDonut ? (baseOuterR * std::clamp(innerRadiusRatio, 0.25f, 0.85f)) : 0.0f;

        constexpr float kPi = 3.14159265f;
        const float padAngle = (s.values.size() > 1) ? 0.025f : 0.0f;
        float startAngle = -kPi * 0.5f;

        for (size_t i = 0; i < s.values.size(); ++i) {
            const float v = std::max(0.0f, s.values[i]);
            if (v <= 0.0f) continue;
            const float sweep = (v / total) * 2.0f * kPi;
            const float a0 = startAngle + padAngle * 0.5f;
            const float a1 = std::max(a0 + 0.01f, startAngle + sweep - padAngle * 0.5f);
            startAngle += sweep;

            const bool isHovered = (m_hoverIndex == static_cast<int>(i));
            const float outerR = isHovered ? (baseOuterR + ScaleValue(4.0f)) : baseOuterR;
            const int steps = std::max(12, static_cast<int>(sweep * 20.0f));
            std::vector<PointF> poly;
            poly.reserve(static_cast<size_t>(steps) * 2 + 4);

            for (int step = 0; step <= steps; ++step) {
                const float t = static_cast<float>(step) / static_cast<float>(steps);
                const float a = a0 + (a1 - a0) * t;
                poly.push_back(PointF{cx + outerR * std::cos(a), cy + outerR * std::sin(a)});
            }
            if (isDonut) {
                for (int step = steps; step >= 0; --step) {
                    const float t = static_cast<float>(step) / static_cast<float>(steps);
                    const float a = a0 + (a1 - a0) * t;
                    poly.push_back(PointF{cx + innerR * std::cos(a), cy + innerR * std::sin(a)});
                }
            } else {
                poly.push_back(PointF{cx, cy});
            }

            renderer.FillPolygon(poly, SliceColor(s, i));
        }

        if (isDonut && (!centerValue.empty() || !centerTitle.empty())) {
            const Rect holeBox{cx - innerR * 0.85f, cy - innerR * 0.6f, cx + innerR * 0.85f, cy + innerR * 0.6f};
            if (!centerValue.empty() && !centerTitle.empty()) {
                DrawText(renderer, centerValue,
                         Rect{holeBox.left, cy - ScaleValue(18.0f), holeBox.right, cy + ScaleValue(2.0f)},
                         ColorFromHex(0x181D27), TextHorizontalAlign::Center, 700, fontSize + 4.0f);
                DrawText(renderer, centerTitle,
                         Rect{holeBox.left, cy + ScaleValue(2.0f), holeBox.right, cy + ScaleValue(18.0f)},
                         textColor, TextHorizontalAlign::Center, 500, std::max(10.0f, fontSize - 1.0f));
            } else {
                const std::wstring& single = !centerValue.empty() ? centerValue : centerTitle;
                DrawText(renderer, single, holeBox, ColorFromHex(0x181D27), TextHorizontalAlign::Center, 700, fontSize + 3.0f);
            }
        }
    }

    void DrawRadar(IRenderer& renderer) const {
        size_t nAxes = m_categories.size();
        float dataMax = 0.0f;
        for (const auto& s : m_series) {
            if (!s.visible || s.type != ChartSeries::Type::Radar) continue;
            nAxes = std::max(nAxes, s.values.size());
            for (float v : s.values) {
                if (std::isfinite(v)) dataMax = std::max(dataMax, v);
            }
        }
        if (nAxes < 3) nAxes = 5;
        const float maxVal = m_manualRange && m_yMax > m_yMin ? m_yMax : std::max(100.0f, dataMax);

        const float cx = (m_plot.left + m_plot.right) * 0.5f;
        const float cy = (m_plot.top + m_plot.bottom) * 0.5f;
        const float outerR = std::max(16.0f, std::min(m_plot.Width(), m_plot.Height()) * 0.35f);
        constexpr float kPi = 3.14159265f;

        auto vertexAt = [&](size_t idx, float r) -> PointF {
            const float angle = -kPi * 0.5f + (2.0f * kPi * static_cast<float>(idx)) / static_cast<float>(nAxes);
            return PointF{cx + r * std::cos(angle), cy + r * std::sin(angle)};
        };

        // 4 concentric N-gon web rings
        for (int ring = 1; ring <= 4; ++ring) {
            const float rr = outerR * (static_cast<float>(ring) / 4.0f);
            std::vector<PointF> ringPts;
            ringPts.reserve(nAxes + 1);
            for (size_t i = 0; i < nAxes; ++i) {
                ringPts.push_back(vertexAt(i, rr));
            }
            ringPts.push_back(ringPts.front());
            renderer.DrawPolyline(ringPts, gridColor, 1.0f);
        }

        // Radial spokes + axis vertex labels
        const float lblR = outerR + ScaleValue(16.0f);
        const float lblHalfW = ScaleValue(38.0f);
        const float lblH = std::max(ScaleValue(16.0f), TextH());
        for (size_t i = 0; i < nAxes; ++i) {
            const PointF tip = vertexAt(i, outerR);
            renderer.DrawLine(PointF{cx, cy}, tip, gridColor, 1.0f);
            if (i < m_categories.size() && !m_categories[i].empty()) {
                const PointF lp = vertexAt(i, lblR);
                const Rect box = Rect::Make(lp.x - lblHalfW, lp.y - lblH * 0.5f, lp.x + lblHalfW, lp.y + lblH * 0.5f);
                DrawText(renderer, m_categories[i], box, textColor, TextHorizontalAlign::Center, 500, std::max(9.0f, fontSize - 1.0f));
            }
        }

        // Data polygons
        for (size_t sIdx = 0; sIdx < m_series.size(); ++sIdx) {
            const auto& s = m_series[sIdx];
            if (!s.visible || s.type != ChartSeries::Type::Radar || s.values.empty()) continue;
            const Color c = SeriesColor(sIdx);
            std::vector<PointF> poly;
            poly.reserve(nAxes);
            for (size_t i = 0; i < nAxes; ++i) {
                const float v = (i < s.values.size() && std::isfinite(s.values[i])) ? s.values[i] : 0.0f;
                const float frac = std::clamp(v / maxVal, 0.05f, 1.0f);
                poly.push_back(vertexAt(i, outerR * frac));
            }
            renderer.FillPolygon(poly, Color{c.r, c.g, c.b, 0.28f});
            std::vector<PointF> outline = poly;
            outline.push_back(poly.front());
            renderer.DrawPolyline(outline, c, ScaleValue(strokeWidth));
            const float dotR = ScaleValue(2.8f);
            for (const auto& pt : poly) {
                renderer.FillRoundedRect(Rect::Make(pt.x - dotR, pt.y - dotR, pt.x + dotR, pt.y + dotR), c, dotR);
            }
        }
    }

    void DrawLegend(IRenderer& renderer) const {
        const float sw = ScaleValue(10.0f);
        if (HasPieOrDonut() && !m_series.empty()) {
            const auto& s = m_series.front();
            for (size_t i = 0; i < m_legendRects.size(); ++i) {
                const Rect& r = m_legendRects[i];
                const Color c = SliceColor(s, i);
                const float cy = (r.top + r.bottom) * 0.5f;
                renderer.FillRoundedRect(Rect::Make(r.left, cy - sw * 0.5f, r.left + sw, cy + sw * 0.5f),
                                         c, ScaleValue(3.0f));
                const std::wstring lbl = i < m_categories.size() ? m_categories[i] : std::to_wstring(i + 1);
                DrawText(renderer, lbl,
                         Rect::Make(r.left + sw + ScaleValue(6.0f), r.top, r.right, r.bottom),
                         textColor,
                         TextHorizontalAlign::Start, 500);
            }
            return;
        }
        for (size_t i = 0; i < m_legendRects.size() && i < m_series.size(); ++i) {
            const Rect& r = m_legendRects[i];
            const Color c = m_series[i].visible ? SeriesColor(i) : ColorFromHex(0x4A5C6E);
            const float cy = (r.top + r.bottom) * 0.5f;
            renderer.FillRoundedRect(Rect::Make(r.left, cy - sw * 0.5f, r.left + sw, cy + sw * 0.5f),
                                     c, ScaleValue(2.0f));
            DrawText(renderer, m_series[i].name,
                     Rect::Make(r.left + sw + ScaleValue(6.0f), r.top, r.right, r.bottom),
                     m_series[i].visible ? textColor : ColorFromHex(0x5F7183),
                     TextHorizontalAlign::Start);
        }
    }

    void DrawYAxisAndGrid(IRenderer& renderer) const {
        const float gap = ScaleValue(6.0f);
        const float th = TextH();
        for (float v = m_yLo; v <= m_yHi + m_yStep * 0.001f; v += m_yStep) {
            const float y = ValueToY(v);
            if (showGrid) {
                if (dashedGrid) {
                    renderer.DrawDashedLine(PointF{m_plot.left, y}, PointF{m_plot.right, y}, gridColor, 1.0f, 4.0f, 4.0f);
                } else {
                    renderer.DrawLine(PointF{m_plot.left, y}, PointF{m_plot.right, y}, gridColor, 1.0f);
                }
            }
            DrawText(renderer, FormatNumber(v, m_yStep),
                     Rect::Make(m_bounds.left, y - th * 0.5f, m_plot.left - gap, y + th * 0.5f),
                     textColor, TextHorizontalAlign::End);
        }
        if (showAxes) {
            renderer.DrawLine(PointF{m_plot.left, m_plot.top}, PointF{m_plot.left, m_plot.bottom}, axisColor, 1.0f);
        }
    }

    void DrawXAxis(IRenderer& renderer) const {
        if (showAxes) {
            renderer.DrawLine(PointF{m_plot.left, m_plot.bottom}, PointF{m_plot.right, m_plot.bottom}, axisColor, 1.0f);
        }
        const float th = TextH();
        const float top = m_plot.bottom + ScaleValue(4.0f);

        if (m_numericX) {
            for (float v = m_xLo; v <= m_xHi + m_xStep * 0.001f; v += m_xStep) {
                const float t = (m_xHi > m_xLo) ? (v - m_xLo) / (m_xHi - m_xLo) : 0.0f;
                const float x = m_plot.left + t * m_plot.Width();
                const std::wstring label = FormatNumber(v, m_xStep);
                const float w = TextW(label);
                DrawText(renderer, label, Rect::Make(x - w, top, x + w, top + th), textColor,
                         TextHorizontalAlign::Center);
            }
            return;
        }

        const size_t n = MaxPointCount();
        if (n == 0) return;
        float maxW = 0.0f;
        std::vector<std::wstring> labels(n);
        for (size_t i = 0; i < n; ++i) {
            labels[i] = i < m_categories.size() ? m_categories[i] : std::to_wstring(i + 1);
            maxW = std::max(maxW, TextW(labels[i]));
        }
        const float cell = m_plot.Width() / static_cast<float>(n);
        const size_t skip = std::max<size_t>(1, static_cast<size_t>(std::ceil((maxW + ScaleValue(8.0f)) / std::max(1.0f, cell))));
        for (size_t i = 0; i < n; i += skip) {
            const float x = CategoryX(i);
            DrawText(renderer, labels[i], Rect::Make(x - cell * skip * 0.5f, top, x + cell * skip * 0.5f, top + th),
                     textColor, TextHorizontalAlign::Center);
        }
    }

    std::vector<PointF> BuildPoints(size_t s) const {
        std::vector<PointF> pts;
        const auto& values = m_series[s].values;
        pts.reserve(values.size());
        for (size_t i = 0; i < values.size(); ++i) {
            if (!std::isfinite(values[i])) continue;
            pts.push_back(PointF{PointX(s, i), ValueToY(values[i])});
        }
        return pts;
    }

    std::vector<PointF> BuildSmoothPoints(const std::vector<PointF>& pts) const {
        if (pts.size() < 3) {
            return pts;
        }
        std::vector<PointF> result;
        constexpr int kSteps = 12;
        result.reserve((pts.size() - 1) * kSteps + 1);
        for (size_t i = 0; i + 1 < pts.size(); ++i) {
            const PointF p0 = (i == 0) ? pts[0] : pts[i - 1];
            const PointF p1 = pts[i];
            const PointF p2 = pts[i + 1];
            const PointF p3 = (i + 2 < pts.size()) ? pts[i + 2] : pts[i + 1];
            for (int step = 0; step < kSteps; ++step) {
                const float t = static_cast<float>(step) / static_cast<float>(kSteps);
                const float t2 = t * t;
                const float t3 = t2 * t;
                const float x = 0.5f * ((2.0f * p1.x) +
                                        (-p0.x + p2.x) * t +
                                        (2.0f * p0.x - 5.0f * p1.x + 4.0f * p2.x - p3.x) * t2 +
                                        (-p0.x + 3.0f * p1.x - 3.0f * p2.x + p3.x) * t3);
                float y = 0.5f * ((2.0f * p1.y) +
                                  (-p0.y + p2.y) * t +
                                  (2.0f * p0.y - 5.0f * p1.y + 4.0f * p2.y - p3.y) * t2 +
                                  (-p0.y + 3.0f * p1.y - 3.0f * p2.y + p3.y) * t3);
                y = std::clamp(y, m_plot.top, m_plot.bottom);
                result.push_back(PointF{x, y});
            }
        }
        result.push_back(pts.back());
        return result;
    }

    void DrawLine(IRenderer& renderer, size_t s) const {
        const auto rawPts = BuildPoints(s);
        if (rawPts.empty()) return;
        const bool isSmooth = m_series[s].smooth || smooth;
        const auto pts = isSmooth ? BuildSmoothPoints(rawPts) : rawPts;
        const Color c = SeriesColor(s);
        if (pts.size() >= 2) {
            renderer.DrawPolyline(pts, c, ScaleValue(strokeWidth));
        }
        if (m_series[s].showPoints && !isSmooth) {
            const float r = ScaleValue(3.0f);
            for (const auto& p : rawPts) {
                renderer.FillRoundedRect(Rect::Make(p.x - r, p.y - r, p.x + r, p.y + r), c, r);
            }
        }
    }

    void DrawArea(IRenderer& renderer, size_t s) const {
        const auto rawPts = BuildPoints(s);
        if (rawPts.size() < 2) return;
        const bool isSmooth = m_series[s].smooth || smooth;
        auto pts = isSmooth ? BuildSmoothPoints(rawPts) : rawPts;
        const float zeroY = ValueToY(std::clamp(0.0f, m_yLo, m_yHi));
        float minY = zeroY;
        for (const auto& p : pts) {
            minY = std::min(minY, p.y);
        }
        std::vector<PointF> poly = pts;
        poly.push_back(PointF{pts.back().x, zeroY});
        poly.push_back(PointF{pts.front().x, zeroY});
        const Color baseColor = SeriesColor(s);
        if (m_series[s].areaGradient) {
            Color topFill = baseColor;
            topFill.a = 0.28f;
            Color bottomFill = baseColor;
            bottomFill.a = 0.01f;
            renderer.FillPolygonLinearGradient(poly, minY, zeroY, topFill, bottomFill);
        } else {
            Color fill = baseColor;
            fill.a = 0.25f;
            renderer.FillPolygon(poly, fill);
        }
    }

    void DrawBars(IRenderer& renderer) const {
        std::vector<size_t> bars;
        for (size_t i = 0; i < m_series.size(); ++i) {
            if (m_series[i].visible && m_series[i].type == ChartSeries::Type::Bar) bars.push_back(i);
        }
        if (bars.empty()) return;
        const size_t n = std::max<size_t>(1, MaxPointCount());
        const float cell = m_plot.Width() / static_cast<float>(n);
        const float group = cell * 0.56f;
        const float barW = group / static_cast<float>(bars.size());
        const float zeroY = ValueToY(std::clamp(0.0f, m_yLo, m_yHi));
        for (size_t b = 0; b < bars.size(); ++b) {
            const size_t s = bars[b];
            const ChartSeries& series = m_series[s];
            const Color baseColor = SeriesColor(s);
            const float radius = ScaleValue(series.barRadius);
            for (size_t i = 0; i < series.values.size(); ++i) {
                const float v = series.values[i];
                if (!std::isfinite(v)) continue;
                const float x0 = CategoryX(i) - group * 0.5f + static_cast<float>(b) * barW;
                const Rect barSlot = Rect::Make(x0 + 2.0f, m_plot.top, x0 + barW - 2.0f, zeroY);
                if (series.hasBarTrack && series.barTrackColor.a > 0.001f) {
                    renderer.FillRoundedRect(barSlot, series.barTrackColor, radius);
                }
                const float y = ValueToY(v);
                const bool isHighlighted = (series.highlightIndex >= 0 && static_cast<size_t>(series.highlightIndex) == i);
                const Color barColor = (isHighlighted && series.hasHighlightColor)
                    ? series.highlightColor
                    : baseColor;
                const Rect barRect = Rect::Make(x0 + 2.0f, std::min(y, zeroY), x0 + barW - 2.0f, std::max(y, zeroY));
                if (radius > 0.5f) {
                    renderer.FillRoundedRect(barRect, barColor, radius);
                } else {
                    renderer.FillRect(barRect, barColor);
                }
                // Highlight badge above bar
                if (isHighlighted) {
                    const std::wstring badgeText = FormatNumber(v, 1.0f);
                    const float bw = std::max(ScaleValue(34.0f), TextW(badgeText) + ScaleValue(12.0f));
                    const float bh = ScaleValue(20.0f);
                    const float cx = (barRect.left + barRect.right) * 0.5f;
                    const float by = std::max(m_bounds.top + 2.0f, barRect.top - bh - ScaleValue(4.0f));
                    const Rect badgeRect = Rect::Make(cx - bw * 0.5f, by, cx + bw * 0.5f, by + bh);
                    renderer.FillRoundedRect(badgeRect, barColor, bh * 0.5f);
                    DrawText(renderer, badgeText, badgeRect, ColorFromHex(0xFFFFFF), TextHorizontalAlign::Center, 600);
                }
            }
        }
    }

    void DrawTooltip(IRenderer& renderer) const {
        const size_t idx = static_cast<size_t>(m_hoverIndex);
        std::wstring header;
        if (m_numericX && m_hoverSeries < m_series.size() && idx < m_series[m_hoverSeries].xs.size()) {
            header = FormatNumber(m_series[m_hoverSeries].xs[idx], m_xStep);
        } else {
            header = idx < m_categories.size() ? m_categories[idx] : std::to_wstring(idx + 1);
        }
        std::vector<std::pair<size_t, std::wstring>> lines;
        float maxW = TextW(header);
        for (size_t s = 0; s < m_series.size(); ++s) {
            if (!m_series[s].visible || idx >= m_series[s].values.size()) continue;
            const std::wstring line = m_series[s].name + L": " + FormatNumber(m_series[s].values[idx], m_yStep > 0 ? m_yStep / 10.0f : 1.0f);
            maxW = std::max(maxW, TextW(line) + ScaleValue(16.0f));
            lines.emplace_back(s, line);
        }
        if (lines.empty()) return;

        const float pad = ScaleValue(8.0f);
        const float lineH = TextH() + ScaleValue(2.0f);
        const float w = maxW + pad * 2.0f;
        const float h = lineH * static_cast<float>(lines.size() + 1) + pad * 2.0f;
        float x = m_mouseX + ScaleValue(14.0f);
        float y = m_mouseY - h * 0.5f;
        if (x + w > m_bounds.right) x = m_mouseX - ScaleValue(14.0f) - w;
        x = std::max(x, m_bounds.left);
        y = std::clamp(y, m_bounds.top, std::max(m_bounds.top, m_bounds.bottom - h));

        const Rect box = Rect::Make(x, y, x + w, y + h);
        renderer.FillRoundedRect(box, tooltipBackground, ScaleValue(6.0f));
        renderer.DrawRoundedRect(box, borderColor, 1.0f, ScaleValue(6.0f));
        const float bgLum = (tooltipBackground.r + tooltipBackground.g + tooltipBackground.b) / 3.0f;
        const Color tipValColor = (bgLum > 0.6f) ? ColorFromHex(0x1E293B) : ColorFromHex(0xE6EDF3);
        const Color tipHdrColor = (bgLum > 0.6f) ? ColorFromHex(0x475569) : textColor;
        float ty = y + pad;
        DrawText(renderer, header, Rect::Make(x + pad, ty, x + w - pad, ty + lineH), tipHdrColor,
                 TextHorizontalAlign::Start);
        ty += lineH;
        const float sw = ScaleValue(8.0f);
        for (const auto& [s, line] : lines) {
            const float cy = ty + lineH * 0.5f;
            const Color swatchCol = HasPieOrDonut() ? SliceColor(m_series[s], idx) : SeriesColor(s);
            renderer.FillRect(Rect::Make(x + pad, cy - sw * 0.5f, x + pad + sw, cy + sw * 0.5f), swatchCol);
            DrawText(renderer, line, Rect::Make(x + pad + sw + ScaleValue(6.0f), ty, x + w - pad, ty + lineH),
                     tipValColor, TextHorizontalAlign::Start);
            ty += lineH;
        }
    }

    std::vector<ChartSeries> m_series;
    std::vector<std::wstring> m_categories;
    bool m_manualRange = false;
    float m_yMin = 0.0f;
    float m_yMax = 1.0f;

    Rect m_plot{};
    std::vector<Rect> m_legendRects;
    float m_yLo = 0.0f, m_yHi = 1.0f, m_yStep = 1.0f;
    float m_xLo = 0.0f, m_xHi = 1.0f, m_xStep = 1.0f;
    bool m_numericX = false;

    int m_hoverIndex = -1;
    size_t m_hoverSeries = 0;
    float m_mouseX = 0.0f;
    float m_mouseY = 0.0f;
};
