# Run this script from the repository root using PowerShell
# It copies files from legacy folders into public/renamed_website_images with normalized names.
$root = Get-Location
$rootPath = $root.Path
$map = Get-Content -Raw -Path (Join-Path $rootPath 'scripts\image-mapping.json') | ConvertFrom-Json
foreach ($m in $map.mappings) {
  $src = Join-Path $rootPath $m.src
  $dst = Join-Path $rootPath $m.dst
  $dstDir = Split-Path $dst -Parent
  if (-not (Test-Path $dstDir)) { New-Item -ItemType Directory -Path $dstDir -Force | Out-Null }
  if (Test-Path $src) {
    Copy-Item -LiteralPath $src -Destination $dst -Force
    Write-Host "Copied $src -> $dst"
  } else {
    Write-Host "MISSING: $src" -ForegroundColor Yellow
  }
}
Write-Host "Done. Verify files under public/renamed_website_images" -ForegroundColor Green
