# Media Pembelajaran Dasar Perakitan Komputer
Website statis (HTML/CSS/JS) – buka `index.html` di browser.

Akun demo: siswa@demo.id / siswa123 · guru@demo.id / guru123 · admin@demo.id / admin123

- `data.js`  : isi materi, video (isi `youtube` dengan ID video), soal, akun demo
- `app.js`   : logika halaman (login, dashboard, materi lengkap (`materi-lengkap.js`), video, soal + timer, hasil belajar, rekap, pengumuman)
- Data siswa/hasil disimpan di localStorage browser (prototipe; untuk produksi ganti dengan backend + database).

## Menjalankan dengan server (akun & nilai bisa dipakai di perangkat lain)

1. Pasang Node.js (https://nodejs.org), lalu di folder ini jalankan: `node server.js`
2. Buka alamat yang muncul di terminal. Perangkat lain di Wi-Fi yang sama memakai alamat `http://IP-LAPTOP:3000`.
3. Akun, nilai, dan pengumuman tersimpan di `data.json` di server.

Bila `index.html` dibuka langsung tanpa server, data hanya tersimpan di browser perangkat itu.
Untuk online, unggah folder ini ke layanan hosting Node.js (perintah mulai: `npm start`).
