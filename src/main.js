/**
 * Entry point utama aplikasi Vue 3 (masakkin).
 * - [SYARAT TUBES - Framework]: Membuat instance aplikasi Vue 3 dengan createApp(App).
 * - [SYARAT TUBES - Styling]: Mengimpor style.css yang memuat Tailwind CSS.
 * - [SYARAT TUBES - Routing / RUBRIK UAS - Struktur Proyek & Routing]: Mendaftarkan Vue Router (app.use(router)) sebelum mount ke #app di index.html.
 */
import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
import router from './router'

const app = createApp(App)
app.use(router)
app.mount('#app')
