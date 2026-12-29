---
name: asset-guardrail
description: Mencegah pembengkakan ukuran folder proyek akibat gambar, video, atau library eksternal yang berlebihan.
---

# Aturan Batas Aset

Untuk menjaga website tetap cepat dimuat di etalase kelas:

1. **Utamakan Kode daripada File Gambar:** Gunakan ikon SVG inline, Emoji, gradien CSS, atau bentuk CSS untuk elemen UI dan ilustrasi sederhana.
2. **Batas Media:** Jangan menambahkan file video lokal (`.mp4`), file audio berdurasi panjang (`.wav`), atau gambar mentah beresolusi tinggi. Jika gambar benar-benar dibutuhkan, gunakan format `.webp` atau `.jpg` terkompresi (idealnya di bawah 200 KB per file).
3. **Batasi CDN Eksternal:** Hindari memuat banyak library eksternal. Jika sangat diperlukan (misalnya Google Fonts), cukup gunakan maksimal 1–2 tautan ringan. Pastikan fungsionalitas utama tetap berjalan meski font eksternal gagal dimuat.
4. **Pembersihan File:** Jangan membuat file cadangan duplikat seperti `index-copy.html`, `style-old.css`, atau menyarankan siswa menyimpan file `.zip` di dalam folder proyek.
