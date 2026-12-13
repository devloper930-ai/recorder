'use strict';

const { BrowserWindow, ipcMain } = require('electron');

function isTrustedSender(event, devServerUrl) {
  if (!event || !event.senderFrame || !event.senderFrame.url) {
    return false;
  }

  const senderUrl = event.senderFrame.url;
  if (senderUrl.startsWith('file://')) {
    return true;
  }

  if (devServerUrl) {
    try {
      const expectedOrigin = new URL(devServerUrl).origin;
      const actualOrigin = new URL(senderUrl).origin;
      return actualOrigin === expectedOrigin;
    } catch (_error) {
      return false;
    }
  }

  return false;
}

function getWindowFromEvent(event, devServerUrl) {
  if (!isTrustedSender(event, devServerUrl)) {
    return null;
  }
  const win = BrowserWindow.fromWebContents(event.sender);
  if (!win || win.isDestroyed()) {
    return null;
  }
  return win;
}

function registerWindowHandlers(mainWindow, devServerUrl) {
  const handleMinimize = (event) => {
    const win = getWindowFromEvent(event, devServerUrl);
    if (win) {
      win.minimize();
    }
  };

  const handleToggleMaximize = (event) => {
    const win = getWindowFromEvent(event, devServerUrl);
    if (!win) {
      return { isMaximized: false };
    }
    if (win.isMaximized()) {
      win.unmaximize();
    } else {
      win.maximize();
    }
    return { isMaximized: win.isMaximized() };
  };

  const handleClose = (event) => {
    const win = getWindowFromEvent(event, devServerUrl);
    if (win) {
      win.close();
    }
  };

  const handleGetState = (event) => {
    const win = getWindowFromEvent(event, devServerUrl);
    if (!win) {
      return { isMaximized: false };
    }
    return { isMaximized: win.isMaximized() };
  };

  const notifyMaximizeChange = () => {
    if (!mainWindow || mainWindow.isDestroyed()) {
      return;
    }
    mainWindow.webContents.send('window:maximized-changed', {
      isMaximized: mainWindow.isMaximized(),
    });
  };

  ipcMain.handle('window:minimize', handleMinimize);
  ipcMain.handle('window:toggle-maximize', handleToggleMaximize);
  ipcMain.handle('window:close', handleClose);
  ipcMain.handle('window:get-state', handleGetState);

  mainWindow.on('maximize', notifyMaximizeChange);
  mainWindow.on('unmaximize', notifyMaximizeChange);

  mainWindow.once('closed', () => {
    ipcMain.removeHandler('window:minimize');
    ipcMain.removeHandler('window:toggle-maximize');
    ipcMain.removeHandler('window:close');
    ipcMain.removeHandler('window:get-state');
  });
}

module.exports = {
  isTrustedSender,
  registerWindowHandlers,
};
