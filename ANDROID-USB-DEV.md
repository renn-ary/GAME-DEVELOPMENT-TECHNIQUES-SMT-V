# Men Engo Android: Landscape dan USB Development

## Orientasi layar

Aplikasi Android menggunakan `sensorLandscape` pada `AndroidManifest.xml` dan `setRequestedOrientation(ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE)` pada `MainActivity.java`. Dengan demikian, aplikasi tetap landscape tetapi dapat berputar antara landscape kiri dan landscape kanan mengikuti sensor posisi perangkat. Mode portrait tidak diizinkan.

## Immersive fullscreen

`MainActivity.java` menyembunyikan status bar (jam, baterai, notifikasi) dan navigation bar menggunakan `WindowInsetsControllerCompat`. Perilakunya `BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE`: pengguna dapat menggeser dari tepi layar untuk menampilkan panel sistem sementara, lalu Android menyembunyikannya kembali. Mode fullscreen diterapkan saat aplikasi dibuka, saat kembali aktif, dan saat jendela mendapatkan fokus kembali.

## Persiapan USB (sekali saja)

1. Aktifkan Developer options pada HP Android (ketuk Build number 7 kali pada About phone).
2. Aktifkan USB debugging.
3. Hubungkan HP ke laptop menggunakan kabel USB yang mendukung data.
4. Terima dialog Allow USB debugging pada HP.
5. Pastikan Android SDK Platform-Tools terpasang dan `adb` tersedia di PATH.
6. Dari terminal project, cek koneksi dengan `adb devices`. Status perangkat harus `device`, bukan `unauthorized`.

## Build, install, dan jalankan sekaligus

Dari PowerShell di folder utama project:

```powershell
npm run android:usb
```

Script akan menjalankan `npm run build`, `npx cap sync android`, Gradle `assembleDebug`, menyalin APK ke `bundle/target/Men-Engo-Android-debug.apk`, memasangnya dengan `adb install -r`, lalu mencoba membuka game.

Setelah perubahan source berikutnya, cukup jalankan perintah yang sama lagi. Gunakan application ID dan debug signing key yang sama agar instalasi dapat diperbarui tanpa menghapus data aplikasi.

## Jika lebih dari satu perangkat terhubung

```powershell
$env:ANDROID_SERIAL = "SERIAL_DARI_ADB_DEVICES"
npm run android:usb
```

## Catatan penting

- `adb install -r` mempertahankan data aplikasi selama application ID dan sertifikat penandatanganan APK cocok.
- Jika APK lama dipasang dari build release atau ditandatangani dengan kunci berbeda, Android dapat menolak update dengan `INSTALL_FAILED_UPDATE_INCOMPATIBLE`. Jangan uninstall sebelum memastikan data save sudah dicadangkan, karena uninstall dapat menghapus data lokal.
- Script ini membuat APK **debug** untuk pengembangan lewat USB. Untuk distribusi ke pengguna, buat APK release yang ditandatangani dengan release keystore.
