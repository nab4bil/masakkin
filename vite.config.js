import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import tailwindcss from '@tailwindcss/vite'

/**
 * Konfigurasi Vite (Build Tool) untuk proyek masakkin.
 * - [SYARAT TUBES - Framework]: Plugin @vitejs/plugin-vue mengompilasi file Single File Component (.vue) Vue 3.
 * - [SYARAT TUBES - Styling / RUBRIK UAS - Tampilan Desain]: Plugin @tailwindcss/vite mengintegrasikan Tailwind CSS v4 via npm.
 */
export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
  ],
})
