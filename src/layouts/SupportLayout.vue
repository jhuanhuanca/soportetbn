<template>
  <div class="min-h-screen">
    <header class="sticky top-0 z-40 border-b border-black/5 glass">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex h-16 items-center justify-between gap-3">
          <RouterLink to="/" class="flex items-center gap-3 rounded-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-tbn-green/60">
            <div
              class="flex h-10 w-10 items-center justify-center rounded-2xl bg-tbn-dark shadow-soft ring-1 ring-black/5"
            >
              <img :src="logoUrl" alt="TBN-Living" class="h-6 w-6" />
            </div>
            <div class="leading-tight">
              <div class="text-sm font-semibold tracking-wide text-tbn-dark">TBN-Living</div>
              <div class="text-xs text-tbn-gray">Centro de Soporte MLM</div>
            </div>
          </RouterLink>

          <nav class="hidden items-center gap-1 md:flex">
            <RouterLink
              v-for="item in nav"
              :key="item.to"
              :to="item.to"
              class="rounded-xl px-3 py-2 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-tbn-green/60"
              :class="linkClass(item.to)"
            >
              {{ item.label }}
            </RouterLink>
          </nav>

          <div class="flex items-center gap-2">
            <RouterLink
              to="/contacto"
              class="hidden rounded-xl bg-tbn-green px-3 py-2 text-sm font-semibold text-white shadow-soft transition hover:translate-y-[-1px] hover:shadow-lift focus:outline-none focus-visible:ring-2 focus-visible:ring-tbn-green/60 sm:inline-flex"
            >
              Contactar
            </RouterLink>

            <button
              type="button"
              class="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-black/10 bg-white text-tbn-dark shadow-sm transition hover:border-tbn-green/30 hover:bg-tbn-green/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-tbn-green/60 md:hidden"
              @click="mobileOpen = !mobileOpen"
              :aria-expanded="mobileOpen ? 'true' : 'false'"
              aria-label="Abrir menú"
            >
              <svg v-if="!mobileOpen" viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
              </svg>
              <svg v-else viewBox="0 0 24 24" width="20" height="20" fill="none" aria-hidden="true">
                <path d="M6 6 18 18M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      <transition
        enter-active-class="transition duration-200 ease-out"
        enter-from-class="opacity-0 -translate-y-2"
        enter-to-class="opacity-100 translate-y-0"
        leave-active-class="transition duration-150 ease-in"
        leave-from-class="opacity-100 translate-y-0"
        leave-to-class="opacity-0 -translate-y-2"
      >
        <div v-if="mobileOpen" class="border-t border-black/5 bg-white/80 backdrop-blur md:hidden">
          <div class="mx-auto max-w-7xl px-4 py-3 sm:px-6">
            <div class="grid gap-2">
              <RouterLink
                v-for="item in nav"
                :key="item.to"
                :to="item.to"
                class="rounded-2xl px-4 py-3 text-sm font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-tbn-green/60"
                :class="linkClass(item.to, true)"
                @click="mobileOpen = false"
              >
                {{ item.label }}
              </RouterLink>
            </div>
          </div>
        </div>
      </transition>
    </header>

    <main class="mx-auto max-w-7xl px-4 pb-24 pt-8 sm:px-6 lg:px-8">
      <slot />
    </main>

    <footer class="border-t border-black/5 bg-white/50">
      <div class="mx-auto max-w-7xl px-4 py-8 text-sm text-tbn-gray sm:px-6 lg:px-8">
        <div class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span class="font-semibold text-tbn-dark">TBN-Living</span>
            <span class="text-tbn-gray"> — Centro de Soporte MLM</span>
          </div>
          <div class="text-xs">Diseño responsive • Paleta: #54b144 / #222d25</div>
        </div>
      </div>
    </footer>

    <WhatsAppButton :href="whatsAppHref" />
    <ChatBot />
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import WhatsAppButton from '../components/support/WhatsAppButton.vue'
import ChatBot from '../components/support/ChatBot.vue'

const route = useRoute()
const mobileOpen = ref(false)

const nav = [
  { label: 'Inicio', to: '/' },
  { label: 'Tutoriales', to: '/tutoriales' },
  { label: 'Plan de Compensación', to: '/bonos' },
  { label: 'Contacto', to: '/contacto' },
]

const logos = import.meta.glob('../assets/img/logo.{png,svg}', { eager: true, as: 'url' })
const logoUrl =
  logos['../assets/img/logo.png'] ??
  logos['../assets/img/logo.svg'] ??
  new URL('../assets/img/logo.svg', import.meta.url).href

const whatsAppHref = computed(() => {
  const phone = '591XXXXXXXX'
  const text = 'Hola, necesito ayuda con el sistema TBN-Living'
  return `https://wa.me/${phone}?text=${encodeURIComponent(text)}`
})

function linkClass(to, block = false) {
  const active = route.path === to
  const base = block ? 'bg-white shadow-sm ring-1 ring-black/5' : ''
  return active
    ? `text-tbn-dark bg-tbn-green/15 ${base}`
    : `text-tbn-dark/80 hover:text-tbn-dark hover:bg-tbn-green/10 ${base}`
}
</script>

