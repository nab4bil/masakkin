import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import RecipesView from '../views/RecipesView.vue'
import RecipeDetailView from '../views/RecipeDetailView.vue'
import CategoriesView from '../views/CategoriesView.vue'
import FavoritesView from '../views/FavoritesView.vue'
import AboutView from '../views/AboutView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: 'masakkin - Cita Rasa Asli Nusantara' }
  },
  {
    path: '/resep',
    name: 'recipes',
    component: RecipesView,
    meta: { title: 'Katalog Resep - masakkin' }
  },
  {
    path: '/resep/:id',
    name: 'recipe-detail',
    component: RecipeDetailView,
    meta: { title: 'Detail Resep - masakkin' }
  },
  {
    path: '/daerah',
    name: 'regions',
    component: CategoriesView,
    meta: { title: 'Daerah - masakkin' }
  },
  {
    path: '/kategori',
    redirect: '/daerah'
  },
  {
    path: '/favorit',
    name: 'favorites',
    component: FavoritesView,
    meta: { title: 'Resep Favorit - masakkin' }
  },
  {
    path: '/tentang',
    name: 'about',
    component: AboutView,
    meta: { title: 'Tentang Kami - masakkin' }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior() {
    return { top: 0 }
  }
})

router.afterEach((to) => {
  document.title = to.meta?.title || 'masakkin - Cita Rasa Asli Nusantara'
})

export default router
