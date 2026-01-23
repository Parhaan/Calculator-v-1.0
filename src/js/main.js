const { app, BrowserWindow } = require('electron')
const path = require('path')

function createWindow () {
  // 1. Bikin Jendela Browser (Kayak buka Chrome tapi versi App)
  const win = new BrowserWindow({
    width: 400, // Lebar jendela (sesuaikan sama kalkulator kamu)
    height: 600, // Tinggi jendela
    webPreferences: {
      nodeIntegration: true // Izinkan fitur Node.js (opsional buat sekarang)
    },
    // Biar icon aplikasinya gak default (nanti kita ganti), sementara kosong dulu
    // icon: path.join(__dirname, 'icon.png') 
  })

  // 2. Muat file HTML kalkulator kamu
  win.loadFile('index.html')

  // Opsional: Hapus menu bar standar (File, Edit, View) biar bersih kayak kalkulator beneran
  win.setMenuBarVisibility(false)
}

// 3. Pas aplikasi siap, jalankan fungsi createWindow
app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

// 4. Pas semua jendela ditutup, matikan aplikasi (khusus Windows/Linux logic)
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})