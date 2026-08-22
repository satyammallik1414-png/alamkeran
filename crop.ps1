Add-Type -AssemblyName System.Drawing
$srcPath = "C:\Users\Satya\.gemini\antigravity-ide\brain\e534654d-5d65-4948-819d-11e21493b5b6\media__1787382041205.png"
$outPath = "d:\amalkeran\public\images\hero-altar.png"

$src = [System.Drawing.Image]::FromFile($srcPath)

# Start crop slightly inside the photo region (avoid header bar)
$cropX = [int]($src.Width * 0.44)
$cropY = [int]($src.Height * 0.12)
$cropW = $src.Width - $cropX
$cropH = $src.Height - $cropY

$rect = New-Object System.Drawing.Rectangle $cropX, $cropY, $cropW, $cropH
$bmp = New-Object System.Drawing.Bitmap $cropW, $cropH
$g = [System.Drawing.Graphics]::FromImage($bmp)
$destRect = New-Object System.Drawing.Rectangle 0, 0, $cropW, $cropH
$g.DrawImage($src, $destRect, $rect, [System.Drawing.GraphicsUnit]::Pixel)

$g.Dispose()
$src.Dispose()

$bmp.Save($outPath, [System.Drawing.Imaging.ImageFormat]::Png)
$bmp.Dispose()

Write-Output "Successfully saved clean cropped image to $outPath"
