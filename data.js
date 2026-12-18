/* ============ DATA KONTEN ============
   Ubah materi, video, dan soal di sini. Tidak perlu menyentuh app.js. */
const MAPEL = "Dasar Perakitan Komputer";

const AKUN_DEMO = [
  { nama: "Budi Santoso", email: "siswa@demo.id", password: "siswa123", role: "siswa", avatar: "🧑‍🎓" },
  { nama: "Bu Rina Hasibuan, S.Pd", email: "guru@demo.id", password: "guru123", role: "guru", avatar: "🧑‍🏫" },
  { nama: "Administrator", email: "admin@demo.id", password: "admin123", role: "admin", avatar: "👑" }
];

const MATERI = [
  { id: "m1", judul: "Pengenalan Komputer", ikon: "🖥️", file: 3,
    ringkas: "Mengenal komputer, fungsi, dan jenis-jenis komputer yang digunakan saat ini.",
    tujuan: ["Menjelaskan pengertian dan fungsi komputer", "Membedakan jenis-jenis komputer", "Menyebutkan tiga unit dasar sistem komputer"],
    isi: `<h3>Apa itu komputer?</h3><p>Komputer adalah perangkat elektronik yang menerima data (<i>input</i>), memprosesnya sesuai instruksi program, lalu menghasilkan informasi (<i>output</i>) dan dapat menyimpannya (<i>storage</i>).</p>
<h3>Jenis komputer</h3><ul><li><b>Desktop / PC</b> – komponen terpisah, mudah di-upgrade.</li><li><b>Laptop</b> – portabel, komponen terintegrasi.</li><li><b>Server</b> – melayani banyak pengguna/jaringan.</li><li><b>Mini PC &amp; All-in-One</b> – ringkas dan hemat ruang.</li></ul>
<h3>Tiga unit sistem komputer</h3><ol><li><b>Hardware</b> – perangkat keras yang bisa disentuh.</li><li><b>Software</b> – sistem operasi dan aplikasi.</li><li><b>Brainware</b> – manusia pengguna dan pengelola.</li></ol>`,
    ringkasan: "Komputer memproses input menjadi output. Sistem komputer terdiri atas hardware, software, dan brainware." },
  { id: "m2", judul: "Komponen Komputer", ikon: "🧩", file: 5,
    ringkas: "Mempelajari komponen utama komputer beserta fungsi dan spesifikasinya.",
    tujuan: ["Mengidentifikasi komponen utama PC", "Menjelaskan fungsi tiap komponen", "Membaca spesifikasi dasar komponen"],
    isi: `<h3>Komponen utama</h3><p>Klik kartu komponen di bawah untuk melihat fungsi dan contoh spesifikasinya.</p>`,
    komponen: [
      { n: "Motherboard", e: "🟩", f: "Papan induk yang menghubungkan seluruh komponen.", s: "Form factor ATX/mATX, socket CPU (AM5, LGA1700), slot RAM DDR4/DDR5." },
      { n: "Processor (CPU)", e: "🧠", f: "Otak komputer; menjalankan instruksi dan perhitungan.", s: "Jumlah core/thread, clock speed (GHz), cache." },
      { n: "RAM", e: "🧮", f: "Memori sementara berkecepatan tinggi untuk data yang sedang diproses.", s: "Kapasitas (8/16/32 GB), tipe DDR, frekuensi (MHz)." },
      { n: "VGA Card", e: "🎮", f: "Memproses grafis dan tampilan ke monitor.", s: "VRAM, jenis GPU, konektor HDMI/DisplayPort." },
      { n: "Storage (HDD/SSD)", e: "💾", f: "Penyimpanan permanen sistem operasi dan data.", s: "SATA/NVMe, kapasitas, kecepatan baca/tulis." },
      { n: "Power Supply (PSU)", e: "🔌", f: "Mengubah listrik AC menjadi DC untuk semua komponen.", s: "Daya (watt), sertifikasi 80 Plus, konektor 24-pin/EPS/PCIe." },
      { n: "Casing", e: "🗄️", f: "Rumah komponen; mengatur sirkulasi udara dan perlindungan.", s: "Ukuran (ATX/mATX), slot drive, jumlah kipas." },
      { n: "Monitor", e: "🖥️", f: "Perangkat output visual.", s: "Ukuran, resolusi, refresh rate, jenis panel." }
    ],
    ringkasan: "CPU memproses, RAM menyimpan sementara, storage menyimpan permanen, motherboard menghubungkan semuanya, PSU memberi daya." },
  { id: "m3", judul: "Perakitan Komputer", ikon: "🔧", file: 4,
    ringkas: "Langkah-langkah merakit komputer dengan benar sesuai prosedur.",
    tujuan: ["Menyiapkan alat dan area kerja yang aman", "Memasang komponen secara berurutan", "Menerapkan K3 saat merakit"],
    isi: `<h3>Persiapan &amp; K3</h3><ul><li>Siapkan obeng PH2, kabel tie, pasta thermal, dan gelang anti-statis.</li><li>Bekerja di meja bersih, kering, dan tanpa listrik tersambung.</li><li>Sentuh logam casing untuk membuang listrik statis.</li></ul>
<h3>Urutan perakitan</h3><ol><li>Pasang <b>CPU</b> pada socket motherboard (cocokkan tanda segitiga).</li><li>Pasang <b>pendingin (cooler)</b> beserta pasta thermal.</li><li>Pasang <b>RAM</b> pada slot hingga klik.</li><li>Pasang <b>SSD/HDD</b> pada bay atau slot M.2.</li><li>Pasang motherboard pada casing dengan <i>standoff</i> dan I/O shield.</li><li>Pasang <b>PSU</b> lalu sambungkan 24-pin, EPS CPU, dan SATA/PCIe.</li><li>Pasang <b>VGA</b> bila ada, lalu rapikan kabel.</li><li>Sambungkan front panel (power, reset, LED, USB, audio).</li></ol>`,
    ringkasan: "Rakit berurutan: CPU → cooler → RAM → storage → motherboard ke casing → PSU → VGA → kabel panel depan." },
  { id: "m4", judul: "Instalasi dan Pengujian", ikon: "✅", file: 3,
    ringkas: "Instalasi sistem operasi dan pengujian untuk memastikan komputer bekerja dengan baik.",
    tujuan: ["Melakukan setting BIOS/UEFI dasar", "Menginstal sistem operasi", "Menguji kinerja dan kestabilan komputer"],
    isi: `<h3>Pemeriksaan awal (POST)</h3><p>Setelah rakitan selesai, nyalakan komputer. <i>Power-On Self Test</i> memeriksa komponen dasar; bunyi <i>beep</i> menandakan ada masalah (mis. RAM tidak terpasang).</p>
<h3>Instalasi sistem operasi</h3><ol><li>Masuk BIOS/UEFI (Del/F2), atur <b>boot priority</b> ke flashdisk.</li><li>Jalankan installer, pilih partisi tujuan.</li><li>Instal <b>driver</b> (chipset, VGA, LAN/Wi-Fi).</li></ol>
<h3>Pengujian</h3><ul><li>Cek suhu CPU/GPU saat beban.</li><li>Uji RAM dan storage (mis. MemTest, S.M.A.R.T.).</li><li>Pastikan semua port, audio, dan jaringan berfungsi.</li></ul>`,
    ringkasan: "Setelah POST sukses, atur BIOS, instal OS dan driver, lalu uji suhu, memori, dan perangkat." }
];

