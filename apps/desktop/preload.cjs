const { contextBridge, ipcRenderer } = require('electron'); contextBridge.exposeInMainWorld('DESK', { opt: (k, v) => ipcRenderer.sendSync('opt', k, v) });
