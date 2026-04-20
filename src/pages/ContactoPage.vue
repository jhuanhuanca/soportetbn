<template>
  <section class="grid gap-6 lg:grid-cols-12">
    <div class="lg:col-span-7">
      <div class="relative overflow-hidden rounded-3xl bg-white p-6 shadow-soft ring-1 ring-black/5 sm:p-8">
        <div class="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full bg-tbn-green/20 blur-3xl" />
        <div class="pointer-events-none absolute -left-16 top-24 h-48 w-48 rounded-full bg-tbn-dark/15 blur-3xl" />

        <div class="relative">
          <h1 class="text-2xl font-semibold tracking-tight text-tbn-dark sm:text-3xl">Contacto</h1>
          <p class="mt-2 text-sm text-tbn-gray">
            Para soporte directo, usa WhatsApp. Para dudas rápidas, utiliza el ChatBot flotante.
          </p>

          <div class="mt-6 flex flex-wrap gap-3">
            <a
              :href="whatsAppHref"
              target="_blank"
              rel="noreferrer"
              class="inline-flex items-center gap-2 rounded-2xl bg-tbn-green px-4 py-3 text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift focus:outline-none focus-visible:ring-2 focus-visible:ring-tbn-green/60"
            >
              <span class="inline-flex h-5 w-5 items-center justify-center" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
                  <path
                    d="M20.5 11.8a8.5 8.5 0 0 1-12.4 7.5L4 20l.8-4.1a8.5 8.5 0 1 1 15.7-4.1Z"
                    stroke="currentColor"
                    stroke-width="2"
                    class="text-white"
                  />
                  <path
                    d="M9.2 8.7c.2-.5.4-.5.7-.5h.6c.2 0 .4 0 .5.3l.8 1.8c.1.2.1.4 0 .5l-.5.6c-.2.2-.2.5 0 .7.4.7 1.1 1.4 1.8 1.8.2.1.5.1.7 0l.6-.5c.2-.1.4-.1.5 0l1.8.8c.3.1.3.3.3.5v.6c0 .3 0 .5-.5.7-.6.3-1.8.5-3.2 0-1.6-.6-3.5-2.5-4.1-4.1-.5-1.4-.3-2.6 0-3.2Z"
                    fill="currentColor"
                    class="text-white"
                  />
                </svg>
              </span>
              WhatsApp Soporte
            </a>

            <RouterLink
              to="/tutoriales"
              class="inline-flex items-center gap-2 rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-tbn-dark/80 shadow-sm transition hover:border-tbn-green/30 hover:bg-tbn-green/5 hover:text-tbn-dark"
            >
              Ver tutoriales
            </RouterLink>
          </div>

          <div class="mt-6 rounded-3xl border border-black/5 bg-white p-5 shadow-sm">
            <div class="text-sm font-semibold text-tbn-dark">Mensaje predefinido</div>
            <p class="mt-1 text-sm text-tbn-gray">
              “Hola, necesito ayuda con el sistema TBN-Living”
            </p>
            <div class="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                class="rounded-2xl bg-tbn-dark px-4 py-2 text-xs font-semibold text-white/90 shadow-sm transition hover:bg-tbn-dark/95"
                @click="copy(defaultMessage)"
              >
                Copiar mensaje
              </button>
              <button
                type="button"
                class="rounded-2xl border border-black/10 bg-white px-4 py-2 text-xs font-semibold text-tbn-dark/80 shadow-sm transition hover:border-tbn-green/30 hover:bg-tbn-green/5 hover:text-tbn-dark"
                @click="copy(whatsAppHref)"
              >
                Copiar enlace
              </button>
            </div>
          </div>

          <p class="mt-4 text-xs text-tbn-gray">
            Nota: el número está en formato demo <span class="font-semibold text-tbn-dark">591XXXXXXXX</span>. Reemplázalo cuando corresponda.
          </p>
        </div>
      </div>
    </div>

    <aside class="lg:col-span-5">
      <div class="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-black/5 sm:p-8">
        <h2 class="text-lg font-semibold text-tbn-dark">FAQ rápido</h2>
        <div class="mt-4 grid gap-3">
          <FaqItem title="No me aparece el pago">
            Verifica calificación, método de cobro y el periodo/corte. Si persiste, envía usuario y fecha por WhatsApp.
          </FaqItem>
          <FaqItem title="No puedo registrar un usuario">
            Revisa patrocinador, duplicados, y estado de activación. Si hay error, copia el mensaje exacto.
          </FaqItem>
          <FaqItem title="¿Cómo se calcula el binario?">
            Generalmente por el lado menor (según % y topes). Escribe “binario” al ChatBot para un resumen.
          </FaqItem>
        </div>
      </div>
    </aside>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const phone = '591XXXXXXXX'
const defaultMessage = 'Hola, necesito ayuda con el sistema TBN-Living'

const whatsAppHref = computed(() => `https://wa.me/${phone}?text=${encodeURIComponent(defaultMessage)}`)

async function copy(text) {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    // noop
  }
}

const FaqItem = {
  props: { title: { type: String, required: true } },
  template: `
    <div class="rounded-3xl border border-black/5 bg-white p-5 shadow-sm">
      <div class="text-sm font-semibold text-tbn-dark">{{ title }}</div>
      <div class="mt-1 text-sm text-tbn-gray"><slot /></div>
    </div>
  `,
}
</script>

