'use strict';

const path = require('path');

const WINDOW_CONFIG = Object.freeze({
  title: 'FrameDock',
  width: 1180,
  height: 760,
  minWidth: 940,
  minHeight: 620,
  resizable: true,
  minimizable: true,
  maximizable: true,
  frame: false,
  show: false,
  autoHideMenuBar: true,
  // Match root dark charcoal background so the window never flashes white on startup
  backgroundColor: '#121311',
  iconPath: path.resolve(__dirname, '../../assets/icons/icon.png'),
  preloadPath: path.resolve(__dirname, '../preload.cjs'),
  prodHtmlPath: path.resolve(__dirname, '../../dist/index.html'),
  devServerUrl: process.env.VITE_DEV_SERVER_URL || 'http://127.0.0.1:3000',
});

function createBrowserWindowOptions() {
  return {
    title: WINDOW_CONFIG.title,
    width: WINDOW_CONFIG.width,
    height: WINDOW_CONFIG.height,
    minWidth: WINDOW_CONFIG.minWidth,
    minHeight: WINDOW_CONFIG.minHeight,
    resizable: WINDOW_CONFIG.resizable,
    minimizable: WINDOW_CONFIG.minimizable,
    maximizable: WINDOW_CONFIG.maximizable,
    frame: WINDOW_CONFIG.frame,
    show: WINDOW_CONFIG.show,
    autoHideMenuBar: WINDOW_CONFIG.autoHideMenuBar,
    backgroundColor: WINDOW_CONFIG.backgroundColor,
    icon: WINDOW_CONFIG.iconPath,
    webPreferences: {
      preload: WINDOW_CONFIG.preloadPath,
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      webSecurity: true,
      allowRunningInsecureContent: false,
      spellcheck: false,
    },
  };
}

module.exports = {
  WINDOW_CONFIG,
  createBrowserWindowOptions,
};
