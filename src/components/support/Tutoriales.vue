<template>
  <div class="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-black/5 sm:p-8">
    <div class="flex items-start justify-between gap-4">
      <div>
        <h2 class="text-lg font-semibold text-tbn-dark">Tutoriales</h2>
        <p class="mt-1 text-sm text-tbn-gray">
          Videos prácticos para resolver tareas comunes del sistema.
        </p>
      </div>
      <div
        class="hidden rounded-2xl bg-tbn-green/10 px-3 py-2 text-xs font-semibold text-tbn-dark md:block"
      >
        {{ filtered.length }} video(s)
      </div>
    </div>

    <div v-if="allTutorials.length === 0" class="mt-6 rounded-2xl border border-dashed border-black/15 p-5">
      <div class="text-sm font-semibold text-tbn-dark">Aún no hay videos en `src/assets/videos/`</div>
      <p class="mt-2 text-sm text-tbn-gray">
        Agrega archivos `.mp4`, `.webm` u `.ogg` dentro de esa carpeta y se listarán automáticamente.
      </p>
      <p class="mt-3 text-xs text-tbn-gray">
        Sugerencia de nombres: `01-registro.mp4`, `02-bono-binario.mp4`, etc.
      </p>
    </div>

    <div v-else class="mt-6 grid gap-4 md:grid-cols-2">
      <article
        v-for="t in filtered"
        :key="t.src"
        class="group rounded-3xl border border-black/5 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-soft"
      >
        <div class="flex items-start justify-between gap-3">
          <div>
            <div class="text-sm font-semibold text-tbn-dark">
              {{ t.title }}
            </div>
            <div class="mt-1 text-xs text-tbn-gray">
              {{ t.description }}
            </div>
          </div>
          <span
            class="shrink-0 rounded-xl bg-tbn-dark px-2 py-1 text-[11px] font-semibold text-white/90"
          >
            {{ t.ext.toUpperCase() }}
          </span>
        </div>

        <div class="mt-3 overflow-hidden rounded-2xl ring-1 ring-black/5">
          <video
            class="aspect-video w-full bg-black"
            controls
            preload="metadata"
            :src="t.src"
          />
        </div>

        <div class="mt-3 flex items-center justify-between">
          <button
            type="button"
            class="text-xs font-semibold text-tbn-green transition hover:text-tbn-dark"
            @click="copy(t.title)"
          >
            Copiar título
          </button>
          <span class="text-xs text-tbn-gray">{{ t.fileName }}</span>
        </div>
      </article>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  query: { type: String, default: '' },
})

const modules = import.meta.glob('../../assets/videos/*.{mp4,webm,ogg,mov}', {
  eager: true,
  as: 'url',
})

function prettifyTitle(fileName) {
  const raw = fileName
    .replace(/\.[^.]+$/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
  if (!raw) return 'Tutorial'
  return raw
    .split(' ')
    .map((w) => (w.length <= 2 ? w.toUpperCase() : w[0].toUpperCase() + w.slice(1)))
    .join(' ')
}

const allTutorials = computed(() => {
  const entries = Object.entries(modules).map(([path, src]) => {
    const fileName = path.split('/').pop() ?? 'tutorial'
    const ext = (fileName.split('.').pop() ?? 'mp4').toLowerCase()
    const title = prettifyTitle(fileName)
    const description =
      ext === 'mov'
        ? 'Video (MOV) — recomendado convertir a MP4/WebM para web.'
        : 'Guía rápida paso a paso.'

    return { src, fileName, ext, title, description }
  })

  return entries.sort((a, b) => a.fileName.localeCompare(b.fileName, 'es'))
})

const filtered = computed(() => {
  const q = props.query.trim().toLowerCase()
  if (!q) return allTutorials.value
  return allTutorials.value.filter((t) => {
    const haystack = `${t.title} ${t.description} ${t.fileName}`.toLowerCase()
    return haystack.includes(q)
  })
})

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    // Si el navegador bloquea clipboard, no hacemos nada.
  }
}
</script>

