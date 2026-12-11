# expo-widgets: `createLiveActivity` at module scope throws on Android

Minimal repro for a launch crash on Android with Expo SDK 58 (`expo` 58.1.2, `expo-widgets` 58.0.32).

`createLiveActivity` is documented as iOS only (`@platform ios`), and apps commonly call it once at module scope. On Android that call throws `undefined cannot be used as a constructor` as soon as the module is imported.

## Steps

1. `npm install`
2. `npx expo run:android` (a development build; the report that led to this was a release build)
3. The app fails at launch with the exception above.

`LiveActivity.tsx` is the only file added to the blank template, and `App.js` imports it. The widgets plugin is in `app.json`.

## Where it comes from

- `packages/expo-widgets/src/Widgets.ts`: the `LiveActivityFactory` constructor runs `new ExpoWidgetsModule.LiveActivityFactory(name, layout)` with no platform check.
- `packages/expo-widgets/android/.../WidgetsModule.kt` defines `Widget`, `CustomNotificationFactory` and `CustomNotification`, and no `LiveActivityFactory`, so the constructor is `undefined` on Android.

## Not checked here

This was built on a Mac with no Android SDK, so the crash itself was not re-run on an emulator for these versions. The `.kt` and `.ts` sources above were read on the `sdk-58` branch, and `npx expo export --platform android` builds the bundle without errors.

A fix is open at expo/expo#53059.
