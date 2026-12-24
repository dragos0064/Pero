<script setup>
import AppHeader from "@/components/AppHeader.vue";
</script>

<template>
  <AppHeader />
  <main class="page">
    <RouterView />
  </main>
</template>

<style scoped>
.page {
  max-width: 960px;
  margin: 0 auto;
  padding: 1rem;
  /* The fixed bottom bar must not cover the end of the page. */
  padding-bottom: calc(var(--bottom-bar-height) + env(safe-area-inset-bottom) + 1rem);
}

@media (min-width: 768px) {
  .page {
    padding-bottom: 1rem;
  }
}
</style>
