<template>
  <section class="grid gap-6 lg:grid-cols-12">
    <div class="lg:col-span-7">
      <div class="relative overflow-hidden rounded-3xl bg-white p-6 shadow-soft ring-1 ring-black/5 sm:p-8">
        <div
          class="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-tbn-green/20 blur-3xl"
        />
        <div
          class="pointer-events-none absolute -right-10 top-10 h-44 w-44 rounded-full bg-tbn-dark/15 blur-3xl"
        />

        <div class="relative">
          <div class="inline-flex items-center gap-2 rounded-2xl bg-tbn-dark px-3 py-1.5 text-xs font-semibold text-white/90">
            <span class="h-1.5 w-1.5 rounded-full bg-tbn-green" aria-hidden="true" />
            Centro de Soporte
          </div>
          <h1 class="mt-4 text-2xl font-semibold tracking-tight text-tbn-dark sm:text-3xl">
            Bienvenido al soporte de TBN-Living
          </h1>
          <p class="mt-2 text-sm leading-relaxed text-tbn-gray">
            Accede a tutoriales, consulta el plan de compensación y resuelve dudas frecuentes con una experiencia tipo SaaS,
            limpia y rápida.
          </p>

          <div class="mt-6 grid gap-3 sm:grid-cols-2">
            <RouterLink
              to="/tutoriales"
              class="group rounded-3xl border border-black/5 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-tbn-green/30 hover:shadow-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-tbn-green/60"
            >
              <div class="flex items-start gap-4">
                <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-tbn-green text-white shadow-sm">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
                    <path d="M4 6h16v12H4V6Z" stroke="currentColor" stroke-width="2" />
                    <path d="m10 9 6 3-6 3V9Z" fill="currentColor" />
                  </svg>
                </div>
                <div class="min-w-0">
                  <div class="text-sm font-semibold text-tbn-dark">Tutoriales</div>
                  <div class="mt-1 text-sm text-tbn-gray">Videos desde `src/assets/videos/`</div>
                  <div class="mt-3 text-xs font-semibold text-tbn-green transition group-hover:text-tbn-dark">
                    Ver tutoriales →
                  </div>
                </div>
              </div>
            </RouterLink>

            <RouterLink
              to="/bonos"
              class="group rounded-3xl border border-black/5 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-tbn-green/30 hover:shadow-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-tbn-green/60"
            >
              <div class="flex items-start gap-4">
                <div class="flex h-11 w-11 items-center justify-center rounded-2xl bg-tbn-dark text-white shadow-sm">
                  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
                    <path d="M4 20V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v14" stroke="currentColor" stroke-width="2" />
                    <path d="M8 8h8M8 12h8M8 16h6" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
                  </svg>
                </div>
                <div class="min-w-0">
                  <div class="text-sm font-semibold text-tbn-dark">Plan de Compensación</div>
                  <div class="mt-1 text-sm text-tbn-gray">Tarjetas por tipo de bono</div>
                  <div class="mt-3 text-xs font-semibold text-tbn-green transition group-hover:text-tbn-dark">
                    Ver bonos →
                  </div>
                </div>
              </div>
            </RouterLink>
          </div>

          <div class="mt-6 rounded-3xl bg-tbn-green/10 p-5 ring-1 ring-tbn-green/20">
            <div class="text-sm font-semibold text-tbn-dark">Consejo rápido</div>
            <p class="mt-1 text-sm text-tbn-gray">
              Abre el ChatBot y escribe: <span class="font-semibold text-tbn-dark">binario</span>, <span class="font-semibold text-tbn-dark">registro</span> o <span class="font-semibold text-tbn-dark">pago</span>.
            </p>
          </div>
        </div>
      </div>
    </div>

    <aside class="lg:col-span-5">
      <div class="rounded-3xl bg-white p-6 shadow-soft ring-1 ring-black/5 sm:p-8">
        <h2 class="text-lg font-semibold text-tbn-dark">Búsqueda rápida</h2>
        <p class="mt-1 text-sm text-tbn-gray">Filtra tutoriales y bonos desde sus páginas.</p>

        <div class="mt-4 grid gap-3">
          <RouterLink
            to="/tutoriales?q=binario"
            class="rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-tbn-dark/80 shadow-sm transition hover:border-tbn-green/30 hover:bg-tbn-green/5 hover:text-tbn-dark"
          >
            Buscar “binario”
          </RouterLink>
          <RouterLink
            to="/tutoriales?q=registro"
            class="rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-tbn-dark/80 shadow-sm transition hover:border-tbn-green/30 hover:bg-tbn-green/5 hover:text-tbn-dark"
          >
            Buscar “registro”
          </RouterLink>
          <RouterLink
            to="/bonos?q=pago"
            class="rounded-2xl border border-black/10 bg-white px-4 py-3 text-sm font-semibold text-tbn-dark/80 shadow-sm transition hover:border-tbn-green/30 hover:bg-tbn-green/5 hover:text-tbn-dark"
          >
            Ir a bonos (y filtrar)
          </RouterLink>
          <RouterLink
            to="/contacto"
            class="rounded-2xl bg-tbn-green px-4 py-3 text-center text-sm font-semibold text-white shadow-soft transition hover:-translate-y-0.5 hover:shadow-lift"
          >
            Contactar soporte
          </RouterLink>
        </div>
      </div>
    </aside>
  </section>
</template>

<script setup>
import { RouterLink } from 'vue-router'
</script>

