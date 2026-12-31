# Herakles

Website jasa pembuatan website untuk usaha di Indonesia, lengkap dengan 25 template yang bisa dicoba langsung.

Calon klien memilih template, mengetik nama usahanya, lalu melihat nama itu terpasang di contohnya. Kalau cocok, konsultasi dibuka lewat WhatsApp dengan pesan yang sudah terisi.

<table>
<tr><td width="33%"><img src="situs/public/potret/vila-kabut-hp.webp" alt="Vila dan penginapan"><br><sub>Vila dan penginapan</sub></td><td width="33%"><img src="situs/public/potret/arsitek-indeks-hp.webp" alt="Kontraktor dan interior"><br><sub>Kontraktor dan interior</sub></td><td width="33%"><img src="situs/public/potret/interior-lapis-hp.webp" alt="Desainer interior"><br><sub>Desainer interior</sub></td></tr>
<tr><td width="33%"><img src="situs/public/potret/lapangan-jam-hp.webp" alt="Sewa lapangan"><br><sub>Sewa lapangan</sub></td><td width="33%"><img src="situs/public/potret/kafe-pesan-hp.webp" alt="Pesan dari meja"><br><sub>Pesan dari meja</sub></td><td width="33%"><img src="situs/public/potret/dasbor-lapangan-hp.webp" alt="Pengelola lapangan"><br><sub>Pengelola lapangan</sub></td></tr>
</table>

## Status

Masih dikembangkan dan belum diterbitkan.

- Website Herakles dan 25 template sudah berjalan di komputer sendiri.
- Web transaksi dan dashboard masih contoh tampilan. Belum ada database, login, atau pembayaran, dan datanya hilang saat halaman dimuat ulang.
- Nama usaha, angka, ulasan, dan sertifikat di dalam template adalah contoh.

## Isi website

| Halaman | Alamat | Isi |
| --- | --- | --- |
| Beranda | `/` | Masalah calon klien dan template pilihan |
| Produk | `/produk/` | Lima jenis website. Gambarnya berganti mengikuti judul yang disorot |
| Per jenis | `/produk/landing-page/` dan lainnya | Galeri template per jenis |
| Template | `/template/<nama>/` | Pratinjau laptop dan HP, dengan kolom nama usaha |
| Contoh hidup | `/contoh/<nama>/` | Template layar penuh yang bisa dipakai |
| Cara kerja | `/cara-kerja/` | Lima langkah dari obrolan sampai tayang |
| Harga | `/harga/` | Tiga paket dan perbandingannya |
| Tentang | `/tentang/` | Pendiri dan cara kerja Herakles |

## Daftar template

### Landing page (7)

| Usaha | Template | Ciri geraknya |
| --- | --- | --- |
| Bengkel | [`BengkelCek`](situs/src/templates/BengkelCek.astro) | Motor masuk dari pinggir jalan dan mesinnya bergetar, lalu keluhan yang sering muncul menunjuk ke bagiannya. |
| Kafe | [`KafeBelah`](situs/src/templates/KafeBelah.astro) | Foto di kanan tersapu berganti di setiap langkah cerita. |
| Minuman dan boba | [`MinumBusur`](situs/src/templates/MinumBusur.astro) | Rasa berganti sendiri, gelas berayun di busur, huruf besar di belakangnya ikut berubah. |
| Rumah makan | [`RestoPanggung`](situs/src/templates/RestoPanggung.astro) | Piring di depan nama besar berganti hidangan sendiri, foto bergeser saat digulir. |
| Salon | [`SalonEditorial`](situs/src/templates/SalonEditorial.astro) | Tiga lengkung foto bergeser dengan irama berbeda, foto di cermin mengikuti layanan yang dipilih. |
| Vila dan penginapan | [`VilaKabut`](situs/src/templates/VilaKabut.astro) | Lapisan gunung bergerak dengan kecepatan berbeda, lalu tirai kamarnya terbuka saat digulir. |
| Barbershop | [`BarberMalam`](situs/src/templates/BarberMalam.astro) | Tiang barber terus berputar, ruangannya terbuka dari celah pintu saat digulir. |

