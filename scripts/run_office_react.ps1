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
    -Entry "react/demos/office_2016_demo/index.tsx" `
    -BundleOut "resource/react/office_2016_demo.bundle.js" `
    -Renderer $Renderer `
    -Configuration $Configuration `
    -Watch:$Watch `
    -SkipBuild:$SkipBuild

