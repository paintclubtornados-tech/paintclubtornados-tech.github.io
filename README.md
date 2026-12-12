# Alice Island — landing page

Halaman unduh statis untuk Alice Island v1.0.0. Tanpa build step: cukup buka `index.html`
atau unggah seluruh folder ke GitHub Pages.

## Sebelum publish

1. **Isi link installer** di `script.js`:

   ```js
   const CONFIG = {
     version: "1.0.0",
     size: "231 MB",
     downloadUrl: "https://github.com/paintclubtornados-tech/alice-releases/releases/download/v1.0.0/Alice-Island-Setup-1.0.0.exe",
   };
   ```

   Selama `downloadUrl` kosong, semua tombol otomatis berstatus "segera hadir".

2. **Screenshot asli** ada di `assets/` (panel `panel_*.png` + desktop `02_*.png`–`10_*.png`).
   Kalau file belum ada, mockup CSS tetap tampil — halaman tidak pernah kosong.

## Struktur

```
index.html    satu halaman: hero, 5 panel, coding, bentuk, AI, privasi, pasang, FAQ, CTA
styles.css    token warna + seluruh mockup dan layout
script.js     konfigurasi unduh, fallback screenshot, scroll reveal
i18n.js       terjemahan ID → EN (semua teks halaman)
assets/       logo + screenshot
```

## Preview lokal

Buka `index.html` langsung di Edge/Chrome. Tidak perlu server.
