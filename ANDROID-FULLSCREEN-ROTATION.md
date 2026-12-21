# Men Engo Android: Immersive Fullscreen dan Sensor Landscape

Perubahan pada patch ini:

- `android:screenOrientation="sensorLandscape"` agar aplikasi tetap horizontal tetapi dapat berputar ke landscape kiri/kanan mengikuti sensor.
- `MainActivity` menggunakan `SCREEN_ORIENTATION_SENSOR_LANDSCAPE` sebagai pengaturan runtime yang konsisten dengan manifest.
- Status bar dan navigation bar disembunyikan dengan `WindowInsetsControllerCompat`.
- `BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE` mengizinkan panel sistem muncul sementara saat pengguna menggeser dari tepi layar; Android akan menyembunyikannya kembali.
- Immersive mode diterapkan kembali saat `onResume` dan `onWindowFocusChanged(true)`.
- `EdgeToEdge.enable(this)` yang sebelumnya dipanggil dihapus karena konfigurasi inset sekarang ditangani langsung melalui `WindowCompat`.

## Build dan install via USB

Dari PowerShell pada root project:

```powershell
npm run android:usb
```

Script tersebut melakukan build debug, sync Capacitor, memasang APK menggunakan `adb install -r`, dan menjalankan aplikasi. Pastikan perangkat mengizinkan USB debugging dan orientasi otomatis/sensor aktif.