/* Isi youtube dengan ID video (mis. "dQw4w9WgXcQ") agar tampil di pemutar. Kosong = tampilan placeholder. */
const VIDEO = [
  { id: "v1", judul: "Pengenalan Komponen Komputer", durasi: "09:45", materi: "m2", youtube: "lM9vNAfDbOc", deskripsi: "Video ini menjelaskan komponen-komponen utama pada komputer beserta fungsinya: motherboard, processor, RAM, storage, VGA, power supply, casing, dan monitor." },
  { id: "v2", judul: "Fungsi Setiap Komponen", durasi: "07:32", materi: "m2", youtube: "2tQtnxGo1eE", deskripsi: "Membahas peran masing-masing komponen dan bagaimana mereka bekerja sama dalam satu sistem." },
  { id: "v3", judul: "Peralatan untuk Perakitan", durasi: "06:18", materi: "m3", youtube: "yx7n_MsHqF0", deskripsi: "Mengenal obeng, gelang anti-statis, pasta thermal, kabel tie, dan peralatan pendukung lainnya." },
  { id: "v4", judul: "Persiapan Sebelum Merakit", durasi: "05:21", materi: "m3", youtube: "F0gWG9Qcz20", deskripsi: "Menyiapkan area kerja, memeriksa kelengkapan komponen, dan memahami buku manual motherboard." },
  { id: "v5", judul: "Tips dan Keselamatan Kerja", durasi: "04:50", materi: "m3", youtube: "EEA_PHoGSTo", deskripsi: "Prinsip K3: listrik statis, penanganan komponen, dan postur kerja yang aman." },
  { id: "v6", judul: "Pengenalan Komputer", durasi: "08:00", materi: "m1", youtube: "gSImFfrlsE0", deskripsi: "Pengertian komputer, jenis-jenisnya, serta unsur hardware, software, dan brainware." },
  { id: "v7", judul: "Instalasi dan Pengujian Komputer", durasi: "10:00", materi: "m4", youtube: "_YTGowgx4ZA", deskripsi: "Proses instalasi sistem operasi, pemasangan driver, dan pengujian komputer hasil rakitan." }
];

