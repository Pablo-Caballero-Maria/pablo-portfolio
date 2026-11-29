/**
 * The globe's Web Worker: projects the world map (globe-api.ts) off the page's main thread. Comlink
 * turns the page's calls (globe-client.ts) into messages and the answers back into promises.
 */
import { expose } from "comlink";

import { createGlobeApi } from "./globe-api";

expose(createGlobeApi());
