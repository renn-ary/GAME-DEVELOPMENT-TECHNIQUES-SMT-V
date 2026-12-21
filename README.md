# Men Engo - Menu UX patch

Patch files for the existing project:
- `ui/MainMenu.ts`: Android KELUAR calls Capacitor `App.exitApp()`; Windows keeps the existing `actions.quit()` path.
- `ui/PauseMenu.ts`: adds a scoped class for Android pause-menu styling.
- `ui/ui.css`: increases typography and touch target sizes only for Android Main Menu and Pause Menu; suppresses blue tap highlight and text selection.
- `package.json`: adds `@capacitor/app` compatible with Capacitor 9.

## Apply
Copy the files into the matching locations in the complete project, replacing the existing files. Then run:

```powershell
npm install
npx cap sync android
npm run android:usb
```

## Important source completeness note
The uploaded `men engo.zip` did not contain the game source entry files (for example `src/`, `vite.config.ts`, `tsconfig.json`, or the scripts directory). Therefore this patch is not a full replacement project and a complete build could not be run from the uploaded archive alone. Apply it to the complete working project folder.
