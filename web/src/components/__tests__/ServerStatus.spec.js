import { afterEach, expect, it, vi } from "vitest";
import { flushPromises, mount } from "@vue/test-utils";
import ServerStatus from "../ServerStatus.vue";

afterEach(() => vi.unstubAllGlobals());

it("ServerStatus shows the loading state, then that the server is connected", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ status: "ok" })));

  const wrapper = mount(ServerStatus);
  expect(wrapper.text()).toBe("Se verifică legătura cu serverul…");

  await flushPromises();
  expect(wrapper.text()).toBe("Conectat la server");
});

it("ServerStatus shows an error when the request fails", async () => {
  vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("Failed to fetch")));

  const wrapper = mount(ServerStatus);
  await flushPromises();
  expect(wrapper.text()).toBe("Serverul nu răspunde");
});
