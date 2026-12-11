<script setup>
import TheNavbar from './components/TheNavbar.vue'
import TheFooter from './components/TheFooter.vue'
import BookmarkModal from './components/BookmarkModal.vue'
import ToastNotification from './components/ToastNotification.vue'
</script>

<template>
  <div class="min-h-screen flex flex-col bg-white text-[#7C3F1D] selection:bg-[#FFD5BE] selection:text-[#7C3F1D]">
    <TheNavbar />

    <main class="flex-grow">
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <component :is="Component" />
        </transition>
      </router-view>
    </main>

    <TheFooter />
    <BookmarkModal />
    <ToastNotification />
  </div>
</template>

<style>
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.18s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
