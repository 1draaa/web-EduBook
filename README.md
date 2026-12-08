# EduBook — Versi Sederhana

Website profil & katalog toko perlengkapan belajar yang dibuat dengan **HTML5, CSS3, dan Vanilla JavaScript** — tanpa framework, tanpa library.

## Struktur File

```
index.html      Halaman utama: hero, video, galeri, audio, kontak
produk.html     Katalog: pencarian, filter kategori, pengurutan harga
galeri.html     Galeri foto: filter kategori + lightbox (tombol panah & keyboard)
tentang.html    Profil: statistik animasi, cerita, nilai, tim
style.css       Tampilan dan layout responsif (termasuk menu mobile)
script.js       Semua interaksi JavaScript
assets/         Ikon dan ilustrasi SVG
versi-lama/     Cadangan website EduBook versi lengkap sebelumnya
```

## Cara Menjalankan

Buka file HTML langsung di browser, atau jalankan server lokal:

```bash
python -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Halaman & Fitur

1. **Beranda (`index.html`)** — hero, `<video>` dengan kontrol dan poster, galeri foto enam gambar, `<audio>` musik fokus, serta kontak email dan Instagram. Video dan audio tidak berbunyi bersamaan.
2. **Produk (`produk.html`)** — 8 produk dengan gambar SVG lokal. Fitur JavaScript: pencarian langsung (tanpa tombol), filter kategori, pengurutan (harga termurah/termahal, nama A–Z), penghitung hasil, dan pesan kosong jika tidak ada hasil.
3. **Galeri (`galeri.html`)** — 9 foto tiga kategori (belajar, kampus, produk). Fitur JavaScript: filter kategori dan lightbox dengan tombol sebelumnya/berikutnya, tombol tutup, penutup saat klik area gelap, serta pintasan keyboard `←`, `→`, dan `Esc`.
4. **Tentang (`tentang.html`)** — angka statistik yang berhitung naik saat masuk layar, cerita perjalanan, nilai perusahaan, dan profil tim.

## Navigasi

Menu di setiap halaman tertaut ke file `.html` (Beranda, Produk, Galeri, Tentang, Kontak), lengkap dengan tombol hamburger pada layar kecil (≤ 760 px) dan penanda halaman aktif yang diperbarui otomatis oleh JavaScript.

## Catatan

- Foto pada beranda dan galeri memakai tautan Unsplash, jadi butuh koneksi internet. Gambar produk memakai SVG lokal sehingga tetap tampil tanpa internet.
- Seluruh JavaScript berjalan defensif: setiap fitur hanya aktif jika elemennya ada di halaman, sehingga satu file `script.js` bisa dipakai oleh keempat halaman.
- Tanpa JavaScript, keempat halaman tetap terbaca; hanya fitur filter, lightbox, dan statistik animasi yang nonaktif.
- Versi lengkap sebelumnya (katalog, keranjang, kupon, algoritma) tetap tersimpan di folder `versi-lama/`.
