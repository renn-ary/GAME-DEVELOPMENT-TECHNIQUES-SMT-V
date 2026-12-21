# Men Engo - Android Touch Controls

Android uses a native touch overlay that sends the same game actions consumed by the existing gameplay input system. Desktop keyboard/mouse and gamepad handling remain unchanged.

- Left virtual joystick: movement.
- Right-side swipe area: camera look.
- RUN: hold to run.
- CROUCH: toggle crouch.
- USE: shown only when an interactable is focused; disabled during The Hush.
- LIGHT: flashlight toggle.
- BAG / LOG / II: inventory, journal and pause.

The overlay is created only when `Capacitor.getPlatform() === 'android'` and is visible only while gameplay is accepting player input. It is hidden for menus, pause screens, documents, cutscenes and other input-locked states.

Build and install over USB with `npm run android:usb`.
