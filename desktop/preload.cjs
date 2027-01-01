const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('desktop', {
  sendMod: (filename, data) => ipcRenderer.invoke('send-mod', filename, data),
  chooseFolder: () => ipcRenderer.invoke('choose-folder'),
  openMods: () => ipcRenderer.invoke('open-mods'),
  saveReport: () => ipcRenderer.invoke('save-report'),
  diedLastTime: () => ipcRenderer.invoke('died-last-time'),
  startGame: () => ipcRenderer.invoke('start-game'),
  checkForUpdate: () => ipcRenderer.invoke('check-update'),
  installUpdate: () => ipcRenderer.invoke('install-update'),
  onUpdateReady: (fn) => { ipcRenderer.on('update-ready', () => fn()); },
});