### Portofolio (4)

| Usaha | Template | Ciri geraknya |
| --- | --- | --- |
| Fotografer | [`FotoPita`](situs/src/templates/FotoPita.astro) | Kolom foto berjalan, pita bergeser saat digulir, foto hitam putih berubah berwarna. |
| Fotografer pernikahan | [`FotoDinding`](situs/src/templates/FotoDinding.astro) | Foto bermunculan mengikuti kursor, foto kedua tersingkap saat disorot. |
| Penulis dan desainer | [`PortofolioTeks`](situs/src/templates/PortofolioTeks.astro) | Huruf raksasa meregang sendiri, kalimat dicoret lalu diganti yang lebih pendek. |
| Desainer interior | [`InteriorLapis`](situs/src/templates/InteriorLapis.astro) | Pintu melebar saat digulir, ruang saling menutupi, contoh bahan mengembang seperti kipas. |

### Company profile (4)

| Usaha | Template | Ciri geraknya |
| --- | --- | --- |
| Kontraktor dan interior | [`ArsitekIndeks`](situs/src/templates/ArsitekIndeks.astro) | Lampu menyala, kamera masuk ke rumah, dan ruang di denah ikut menyala saat dipilih. |
| Perkebunan dan produsen | [`TehLereng`](situs/src/templates/TehLereng.astro) | Foto kebun membesar dan membuka foto berikutnya selama halaman digulir. |
| Konstruksi baja | [`BangunTegak`](situs/src/templates/BangunTegak.astro) | Rangka baja tersambung dari kiri, foto proyek terpasang per bentang. |
| Distributor dan logistik | [`GudangBaris`](situs/src/templates/GudangBaris.astro) | Layar berjalan masuk ke lorong gudang, hari kirim muncul berurutan. |

### Web transaksi (6)

| Usaha | Template | Ciri geraknya |
| --- | --- | --- |
| Sewa lapangan | [`LapanganJam`](situs/src/templates/LapanganJam.astro) | Garis lapangan tergambar dan raketnya mengayun masuk saat halaman dibuka. |
| Toko pakaian | [`TokoRak`](situs/src/templates/TokoRak.astro) | Kemeja berayun di depan kata besar, dan warna halamannya ikut berganti. |
| Toko online | [`TokoBayar`](situs/src/templates/TokoBayar.astro) | Warna kulit berubah mengikuti geseran, struknya tercetak dari atas. |
| Booking meja biliar | [`BiliarMeja`](situs/src/templates/BiliarMeja.astro) | Bola bernomor menggelinding ke tempatnya, bola putih ikut menggelinding saat digulir. |
| Reservasi meja kafe | [`KafeMeja`](situs/src/templates/KafeMeja.astro) | Jendela naik satu per satu, kartu undangannya miring mengikuti kursor. |
| Pesan dari meja | [`KafePesan`](situs/src/templates/KafePesan.astro) | Gelas meluncur berganti, pesanan terbang ke keranjang. |

### Dashboard admin (4)

| Usaha | Template | Ciri geraknya |
| --- | --- | --- |
| Admin jualan pempek | [`DasborPempek`](situs/src/templates/DasborPempek.astro) | Garis omzet tergambar di samping garis kemarin, cincin menu terlaris berputar masuk. |
| Kasir warung dan kafe | [`KasirRingan`](situs/src/templates/KasirRingan.astro) | Gambar menu melayang ke nota, peta jam ramai menyala bertahap. |
| Admin bengkel | [`DasborBengkel`](situs/src/templates/DasborBengkel.astro) | Kartu motor meluncur ke kolom berikutnya, takaran stok dan beban mekanik terisi. |
| Pengelola lapangan | [`DasborLapangan`](situs/src/templates/DasborLapangan.astro) | Garis pendapatan tergambar, kotak jam ramai menyala dari pagi ke malam. |

