<template>
  <section class="grid gap-6 lg:grid-cols-12">
    <div class="lg:col-span-8">
      <div class="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-black/5 sm:p-8">
        <h1 class="text-2xl font-semibold tracking-tight text-tbn-dark sm:text-3xl">Tutoriales</h1>
        <p class="mt-2 text-sm text-tbn-gray">
          Busca por palabra clave y reproduce videos cargados desde `src/assets/videos/`.
        </p>

        <div class="mt-5">
          <label class="text-sm font-semibold text-tbn-dark" for="search">Buscador</label>
          <div class="mt-2 flex items-center gap-3">
            <div class="relative flex-1">
              <span class="pointer-events-none absolute inset-y-0 left-3 flex items-center text-tbn-gray" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M10.5 18a7.5 7.5 0 1 1 0-15 7.5 7.5 0 0 1 0 15Z" stroke="currentColor" stroke-width="2" />
                  <path d="M16.1 16.1 21 21" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                </svg>
              </span>
              <input
                id="search"
                v-model.trim="query"
                type="search"
                inputmode="search"
                placeholder="Ej: binario, registro, pago…"
                class="w-full rounded-2xl border-black/10 bg-white pl-10 pr-4 py-3 text-sm text-tbn-dark placeholder:text-tbn-gray/80 shadow-sm focus:border-tbn-green focus:ring-tbn-green/30"
              />
            </div>
            <button
              type="button"
              class="hidden rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-tbn-dark/80 shadow-sm transition hover:border-tbn-green/30 hover:bg-tbn-green/5 hover:text-tbn-dark sm:inline-flex"
              @click="query = ''"
            >
              Limpiar
            </button>
          </div>
        </div>
      </div>

      <div class="mt-6">
        <Tutoriales :query="query" />
      </div>
    </div>

    <aside class="lg:col-span-4">
      <div class="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-black/5 sm:p-8">
        <h2 class="text-lg font-semibold text-tbn-dark">Accesos rápidos</h2>
        <p class="mt-1 text-sm text-tbn-gray">Atajos de búsqueda para dudas frecuentes.</p>
        <div class="mt-4 flex flex-wrap gap-2">
          <button
            v-for="k in quick"
            :key="k"
            type="button"
            class="rounded-2xl bg-tbn-green/10 px-3 py-2 text-xs font-semibold text-tbn-dark transition hover:bg-tbn-green/15"
            @click="query = k"
          >
            {{ k }}
          </button>
        </div>

        <div class="mt-6 rounded-3xl bg-tbn-dark p-5 text-white shadow-soft">
          <div class="text-sm font-semibold">Tip</div>
          <p class="mt-1 text-sm text-white/80">
            Si no ves videos, agrega archivos en <span class="font-semibold text-white">src/assets/videos/</span>.
          </p>
        </div>
      </div>
    </aside>
  </section>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Tutoriales from '../components/support/Tutoriales.vue'

const route = useRoute()
const router = useRouter()

const query = ref(typeof route.query.q === 'string' ? route.query.q : '')
const quick = ['binario', 'registro', 'pago']

watch(query, (v) => {
  const q = v?.trim() || undefined
  router.replace({ query: { ...route.query, q } })
})

watch(
  () => route.query.q,
  (v) => {
    const next = typeof v === 'string' ? v : ''
    if (next !== query.value) query.value = next
  }
)
</script>

