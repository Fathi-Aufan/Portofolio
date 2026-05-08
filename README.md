# Portfolio - Backend Web Developer Student

Website portfolio sederhana, clean, dan profesional untuk kebutuhan PKL.

## Struktur Folder

```
portfolio/
├── index.html          ← Halaman utama (semua section ada di sini)
├── style.css           ← Semua styling custom
├── script.js           ← JavaScript ringan (navbar, scroll, active link)
├── assets/
│   ├── img/            ← Foto profil atau gambar lain
│   └── project/        ← Screenshot project
└── README.md
```

## Cara Edit Data

### Ganti Nama & Info Pribadi
Buka `index.html`, cari dan ganti teks berikut:
- `Nama Developer` → nama kamu
- `@username` → username GitHub kamu
- `email@example.com` → email kamu
- `linktr.ee/username` → link Linktree kamu
- URL GitHub di tombol hero section

### Ganti Screenshot Project
1. Taruh file gambar di `assets/project/`
2. Rename jadi `marketplace-preview.png`
3. Atau ganti src di `index.html` sesuai nama file kamu

### Tambah Project Baru
Copy salah satu block `<div class="col-lg-4 col-md-10">` di section projects,
lalu ganti isinya sesuai project baru.

### Ganti Warna Tema
Buka `style.css`, edit bagian `:root` di paling atas:
```css
:root {
  --primary: #2563eb;  /* ← ganti warna utama di sini */
}
```

## Cara Jalankan
Cukup buka `index.html` di browser. Tidak perlu server atau instalasi apapun.

## Tech yang Dipakai
- HTML5
- CSS3 (Custom Properties)
- Bootstrap 5.3 (CDN)
- Bootstrap Icons (CDN)
- Google Fonts - Inter (CDN)
- Vanilla JavaScript (minimal)
