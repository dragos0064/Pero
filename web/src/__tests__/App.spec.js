import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { flushPromises, mount } from "@vue/test-utils";
import { createMemoryHistory, createRouter } from "vue-router";
import App from "../App.vue";
import { routes } from "../router";

// The home page calls the API when it is mounted.
beforeEach(() => vi.stubGlobal("fetch", vi.fn(async () => Response.json({ status: "ok" }))));
afterEach(() => vi.unstubAllGlobals());

async function openApp(path) {
  const router = createRouter({ history: createMemoryHistory(), routes });
  await router.push(path);
  return mount(App, { global: { plugins: [router] } });
}

it("a click on a navigation link opens its page and marks the link as active", async () => {
  const wrapper = await openApp("/");

  await wrapper.get('a[href="/lines"]').trigger("click");
  await flushPromises();

  expect(wrapper.get("h1").text()).toBe("Linii");
  expect(wrapper.get("main").text()).toContain("În curând");
  expect(wrapper.get('[aria-current="page"]').text()).toBe("Linii");
  expect(wrapper.get("header").text()).toContain("Pero");
});

it("an unknown address shows the not-found page with a link home", async () => {
  const wrapper = await openApp("/nope");

  expect(wrapper.get("main h1").text()).toBe("Pagina nu există");
  expect(wrapper.find('main a[href="/"]').exists()).toBe(true);
});
