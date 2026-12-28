import { createRouter, createWebHistory } from "vue-router";
import HomeView from "@/views/HomeView.vue";
import NotFoundView from "@/views/NotFoundView.vue";
import PlaceholderView from "@/views/PlaceholderView.vue";

function placeholder(path, name, title) {
  return { path, name, component: PlaceholderView, props: { title } };
}

export const routes = [
  { path: "/", name: "home", component: HomeView },
  // TODO(TD-web-foundation-1): pages with lines and fares
  placeholder("/lines", "lines", "Linii"),
  placeholder("/fares", "fares", "Tarife"),
  // TODO(TD-web-foundation-2): the passenger's cards
  placeholder("/cards", "cards", "Cardurile mele"),
  // TODO(TD-web-foundation-3): QR validator
  placeholder("/validator", "validator", "Validator"),
  // TODO(TD-web-foundation-4): administration of lines and fares
  placeholder("/admin", "admin", "Administrare"),
  // TODO(TD-web-foundation-5): sign-in
  placeholder("/login", "login", "Contul meu"),
  { path: "/:pathMatch(.*)*", name: "not-found", component: NotFoundView },
];

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});
