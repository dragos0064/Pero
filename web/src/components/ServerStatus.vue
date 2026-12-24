<script setup>
import { onMounted, ref } from "vue";
import { apiRequest } from "@/api/client";

const MESSAGES = {
  loading: "Se verifică legătura cu serverul…",
  connected: "Conectat la server",
  error: "Serverul nu răspunde",
};

const state = ref("loading");

onMounted(async () => {
  try {
    await apiRequest("/health");
    state.value = "connected";
  } catch {
    state.value = "error";
  }
});
</script>

<template>
  <p class="server-status" :class="state" role="status">{{ MESSAGES[state] }}</p>
</template>

<style scoped>
.server-status {
  padding: 0.75rem 1rem;
  border: 1px solid var(--color-border);
  border-left-width: 4px;
  border-radius: 0.5rem;
}

.connected {
  border-left-color: var(--color-success);
}

.error {
  border-left-color: var(--color-error);
}
</style>
