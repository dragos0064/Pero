<script setup>
const mainLinks = [
  { to: "/", text: "Acasă" },
  { to: "/lines", text: "Linii" },
  { to: "/fares", text: "Tarife" },
  { to: "/cards", text: "Cardurile mele" },
];

const secondaryLinks = [
  { to: "/validator", text: "Validator" },
  { to: "/admin", text: "Administrare" },
  { to: "/login", text: "Cont" },
];
</script>

<template>
  <header class="header">
    <span class="brand">Pero</span>
    <nav class="main-nav" aria-label="Navigare principală">
      <RouterLink v-for="link in mainLinks" :key="link.to" :to="link.to">{{ link.text }}</RouterLink>
    </nav>
    <nav class="secondary-nav" aria-label="Navigare secundară">
      <RouterLink v-for="link in secondaryLinks" :key="link.to" :to="link.to">{{ link.text }}</RouterLink>
    </nav>
  </header>
</template>

<style scoped>
/* No transform or filter here: position: fixed of .main-nav would follow the header, not the screen. */
.header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 1rem;
  border-bottom: 1px solid var(--color-border);
}

.brand {
  color: var(--color-primary);
  font-size: 1.25rem;
  font-weight: 700;
}

a {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 44px;
  padding: 0 0.5rem;
  border-radius: 0.5rem;
  font-size: 0.875rem;
  text-align: center;
  text-decoration: none;
}

a[aria-current="page"] {
  background: var(--color-surface);
  font-weight: 700;
}

.main-nav {
  position: fixed;
  inset: auto 0 0 0;
  display: flex;
  padding-bottom: env(safe-area-inset-bottom);
  border-top: 1px solid var(--color-border);
  background: var(--color-background);
}

.main-nav a {
  flex: 1;
  min-height: var(--bottom-bar-height);
  line-height: 1.2;
}

.secondary-nav {
  display: flex;
  margin-left: auto;
}

@media (min-width: 768px) {
  .main-nav {
    position: static;
    padding-bottom: 0;
    border-top: 0;
  }

  .main-nav a {
    flex: none;
    min-height: 44px;
  }

  a {
    padding: 0 0.75rem;
    font-size: 1rem;
  }
}
</style>
