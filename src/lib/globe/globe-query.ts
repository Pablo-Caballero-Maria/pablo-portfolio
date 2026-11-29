/**
 * What the globe needs before it can show, with TanStack Query: the code that draws it and its Web
 * Worker with the world map loaded (globe-client.ts), fetched in parallel when the globe first
 * shows, so neither weighs on the page's first load; never stale.
 */
import { queryOptions } from "@tanstack/react-query";

import { globeWorker } from "./globe-client";

export const globeQuery = queryOptions({
  queryKey: ["globe"],
  queryFn: async () => {
    const [{ GlobeRenderer }, ids] = await Promise.all([import("./globe-renderer"), globeWorker().load()]);
    return { GlobeRenderer, ids };
  },
  staleTime: Infinity,
  gcTime: Infinity,
  retry: 1,
});
