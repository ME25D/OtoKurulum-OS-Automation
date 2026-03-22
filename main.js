const { app, BrowserWindow } = require('electron');
const path = require('path');

function pencereOlustur() {
  const anaPencere = new BrowserWindow({
    width: 1200,
    height: 800,
    show: false, 
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  anaPencere.loadFile('index.html');

  // EKRANI TAM BOYUT YAP
  anaPencere.maximize();

  anaPencere.once('ready-to-show', () => {
    anaPencere.show();
  });
}

app.whenReady().then(pencereOlustur);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});