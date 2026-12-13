import { APP_CONFIG } from '../../config/appConfig.js';

function getPreloadApi() {
  if (typeof window !== 'undefined' && window.frameDock) {
    return window.frameDock;
  }
  return null;
}

export function isDesktopRuntime() {
  return Boolean(getPreloadApi());
}

export async function minimizeWindow() {
  const api = getPreloadApi();
  if (api?.windowControls?.minimize) {
    await api.windowControls.minimize();
  }
}

export async function toggleMaximizeWindow() {
  const api = getPreloadApi();
  if (api?.windowControls?.toggleMaximize) {
    return api.windowControls.toggleMaximize();
  }
  return { isMaximized: false };
}

export async function closeWindow() {
  const api = getPreloadApi();
  if (api?.windowControls?.close) {
    await api.windowControls.close();
  }
}

export async function getWindowState() {
  const api = getPreloadApi();
  if (api?.windowControls?.getState) {
    return api.windowControls.getState();
  }
  return { isMaximized: false };
}

export function subscribeWindowMaximize(callback) {
  const api = getPreloadApi();
  if (api?.windowControls?.onMaximizeChange) {
    return api.windowControls.onMaximizeChange(callback);
  }
  return () => {};
}

export async function getApplicationInfo() {
  const api = getPreloadApi();
  if (api?.app?.getInfo) {
    return api.app.getInfo();
  }

  return {
    appName: APP_CONFIG.name,
    appVersion: APP_CONFIG.version,
    electronVersion: 'Unavailable outside Electron',
    chromeVersion: 'Unavailable outside Electron',
    nodeVersion: 'Unavailable outside Electron',
    platform: 'browser-preview',
    arch: 'n/a',
    osRelease: 'n/a',
  };
}
