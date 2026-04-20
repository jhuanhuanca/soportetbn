<template>
  <div class="fixed bottom-5 right-24 z-40">
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 translate-y-2"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 translate-y-2"
    >
      <div
        v-if="open"
        class="w-[min(92vw,380px)] overflow-hidden rounded-3xl bg-white shadow-lift ring-1 ring-black/5"
      >
        <div class="flex items-center justify-between gap-3 bg-tbn-dark px-4 py-3 text-white">
          <div class="min-w-0">
            <div class="text-sm font-semibold leading-tight">ChatBot Soporte</div>
            <div class="text-xs text-white/75">Respuestas automáticas (mock)</div>
          </div>
          <button
            type="button"
            class="rounded-xl px-2 py-1 text-white/80 transition hover:bg-white/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
            @click="open = false"
            aria-label="Cerrar ChatBot"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
              <path
                d="M6 6 18 18M18 6 6 18"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
              />
            </svg>
          </button>
        </div>

        <div ref="scrollEl" class="max-h-[52vh] space-y-3 overflow-auto px-4 py-4">
          <div v-for="m in messages" :key="m.id" class="flex" :class="m.from === 'me' ? 'justify-end' : 'justify-start'">
            <div
              class="max-w-[85%] rounded-2xl px-3 py-2 text-sm shadow-sm"
              :class="m.from === 'me' ? 'bg-tbn-green text-white' : 'bg-black/5 text-tbn-dark'"
            >
              <div class="whitespace-pre-line leading-relaxed">{{ m.text }}</div>
              <div class="mt-1 text-[10px] opacity-70">{{ m.time }}</div>
            </div>
          </div>
        </div>

        <form class="border-t border-black/5 p-3" @submit.prevent="send">
          <div class="flex items-end gap-2">
            <div class="flex-1">
              <label class="sr-only" for="chat">Mensaje</label>
              <input
                id="chat"
                v-model.trim="draft"
                type="text"
                placeholder="Escribe: binario, registro, pago…"
                class="w-full rounded-2xl border-black/10 bg-white px-4 py-3 text-sm text-tbn-dark placeholder:text-tbn-gray/80 shadow-sm focus:border-tbn-green focus:ring-tbn-green/30"
              />
            </div>
            <button
              type="submit"
              class="inline-flex items-center justify-center rounded-2xl bg-tbn-green px-4 py-3 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift focus:outline-none focus-visible:ring-2 focus-visible:ring-tbn-green/60 disabled:cursor-not-allowed disabled:opacity-60"
              :disabled="!draft"
            >
              Enviar
            </button>
          </div>
          <div class="mt-2 flex flex-wrap gap-2">
            <button
              v-for="s in quick"
              :key="s"
              type="button"
              class="rounded-xl bg-black/5 px-2.5 py-1 text-xs font-semibold text-tbn-dark/80 transition hover:bg-tbn-green/10 hover:text-tbn-dark"
              @click="useSuggestion(s)"
            >
              {{ s }}
            </button>
          </div>
        </form>
      </div>
    </transition>

    <button
      type="button"
      class="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-tbn-dark text-white shadow-lift transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-tbn-green/60"
      @click="toggle"
      aria-label="Abrir ChatBot"
      title="ChatBot"
    >
      <svg viewBox="0 0 24 24" width="26" height="26" fill="none" aria-hidden="true">
        <path
          d="M7 18c-1.7 0-3-1.3-3-3V8c0-1.7 1.3-3 3-3h10c1.7 0 3 1.3 3 3v7c0 1.7-1.3 3-3 3H11l-4 3v-3H7Z"
          stroke="currentColor"
          stroke-width="2"
          stroke-linejoin="round"
        />
        <path
          d="M8 10h8M8 14h6"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
        />
      </svg>
    </button>
  </div>
</template>

<script setup>
import { nextTick, onMounted, ref, watch } from 'vue'

const props = defineProps({
  seed: { type: String, default: '' },
})

const open = ref(false)
const draft = ref('')
const scrollEl = ref(null)

const quick = ['binario', 'registro', 'pago']

function nowTime() {
  return new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })
}

let id = 0
const messages = ref([
  {
    id: ++id,
    from: 'bot',
    time: nowTime(),
    text:
      'Hola, soy el ChatBot de soporte.\n\nPuedo ayudarte con: "binario", "registro" y "pago".',
  },
])

function botReply(text) {
  const t = text.trim().toLowerCase()
  if (t.includes('binario')) {
    return (
      'Bono Binario (resumen):\n' +
      '- Se calcula por volumen en dos piernas (izq/der).\n' +
      '- Generalmente se paga por el lado menor según el % configurado.\n' +
      '- Revisa: topes diarios/semanales y condiciones de calificación.'
    )
  }
  if (t.includes('registro')) {
    return (
      'Registro (pasos típicos):\n' +
      '1) Crear usuario\n' +
      '2) Asignar patrocinador\n' +
      '3) Activar con compra/membresía\n\n' +
      'Si me dices el error exacto, te guío mejor.'
    )
  }
  if (t.includes('pago') || t.includes('pagos')) {
    return (
      'Pagos (checklist rápido):\n' +
      '- Verifica método de cobro configurado\n' +
      '- Revisa estado de calificación del usuario\n' +
      '- Confirma corte del periodo y mínimos\n\n' +
      'Si es un pago no reflejado, indícame fecha y usuario.'
    )
  }
  return 'Aún estoy en modo básico. Prueba con: "binario", "registro" o "pago".'
}

async function scrollToBottom() {
  await nextTick()
  const el = scrollEl.value
  if (!el) return
  el.scrollTop = el.scrollHeight
}

async function send() {
  const text = draft.value
  if (!text) return
  messages.value.push({ id: ++id, from: 'me', time: nowTime(), text })
  draft.value = ''
  await scrollToBottom()

  // Simula latencia del bot
  setTimeout(async () => {
    messages.value.push({ id: ++id, from: 'bot', time: nowTime(), text: botReply(text) })
    await scrollToBottom()
  }, 350)
}

function toggle() {
  open.value = !open.value
  if (open.value) scrollToBottom()
}

function useSuggestion(s) {
  open.value = true
  draft.value = s
  nextTick(() => {
    const input = document.getElementById('chat')
    if (input) input.focus()
  })
}

watch(
  () => props.seed,
  (v) => {
    const q = (v ?? '').trim().toLowerCase()
    if (!q) return
    if (quick.some((k) => q.includes(k))) {
      // No spamear si ya está abierto: sólo sugerimos precargar el mensaje.
      if (!open.value) {
        draft.value = quick.find((k) => q.includes(k)) ?? ''
      }
    }
  }
)

onMounted(scrollToBottom)
</script>

