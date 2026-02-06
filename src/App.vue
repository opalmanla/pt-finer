<script>
import { RouterView } from 'vue-router'
import Navbar from './components/Navbar.vue'

export default {
  components: {
    Navbar,
  },
}
</script>

<template>
  <div class="flex min-h-screen flex-col bg-gray-50">
    <header class="bg-white shadow-sm">
      <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
        <h1 class="text-xl font-bold text-indigo-600">PT Finder</h1>
        <nav>
          <Navbar />
        </nav>
      </div>
    </header>
    <main class="mx-auto w-full max-w-7xl flex-1 px-4 py-8">
      <RouterView />
    </main>
    <footer class="border-t border-gray-200 bg-white">
      <div class="mx-auto max-w-7xl px-4 py-4 text-center">
        <p class="text-sm text-gray-500">PT Finder &copy; 2026</p>
      </div>
    </footer>
  </div>
</template>
