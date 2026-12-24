import { afterEach, expect, it, vi } from "vitest";
import { apiRequest } from "../client";

afterEach(() => vi.unstubAllGlobals());

it("apiRequest prefixes /api and returns the parsed JSON", async () => {
  const fetchStub = vi.fn().mockResolvedValue(Response.json({ status: "ok" }));
  vi.stubGlobal("fetch", fetchStub);

  await expect(apiRequest("/health")).resolves.toEqual({ status: "ok" });
  expect(fetchStub.mock.calls[0][0]).toBe("/api/health");
});

it("apiRequest throws the message and status of an API error", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ error: "x" }, { status: 404 })));

  await expect(apiRequest("/nope")).rejects.toMatchObject({ message: "x", status: 404 });
});

it("apiRequest throws the status when the answer has no JSON", async () => {
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("", { status: 502 })));

  await expect(apiRequest("/health")).rejects.toMatchObject({ status: 502 });
});
