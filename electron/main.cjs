const { app, BrowserWindow } = require("electron");
const path = require("path");

function createWindow() {
  const win = new BrowserWindow({
    width: 1000,
    height: 700,
  });

  // Load Vite dev server
  win.loadURL("http://localhost:5173");
}

app.whenReady().then(createWindow);
