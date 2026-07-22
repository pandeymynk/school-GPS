# Categorize and rename images in public/renamed_website_images based on mapping src keywords
$mappingPath = '.\scripts\image-mapping.json'
if (-not (Test-Path $mappingPath)) { Write-Error "Mapping file not found: $mappingPath"; exit 1 }
$map = Get-Content -Raw $mappingPath | ConvertFrom-Json
# helper categories and keywords (ordered)
$categories = @(
  @{ name='physics-lab'; keywords=@('physics','physics lab','physicslab') },
  @{ name='chemistry-lab'; keywords=@('chemistry','chemistrylab','chem') },
  @{ name='biology-lab'; keywords=@('biolab','biology','bio') },
  @{ name='computer-lab'; keywords=@('computer','computer lab','computerlab') },
  @{ name='library'; keywords=@('library','lib','lib1','library2') },
  @{ name='music-room'; keywords=@('music','drum','msuic','music roo','music room') },
  @{ name='sports'; keywords=@('sport','sports') },
  @{ name='medical-room'; keywords=@('restroom','medical','clinic') },
  @{ name='auditorium'; keywords=@('gallery web','gallery','auditorium') },
  @{ name='smart-classes'; keywords=@('smart','smartclasses') },
  @{ name='teachers-staff'; keywords=@('teacher','teachers','staff') },
  @{ name='events'; keywords=@('award','celebration','independence','ward') },
  @{ name='campus'; keywords=@('school','nature','shaping','campus','grounds') },
  @{ name='gallery-whatsapp'; keywords=@('whatsapp','what-app') }
)
# create a dictionary to hold counters
$counters = @{}
foreach ($c in $categories) { $counters[$c.name] = 0 }
# function to find category by src or dst
function Get-Category { param($src, $dst) 
  $combined = "$src `n $dst".ToLower()
  foreach ($c in $categories) {
    foreach ($k in $c.keywords) {
      if ($combined -like "*${k}*") { return $c.name }
    }
  }
  return 'uncategorized'
}
# ensure renamed folder exists
$folder = '.\public\renamed_website_images'
if (-not (Test-Path $folder)) { New-Item -ItemType Directory -Path $folder | Out-Null }
$renamed = @()
foreach ($m in $map.mappings) {
  $src = $m.src
  $dst = $m.dst
  $dstFull = Join-Path (Get-Location) $dst
  if (-not (Test-Path -LiteralPath $dstFull)) { Write-Host "Skipping missing dst file: $dstFull"; continue }
  $category = Get-Category $src $dst
  if ($category -eq 'uncategorized') { $category = 'gallery' }
  # skip if already matches category-<num>
  $fileName = Split-Path $dst -Leaf
  if ($fileName -match "^$category-\d+\.[a-z]{1,4}$") { continue }
  $ext = [System.IO.Path]::GetExtension($fileName).ToLower()
  do {
    $counters[$category] = $counters[$category] + 1
    $newName = "$category-$("{0:D3}" -f $counters[$category])$ext"
    $newRel = Join-Path 'public/renamed_website_images' $newName
    $newFull = Join-Path (Get-Location) $newRel
  } while (Test-Path -LiteralPath $newFull)
  Move-Item -LiteralPath $dstFull -Destination $newFull -Force
  Write-Host "Renamed: $dst -> $newRel"
  # update mapping entry
  $m.dst = $newRel
  $renamed += @{ old=$dst; new=$newRel }
}
# write mapping back
$map | ConvertTo-Json -Depth 10 | Out-File -FilePath $mappingPath -Encoding UTF8
Write-Host "Renamed $($renamed.Count) files. Mapping updated at $mappingPath"
# show a sample
Write-Host '--- Sample renamed files (first 50) ---'
Get-ChildItem -LiteralPath $folder | Select-Object -First 50 | ForEach-Object { Write-Host $_.Name }
