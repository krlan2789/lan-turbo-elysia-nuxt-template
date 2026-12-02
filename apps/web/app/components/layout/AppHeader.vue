<script lang="ts" setup>
</script>

<template>
  <nav class="sticky top-0 z-50 bg-surface-0/70 backdrop-blur-xl border-b border-surface-200">
    <div class="flex items-center justify-between px-4 py-4 w-full max-w-7xl mx-auto">
      <div class="flex items-center gap-2">
        <div
          class="size-8 flex items-center justify-center text-white">
          <img class="size-8" src="https://cdn.erlankurnia.laness.id/img/logo/light/128_nobg.webp" alt="Erlan Kurnia logo" >
        </div>
        <span class="text-xl font-bold tracking-tight text-surface-900">NPT4</span>
      </div>

      <div class="hidden md:flex items-center gap-8">
        <a href="#" class="text-lg font-medium text-surface-600 hover:text-primary transition-colors">Features</a>
        <a href="#" class="text-lg font-medium text-surface-600 hover:text-primary transition-colors">Pricing</a>
        <a href="#" class="text-lg font-medium text-surface-600 hover:text-primary transition-colors">Enterprise</a>
        <a href="#" class="text-lg font-medium text-surface-600 hover:text-primary transition-colors">Docs</a>
      </div>

      <div class="flex items-center gap-4">
        <Button label="Get Started" severity="primary" size="small"
          class="px-6 rounded-full font-semibold shadow-lg shadow-primary/25"></Button>
      </div>
    </div>
  </nav>
</template>
