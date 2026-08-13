import { describe, expect, test } from "vitest";
import { Cache } from "./pokecache.js";

describe("Cache", () => {
  test("can add and retrieve a value", () => {
    const cache = new Cache(1000);

    cache.add("hello", "world");

    expect(cache.get<string>("hello")).toBe("world");

    cache.stopReapLoop();
  });

  test("returns undefined for a missing key", () => {
    const cache = new Cache(1000);

    expect(cache.get<string>("missing")).toBeUndefined();

    cache.stopReapLoop();
  });

  test("removes expired entries", async () => {
  const cache = new Cache(50);

  cache.add("hello", "world");

  expect(cache.get<string>("hello")).toBe("world");

  await new Promise((resolve) => setTimeout(resolve, 100));

  expect(cache.get<string>("hello")).toBeUndefined();

  cache.stopReapLoop();
});
});
