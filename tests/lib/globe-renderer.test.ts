// The globe's renderer on a jsdom page, with a projection that answers when the test says: paths,
// the latest rotation winning, marking, focusing and destroying.
import { afterEach, describe, expect, it, vi } from "vitest";

import { GlobeRenderer, type GlobeProjection } from "@/lib/globe/globe-renderer";
import type { Rotation } from "@/lib/globe/math";
import type { GlobeFrame } from "@/lib/globe/projector";

const IDS = ["724", "250", "380"];

/** A projection whose frames the test releases; each path says which rotation it was made for. */
function fakeProjection() {
  const asked: { rotation: Rotation; resolve: (frame: GlobeFrame) => void }[] = [];
  const projection: GlobeProjection = {
    frame: (rotation) => new Promise((resolve) => asked.push({ rotation, resolve })),
    focus: vi.fn(async (id: string) => (id === "250" ? ([-2, -37, 0] as Rotation) : null)),
  };
  const answer = (i = asked.length - 1) =>
    asked[i]!.resolve({ graticule: "M0 0", countries: IDS.map((id) => `M${asked[i]!.rotation[0]} ${id}`) });
  return { projection, asked, answer };
}

function setup(reducedMotion = true) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  document.body.append(svg);
  const fake = fakeProjection();
  const onReady = vi.fn();
  const renderer = new GlobeRenderer({
    svg,
    projection: fake.projection,
    ids: IDS,
    countries: [
      { id: "724", kind: "work" },
      { id: "250", kind: "trip" },
    ],
    reducedMotion,
    onSelect: vi.fn(),
    onHover: vi.fn(),
    onReady,
  });
  return { svg, renderer, onReady, ...fake };
}

const flush = () => new Promise((resolve) => setTimeout(resolve, 0));

describe("GlobeRenderer", () => {
  afterEach(() => document.body.replaceChildren());

  it("draws a path per country, classed by visit, once the first frame arrives", async () => {
    const { svg, onReady, answer } = setup();
    expect(svg.querySelectorAll("path[data-kind=work], path[data-kind=trip]")).toHaveLength(2);
    expect(svg.querySelectorAll("path[data-kind=trip]")).toHaveLength(1);
    expect(svg.querySelector("path[data-kind=trip]")).toHaveClass("fill-warm");
    expect(svg.querySelectorAll("path[data-kind=land]")).toHaveLength(1);
    expect(onReady).not.toHaveBeenCalled();
    answer();
    await flush();
    expect(onReady).toHaveBeenCalledOnce();
    expect(svg.querySelector("path[data-kind=work]")!.getAttribute("d")).toBe("M-20 724");
  });

  it("asks for one frame at a time, and only for the latest rotation meanwhile", async () => {
    const { svg, renderer, asked, answer } = setup();
    void renderer.focus("250"); // reduced motion: straight to the country
    await flush();
    void renderer.focus("250");
    await flush();
    expect(asked).toHaveLength(1); // the first frame is still being computed
    answer(0);
    await flush();
    expect(asked).toHaveLength(2);
    expect(asked[1]!.rotation).toEqual([-2, -37, 0]);
    answer(1);
    await flush();
    expect(svg.querySelector("path[data-kind=work]")!.getAttribute("d")).toBe("M-2 724");
  });

  it("marks one visited country, focuses only visited ones and stops when destroyed", async () => {
    const { svg, renderer, projection, asked, answer } = setup();
    renderer.mark("724");
    expect(svg.querySelectorAll("path[data-on]")).toHaveLength(1);
    renderer.mark(null);
    expect(svg.querySelectorAll("path[data-on]")).toHaveLength(0);
    await renderer.focus("380");
    expect(projection.focus).not.toHaveBeenCalled();
    renderer.destroy();
    expect(svg.childElementCount).toBe(0);
    answer(asked.length - 1);
    await flush();
    expect(asked).toHaveLength(1);
  });
});
