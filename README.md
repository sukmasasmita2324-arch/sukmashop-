# Sukma Art Shop

Website e-commerce statis (Single Page Application) untuk **Sukma Art Shop**, galeri kerajinan tangan khas Bali berbahan **Rotan**, **Aluminium**, dan **Kayu Jati**.

## Fitur Utama

### Mode Customer
- **Beranda:** Hero interaktif, statistik cepat, keunggulan produk (dengan modal info), dan 3 kartu kategori utama.
- **Katalog Produk:** 17 produk kerajinan tangan dalam 3 kategori (`Kerajinan Rotan`, `Aluminium`, `Kerajinan Kayu Jati`) dengan pencarian dan filter kategori.
- **Modal Detail Produk:** Menampilkan foto, kategori, harga, deskripsi, tombol **+ Keranjang**, dan **Checkout**.
- **Keranjang Belanja:** Ubah jumlah barang, hapus item, hitung ongkir otomatis, dan penerapan kode promo.
- **Checkout & Pembayaran:** Pilihan pengiriman (`JNE`, `J&T Express`, `Ambil di Galeri`) dan metode pembayaran (`QRIS`, `Virtual Account`, `Transfer BCA`, `Transfer BRI`, `COD`) lengkap dengan tombol salin nomor rekening/VA.
- **Lacak Kurir:** Pencarian status pesanan (`Menunggu`, `Diproses`, `Dikirim`, `Selesai`) berdasarkan kode pesanan.
- **Tentang Kami & Kontak Kami:** Informasi galeri, visi misi, peta lokasi Seminyak, tombol WhatsApp/telepon, dan email.

### Mode Admin (Owner Dashboard)
- Beralih antara mode **Customer** dan **Admin** langsung dari header.
- **Ringkasan Dashboard:** Total pesanan, pendapatan, pesanan menunggu, jumlah produk, dan rincian pendapatan per metode pembayaran.
- **Status Toko:** Toggle **Online / Offline**.
- **Manajemen Pesanan:** Daftar pesanan masuk dan ubah status pesanan secara real-time.
- **Manajemen Katalog:** Tambah, edit, dan hapus produk langsung dari dashboard.

## Struktur File

```text
sukmashop/
├── index.html   # Halaman utama & layout SPA (Customer + Admin)
├── style.css    # Styling kustom (scrollbar, motif anyaman, animasi, nav aktif)
├── main.js      # Logika aplikasi, rendering dinamis, keranjang, checkout & admin
├── data.json    # Data toko, pengiriman, pembayaran, info modal, produk & pesanan awal
├── README.md    # Dokumentasi proyek
└── .gitignore   # Daftar file/folder yang diabaikan oleh Git
```

## Cara Menjalankan

1. **Buka langsung (cepat):**
   Klik dua kali `index.html` untuk membukanya di browser. Aplikasi tetap berjalan menggunakan data fallback di `main.js`.
2. **Melalui HTTP server lokal (direkomendasikan agar perubahan `data.json` langsung terbaca):**
   - Di VS Code, klik kanan `index.html` → **Open with Live Server**.
   - Atau jalankan dari terminal di folder proyek:
     ```bash
     python -m http.server 8000
     ```
     lalu buka `http://localhost:8000`.

## Info Demo

- **Kode Promo Gratis Ongkir:** `SUKMASHOP` (juga otomatis gratis ongkir untuk belanja minimal Rp 300.000).
- **Contoh Kode Lacak Pesanan:** `SKS-1001`.
- **Teknologi:** HTML5, Tailwind CSS (CDN), Google Fonts (`Playfair Display` & `Plus Jakarta Sans`), Lucide Icons (CDN), dan Vanilla JavaScript.

## Catatan

- Beberapa URL gambar pada `index.html` dan `data.json` saat ini mengarah ke path lokal Windows (`c:\Users\Hype AMD\...`). Jika dibuka di perangkat lain atau di-deploy online, gambar akan otomatis diganti dengan placeholder (`placehold.co`). Untuk deployment, pindahkan gambar ke folder lokal seperti `assets/images/` lalu perbarui path-nya.
- Data perubahan keranjang, pesanan baru, dan edit produk disimpan di memori browser selama halaman belum di-refresh.

## Kontak Galeri

- **Alamat:** Jl. Raya Basangkasa No. 101X, Seminyak, Kec. Kuta, Kab. Badung, Bali 80361
- **WhatsApp / Telepon:** +62 878-4297-1732
- **Email:** sukmaartshop@gmail.com
- **Jam Operasional:**
  - Senin - Jumat: 09.00 - 17.00 WITA
  - Sabtu: 09.00 - 16.00 WITA
  - Minggu: 09.00 - 15.00 WITA
