#pragma once
// Built-in vector icons (<Icon>) and inline SVG path element (<Path>)
// Dual-backend (Skia & Direct2D) vector rendering via IRenderer::DrawSvgPath.

#include "ui_element.h"

#include <algorithm>
#include <string>

class VectorPath : public UIElement {
public:
    VectorPath() = default;
    explicit VectorPath(std::string pathData) : data(std::move(pathData)) {}

    std::string data;
    float viewBoxWidth = 24.0f;
    float viewBoxHeight = 24.0f;
    Color fill = Color{0.0f, 0.0f, 0.0f, 0.0f};
    Color stroke = ColorFromHex(0xEDEDED);
    float strokeWidth = 1.8f;

protected:
    float MeasurePreferredWidth(float availableWidth) const override {
        const float w = ScaleValue(viewBoxWidth > 0.0f ? viewBoxWidth : 24.0f);
        return availableWidth > 0.0f ? std::min(availableWidth, w) : w;
    }

    float MeasurePreferredHeight(float /*width*/) const override {
        return ScaleValue(viewBoxHeight > 0.0f ? viewBoxHeight : 24.0f);
    }

public:
    void Render(IRenderer& renderer) override {
        if (!renderer.IntersectsDirtyRect(m_bounds) || data.empty()) {
            return;
        }
        renderer.DrawSvgPath(
            data,
            viewBoxWidth,
            viewBoxHeight,
            m_bounds,
            fill,
            stroke,
            ScaleValue(strokeWidth));
    }
};

class VectorIcon : public UIElement {
public:
    explicit VectorIcon(std::string iconName = "search") : name(std::move(iconName)) {}

    std::string name = "search";
    float size = 18.0f;
    Color color = ColorFromHex(0xEDEDED);
    Color fill = Color{0.0f, 0.0f, 0.0f, 0.0f};
    float strokeWidth = 2.0f;

