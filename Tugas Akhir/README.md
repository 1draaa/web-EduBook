# EduBook — Versi Sederhana

Halaman profil toko sederhana yang dibuat dengan **HTML5, CSS3, dan Vanilla JavaScript**. Isinya: video, galeri foto, pemutar audio, dan kontak (email & Instagram).

## Struktur File

```
index.html          Satu halaman: hero, video, galeri, audio, kontak
style.css           Tampilan dan layout responsif
script.js           Tahun footer, kontrol media, sorotan menu
assets/             Ikon dan ilustrasi
versi-lama/         Cadangan website EduBook versi lengkap sebelumnya
```

## Cara Menjalankan

Buka `index.html` langsung di browser, atau jalankan server lokal:

```bash
python -m http.server 8000
```

Lalu buka `http://localhost:8000`.

## Bagian Halaman

1. **Video** — `<video>` dengan kontrol pemutar dan poster. Sumber video demo: `mov_bbb.mp4`.
2. **Galeri** — enam foto dari Unsplash dengan efek hover.
3. **Audio** — `<audio>` untuk memutar musik fokus. Sumber: SoundHelix.
4. **Kontak** — kartu email (`halo@edubook.id`) dan Instagram (`@edubook.id`).

## Catatan

- Video, audio, dan foto memakai tautan online, jadi butuh koneksi internet.
- Script hanya berisi tiga fungsi kecil: tahun otomatis, video/audio tidak berbunyi bersamaan, dan penanda menu aktif saat halaman digulir.
- Versi lengkap sebelumnya (katalog, keranjang, kupon, algoritma) tetap tersimpan di folder `versi-lama/`.