/* a,b,c,d = pilihan; k = indeks jawaban benar (0-3) */
const SOAL = {
  m1: [
    { q: "Urutan alur kerja dasar komputer yang benar adalah ...", o: ["Output → Proses → Input", "Input → Proses → Output", "Proses → Input → Output", "Input → Output → Proses"], k: 1 },
    { q: "Perangkat lunak seperti sistem operasi dan aplikasi termasuk ...", o: ["Hardware", "Brainware", "Software", "Firmware"], k: 2 },
    { q: "Jenis komputer yang dirancang melayani banyak pengguna dalam jaringan adalah ...", o: ["Laptop", "Server", "Tablet", "Mini PC"], k: 1 },
    { q: "Manusia sebagai pengguna dan pengelola sistem komputer disebut ...", o: ["Brainware", "Hardware", "Software", "Netware"], k: 0 },
    { q: "Keyboard dan mouse merupakan perangkat ...", o: ["Proses", "Output", "Penyimpanan", "Input"], k: 3 },
    { q: "Satu byte setara dengan ... bit.", o: ["4", "8", "16", "1.024"], k: 1 },
    { q: "Fakta mentah berupa angka, huruf, atau gambar yang belum diolah disebut ...", o: ["Informasi", "Data", "Program", "File"], k: 1 },
    { q: "Komputer yang tertanam pada alat lain seperti mesin cuci dan ATM disebut komputer ...", o: ["Mainframe", "Supercomputer", "Embedded", "Server"], k: 2 },
    { q: "Teknologi utama yang digunakan komputer generasi pertama adalah ...", o: ["Transistor", "Tabung vakum", "Integrated Circuit", "Mikroprosesor"], k: 1 },
    { q: "Sistem bilangan yang hanya memakai angka 0 dan 1 disebut ...", o: ["Desimal", "Oktal", "Heksadesimal", "Biner"], k: 3 }
  ],
  m2: [
    { q: "Komponen yang berfungsi sebagai otak komputer dan melakukan semua proses perhitungan adalah ...", o: ["RAM", "Harddisk", "Processor (CPU)", "Motherboard"], k: 2 },
    { q: "Memori sementara berkecepatan tinggi untuk data yang sedang diproses adalah ...", o: ["SSD", "RAM", "ROM", "VGA"], k: 1 },
    { q: "Komponen yang menghubungkan seluruh komponen komputer disebut ...", o: ["Casing", "PSU", "Motherboard", "Monitor"], k: 2 },
    { q: "Power Supply berfungsi mengubah listrik ...", o: ["DC menjadi AC", "AC menjadi DC", "AC menjadi AC", "DC menjadi DC"], k: 1 },
    { q: "Komponen yang bertugas memproses grafis ke monitor adalah ...", o: ["VGA Card", "Sound Card", "LAN Card", "Chipset"], k: 0 },
    { q: "Penyimpanan dengan kecepatan baca tertinggi di antara pilihan berikut adalah ...", o: ["HDD", "SSD SATA", "SSD NVMe M.2", "Flashdisk"], k: 2 },
    { q: "Kecocokan antara processor dan motherboard ditentukan oleh ...", o: ["Warna komponen", "Socket", "Ukuran casing", "Panjang kabel"], k: 1 },
    { q: "Memori yang datanya hilang saat listrik padam bersifat ...", o: ["Non-volatile", "Volatile", "Permanen", "Statis"], k: 1 },
    { q: "Ukuran motherboard standar yang memiliki slot ekspansi paling banyak adalah ...", o: ["Mini-ITX", "Micro-ATX", "ATX", "Nano-ITX"], k: 2 },
    { q: "Sertifikasi 80 Plus pada PSU menunjukkan ...", o: ["Kapasitas daya", "Efisiensi daya", "Jumlah kabel", "Ukuran fisik"], k: 1 }
  ],
  m3: [
    { q: "Langkah pertama yang aman sebelum menyentuh komponen adalah ...", o: ["Menyalakan PSU", "Membuang listrik statis dengan menyentuh logam casing", "Memasang RAM", "Memasang OS"], k: 1 },
    { q: "Pasta thermal dioleskan antara ...", o: ["RAM dan slot", "CPU dan cooler", "PSU dan casing", "SSD dan motherboard"], k: 1 },
    { q: "Kabel 24-pin dari PSU disambungkan ke ...", o: ["VGA", "Harddisk", "Motherboard", "Monitor"], k: 2 },
    { q: "Penyangga kecil untuk menaikkan motherboard dari casing disebut ...", o: ["Standoff", "Jumper", "Heatsink", "Bracket"], k: 0 },
    { q: "Alat yang digunakan untuk mencegah kerusakan akibat listrik statis adalah ...", o: ["Tang", "Gelang anti-statis", "Multimeter", "Solder"], k: 1 },
    { q: "Pasta thermal sebaiknya dioleskan sebanyak ...", o: ["Seluruh permukaan hingga luber", "Seukuran biji kacang polong di tengah CPU", "Tidak perlu sama sekali", "Satu tabung penuh"], k: 1 },
    { q: "Agar RAM terpasang pada posisi yang benar, yang dicocokkan dengan slot adalah ...", o: ["Warna", "Takik (notch)", "Merek", "Label"], k: 1 },
    { q: "Kabel EPS 4+4-pin dari PSU berfungsi memberi daya ke ...", o: ["VGA", "Harddisk", "Processor", "Kipas casing"], k: 2 },
    { q: "Merapikan kabel di balik motherboard tray bertujuan untuk ...", o: ["Menambah kecepatan CPU", "Memperlancar airflow dan memudahkan perawatan", "Menghemat listrik", "Menambah kapasitas RAM"], k: 1 },
    { q: "Jika layar kosong padahal memakai VGA terpisah, hal pertama yang diperiksa adalah ...", o: ["Kabel monitor sudah di port VGA, bukan port motherboard", "Mengganti sistem operasi", "Menambah RAM", "Mengganti keyboard"], k: 0 }
  ],
  m4: [
    { q: "Pengujian awal komputer saat dinyalakan disebut ...", o: ["POST", "BIOS Flash", "Format", "Defrag"], k: 0 },
    { q: "Pengaturan urutan perangkat yang dibaca saat start dilakukan pada menu ...", o: ["Boot priority", "Fan speed", "Overclock", "Secure erase"], k: 0 },
    { q: "Setelah instalasi OS, perangkat lunak yang memastikan hardware dikenali dengan benar adalah ...", o: ["Antivirus", "Driver", "Browser", "Office"], k: 1 },
    { q: "Bunyi beep berulang saat start biasanya menandakan ...", o: ["Komputer normal", "Ada masalah pada komponen", "OS berhasil dimuat", "Internet terhubung"], k: 1 },
    { q: "Parameter yang dipantau saat uji beban untuk menjaga kestabilan adalah ...", o: ["Warna casing", "Suhu CPU/GPU", "Ukuran monitor", "Panjang kabel"], k: 1 },
    { q: "Tombol yang umum ditekan saat logo muncul untuk masuk BIOS adalah ...", o: ["Del atau F2", "Ctrl + C", "Alt + F4", "Caps Lock"], k: 0 },
    { q: "Skema partisi modern yang dipakai UEFI dan mendukung disk berkapasitas besar adalah ...", o: ["MBR", "FAT", "GPT", "BIOS"], k: 2 },
    { q: "Profil XMP/DOCP di BIOS digunakan untuk ...", o: ["Menyalakan kipas", "Menjalankan RAM pada kecepatan yang tertera", "Menghapus data", "Mengganti sistem operasi"], k: 1 },
    { q: "Aplikasi yang dapat digunakan untuk membuat flashdisk bootable adalah ...", o: ["Rufus", "Notepad", "Paint", "Kalkulator"], k: 0 },
    { q: "Tanda seru kuning pada Device Manager berarti ...", o: ["Perangkat rusak total", "Driver belum terpasang dengan benar", "Internet terputus", "Baterai lemah"], k: 1 }
  ]
};

const PENGUMUMAN_AWAL = [
  { id: 1, judul: "Praktikum Perakitan Komputer", isi: "Praktikum akan dilaksanakan pada tanggal 25 – 27 di Laboratorium Komputer.", tgl: "2026-12-10" }
];
