'use strict';

const { contextBridge, ipcRenderer } = require('electron');

const VALID_MAXIMIZE_CHANNEL = 'window:maximized-changed';

contextBridge.exposeInMainWorld('frameDock', Object.freeze({
  windowControls: Object.freeze({
    minimize: () => ipcRenderer.invoke('window:minimize'),
    toggleMaximize: () => ipcRenderer.invoke('window:toggle-maximize'),
    close: () => ipcRenderer.invoke('window:close'),
    getState: () => ipcRenderer.invoke('window:get-state'),
    onMaximizeChange: (callback) => {
      if (typeof callback !== 'function') {
        throw new TypeError('onMaximizeChange expects a function callback');
      }
      const listener = (_event, payload) => {
        if (payload && typeof payload.isMaximized === 'boolean') {
          callback(payload.isMaximized);
        }
      };
      ipcRenderer.on(VALID_MAXIMIZE_CHANNEL, listener);
      return () => {
        ipcRenderer.removeListener(VALID_MAXIMIZE_CHANNEL, listener);
      };
    },
  }),
  app: Object.freeze({
    getInfo: () => ipcRenderer.invoke('app:get-info'),
  }),
}));
