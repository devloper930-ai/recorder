'use strict';

const os = require('os');
const { app, ipcMain } = require('electron');
const { isTrustedSender } = require('./windowHandlers.cjs');

function registerAppHandlers(devServerUrl) {
  ipcMain.handle('app:get-info', (event) => {
    if (!isTrustedSender(event, devServerUrl)) {
      throw new Error('Untrusted IPC sender');
    }

    return {
      appName: app.getName(),
      appVersion: app.getVersion(),
      electronVersion: process.versions.electron || 'unknown',
      chromeVersion: process.versions.chrome || 'unknown',
      nodeVersion: process.versions.node || 'unknown',
      platform: process.platform,
      arch: process.arch,
      osRelease: os.release(),
    };
  });
}

function unregisterAppHandlers() {
  ipcMain.removeHandler('app:get-info');
}

module.exports = {
  registerAppHandlers,
  unregisterAppHandlers,
};
