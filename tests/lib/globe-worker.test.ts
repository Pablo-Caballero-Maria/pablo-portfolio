// The globe's projection and its Web Worker: the real world map projected for a rotation, the API
// the worker exposes, and the same through Comlink over a MessageChannel, as the page calls it.
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { expose } from "comlink";
import { afterEach, describe, expect, it, vi } from "vitest";

import { createGlobeApi } from "@/lib/globe/globe-api";
import { connectGlobeWorker, globeWorker } from "@/lib/globe/globe-client";
import { focusRotation, type Rotation } from "@/lib/globe/math";
import { GlobeProjector } from "@/lib/globe/projector";
import type { WorldMap } from "@/lib/globe/world-map";

const raw = readFileSync(join(process.cwd(), "public/countries-110m.json"), "utf8");
const world = JSON.parse(raw) as WorldMap;
const SPAIN = "724";
const serving = () => vi.fn<typeof fetch>(async () => new Response(raw));

describe("GlobeProjector", () => {
  const projector = new GlobeProjector(world);

  it("projects every country of the map, in drawing order", () => {
    expect(projector.ids).toHaveLength(world.objects.countries.geometries.length);
    expect(projector.ids).toContain(SPAIN);
    const frame = projector.frame([0, 0, 0]);
    expect(frame.countries).toHaveLength(projector.ids.length);
    expect(frame.graticule).toMatch(/^M/);
  });

  it("draws a country facing the viewer and hides it on the far side", () => {
    const facing = focusRotation(projector.centroid(SPAIN)!);
    const spain = projector.ids.indexOf(SPAIN);
    expect(projector.frame(facing).countries[spain]).toMatch(/^M/);
    const away: Rotation = [facing[0] + 180, -facing[1], 0];
    expect(projector.frame(away).countries[spain]).toBe("");
  });

  it("keeps the paths short (a tenth of an SVG unit)", () => {
    const path = projector.frame([0, 0, 0]).countries.find(Boolean)!;
    expect(path).not.toMatch(/\.\d{2}/);
  });

  it("knows each country's centroid", () => {
    const [longitude, latitude] = projector.centroid(SPAIN)!;
    expect(longitude).toBeCloseTo(-3.6, 0);
    expect(latitude).toBeCloseTo(40, 0);
    expect(projector.centroid("000")).toBeNull();
  });
});

describe("the globe's worker API", () => {
  afterEach(() => connectGlobeWorker());

  it("downloads the map once, then projects and focuses", async () => {
    const fetchFn = serving();
    const api = createGlobeApi(fetchFn);
    expect(() => api.frame([0, 0, 0])).toThrow("isn't loaded");
    const ids = await api.load();
    expect(await api.load()).toBe(ids);
    expect(fetchFn).toHaveBeenCalledOnce();
    expect(api.frame([0, 0, 0]).countries).toHaveLength(ids.length);
    expect(api.focus(SPAIN)).toEqual(focusRotation(new GlobeProjector(world).centroid(SPAIN)!));
    expect(api.focus("000")).toBeNull();
  });

  it("answers the page through Comlink", async () => {
    const { port1, port2 } = new MessageChannel();
    expose(createGlobeApi(serving()), port1);
    connectGlobeWorker(() => port2);
    const ids = await globeWorker().load();
    const frame = await globeWorker().frame([10, -20, 0]);
    expect(frame.countries).toHaveLength(ids.length);
    expect(await globeWorker().focus(SPAIN)).not.toBeNull();
    port1.close();
    port2.close();
  });

  it("turns a map that isn't a topology into a rejected promise", async () => {
    const { port1, port2 } = new MessageChannel();
    expose(createGlobeApi(vi.fn<typeof fetch>(async () => new Response("{}"))), port1);
    connectGlobeWorker(() => port2);
    await expect(globeWorker().load()).rejects.toThrow();
    port1.close();
    port2.close();
  });
});
