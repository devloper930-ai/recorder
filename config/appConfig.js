export const APP_CONFIG = Object.freeze({
  name: 'FrameDock',
  version: '0.1.0',
  description: 'Lightweight Windows desktop screen recorder.',
  theme: Object.freeze({
    mode: 'dark-only',
    paletteName: 'Graphite & Olive',
  }),
  typography: Object.freeze({
    // Centralized font stacks so licensed commercial fonts can be swapped in cleanly later.
    uiFontFamily:
      '"Segoe UI Variable Text", "Segoe UI", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif',
    displayFontFamily:
      '"Segoe UI Variable Display", "Segoe UI", -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif',
    monoFontFamily:
      '"Cascadia Mono", Consolas, "Courier New", monospace',
  }),
  compatibility: Object.freeze({
    electronMajor: 22,
    supportedWindowsVersions: [
      'Windows 7 (SP1 recommended, x64 / x86)',
      'Windows 8 / 8.1',
      'Windows 10',
      'Windows 11',
    ],
    limitations: [
      'Pinned to Electron 22.3.27 (Chromium 108) because Electron 23+ dropped Windows 7, 8, and 8.1 support.',
      'Electron 22 reached upstream EOL on October 10, 2023; only load trusted local bundled UI.',
      'Windows 7 SHA-256 code-signing validation requires KB4474419 for signed installers.',
      'Legacy Windows 7 GPU drivers may require launching with --disable-gpu if rendering glitches occur.',
    ],
  }),
});
