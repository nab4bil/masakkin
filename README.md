# masakkin — Katalog Resep Masakan Tradisional Nusantara

Aplikasi web interaktif katalog resep masakan tradisional Nusantara yang dibangun menggunakan **Vue 3 (Composition API)**, **Tailwind CSS**, dan **Vue Router**.

## Struktur Proyek

```text
src/
├── assets/          # Aset gambar lokal (hero-ketupat.png, soto-banjar.png)
├── components/      # 14 komponen modular (Navbar, Footer, HeroSlider, Cards, Modal, Pagination, dll.)
├── composables/     # State & logika reaktif bersama (useBookmarks, useBookmarkModal, useToast)
├── data/            # Data 200 resep Nusantara (40 per wilayah) & 5 kategori pulau
├── router/          # Konfigurasi 6 rute halaman Vue Router
└── views/           # 6 halaman utama (Home, Recipes, RecipeDetail, Categories, Favorites, About)
```

## Menjalankan Proyek

```bash
npm install
npm run dev
```

Untuk build produksi:

```bash
npm run build
```
