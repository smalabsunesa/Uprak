---
name: iframe-layout
description: Memastikan antarmuka website siswa tampil rapi, responsif, dan tidak terpotong saat disematkan di dalam iframe portal etalase.
---

# Aturan Tata Letak Iframe

Website ini akan dijalankan di dalam elemen `<iframe>` dengan ukuran layar yang bervariasi. Terapkan aturan CSS berikut:

1. **Anti Overflow Horizontal:** Selalu pastikan `box-sizing: border-box;` diterapkan secara global dan hindari elemen yang lebih lebar dari viewport (`max-width: 100%; overflow-x: hidden;`).
2. **Tinggi Fleksibel:** Gunakan `min-height: 100vh;` atau `min-height: 100dvh;` pada kontainer utama. Hindari mengunci tinggi halaman dengan piksel kaku (`height: 900px`) yang menyebabkan bagian bawah terpotong.
3. **Skala Responsif:** Pastikan antarmuka tetap terbaca dan tombol mudah diklik dari lebar `360px` (mobile/split) hingga `1280px` (desktop). Gunakan CSS Flexbox atau Grid dengan `flex-wrap: wrap` dan `clamp()` untuk ukuran font judul bila perlu.
4. **Tanpa `window.top` / Frame-Busting:** Dilarang menulis kode yang mengalihkan `window.top.location` atau memaksa keluar dari iframe.
5. **Area Nyaman Game/Canvas:** Jika proyek berupa game berbasis `<canvas>`, skalakan ukuran canvas secara proporsional mengikuti lebar kontainer tanpa merusak rasio aspek.
