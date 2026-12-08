param(
    [ValidateSet("skia", "direct2d")]
    [string]$Renderer = "skia",
    [ValidateSet("Debug", "Release")]
    [string]$Configuration = "Debug",
    [switch]$Watch,
    [switch]$SkipBuild
)

$ErrorActionPreference = "Stop"

& (Join-Path $PSScriptRoot "run_react_demo.ps1") `
    -Entry "react/demos/nexora_glass_dashboard/index.tsx" `
    -BundleOut "resource/react/nexora_glass_dashboard.bundle.js" `
    -Renderer $Renderer `
    -Configuration $Configuration `
    -Watch:$Watch `
    -SkipBuild:$SkipBuild

