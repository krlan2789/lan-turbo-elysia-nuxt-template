<script lang="ts" setup>
</script>

<template>
  <section class="relative px-8 pt-16 pb-24 overflow-hidden">
    <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none">
      <div class="absolute -top-4 -left-12 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl"></div>
      <div class="absolute top-1/4 -right-12 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl"></div>
    </div>

    <div class="max-w-5xl mx-auto text-center relative z-10">
      <div
        class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-6 border border-primary/20 select-none">
        <span class="relative flex h-2 w-2">
          <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
          <span class="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
        </span>
        Simple Framework Stack
      </div>

      <h1 class="text-xl md:text-2xl font-extrabold text-surface-900 mb-8 leading-relaxed">
        <span
          class="text-4xl md:text-6xl tracking-tight text-transparent bg-clip-text bg-linear-to-r from-primary-400 to-primary-500">
          NPT4 Blueprint
        </span>
        <br />
        <span class="text-2xl md:text-3xl text-[#00DC82]">Nuxt 4</span>
        +
        <span class="text-2xl md:text-3xl text-[#41B883]">PrimeVue 4</span>
        +
        <span class="text-2xl md:text-3xl text-[#06B6D4]">Tailwind 4</span>
      </h1>

      <p class="text-lg md:text-xl text-surface-600 mb-12 max-w-2xl mx-auto leading-relaxed">
        The unified platform for modern engineering teams. Scale faster, automate smarter, and deploy with
        absolute
        confidence.
      </p>

      <div class="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20">
        <div class="p-inputgroup w-full shadow-2xl shadow-primary-500/10">
          <span class="bg-surface-0 border border-r-0 border-surface-200 p-3 m-auto rounded-l-2xl">
            <i class="pi pi-envelope text-surface-400"></i>
          </span>
          <InputText placeholder="Work Email" class="border-surface-200 focus:ring-primary/20" />
          <Button label="Early Access" severity="primary" class="rounded-r-2xl border-none"></Button>
        </div>
      </div>

      <!-- Dashboard Teaser -->
      <div class="relative group">
        <div
          class="absolute -inset-1 bg-linear-to-r from-primary-400 to-primary-500 rounded-3xl blur opacity-20 group-hover:opacity-30 transition duration-1000 group-hover:duration-200">
        </div>
        <div
          class="relative bg-surface-0 border border-surface-200 rounded-2xl shadow-3xl overflow-hidden aspect-video flex flex-col">
          <!-- Mock UI -->
          <div class="h-10 bg-surface-50 border-b border-surface-200 flex items-center px-4 gap-2">
            <div class="flex gap-1.5">
              <div class="w-3 h-3 rounded-full bg-red-400/50"></div>
              <div class="w-3 h-3 rounded-full bg-amber-400/50"></div>
              <div class="w-3 h-3 rounded-full bg-green-400/50"></div>
            </div>
            <div class="mx-auto w-48 h-5 bg-surface-200/50 rounded-full"></div>
          </div>
          <div class="flex-1 p-6 grid grid-cols-12 gap-6">
            <aside class="col-span-3 border-r border-surface-100 pr-6 space-y-4">
              <div v-for="n in 5" :key="n" class="h-8 w-full bg-surface-50 rounded-lg animate-pulse"
                :style="{ opacity: 1 - n * 0.15 }"></div>
            </aside>
            <main class="col-span-9 space-y-6">
              <div class="grid grid-cols-3 gap-6">
                <div v-for="n in 3" :key="n" class="h-24 bg-surface-50 rounded-xl animate-pulse">
                </div>
              </div>
              <div class="h-48 bg-primary-500/5 border border-primary-500/10 rounded-2xl relative overflow-hidden">
                <div class="absolute inset-0 flex items-center justify-center">
                  <i class="pi pi-chart-line text-4xl text-primary-500 opacity-20"></i>
                </div>
              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>