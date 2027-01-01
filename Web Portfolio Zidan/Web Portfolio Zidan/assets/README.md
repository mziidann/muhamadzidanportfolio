# Panduan Aset Gambar (`assets/`)

Website portofolio ini sudah berjalan dengan placeholder tipografis sinematik dan thumbnail YouTube otomatis sehingga **tidak wajib** menambahkan file apa pun agar tampil rapi.

Jika suatu saat ingin mengganti placeholder dengan foto profil asli atau cover video khusus, simpan file gambar di folder ini lalu isi properti `thumbnail` (atau `portrait`) pada file `data.js`.

## Rekomendasi Nama File & Dimensi

| Kebutuhan | Nama File yang Disarankan | Rasio | Ukuran Ideal | Format |
| :--- | :--- | :---: | :--- | :--- |
| Foto Profil (About) | `portrait.jpg` | 4:5 | 800 × 1000 px | JPG / WebP |
| Widagdo Agro | `widagdo-agro.jpg` | 16:9 | 1280 × 720 px | JPG / WebP |
| Beberapa Hal Yang Terbenam | `beberapa-hal-yang-terbenam.jpg` | 16:9 | 1280 × 720 px | JPG / WebP |
| Saudade | `saudade.jpg` | 16:9 | 1280 × 720 px | JPG / WebP |
| Prospace TikTok 01 | `prospace-tiktok-01.jpg` | 9:16 | 720 × 1280 px | JPG / WebP |
| Prospace TikTok 02 | `prospace-tiktok-02.jpg` | 9:16 | 720 × 1280 px | JPG / WebP |
| Commercial Reel 01 | `commercial-reel-01.jpg` | 9:16 | 720 × 1280 px | JPG / WebP |
| Commercial Reel 02 | `commercial-reel-02.jpg` | 9:16 | 720 × 1280 px | JPG / WebP |
| Commercial Reel 03 | `commercial-reel-03.jpg` | 9:16 | 720 × 1280 px | JPG / WebP |

## Tips Optimasi Ringan

- Kompres file ke bawah **250 KB** agar halaman tetap cepat di jaringan seluler (gunakan WebP atau JPG kualitas 75–85%).
- Untuk foto profil, `assets/portrait.jpg` akan **otomatis terbaca** oleh `index.html` dan menggantikan monogram **MZ** tanpa perlu mengubah kode HTML/CSS.
- Untuk proyek video, isi properti `thumbnail: "assets/nama-file.jpg"` pada proyek terkait di `data.js`.
