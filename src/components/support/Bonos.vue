<template>
  <div class="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-black/5 sm:p-8">
    <div class="flex items-start justify-between gap-4">
      <div>
        <h2 class="text-lg font-semibold text-tbn-dark">Plan de Compensación</h2>
        <p class="mt-1 text-sm text-tbn-gray">
          Resumen de bonos y premios del sistema MLM (vista informativa).
        </p>
      </div>
      <div class="hidden rounded-2xl bg-tbn-dark px-3 py-2 text-xs font-semibold text-white/90 md:block">
        {{ filtered.length }} ítem(s)
      </div>
    </div>

    <div class="mt-6 grid gap-4 sm:grid-cols-2">
      <article
        v-for="b in filtered"
        :key="b.key"
        class="group relative overflow-hidden rounded-3xl border border-black/5 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-tbn-green/30 hover:shadow-soft"
      >
        <div
          class="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-tbn-green/15 blur-2xl transition group-hover:bg-tbn-green/25"
        />
        <div class="flex items-start gap-4">
          <div
            class="flex h-11 w-11 items-center justify-center rounded-2xl bg-tbn-dark text-white shadow-sm ring-1 ring-black/5"
            aria-hidden="true"
          >
            <component :is="b.icon" />
          </div>
          <div class="min-w-0">
            <h3 class="text-sm font-semibold text-tbn-dark">{{ b.title }}</h3>
            <p class="mt-1 text-sm text-tbn-gray">
              {{ b.description }}
            </p>
            <div class="mt-3 flex flex-wrap gap-2">
              <span
                v-for="tag in b.tags"
                :key="tag"
                class="rounded-xl bg-tbn-green/10 px-2.5 py-1 text-[11px] font-semibold text-tbn-dark"
              >
                {{ tag }}
              </span>
            </div>
          </div>
        </div>

        <div class="mt-4 flex items-center justify-between">
          <button
            type="button"
            class="inline-flex items-center gap-2 rounded-2xl border border-black/10 bg-white px-3 py-2 text-xs font-semibold text-tbn-dark/80 shadow-sm transition hover:border-tbn-green/30 hover:bg-tbn-green/5 hover:text-tbn-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-tbn-green/60"
            @click="$emit('select', b.key)"
          >
            Ver detalles (mock)
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M9 18 15 12 9 6"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
          <span class="text-xs text-tbn-gray">Actualizable</span>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup>
import { computed, h } from 'vue'

defineEmits(['select'])

const props = defineProps({
  query: { type: String, default: '' },
})

const IconBolt = () =>
  h('svg', { viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none' }, [
    h('path', {
      d: 'M13 2 3 14h8l-1 8 10-12h-8l1-8Z',
      stroke: 'currentColor',
      'stroke-width': 2,
      'stroke-linejoin': 'round',
    }),
  ])

const IconBinary = () =>
  h('svg', { viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none' }, [
    h('path', {
      d: 'M7 7h1a3 3 0 1 1 0 6H7V7Z',
      stroke: 'currentColor',
      'stroke-width': 2,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    }),
    h('path', {
      d: 'M16 7v10',
      stroke: 'currentColor',
      'stroke-width': 2,
      'stroke-linecap': 'round',
    }),
    h('path', {
      d: 'M7 17h1a3 3 0 1 0 0-6H7v6Z',
      stroke: 'currentColor',
      'stroke-width': 2,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    }),
  ])

const IconRepeat = () =>
  h('svg', { viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none' }, [
    h('path', {
      d: 'M3 12a7 7 0 0 1 12-4l2-2v6h-6l2-2a5 5 0 1 0 1.5 4',
      stroke: 'currentColor',
      'stroke-width': 2,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    }),
  ])

const IconStar = () =>
  h('svg', { viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none' }, [
    h('path', {
      d: 'm12 2 3 7 7 .6-5.3 4.6 1.7 6.8L12 17.9 5.6 21 7.3 14.2 2 9.6 9 9l3-7Z',
      stroke: 'currentColor',
      'stroke-width': 2,
      'stroke-linejoin': 'round',
    }),
  ])

const IconTag = () =>
  h('svg', { viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none' }, [
    h('path', {
      d: 'M20 12 12 20 4 12V4h8l8 8Z',
      stroke: 'currentColor',
      'stroke-width': 2,
      'stroke-linejoin': 'round',
    }),
    h('path', {
      d: 'M7.5 7.5h.01',
      stroke: 'currentColor',
      'stroke-width': 3,
      'stroke-linecap': 'round',
    }),
  ])

const IconGift = () =>
  h('svg', { viewBox: '0 0 24 24', width: 18, height: 18, fill: 'none' }, [
    h('path', {
      d: 'M20 12v10H4V12',
      stroke: 'currentColor',
      'stroke-width': 2,
      'stroke-linecap': 'round',
      'stroke-linejoin': 'round',
    }),
    h('path', {
      d: 'M2 7h20v5H2V7Z',
      stroke: 'currentColor',
      'stroke-width': 2,
      'stroke-linejoin': 'round',
    }),
    h('path', {
      d: 'M12 22V7',
      stroke: 'currentColor',
      'stroke-width': 2,
      'stroke-linecap': 'round',
    }),
    h('path', {
      d: 'M12 7H7.5C6.1 7 5 5.9 5 4.5S6.1 2 7.5 2C10 2 12 7 12 7Z',
      stroke: 'currentColor',
      'stroke-width': 2,
      'stroke-linejoin': 'round',
    }),
    h('path', {
      d: 'M12 7h4.5c1.4 0 2.5-1.1 2.5-2.5S17.9 2 16.5 2C14 2 12 7 12 7Z',
      stroke: 'currentColor',
      'stroke-width': 2,
      'stroke-linejoin': 'round',
    }),
  ])

const bonuses = [
  {
    key: 'inicio-rapido',
    title: 'Bono Inicio Rápido',
    description: 'Incentivo por activación y primeras ventas en un periodo inicial.',
    tags: ['Activación', 'Primeras ventas'],
    icon: IconBolt,
  },
  {
    key: 'binario',
    title: 'Bono Binario',
    description: 'Comisiones por volumen acumulado en dos piernas (izquierda / derecha).',
    tags: ['Volumen', 'Piernas', 'Corte'],
    icon: IconBinary,
  },
  {
    key: 'residual',
    title: 'Bono Residual',
    description: 'Ingresos recurrentes por consumo/renovaciones dentro de tu organización.',
    tags: ['Recurrente', 'Retención'],
    icon: IconRepeat,
  },
  {
    key: 'liderazgo',
    title: 'Bono Liderazgo',
    description: 'Reconocimiento adicional por desempeño, rangos y liderazgo de equipos.',
    tags: ['Rangos', 'Equipo'],
    icon: IconStar,
  },
  {
    key: 'venta-directa',
    title: 'Bono Venta Directa',
    description: 'Comisión inmediata por venta directa de productos o membresías.',
    tags: ['Directo', 'Inmediato'],
    icon: IconTag,
  },
  {
    key: 'premios-especiales',
    title: 'Premios Especiales',
    description: 'Bonos/premios por campañas, metas, viajes u otros incentivos especiales.',
    tags: ['Campañas', 'Metas', 'Incentivos'],
    icon: IconGift,
  },
]

const filtered = computed(() => {
  const q = props.query.trim().toLowerCase()
  if (!q) return bonuses
  return bonuses.filter((b) => {
    const haystack = `${b.title} ${b.description} ${b.tags.join(' ')}`.toLowerCase()
    return haystack.includes(q)
  })
})
</script>

