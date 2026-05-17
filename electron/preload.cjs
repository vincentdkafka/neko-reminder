const { contextBridge, ipcRenderer } = require('electron')

contextBridge.exposeInMainWorld('electronAPI', {

  // React → Electron
  // Sends user's chosen intervals to main.cjs to start timers
  startReminders: (intervals) => {
    ipcRenderer.send('start-reminders', intervals)
  },

  // Electron → React
  // Listens for reminder data sent from main.cjs
  onShowReminder: (callback) => {
    ipcRenderer.on('show-reminder', (event, reminder) => {
      callback(reminder)
    })
  },

  // React → Electron
  // Sends dismiss signal back to main.cjs when user clicks ✓
  dismissReminder: () => {
    ipcRenderer.send('dismiss-reminder')
  },

   quitApp: () => {
    ipcRenderer.send('quit-app')
  },

})