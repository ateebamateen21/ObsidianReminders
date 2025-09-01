# Copilot Instructions for ObsidianReminders

## Project Overview
- **Type:** React Native mobile app (bootstrapped with `@react-native-community/cli`)
- **Platforms:** Android and iOS (see `android/` and `ios/` folders)
- **Entry Point:** `App.tsx` (main app logic and UI)
- **Build System:** Metro (JS bundler), Gradle (Android), Xcode/CocoaPods (iOS)

## Key Workflows
- **Start Metro Bundler:**
  - `npm start` or `yarn start` (from project root)
- **Run on Android:**
  - `npm run android` or `yarn android`
- **Run on iOS:**
  - `bundle install` (first time, to set up CocoaPods)
  - `bundle exec pod install` (after native deps change)
  - `npm run ios` or `yarn ios`
- **Edit & Hot Reload:**
  - Edit `App.tsx` and save; app reloads via Fast Refresh
  - Full reload: Android: double-press `R` or `Ctrl+M` → Reload; iOS: press `R` in simulator

## Project Structure
- `App.tsx`: Main app component
- `android/`, `ios/`: Native platform code and configs
- `__tests__/App.test.tsx`: Example test (Jest)
- `package.json`: Scripts, dependencies
- `babel.config.js`, `tsconfig.json`: Build and type configs

## Patterns & Conventions
- **TypeScript:** Use `.tsx` for React components, `.ts` for logic
- **Testing:** Jest is set up; add tests in `__tests__/`
- **Native Modules:** Add/modify native code in `android/app/` or `ios/ObsidianReminders/`
- **Dependencies:** Use npm or yarn; for iOS native deps, use Bundler + CocoaPods
- **No custom Redux/MobX/etc.**: State management is not customized (default React state/hooks)

## Integration & External Dependencies
- **React Native core** (see `package.json`)
- **Metro** for JS bundling
- **Gradle** (Android), **CocoaPods** (iOS)
- **No custom backend/service integration** is present by default

## Examples
- To add a new screen, create a new component in the root or a `components/` folder and import it in `App.tsx`.
- To add a native dependency, update `package.json` and follow iOS/Android linking steps.

## References
- See `README.md` for full setup and troubleshooting
- See [React Native docs](https://reactnative.dev/docs/getting-started) for platform-specific details

---

**If you add new workflows, patterns, or conventions, update this file to keep AI agents productive!**
