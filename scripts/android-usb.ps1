$ErrorActionPreference = 'Stop'

$projectRoot = Split-Path -Parent $PSScriptRoot
Set-Location $projectRoot

Write-Host "=== Men Engo: Build APK + USB Install ===" -ForegroundColor Cyan

if (-not (Get-Command npm -ErrorAction SilentlyContinue)) {
    throw "npm tidak ditemukan. Install Node.js terlebih dahulu."
}

Write-Host "`n[1/5] Build frontend..." -ForegroundColor Yellow
npm run build
if ($LASTEXITCODE -ne 0) { throw "npm run build gagal." }

Write-Host "`n[2/5] Sinkronisasi Capacitor Android..." -ForegroundColor Yellow
npx cap sync android
if ($LASTEXITCODE -ne 0) { throw "npx cap sync android gagal." }

Write-Host "`n[3/5] Build APK debug..." -ForegroundColor Yellow
Push-Location (Join-Path $projectRoot 'android')
try {
    & .\gradlew.bat assembleDebug
    if ($LASTEXITCODE -ne 0) { throw "Gradle assembleDebug gagal." }
}
finally {
    Pop-Location
}

$apk = Join-Path $projectRoot 'android/app/build/outputs/apk/debug/app-debug.apk'
if (-not (Test-Path $apk)) { throw "APK tidak ditemukan: $apk" }

Write-Host "`n[4/5] Salin APK ke bundle/target..." -ForegroundColor Yellow
$targetDir = Join-Path $projectRoot 'bundle/target'
New-Item -ItemType Directory -Force $targetDir | Out-Null
$targetApk = Join-Path $targetDir 'Men-Engo-Android-debug.apk'
Copy-Item $apk $targetApk -Force
Write-Host "APK siap: $targetApk" -ForegroundColor Green

Write-Host "`n[5/5] Instal ke perangkat Android melalui USB..." -ForegroundColor Yellow
if (-not (Get-Command adb -ErrorAction SilentlyContinue)) {
    Write-Warning "adb tidak ditemukan di PATH. APK sudah dibuat, tetapi belum diinstal. Tambahkan Android SDK platform-tools ke PATH."
    exit 0
}

$deviceOutput = & adb devices
$devices = @($deviceOutput | Select-String '^([^\s]+)\s+device$' | ForEach-Object { $_.Matches[0].Groups[1].Value })
$serial = $env:ANDROID_SERIAL

if ($serial) {
    if ($serial -notin $devices) { throw "ANDROID_SERIAL '$serial' tidak ditemukan. Jalankan adb devices." }
} elseif ($devices.Count -eq 1) {
    $serial = $devices[0]
} elseif ($devices.Count -gt 1) {
    Write-Host "Perangkat yang terhubung: $($devices -join ', ')"
    throw "Lebih dari satu perangkat terdeteksi. Set `$env:ANDROID_SERIAL='serial-perangkat' lalu jalankan ulang."
} else {
    Write-Warning "Tidak ada perangkat Android terdeteksi. APK sudah dibuat di $targetApk. Aktifkan USB debugging dan jalankan ulang script."
    exit 0
}

& adb -s $serial install -r $targetApk
if ($LASTEXITCODE -ne 0) {
    throw "Instalasi gagal. Jika muncul INSTALL_FAILED_UPDATE_INCOMPATIBLE, APK lama dan baru ditandatangani dengan kunci berbeda."
}

Write-Host "Menjalankan Men Engo..." -ForegroundColor Yellow
& adb -s $serial shell monkey -p com.example.app 1
if ($LASTEXITCODE -ne 0) {
    Write-Warning "APK terinstal, tetapi perintah auto-launch gagal. Buka Men Engo dari HP."
}

Write-Host "`nSelesai. Men Engo sudah dibuild dan dikirim ke perangkat." -ForegroundColor Green
