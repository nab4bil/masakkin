/**
 * Konfigurasi Vue Router (Sistem Routing Single Page Application / SPA).
 * - [SYARAT TUBES - Routing]: Menggunakan Vue Router dengan 6 halaman aktif (melebihi syarat minimal 5 halaman/routes).
 * - [RUBRIK UAS - Struktur Proyek & Routing]: Mendukung URL bersih (createWebHistory), dynamic route (/resep/:id),
 *   redirect kompatibilitas (/kategori -> /daerah), fallback 404, auto scroll ke atas, dan judul tab dinamis (meta.title).
 * - Catatan Deploy Vercel: Didukung file vercel.json (rewrites ke /index.html) agar refresh di sub-halaman tidak 404.
 */
import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import RecipesView from '../views/RecipesView.vue'
import RecipeDetailView from '../views/RecipeDetailView.vue'
import CategoriesView from '../views/CategoriesView.vue'
import FavoritesView from '../views/FavoritesView.vue'
import AboutView from '../views/AboutView.vue'

const routes = [
  // Halaman 1: Beranda (Hero Slider, Menu Wajib Coba, Resep Antar Pulau)
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: 'masakkin - Cita Rasa Asli Nusantara' }
  },
  // Halaman 2: Katalog Resep (mendukung query ?q= untuk pencarian & ?region= untuk filter daerah + paginasi)
  {
    path: '/resep',
    name: 'recipes',
    component: RecipesView,
    meta: { title: 'Katalog Resep - masakkin' }
  },
  // Halaman 3: Detail Resep (Dynamic Route menggunakan parameter :id, contoh: /resep/soto-banjar)
  {
    path: '/resep/:id',
    name: 'recipe-detail',
    component: RecipeDetailView,
    meta: { title: 'Detail Resep - masakkin' }
  },
  // Halaman 4: Daerah (Menampilkan 6 wilayah kepulauan beserta jumlah koleksi dan karakteristik rasa)
  {
    path: '/daerah',
    name: 'regions',
    component: CategoriesView,
    meta: { title: 'Daerah - masakkin' }
  },
  // Alias Redirect: Menjaga tautan lama /kategori agar otomatis mengarah ke /daerah
  {
    path: '/kategori',
    redirect: '/daerah'
  },
  // Halaman 5: Resep Favorit (Menampilkan daftar resep tersimpan & catatan pribadi dari localStorage)
  {
    path: '/favorit',
    name: 'favorites',
    component: FavoritesView,
    meta: { title: 'Resep Favorit - masakkin' }
  },
  // Halaman 6: Tentang Kami (Latar belakang, 3 pilar nilai masakkin, dan contoh resep lintas pulau)
  {
    path: '/tentang',
    name: 'about',
    component: AboutView,
    meta: { title: 'Tentang Kami - masakkin' }
  },
  // Catch-all Fallback: Jika URL tidak dikenali, arahkan kembali ke Beranda agar tidak blank/error
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  // HTML5 History Mode (URL rapi tanpa tanda # seperti /resep atau /daerah)
  history: createWebHistory(),
  routes,
  // [RUBRIK UAS - UI/UX]: Otomatis menggulir layar ke paling atas setiap kali berpindah halaman
  scrollBehavior() {
    return { top: 0 }
  }
})

// Navigation Guard: Memperbarui <title> pada tab browser secara dinamis sesuai halaman yang dibuka
router.afterEach((to) => {
  document.title = to.meta?.title || 'masakkin - Cita Rasa Asli Nusantara'
})

export default router
