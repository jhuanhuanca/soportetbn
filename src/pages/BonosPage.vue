<template>
  <section class="grid gap-6 lg:grid-cols-12">
    <div class="lg:col-span-8">
      <div class="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-black/5 sm:p-8">
        <h1 class="text-2xl font-semibold tracking-tight text-tbn-dark sm:text-3xl">Plan de Compensación</h1>
        <p class="mt-2 text-sm text-tbn-gray">
          Tarjetas informativas por bono. (Puedes conectar esto a tu backend cuando lo necesites.)
        </p>

        <div class="mt-5">
          <label class="text-sm font-semibold text-tbn-dark" for="search">Filtrar</label>
          <div class="mt-2 flex items-center gap-3">
            <input
              id="search"
              v-model.trim="query"
              type="search"
              placeholder="Ej: binario, liderazgo, residual…"
              class="w-full rounded-2xl border-black/10 bg-white px-4 py-3 text-sm text-tbn-dark placeholder:text-tbn-gray/80 shadow-sm focus:border-tbn-green focus:ring-tbn-green/30"
            />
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
        <Bonos :query="query" @select="selected = $event" />
      </div>
    </div>

    <aside class="lg:col-span-4">
      <div class="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-black/5 sm:p-8">
        <h2 class="text-lg font-semibold text-tbn-dark">Detalle (mock)</h2>
        <p class="mt-1 text-sm text-tbn-gray">
          Selecciona una tarjeta para simular un panel de detalle.
        </p>

        <div class="mt-5 rounded-3xl border border-black/5 bg-tbn-green/10 p-5 ring-1 ring-tbn-green/15">
          <div class="text-xs font-semibold text-tbn-gray">Seleccionado</div>
          <div class="mt-1 text-sm font-semibold text-tbn-dark">
            {{ selectedLabel }}
          </div>
          <p class="mt-2 text-sm text-tbn-gray">
            Este panel puede convertirse en un drawer/modal o conectarse a documentación detallada.
          </p>
        </div>

        <div class="mt-6 rounded-3xl bg-tbn-dark p-5 text-white shadow-soft">
          <div class="text-sm font-semibold">Tip</div>
          <p class="mt-1 text-sm text-white/80">
            Usa el ChatBot con <span class="font-semibold text-white">“binario”</span> para un resumen rápido.
          </p>
        </div>
      </div>
    </aside>
  </section>
</template>

<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import Bonos from '../components/support/Bonos.vue'

const route = useRoute()
const router = useRouter()

const query = ref(typeof route.query.q === 'string' ? route.query.q : '')
const selected = ref('binario')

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

const labels = {
  'inicio-rapido': 'Bono Inicio Rápido',
  binario: 'Bono Binario',
  residual: 'Bono Residual',
  liderazgo: 'Bono Liderazgo',
  'venta-directa': 'Bono Venta Directa',
  'premios-especiales': 'Premios Especiales',
}

const selectedLabel = computed(() => labels[selected.value] ?? '—')
</script>

