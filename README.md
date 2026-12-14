# Alice Island — landing page

Halaman unduh statis untuk Alice Island v1.0.0. Tanpa build step: cukup buka `index.html`
di Edge/Chrome, atau unggah seluruh folder ke GitHub Pages.

Live: https://paintclubtornados-tech.github.io/

Bahasa default **Inggris**; toggle ID/EN di kanan nav. Pilihan bahasa tidak disimpan,
jadi tiap reload kembali ke Inggris.

## Link unduh

Di `script.js`, objek `CONFIG` paling atas:

```js
const CONFIG = {
  version: "1.0.0",
  size: "231 MB",
  downloadUrl:
    "https://github.com/paintclubtornados-tech/alice-releases/releases/latest/download/Alice-Island-Setup.exe",
};
```

URL tersebut adalah alias tanpa nomor versi, jadi tidak perlu diubah setiap kali ada
rilis baru. Kalau `downloadUrl` dikosongkan, semua tombol unduh otomatis berstatus
"segera hadir". Kalau ukuran file berubah, ubah `size` di sini dan teks "231 MB" di
`index.html`.

## Struktur

```
index.html    satu halaman: hero, 5 panel, coding, bentuk, AI, privasi, pasang, FAQ, CTA
styles.css    token warna + seluruh mockup dan layout
script.js     konfigurasi unduh, fallback screenshot, scroll reveal
i18n.js       terjemahan ID → EN (semua teks halaman)
assets/       logo, screenshot panel, dan GIF demo
```

Screenshot yang belum tersedia tidak merusak halaman: mockup CSS tetap tampil sebagai
fallback.

## Preview lokal

Buka `index.html` langsung di Edge/Chrome. Tidak perlu server.