    static const char* LookupIconPath(const std::string& iconName, bool& outFilledDefault) {
        outFilledDefault = false;
        if (iconName == "search") {
            return "M11 3a8 8 0 1 0 0 16 8 8 0 1 0 0-16z M21 21l-4.35-4.35";
        }
        if (iconName == "bell") {
            return "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9 M13.73 21a2 2 0 0 1-3.46 0";
        }
        if (iconName == "calendar") {
            return "M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z M16 2v4 M8 2v4 M3 10h18";
        }
        if (iconName == "user") {
            return "M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2 M12 3a4 4 0 1 0 0 8 4 4 0 1 0 0-8z";
        }
        if (iconName == "users" || iconName == "patients") {
            return "M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2 M9 3a4 4 0 1 0 0 8 4 4 0 1 0 0-8z M23 21v-2a4 4 0 0 0-3-3.87 M16 3.13a4 4 0 0 1 0 7.75";
        }
        if (iconName == "check") {
            return "M20 6L9 17l-5-5";
        }
        if (iconName == "check-circle" || iconName == "success") {
            return "M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z M9 12l2 2 4-4";
        }
        if (iconName == "info") {
            return "M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z M12 16v-4 M12 8h.01";
        }
        if (iconName == "alert-circle" || iconName == "danger" || iconName == "error") {
            return "M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z M12 8v4 M12 16h.01";
        }
        if (iconName == "alert-triangle" || iconName == "warning") {
            return "M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z M12 9v4 M12 17h.01";
        }
        if (iconName == "x" || iconName == "close") {
            return "M18 6L6 18 M6 6l12 12";
        }
        if (iconName == "minus" || iconName == "minimize") {
            return "M5 12h14";
        }
        if (iconName == "square" || iconName == "maximize") {
            return "M5 5h14v14H5z";
        }
        if (iconName == "plus") {
            return "M12 5v14 M5 12h14";
        }
        if (iconName == "chevron-down") {
            return "M6 9l6 6 6-6";
        }
        if (iconName == "chevron-up") {
            return "M18 15l-6-6-6 6";
        }
        if (iconName == "chevron-right") {
            return "M9 18l6-6-6-6";
        }
        if (iconName == "chevron-left") {
            return "M15 18l-6-6 6-6";
        }
        if (iconName == "dashboard" || iconName == "grid") {
            return "M3 3h7v7H3z M14 3h7v7h-7z M14 14h7v7h-7z M3 14h7v7H3z";
        }
        if (iconName == "activity" || iconName == "pulse") {
            return "M22 12h-4l-3 9L9 3l-3 9H2";
        }
        if (iconName == "file-text" || iconName == "lab") {
            return "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z M14 2v6h6 M16 13H8 M16 17H8 M10 9H8";
        }
        if (iconName == "pill" || iconName == "pharmacy") {
            return "M10.5 20.5l10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7z M8.5 8.5l7 7";
        }
        if (iconName == "credit-card" || iconName == "billing" || iconName == "revenue") {
            return "M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z M2 10h20";
        }
        if (iconName == "message-square" || iconName == "communications") {
            return "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z";
        }
        if (iconName == "settings") {
            return "M12 8a4 4 0 1 0 0 8 4 4 0 1 0 0-8z M12 2v2 M12 20v2 M4.93 4.93l1.41 1.41 M17.66 17.66l1.41 1.41 M2 12h2 M20 12h2 M4.93 19.07l1.41-1.41 M17.66 6.34l1.41-1.41";
        }
        if (iconName == "sliders") {
            return "M4 21v-7 M4 10V3 M12 21v-9 M12 8V3 M20 21v-5 M20 12V3 M1 14h6 M9 8h6 M17 16h6";
        }
        if (iconName == "inbox" || iconName == "empty") {
            return "M22 12h-6l-2 3h-4l-2-3H2 M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z";
        }
        if (iconName == "help-circle" || iconName == "support") {
            return "M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3 M12 17h.01";
        }
        if (iconName == "trending-up") {
            return "M23 6l-9.5 9.5-5-5L1 18 M17 6h6v6";
        }
        if (iconName == "clock") {
            return "M12 2a10 10 0 1 0 0 20 10 10 0 1 0 0-20z M12 6v6l4 2";
        }
        if (iconName == "filter") {
            return "M22 3H2l8 9.46V19l4 2v-8.54L22 3z";
        }
        if (iconName == "share" || iconName == "referrals") {
            return "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8 M16 6l-4-4-4 4 M12 2v13";
        }
        if (iconName == "heart") {
            return "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z";
        }
        if (iconName == "star") {
            return "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z";
        }
        if (iconName == "more-horizontal") {
            return "M12 11a1 1 0 1 0 0 2 1 1 0 1 0 0-2z M19 11a1 1 0 1 0 0 2 1 1 0 1 0 0-2z M5 11a1 1 0 1 0 0 2 1 1 0 1 0 0-2z";
        }
        if (iconName == "folder") {
            return "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z";
        }
        if (iconName == "file" || iconName == "document") {
            return "M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z M13 2v7h7";
        }
        if (iconName == "home") {
            return "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z M9 22V12h6v10";
        }
        if (iconName == "code") {
            return "M16 18l6-6-6-6 M8 6l-6 6 6 6";
        }
        if (iconName == "database") {
            return "M12 2C6.48 2 2 3.79 2 6v12c0 2.21 4.48 4 10 4s10-1.79 10-4V6c0-2.21-4.48-4-10-4z M2 12c0 2.21 4.48 4 10 4s10-1.79 10-4 M2 6c0 2.21 4.48 4 10 4s10-1.79 10-4";
        }
        if (iconName == "arrow-up-right") {
            return "M7 17L17 7 M7 7h10v10";
        }
        if (iconName == "dot") {
            outFilledDefault = true;
            return "M12 6a6 6 0 1 0 0 12 6 6 0 1 0 0-12z";
        }
        if (iconName == "book" || iconName == "lessons") {
            return "M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5z M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z M6 6h10 M6 10h10";
        }
        if (iconName == "book-open") {
            return "M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z";
        }
        if (iconName == "phone") {
            return "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z";
        }
        if (iconName == "log-out" || iconName == "logout") {
            return "M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4 M16 17l5-5-5-5 M21 12H9";
        }
        if (iconName == "graduation-cap" || iconName == "school" || iconName == "smart") {
            return "M22 10v6 M2 10l10-5 10 5-10 5z M6 12v5c3 3 9 3 12 0v-5";
        }
        if (iconName == "award" || iconName == "assessments") {
            return "M12 15a7 7 0 1 0 0-14 7 7 0 0 0 0 14z M8.21 13.89L7 23l5-3 5 3-1.21-9.12";
        }
        if (iconName == "more-vertical") {
            return "M12 12a1 1 0 1 0 0 1 1 1 0 0 0 0-1z M12 5a1 1 0 1 0 0 1 1 1 0 0 0 0-1z M12 19a1 1 0 1 0 0 1 1 1 0 0 0 0-1z";
        }
        if (iconName == "mail" || iconName == "email") {
            return "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z M22 6l-10 7L2 6";
        }
        if (iconName == "cutout-corner-top") {
            outFilledDefault = true;
            return "M 0 24 A 24 24 0 0 0 24 0 L 24 24 Z";
        }
        if (iconName == "cutout-corner-bottom") {
            outFilledDefault = true;
            return "M 0 0 A 24 24 0 0 1 24 24 L 24 0 Z";
        }
        if (iconName == "save") {
            return "M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z M17 21v-8H7v8 M7 3v5h8";
        }
        if (iconName == "undo") {
            return "M9 14L4 9l5-5 M20 20v-7a4 4 0 0 0-4-4H4";
        }
        if (iconName == "redo") {
            return "M15 14l5-5-5-5 M4 20v-7a4 4 0 0 1 4-4h12";
        }
        if (iconName == "clipboard") {
            return "M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2 M9 2h6a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z";
        }
        if (iconName == "scissors") {
            return "M6 6a3 3 0 1 0 0 6 3 3 0 1 0 0-6z M6 12a3 3 0 1 0 0 6 3 3 0 1 0 0-6z M20 4L8.12 15.88 M14.47 14.48L20 20 M8.12 8.12L12 12";
        }
        if (iconName == "copy") {
            return "M9 9h11a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2z M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1";
        }
        if (iconName == "paintbrush") {
            return "M18.37 2.63L14 7l-1.59-1.59a2 2 0 0 0-2.82 0L8 7l9 9 1.59-1.59a2 2 0 0 0 0-2.82L17 10l4.37-4.37a2.12 2.12 0 1 0-3-3z M9 8c-2 3-4 3.5-7 4l8 10c2-1 6-5 6-7";
        }
        if (iconName == "align-left") {
            return "M3 6h18 M3 10h12 M3 14h18 M3 18h12";
        }
        if (iconName == "align-center") {
            return "M3 6h18 M6 10h12 M3 14h18 M6 18h12";
        }
        if (iconName == "align-right") {
            return "M3 6h18 M9 10h12 M3 14h18 M9 18h12";
        }
        if (iconName == "align-justify") {
            return "M3 6h18 M3 10h18 M3 14h18 M3 18h18";
        }
        if (iconName == "list-bullet") {
            return "M8 6h13 M8 12h13 M8 18h13 M3 6h1 M3 12h1 M3 18h1";
        }
        if (iconName == "list-ordered") {
            return "M10 6h11 M10 12h11 M10 18h11 M4 6h1v4 M4 10h2 M6 18H4c0-1 2-2 2-3s-1-1.5-2-1";
        }
        if (iconName == "line-spacing") {
            return "M11 6h10 M11 12h10 M11 18h10 M5 5v14 M3 7l2-2 2 2 M3 17l2 2 2-2";
        }
        if (iconName == "lightbulb") {
            return "M9 18h6 M10 22h4 M12 2a7 7 0 0 0-4 12.74V17h8v-2.26A7 7 0 0 0 12 2z";
        }
        if (iconName == "palette") {
            return "M12 2a10 10 0 0 0 0 20c1.5 0 2.5-1 2.5-2.2 0-.6-.2-1.1-.6-1.5-.3-.4-.5-.9-.5-1.4 0-1.1.9-2 2-2h2.6A4 4 0 0 0 22 11c0-5-4.5-9-10-9z M7.5 10.5h.01 M10.5 7.5h.01 M14.5 7.5h.01 M17.5 10.5h.01";
        }
        if (iconName == "table") {
            return "M3 5h18v14H3z M3 10h18 M3 14h18 M9 5v14 M15 5v14";
        }
        if (iconName == "replace") {
            return "M4 7h11 M12 4l3 3-3 3 M20 17H9 M12 14l-3 3 3 3";
        }
        if (iconName == "image") {
            return "M3 5h18v14H3z M8.5 10a1.5 1.5 0 1 0 0-3 1.5 1.5 0 1 0 0 3z M21 16l-5-5-6 6-3-3-4 4";
        }
        if (iconName == "sidebar") {
            return "M3 4h18v16H3z M9 4v16";
        }
        if (iconName == "bar-chart") {
            return "M12 20V10 M18 20V4 M6 20v-4";
        }
        if (iconName == "shopping-bag") {
            return "M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z M3 6h18 M16 10a4 4 0 0 1-8 0";
        }
        if (iconName == "megaphone") {
            return "M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z M15 8.83a5 5 0 0 1 0 6.34 M18 6a9 9 0 0 1 0 12";
        }
        if (iconName == "layers") {
            return "M12 2L2 7l10 5 10-5-10-5z M2 17l10 5 10-5 M2 12l10 5 10-5";
        }
        if (iconName == "trending-down") {
            return "M23 18l-9.5-9.5-5 5L1 6 M17 18h6v-6";
        }
        if (iconName == "sparkles") {
            return "M12 3l1.5 4.5L18 9l-4.5 1.5L12 15l-1.5-4.5L6 9l4.5-1.5z M19 16l.75 2.25L22 19l-2.25.75L19 22l-.75-2.25L16 19l2.25-.75z";
        }
        if (iconName == "arrow-left") {
            return "M19 12H5 M12 19l-7-7 7-7";
        }
        if (iconName == "map-pin") {
            return "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z M12 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6z";
        }
        if (iconName == "truck") {
            return "M1 3h15v13H1z M16 8h4l3 3v5h-7V8z M5.5 18.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z M18.5 18.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z";
        }
        if (iconName == "printer") {
            return "M6 9V2h12v7 M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2 M6 14h12v8H6z";
        }
        if (iconName == "rotate-ccw") {
            return "M1 4v6h6 M3.51 15a9 9 0 1 0 2.13-9.36L1 10";
        }
        if (iconName == "edit") {
            return "M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7 M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z";
        }
        // Fallback: circle
        return "M12 4a8 8 0 1 0 0 16 8 8 0 1 0 0-16z";
    }

protected:
    float MeasurePreferredWidth(float availableWidth) const override {
        const float w = ScaleValue(size);
        return availableWidth > 0.0f ? std::min(availableWidth, w) : w;
    }

    float MeasurePreferredHeight(float /*width*/) const override {
        return ScaleValue(size);
    }

public:
    void Render(IRenderer& renderer) override {
        if (!renderer.IntersectsDirtyRect(m_bounds)) {
            return;
        }
        bool filledDefault = false;
        const char* pathData = LookupIconPath(name, filledDefault);
        if (!pathData) {
            return;
        }
        const Color effectiveFill = (fill.a > 0.001f) ? fill : (filledDefault ? color : Color{0.0f, 0.0f, 0.0f, 0.0f});
        const Color effectiveStroke = filledDefault ? Color{0.0f, 0.0f, 0.0f, 0.0f} : color;
        renderer.DrawSvgPath(
            pathData,
            24.0f,
            24.0f,
            m_bounds,
            effectiveFill,
            effectiveStroke,
            ScaleValue(strokeWidth));
    }
};