## Teknologi

- [Astro](https://astro.build/) 7.3, menghasilkan HTML statis
- TypeScript dan CSS biasa, tanpa framework tampilan
- Huruf dari Fontsource, disajikan dari situs sendiri
- Sharp untuk mengolah foto
- Puppeteer dan axe-core untuk pemeriksaan otomatis

Gerakan memakai CSS dan sedikit JavaScript. Pengunjung yang meminta gerak dikurangi di perangkatnya mendapat versi yang tenang.

## Menjalankan di komputer sendiri

Yang dibutuhkan: Node.js 22, serta Chrome atau Edge untuk pemotretan dan pengujian.

```bash
cd situs
npm install
cp .env.example .env
npm run dev
```

Buka http://localhost:4321.

Isi `situs/.env` sebelum membuat hasil jadi:

| Nama | Wajib | Isi |
| --- | --- | --- |
| `PUBLIC_NAMA` | Tidak | Nama bisnis. Bawaannya Herakles |
| `PUBLIC_WA` | Ya | Nomor WhatsApp diawali `62`, tanpa tanda tambah |
| `PUBLIC_URL` | Tidak | Alamat situs setelah punya domain |

`npm run build` berhenti kalau `PUBLIC_WA` kosong atau salah. File `.env` tidak ikut masuk repo.

## Perintah

Jalankan dari folder `situs/`.

| Perintah | Kegunaan |
| --- | --- |
| `npm run dev` | Mode pengembangan |
| `npm run build` | Membuat hasil jadi di `dist/` |
| `npm run preview` | Membuka hasil jadi di port 4321 |
| `npm run periksa` | Memeriksa tipe |
| `npm run potret` | Memotret semua template untuk galeri. `preview` harus menyala |
| `npm run uji` | Memeriksa semua halaman dan alur. `preview` harus menyala |
| `npm run uji -- alur` | Memeriksa alur saja, misalnya pesan dan booking |
| `npm run uji -- harga,tentang` | Memeriksa halaman tertentu |
| `node alat/foto.mjs` | Mengubah foto asli menjadi WebP |
| `node alat/bagikan.mjs` | Membuat gambar untuk tautan yang dibagikan |

Setelah tampilan template berubah: `build`, `potret`, lalu `build` sekali lagi supaya potret barunya ikut.

## Susunan folder

```text
.
├── situs/                 Kode website
│   ├── src/pages/         Halaman Herakles dan contoh template
│   ├── src/templates/     Isi 25 template
│   ├── src/layouts/       Kerangka halaman dan gaya bersama
│   ├── src/data/          Harga, kuota, daftar template, kredit foto
│   ├── src/scripts/       Gerak, grafik, dan pesan WhatsApp
│   ├── alat/              Pengolah foto, pemotret, dan pengujian
│   └── public/            Foto, potret, dan ikon
├── desain/                Foto asli dan rancangan awal
└── dokumen/               Daftar kredit foto
```

## Mengubah isi

- **Harga, kuota, dan pesan WhatsApp:** `situs/src/data/bisnis.ts`
- **Daftar dan keterangan template:** `situs/src/data/template.ts`
- **Template baru:** buat file di `src/templates/` dan `src/pages/contoh/`, lalu tambahkan satu baris di `template.ts`

## Foto

Foto berasal dari Unsplash, Wikimedia Commons, StockSnap, dan rawpixel. Lisensinya tetap milik pembuat masing-masing. Daftarnya ada di [`dokumen/05-kredit-foto.md`](dokumen/05-kredit-foto.md), dan sebagian wajib dicantumkan di halaman `/kredit/`.

## Pembuat

Rafie Waldan Valerie, pendiri Herakles.

## Hak cipta

Belum ada lisensi terbuka untuk repo ini. Kode dan rancangannya tidak boleh dipakai ulang tanpa izin. Foto mengikuti lisensi pembuatnya.
