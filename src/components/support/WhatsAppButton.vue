<template>
  <a
    :href="href"
    target="_blank"
    rel="noreferrer"
    class="fixed bottom-5 right-5 z-40 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-tbn-green text-white shadow-lift transition hover:-translate-y-0.5 hover:shadow-[0_24px_55px_rgba(0,0,0,.18)] focus:outline-none focus-visible:ring-2 focus-visible:ring-tbn-green/60"
    aria-label="Abrir WhatsApp Soporte"
    title="WhatsApp Soporte"
  >
    <svg viewBox="0 0 24 24" width="26" height="26" fill="none" aria-hidden="true">
      <path
        d="M20.5 11.8a8.5 8.5 0 0 1-12.4 7.5L4 20l.8-4.1a8.5 8.5 0 1 1 15.7-4.1Z"
        stroke="currentColor"
        stroke-width="2"
      />
      <path
        d="M9.2 8.7c.2-.5.4-.5.7-.5h.6c.2 0 .4 0 .5.3l.8 1.8c.1.2.1.4 0 .5l-.5.6c-.2.2-.2.5 0 .7.4.7 1.1 1.4 1.8 1.8.2.1.5.1.7 0l.6-.5c.2-.1.4-.1.5 0l1.8.8c.3.1.3.3.3.5v.6c0 .3 0 .5-.5.7-.6.3-1.8.5-3.2 0-1.6-.6-3.5-2.5-4.1-4.1-.5-1.4-.3-2.6 0-3.2Z"
        fill="currentColor"
      />
    </svg>
  </a>
</template>

<script setup>
defineProps({
  href: { type: String, required: true },
})
</script>

