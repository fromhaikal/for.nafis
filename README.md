# Happy Birthday, Nafis! 🎂✨

Website ucapan ulang tahun. Struktur folder dibuat sederhana biar gampang diedit dan langsung bisa di-host di GitHub Pages.

## 📁 Struktur Folder

```
├── index.html          ← halaman utama (isi teks/section di sini)
├── css/
│   └── style.css       ← semua styling/tampilan
├── js/
│   └── script.js       ← semua logika + data galeri foto
└── assets/
    ├── music/           ← taruh file musik di sini
    ├── images/          ← semua foto
    │   └── unused/      ← foto ekstra yang belum dipakai di web
    └── videos/          ← semua video
        └── unused/      ← video ekstra yang belum dipakai di web
```

## 🎵 Cara Ganti Musik

1. Siapkan file musik format **mp3**.
2. Beri nama file itu **`music.mp3`**.
3. Taruh (timpa/replace) di dalam folder `assets/music/`.

Itu saja — `index.html` sudah otomatis membaca `assets/music/music.mp3`, jadi tidak perlu edit kode apa pun. Kalau mau pakai nama file lain, cari baris ini di `index.html` dan ganti nama filenya:

```html
<source src="assets/music/music.mp3" type="audio/mpeg">
```

> ⚠️ Catatan: file musik belum ada di paket ini (folder `assets/music/` masih kosong), jadi wajib kamu tambahkan sendiri.

## 🖼️ Cara Ganti Foto

- **Foto utama (hero)**: ganti file `assets/images/hero-photo.jpeg` dengan foto baru (nama file harus tetap sama), atau ganti nama filenya di `index.html`.
- **Video utama (hero)**: sama caranya, file `assets/videos/hero-video.mp4`.
- **Galeri "Happy Moments"** (6 foto) dan **galeri "Memories"** (13 foto) beserta captionnya diatur di `js/script.js`, di bagian paling atas (`MEDIA_CONFIG`). Tinggal ganti nama file foto dan tulisan captionnya di situ.
- Foto/video tambahan yang belum dipakai di web ada di `assets/images/unused/` dan `assets/videos/unused/` — bisa dipakai kalau mau nambah galeri.

## ✏️ Cara Ganti Teks/Ucapan

Semua teks ucapan ada langsung di `index.html`, dibagi per section (section 1 = opening/sapaan, dst). Tinggal cari tulisannya dan edit langsung di situ.

## 🚀 Cara Hosting di GitHub Pages

1. Buat repository baru di GitHub (bisa public atau private, tapi untuk GitHub Pages gratis harus public kecuali punya GitHub Pro/org).
2. Upload semua isi folder ini (`index.html`, `css/`, `js/`, `assets/`, dll) ke root repository tersebut.
3. Buka repo → **Settings** → **Pages**.
4. Di bagian **Build and deployment**, pilih **Source: Deploy from a branch**.
5. Pilih **Branch: main** (atau branch tempat kamu upload) dan folder **/ (root)** → klik **Save**.
6. Tunggu 1-2 menit, lalu website bisa diakses di:
   `https://<username-github-kamu>.github.io/<nama-repo>/`

Selesai — tidak perlu build step atau instalasi apa pun, karena ini murni HTML/CSS/JS statis.
