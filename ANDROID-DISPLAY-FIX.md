# Men Engo Android display/layout fix

This patch keeps the shared game art direction and adds compact landscape rules only for coarse-pointer devices with a short landscape viewport. Desktop Windows styles are not changed by these rules.

## Changes
- `index.html`: adds `viewport-fit=cover` so the WebView can use the full display viewport.
- `android/app/src/main/java/com/example/app/MainActivity.java`: keeps sensor landscape and immersive system bars, and opts into Android's short-edge display cutout area on Android 9+.
- `src/ui/ui.css`: adds a compact landscape mobile layout for the main menu, preventing the footer from overlapping the final menu item and keeping menu content within the available height. Dialog panels also remain scrollable when needed.

## Build and install
From the project root on Windows, with the phone connected and USB debugging enabled:

```powershell
npm run android:usb
```

The build script should install the debug APK over the existing app using `adb install -r`.

If a device still reserves a black area around a camera cutout, that can be controlled by the Android manufacturer/OS and must be checked on that device. This patch requests the supported short-edge cutout layout; it cannot force a manufacturer to expose physically unavailable pixels.
