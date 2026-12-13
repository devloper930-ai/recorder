'use strict';

const { app, BrowserWindow, Menu } = require('electron');
const { WINDOW_CONFIG, createBrowserWindowOptions } = require('./config/windowConfig.cjs');
const { registerWindowHandlers } = require('./ipc/windowHandlers.cjs');
const { registerAppHandlers, unregisterAppHandlers } = require('./ipc/appHandlers.cjs');

let mainWindow = null;

// Optional CLI flag for legacy Windows 7 systems with outdated GPU drivers
if (process.argv.includes('--disable-gpu')) {
  app.disableHardwareAcceleration();
}

app.setName(WINDOW_CONFIG.title);
if (process.platform === 'win32') {
  app.setAppUserModelId('com.framedock.desktop');
}

const hasSingleInstanceLock = app.requestSingleInstanceLock();
if (!hasSingleInstanceLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (!mainWindow) {
      return;
    }
    if (mainWindow.isMinimized()) {
      mainWindow.restore();
    }
    mainWindow.focus();
  });

  app.whenReady().then(() => {
    const isDev = !app.isPackaged && Boolean(process.env.VITE_DEV_SERVER_URL);
    registerAppHandlers(isDev ? WINDOW_CONFIG.devServerUrl : null);
    createMainWindow();

    app.on('activate', () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        createMainWindow();
      }
    });
  });

  app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') {
      app.quit();
    }
  });

  app.on('will-quit', () => {
    unregisterAppHandlers();
  });
}

function isAllowedNavigation(targetUrl, isDev) {
  if (!targetUrl || typeof targetUrl !== 'string') {
    return false;
  }
  if (isDev) {
    try {
      const expected = new URL(WINDOW_CONFIG.devServerUrl);
      const target = new URL(targetUrl);
      return target.origin === expected.origin;
    } catch (_error) {
      return false;
    }
  }
  return targetUrl.startsWith('file://');
}

function createMainWindow() {
  const isDev = !app.isPackaged && Boolean(process.env.VITE_DEV_SERVER_URL);
  const devUrl = isDev ? WINDOW_CONFIG.devServerUrl : null;

  mainWindow = new BrowserWindow(createBrowserWindowOptions());
  Menu.setApplicationMenu(null);

  registerWindowHandlers(mainWindow, devUrl);

  // Block external navigations and popup browser tabs inside the desktop shell
  mainWindow.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  mainWindow.webContents.on('will-navigate', (event, url) => {
    if (!isAllowedNavigation(url, isDev)) {
      event.preventDefault();
    }
  });

  mainWindow.once('ready-to-show', () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.show();
    }
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  if (isDev) {
    mainWindow.loadURL(WINDOW_CONFIG.devServerUrl);
  } else {
    mainWindow.loadFile(WINDOW_CONFIG.prodHtmlPath);
  }
}
