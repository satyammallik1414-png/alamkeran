Add-Type -AssemblyName System.Drawing
$srcPath = "C:\Users\Satya\.gemini\antigravity-ide\brain\e534654d-5d65-4948-819d-11e21493b5b6\media__1787382041205.png"
$outPath = "d:\amalkeran\public\images\about-portrait.png"

$src = [System.Drawing.Image]::FromFile($srcPath)

# Crop around Amal Keran's face, upper body, and hands at table
$cropX = [int]($src.Width * 0.58)
$cropY = [int]($src.Height * 0.16)
$cropW = [int]($src.Width * 0.35)
$cropH = [int]($src.Height * 0.70)

$rect = New-Object System.Drawing.Rectangle $cropX, $cropY, $cropW, $cropH
$bmp = New-Object System.Drawing.Bitmap $cropW, $cropH
$g = [System.Drawing.Graphics]::FromImage($bmp)
$destRect = New-Object System.Drawing.Rectangle 0, 0, $cropW, $cropH
$g.DrawImage($src, $destRect, $rect, [System.Drawing.GraphicsUnit]::Pixel)

$g.Dispose()
$src.Dispose()

$bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()

Write-Output "Successfully saved about-portrait.png to $outPath"
