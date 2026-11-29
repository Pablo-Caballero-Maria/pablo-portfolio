/**
 * The page's side of the globe's Web Worker (globe.worker.ts): started when the globe first shows
 * and kept for the visit, as it holds the projected map. Every call returns a promise (Comlink).
 */
import { type Endpoint, type Remote, wrap } from "comlink";

import type { GlobeApi } from "./globe-api";

export type GlobeWorker = Remote<GlobeApi>;

const spawn = (): Endpoint =>
  new Worker(new URL("./globe.worker.ts", import.meta.url), { type: "module", name: "globe" });

let createEndpoint: () => Endpoint = spawn;
let remote: GlobeWorker | null = null;

/** The globe's worker, started on first use. */
export const globeWorker = (): GlobeWorker => (remote ??= wrap<GlobeApi>(createEndpoint()));

/**
 * Tests: talk to whatever `factory` returns (one end of a MessageChannel whose other end exposes
 * createGlobeApi()) instead of a real worker; without a factory, back to the real one.
 */
export function connectGlobeWorker(factory: () => Endpoint = spawn): void {
  createEndpoint = factory;
  remote = null;
}
