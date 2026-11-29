/**
 * What the globe's Web Worker (globe.worker.ts) does off the page's main thread: download and check
 * the world map once, then project it for every rotation the page asks for. Plain functions over
 * `fetch`, so the tests call them directly or through a MessageChannel, as the page does through the
 * worker (Comlink).
 */
import { focusRotation, type Rotation } from "./math";
import { type GlobeFrame, GlobeProjector } from "./projector";
import { fetchWorldMap } from "./world-map";

export function createGlobeApi(fetchFn: typeof fetch = (input, init) => fetch(input, init)) {
  let projector: GlobeProjector | null = null;
  const loaded = (): GlobeProjector => {
    if (!projector) throw new Error("The world map isn't loaded yet.");
    return projector;
  };
  return {
    /** Downloads and checks the map (once); answers with the countries' codes in drawing order. */
    async load(): Promise<string[]> {
      projector ??= new GlobeProjector(await fetchWorldMap(fetchFn));
      return projector.ids;
    },
    /** Every path for a rotation. */
    frame: (rotation: Rotation): GlobeFrame => loaded().frame(rotation),
    /** The rotation that turns a country to face the viewer, or null for an unknown code. */
    focus(id: string): Rotation | null {
      const centroid = loaded().centroid(id);
      return centroid && focusRotation(centroid);
    },
  };
}

export type GlobeApi = ReturnType<typeof createGlobeApi>;
