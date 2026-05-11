<script lang="ts" setup>
</script>

<template>

  <div class="min-h-screen transition-colors duration-500 bg-surface-50">
    <!-- Header/Navigation -->
    <LayoutAppHeader />

    <slot></slot>

    <LayoutAppFooter />
    <!-- Simple Dark Mode Toggle (Visual Only) -->
    <DarkModeToggleComponent />
  </div>
</template>