---
name: showcase-contract
description: Menjaga arsitektur teknis proyek siswa agar tetap statis, ringan, dan kompatibel dengan portal etalase utama. Gunakan setiap kali membuat atau memodifikasi kode proyek.
---

# Aturan Kontrak Showcase

Saat menulis atau mengubah kode untuk proyek ini, kamu WAJIB mematuhi batasan berikut:

1. **Teknologi Statis Murni:** Gunakan hanya HTML5, CSS3, dan Vanilla JavaScript (ES6+). Dilarang menambahkan framework yang membutuhkan proses build, bundler, `package.json`, atau folder `node_modules`.
2. **Path Relatif Wajib:** Semua tautan lokal (CSS, JS, gambar, audio) harus diawali dengan `./` (contoh: `./style.css`, `./assets/logo.svg`). Dilarang menggunakan path absolut dari root seperti `/style.css` atau `C:\...`.
3. **Penyimpanan Lokal:** Untuk menyimpan progres, skor, atau catatan pengguna, gunakan `localStorage` dengan awalan key unik berbasis `id` proyek (contoh: `localStorage.getItem('26_27_xii_1_proyek_skor')`) agar tidak bentrok dengan proyek lain di domain yang sama.
4. **Tanpa Backend & API Rahasia:** Dilarang menyisipkan API key, token, atau permintaan ke backend eksternal yang tidak tersedia. Gunakan data statis di dalam file JS.
5. **Sinkronisasi Metadata:** Setiap kali judul, kategori, atau deskripsi proyek berubah, ingatkan pengguna untuk memperbarui file `manifest.json`.
