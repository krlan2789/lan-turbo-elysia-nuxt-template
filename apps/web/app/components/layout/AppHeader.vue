<script lang="ts" setup>
</script>

<template>
  <nav class="sticky top-0 z-50 bg-surface-0/70 backdrop-blur-xl border-b border-surface-200">
    <div class="flex items-center justify-between px-4 py-4 w-full max-w-7xl mx-auto">
      <div class="flex items-center gap-3">
        <div
          class="size-8 rounded-t-2xl bg-linear-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white shadow-lg shadow-primary-500/20">
          <svg xmlns="http://www.w3.org/2000/svg" class="size-6" viewBox="0 0 32 32">
            <!-- Icon from Fluent UI System Icons by Microsoft Corporation - https://github.com/microsoft/fluentui-system-icons/blob/main/LICENSE -->
            <path fill="currentColor"
              d="M4 14C4 7.373 9.373 2 16 2s12 5.373 12 12v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1zM16 4C10.477 4 6 8.477 6 14v9h5.277A6.68 6.68 0 0 1 9.5 18.474c0-1.712.477-3.055.961-3.975c.242-.46.486-.814.674-1.06a5 5 0 0 1 .31-.368l.025-.025l.008-.01l.004-.003l.001-.001l.002-.002a1 1 0 0 1 1.133-.198c.521.245.86.355 1.07.394c.027-.162.042-.376.059-.687l.005-.094c.032-.627.081-1.562.488-2.401c.474-.976 1.362-1.716 2.824-2.023A1 1 0 0 1 18.269 9c0 2.013.871 3.265 1.899 4.56l.248.308c.95 1.18 2.084 2.59 2.084 4.606c0 1.654-.632 3.3-1.775 4.526H26v-9c0-5.523-4.477-10-10-10M2 28a1 1 0 0 1 1-1h26a1 1 0 1 1 0 2H3a1 1 0 0 1-1-1" />
          </svg>
          <!-- <i class="pi pi-prime text-xl"></i> -->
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
