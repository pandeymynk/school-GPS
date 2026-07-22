# Scans public image folders, normalizes filenames, moves files to renamed_website_images, and appends mappings
$folders = @('.\public\images', '.\public\latest_images', '.\public\new images')
$mappingPath = '.\scripts\image-mapping.json'
$map = @{}
if (Test-Path $mappingPath) { $map = Get-Content -Raw $mappingPath | ConvertFrom-Json } else { $map = @{ mappings = @() } }
$existing = @{}
foreach ($m in $map.mappings) { $existing[$m.src.ToLower()] = $true }
$newMappings = @()
foreach ($folder in $folders) {
  if (-not (Test-Path $folder)) { continue }
  Get-ChildItem -LiteralPath $folder -File | ForEach-Object {
    $srcRel = (Join-Path $folder $_.Name) -replace "^\\.\\\\",""
    $srcKey = $srcRel.ToLower()
    if ($existing.ContainsKey($srcKey)) { return }
    # normalize filename
    $name = $_.Name
    $ext = $_.Extension
    $base = [System.IO.Path]::GetFileNameWithoutExtension($name)
    $norm = $base.ToLower()
    $norm = $norm -replace "[\\s,]+","-"
    $norm = $norm -replace "[^a-z0-9\-]","-"
    $norm = $norm -replace "-+","-"
    $norm = $norm.Trim('-')
    if ([string]::IsNullOrWhiteSpace($norm)) { $norm = "image" }
    $dstRel = "public/renamed_website_images/" + $norm + $ext.ToLower()
    $srcFull = (Resolve-Path -LiteralPath (Join-Path $PWD $srcRel)).Path
    $dstFull = Join-Path $PWD $dstRel
    $dstDir = Split-Path $dstFull -Parent
    New-Item -ItemType Directory -Force -Path $dstDir | Out-Null
    Move-Item -LiteralPath $srcFull -Destination $dstFull -Force
    Write-Host "Moved: $srcFull -> $dstFull"
    $newObj = @{ src = $srcRel; dst = $dstRel }
    $map.mappings += $newObj
    $existing[$srcKey] = $true
    $newMappings += $newObj
  }
}
# write back mapping json (pretty)
$map | ConvertTo-Json -Depth 10 | Out-File -FilePath $mappingPath -Encoding UTF8
Write-Host "Appended $($newMappings.Count) new mappings to $mappingPath"
# show sample of renamed folder
Write-Host '--- renamed_website_images (first 50) ---'
Get-ChildItem -LiteralPath '.\public\renamed_website_images' | Select-Object -First 50 | ForEach-Object { Write-Host $_.Name }
