# Product Requirements Document (PRD) — Proyek Website Siswa

## A. Spesifikasi Teknis Tetap (Jangan Diubah)
Bagian ini wajib dipatuhi agar proyek dapat tampil dan berjalan normal di Portal Showcase utama:

- **Tech Stack:** HTML5, CSS3, dan Vanilla JavaScript (tanpa Node.js, React, atau proses build `npm`).
- **Struktur File Wajib:** `index.html`, `style.css`, `script.js`, dan `manifest.json`.
- **Penyimpanan Data:** Hanya menggunakan **data statis** (array/JSON di JS) dan **`localStorage`** browser (tanpa database eksternal atau API berbayar).
- **Path File:** Wajib menggunakan **relative path** (`./style.css`, `./script.js`, `./assets/...`).
- **Kompatibilitas Tampilan:** Wajib responsif (aman di lebar `360px` – `1280px`) karena akan dijalankan di dalam `<iframe>`.
- **Batas Aset:** Total ukuran folder proyek maksimal **2 MB**; utamakan ikon SVG inline/Emoji dibanding gambar besar.
- **Skill Aktif:** AI wajib mematuhi seluruh aturan di dalam folder `./skills/`.

---

## B. Konsep Website (Isi Sesuai Proyekmu)

### 1. Identitas Proyek
- **Judul Website:** Pencatatan kas kelas
- **Nama Pembuat:** Kelompok 1
- **Kelas:** XII - 1
- **Angkatan:** 26/27
- **Kategori:** Edukasi

### 2. Masalah & Tujuan
- **Masalah yang Ingin Diselesaikan:** Sistem pembayaran dan transparasi kas kelas yang ribet dan mempermudah terjadinya konflik
- **Target Pengguna:** siswa kelas tertantu
- **Solusi yang Ditawarkan:** sistem pembayaran qris dan tabel list nama anak kelas dan keterangan pembayaran kelas sesuai dengan ketentuan kelas masing - masing

### 3. Fitur MVP (Maksimal 3 Fitur Utama)
> Fokus pada fitur inti yang benar-benar berfungsi. Jangan menambah fitur di luar daftar ini sebelum 3 fitur utama selesai.

1. **[Nama Fitur 1]:** penyedia qris kelas
2. **[Nama Fitur 2]:** sistem ceklist yang bisa dilakukan bendahara
3. **[Nama Fitur 3]:** list nama siswa kelas dengan catatan pembayaran
4. **[Nama Fitur 4]:** daftar pemasukkan dan pengeluaran kelas


### 4. Alur Pengguna (User Flow)
1. Pengguna membuka `index.html` dan melihat total jumlah uang kas kelas, daftar list pengeluaran dan pemasukkan kas
2. Pengguna melakukan pengguna terbagi 2 user siswa dan bendahara, siswa dapat melakukan penginputan form untuk kas yang sudah dibayar, bendahara dapat memvalidasi pembayaran siswa dan input pemasukkan dan pengeluaran kelas.
3. Website memproses dan menampilkan hasil.
4. Data tersimpan otomatis di `localStorage` (jika diperlukan).

### 5. Gaya Visual & Palet Warna
- **Nuansa Tampilan:** retro pixel
- **Warna Utama (Accent):** Biru #0071E3
- **Warna Latar:** Putih #F5F5F7

### 6. Kriteria Selesai (Checklist Pengujian)
- [x] Semua fitur MVP (QRIS kelas, ceklist validasi bendahara, daftar siswa & catatan pembayaran, serta buku kas pemasukan/pengeluaran) berjalan tanpa error di Console browser (`F12`).
- [x] Tampilan rapi di layar laptop dan tidak terpotong di layar HP (`360px`).
- [x] Data `localStorage` tetap tersimpan saat halaman di-refresh.
- [x] File `manifest.json` sudah terisi lengkap (termasuk `batch`, `class`, dan `id` unik).
- [x] Sudah menyiapkan gambar pratinjau halaman utama (`thumb.jpg`, rasio `16:9`, `800x450`, ukuran ±98 KB < 150 KB).
- [ ] Total ukuran file statis proyek ±202 KB (jauh di bawah **2 MB**); sebelum dikumpulkan ke Portal Showcase, pastikan folder `node_modules` serta file preview AI Studio (`package.json`, `package-lock.json`, `server.js`, `metadata.json`, `bun.lock`) tidak ikut disalin.
