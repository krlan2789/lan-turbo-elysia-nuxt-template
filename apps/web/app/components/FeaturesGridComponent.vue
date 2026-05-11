<script lang="ts" setup>
import { ref } from "vue";

const items = ref([
  { label: "Infrastructure", icon: "pi pi-server" },
  { label: "Security", icon: "pi pi-shield" },
  { label: "Analytics", icon: "pi pi-chart-line" },
  { label: "Automation", icon: "pi pi-cog" },
]);
</script>

<template>
  <section class="max-w-7xl mx-auto px-8 py-16 border-t border-surface-200">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card v-for="item in items" :key="item.label" class="border-none! shadow-none! bg-transparent! group">
        <template #content>
          <div
            class="p-6 rounded-3xl bg-surface-0 border border-surface-200 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <div
              class="w-12 h-12 rounded-2xl bg-surface-50 flex items-center justify-center mb-6 border border-surface-100 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
              <i :class="[item.icon, 'text-xl']"></i>
            </div>
            <h3 class="text-xl font-bold mb-3 text-surface-900">{{ item.label }}
            </h3>
            <p class="text-surface-500 leading-relaxed text-sm">
              Advanced solutions designed to handle the most demanding scale requirements with ease.
            </p>
          </div>
        </template>
      </Card>
    </div>
  </section>
</template>