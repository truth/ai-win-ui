# Office 2016 (Word 2016) Style Demo

- **Branch**: `feature/office-2016-demo` -> merged into `master`
- **Date**: 2026-12-06
- **Stack**: `ai-win-ui` React JSX (`QuickJS-ng` + Skia / Yoga + `windowChrome="custom"`)

## 1. Architecture & Components

### Native Icon Extensions ([`src/ui_icons.h`](../../src/ui_icons.h))
Added 24×24 SVG stroke paths in `LookupIconPath()` for authentic Word 2016 UI commands:
- QAT & Editing: `save`, `undo`, `redo`, `replace`, `table`, `image`, `sidebar`
- Clipboard: `clipboard`, `scissors`, `copy`, `paintbrush`
- Formatting & Navigation: `align-left`, `align-center`, `align-right`, `align-justify`, `list-bullet`, `list-ordered`, `line-spacing`, `lightbulb`, `palette`

### React Application (`react/demos/office_2016_demo/`)
- `theme.ts`: Official Office 2016 themes (`Colorful` `#2B579A`, `White` `#FFFFFF`, `Dark Gray` `#444444`) including two-tone ruler margin/printable colors and `QUICK_STYLES` presets (`Normal`, `No Space`, `Heading 1`, `Heading 2`, `Title`).
- `data/documentData.ts`: Document paragraph model supporting Quick Styles, Font attributes (Bold/Italic/Underline/Strikethrough/Highlight/Color/Size), alignment, bullets/numbering, callouts, and banded Word 2016 tables; plus Ribbon tab (`File`, `Home`, `Insert`, `Design`, `Layout`, `References`, `Review`, `View`) and Backstage template definitions.
- `components/TitleBar.tsx`: Frameless custom title bar (`hitTest="caption"` drag area + `hitTest="client"` buttons) with QAT (`W` badge, Save, Undo, Redo, dropdown), document dirty indicator, live Office Theme switcher, Sign in badge, Ribbon collapse toggle, and Win32 window controls (`minus`/`square`/`x`).
- `components/RibbonBar.tsx`: Seamless active tab merging into the Ribbon surface (`top: 0` border), `Tell me what you want to do...` + `Share`, Home groups (`Clipboard`, `Font` with live color/highlight bars, `Paragraph` with vector alignment/bullets/numbering/`¶` marks, recessed `Styles` gallery + mini scrollbar rail, vertical `Editing` Find/Replace/Select stack), group dialog launcher glyphs, and interactive `Insert` / `Design` / `Layout` / `References` / `Review` / `View` tabs.
- `components/BackstageView.tsx`: Full `File` Backstage view with Info summary, New templates (`Blank`, `Modern Design Brief`, `Executive Memo`), and Account theme selector.
- `components/DocumentWorkspace.tsx`: Optional left Navigation Pane (live keyword filter + Heading outline jump), two-tone horizontal ruler, shadowed A4 page (`shadowBlur={10}`), banded `#2B579A` table rendering, deterministic text column width sizing, and a docked bottom `Edit selected:` inline input bar.
- `components/StatusBar.tsx`: Left document metrics (`Page 1 of 1`, word count, `English (United States)`, active style, status hint) and right view mode icons + interactive zoom slider track (`−` / thumb / `+` / `%`).
- `scripts/run_office_react.ps1` & `scripts/package_react_app.ps1`: Launcher script and `-App office2016` single-file EXE / ZIP packaging support (`office_2016_demo.exe`).

## 2. Verification Results
- **Debug Build (`.\build.ps1 -Configuration Debug`)**: Passed cleanly after `src/ui_icons.h` additions.
- **TypeScript (`bun x tsc --noEmit`)**: 0 errors across `react/demos/office_2016_demo/`.
- **Bundle (`.\scripts\build_react.ps1`)**: `resource/react/office_2016_demo.bundle.js` (`165,110` bytes).
- **Runtime Smoke (`react_demo.exe --bundle resource/react/office_2016_demo.bundle.js --renderer skia`)**: Exit code `0`, zero `[ReactJS ERROR]`; `1298×887` live capture inspected with zero clipped text or header truncation.
- **Unit Tests (`.\build\Debug\react_unit_test.exe`)**: 6/6 PASS (`ALL REACT UNIT TESTS PASSED`).
- **Local CI (`.\scripts\run_ci_local.ps1 -SkipBuild`)**: 7/7 PASS (`Elapsed: 52.5s`).

