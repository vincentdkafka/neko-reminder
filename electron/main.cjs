const { app, BrowserWindow, Tray, Menu, nativeImage, ipcMain } = require('electron')
const path = require('path')

let tray = null
let settingsWindow = null
let popupWindow = null

const reminderData = {
  water: {
    id: 'water',
    title: '💧 Drink Water!',
    message: 'Nyaa~ drink water hooman!',
  },
  food: {
    id: 'food',
    title: '🍽️ Time to Eat!',
    message: 'Meow! Time to eat something!',
  },
  break: {
    id: 'break',
    title: '😴 Take a Break!',
    message: 'Purr~ rest your eyes a little!',
  },
  stretch: {
    id: 'stretch',
    title: '🧘 Stretch Time!',
    message: 'Stretch like me, hooman!',
  },
}

function createSettingsWindow() {
  settingsWindow = new BrowserWindow({
    width: 500,
    height: 720,
    resizable: false,
    title: 'Neko Remind',
    show: false,
    frame: false,  
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
    },
  })

  settingsWindow.loadFile(path.join(__dirname, '../dist/index.html'), { hash: 'settings' })
  settingsWindow.setMenuBarVisibility(false)

  settingsWindow.webContents.on('did-finish-load', () => {
    settingsWindow.center()
    settingsWindow.show()
    settingsWindow.focus()
  
  })
}

function createPopupWindow() {
  popupWindow = new BrowserWindow({
    width: 420,
    height: 300,
    frame: false,
    transparent: true,
    alwaysOnTop: true,
    skipTaskbar: true,
    resizable: false,
    show: false,
    webPreferences: {
      preload: path.join(__dirname, 'preload.cjs'),
      contextIsolation: true,
    },
  })

  popupWindow.loadFile(path.join(__dirname, '../dist/index.html'), { hash: 'popup' })
}

function showPopup(reminder) {
  if (!popupWindow) return
  popupWindow.webContents.send('show-reminder', reminder)
  popupWindow.center()
  popupWindow.show()
  popupWindow.focus()
}

function createTray() {
  const icon = nativeImage.createEmpty()
  tray = new Tray(icon)

  const contextMenu = Menu.buildFromTemplate([
    { label: '🐱 Neko Remind is running...', enabled: false },
    { type: 'separator' },
    { label: 'Quit', click: () => app.quit() },
  ])

  tray.setToolTip('Neko Remind 🐱')
  tray.setContextMenu(contextMenu)
}

function startTimers(intervals) {
  Object.keys(intervals).forEach((id) => {
    const ms = intervals[id] * 60 * 1000
    setInterval(() => {
      showPopup(reminderData[id])
    }, ms)
  })
}

app.whenReady().then(() => {
  createSettingsWindow()
  createPopupWindow()
})

ipcMain.on('start-reminders', (event, intervals) => {
  createTray()
  startTimers(intervals)
  settingsWindow.hide()
})

ipcMain.on('dismiss-reminder', () => {
  if (popupWindow) popupWindow.hide()
})


ipcMain.on('quit-app', () => {
  app.quit()
})

app.on('window-all-closed', (e) => e.preventDefault())