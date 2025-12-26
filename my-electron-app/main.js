const {app, BrowserWindow, ipcMain} = require('electron');
// app controls application event lifecycle
// BrowserWindow creates and manages app windows

const path = require('node:path');

// loads webpage into new BrowserWindow instance
const createWindow = () => {
    const win = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js')
            // __dirname points to the path of the currently executing script
            // path.join API joins multiple paths segments together
        }
    })

    win.loadFile('index.html');
}

// browser windows can only be created once app is ready
app.whenReady().then(() => {
    ipcMain.handle('ping', () => 'pong'); // before loading html file so handler guaranteed to be ready
    createWindow()

    // used for macOs
    app.on('activate', () => {
        if (BrowserWindow.getAllWindows().length === 0) createWindow()
    })
});

// used for windows and linux
app.on('window-all-closed', () => {
    if (process.platform !== 'darwin') app.quit()
})