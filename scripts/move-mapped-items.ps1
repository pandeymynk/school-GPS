$map = Get-Content -Raw ".\scripts\image-mapping.json" | ConvertFrom-Json
foreach ($m in $map.mappings) {
  $srcPath = Join-Path (Get-Location) $m.src
  if (Test-Path -LiteralPath $srcPath) {
    $dstPath = Join-Path (Get-Location) $m.dst
    $dstDir = Split-Path $dstPath -Parent
    New-Item -ItemType Directory -Force -Path $dstDir | Out-Null
    Move-Item -LiteralPath $srcPath -Destination $dstPath -Force
    Write-Host "Moved: $srcPath -> $dstPath"
  } else {
    Write-Host "MISSING: $srcPath"
  }
}
Write-Host '--- Remaining files in public/images (first 50) ---'
Get-ChildItem -LiteralPath '.\public\images' | Select-Object -First 50 | ForEach-Object { Write-Host $_.Name }
Write-Host '--- Remaining files in public/latest_images (first 50) ---'
Get-ChildItem -LiteralPath '.\public\latest_images' | Select-Object -First 50 | ForEach-Object { Write-Host $_.Name }
Write-Host '--- Remaining files in public/new images (first 50) ---'
Get-ChildItem -LiteralPath '.\public\new images' | Select-Object -First 50 | ForEach-Object { Write-Host $_.Name }
