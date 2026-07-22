$renames = @(
  @('public\renamed_website_images\sports-activities-mobile.jpg', 'public\renamed_website_images\sports-activities-001.jpg'),
  @('public\renamed_website_images\sports-001.jpg', 'public\renamed_website_images\sports-activities-002.jpg'),
  @('public\renamed_website_images\sports-kabaddi-2.jpg', 'public\renamed_website_images\sports-activities-kabaddi-2.jpg'),
  @('public\renamed_website_images\sports-kabaddi-3.jpg', 'public\renamed_website_images\sports-activities-kabaddi-3.jpg'),
  @('public\renamed_website_images\sports-kabaddi-4.jpg', 'public\renamed_website_images\sports-activities-kabaddi-4.jpg'),
  @('public\renamed_website_images\sports-gallery-01.jpg', 'public\renamed_website_images\sports-activities-gallery-01.jpg'),
  @('public\renamed_website_images\sports-gallery-02.jpg', 'public\renamed_website_images\sports-activities-gallery-02.jpg'),
  @('public\renamed_website_images\sports-gallery-03.jpg', 'public\renamed_website_images\sports-activities-gallery-03.jpg'),
  @('public\renamed_website_images\sports-gallery-04.jpg', 'public\renamed_website_images\sports-activities-gallery-04.jpg'),
  @('public\renamed_website_images\sports-gallery-05.jpg', 'public\renamed_website_images\sports-activities-gallery-05.jpg'),
  @('public\renamed_website_images\sports-gallery-06.jpg', 'public\renamed_website_images\sports-activities-gallery-06.jpg'),
  @('public\renamed_website_images\sports-gallery-07.jpg', 'public\renamed_website_images\sports-activities-gallery-07.jpg'),
  @('public\renamed_website_images\sports-gallery-08.jpg', 'public\renamed_website_images\sports-activities-gallery-08.jpg'),
  @('public\renamed_website_images\sports-gallery-09.jpg', 'public\renamed_website_images\sports-activities-gallery-09.jpg')
)
foreach ($pair in $renames) {
  $src = Join-Path (Get-Location) $pair[0]
  $dst = Join-Path (Get-Location) $pair[1]
  if (Test-Path -LiteralPath $src) {
    Move-Item -LiteralPath $src -Destination $dst -Force
    Write-Host "Moved: $src -> $dst"
  } else {
    Write-Host "MISSING: $src"
  }
}
Write-Host '--- sports files now ---'
Get-ChildItem -LiteralPath '.\public\renamed_website_images' -Filter 'sports*' | Sort-Object Name | ForEach-Object { Write-Host $_.Name }
