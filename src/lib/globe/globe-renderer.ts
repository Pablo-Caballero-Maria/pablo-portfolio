/**
 * Draws the interactive globe into an <svg>: an orthographic projection of the world's countries,
 * with the visited ones highlighted.
 *
 * The projection itself (~180 country paths recomputed for every rotation, the costly part) runs in
 * a Web Worker (`GlobeProjection`: globe-client.ts in the page, a fake in the tests); this class
 * keeps the rotation, the pointer and the DOM. It asks for one frame at a time: while one is being
 * computed, newer rotations replace each other and only the latest is asked for next, so a slow
 * device skips frames instead of falling behind. It works outside React on purpose: the globe spins
 * every frame, and setting the `d` attributes directly is much cheaper than re-rendering them through
 * React. The React wrapper (src/components/home/Globe.tsx) only creates it, forwards the selected
 * country and destroys it.
 *
 * Interaction: it spins on its own (unless the visitor prefers reduced motion), stops while a
 * country is hovered, follows the pointer when dragged, and turns to a country on `focus()`.
 *
 * Styling: Tailwind classes on each element (CLASSES below); every country path also says what it
 * is in `data-kind` ("land", "work" or "trip"), and the marked one carries `data-on`.
 */
import { type Rotation, dragRotation, easeInOutCubic, interpolateRotation, spin } from "./math";
import { GLOBE_SIZE, INITIAL_ROTATION, RADIUS, type GlobeFrame } from "./projector";

export { GLOBE_SIZE } from "./projector";

const SVG_NS = "http://www.w3.org/2000/svg";

/** The theme's colours on the globe: sea, grid, the world, the visited countries and the marked one. */
const CLASSES = {
  ocean: "fill-raised stroke-line",
  graticule: "fill-none stroke-line stroke-[0.6]",
  land: "fill-surface stroke-line stroke-[0.5]",
  visited: "cursor-pointer stroke-surface stroke-[0.6] transition-[fill] duration-200 data-on:fill-ink",
  work: "fill-accent",
  trip: "fill-warm",
} as const;
const FOCUS_DURATION_MS = 900;
/** Pointer travel (SVG units) below which a press counts as a click, not a drag. */
const CLICK_SLOP = 3;

/** Where the paths come from: the globe's Web Worker (globe-api.ts), every answer a promise. */
export interface GlobeProjection {
  frame(rotation: Rotation): Promise<GlobeFrame>;
  focus(id: string): Promise<Rotation | null>;
}

export interface GlobeCountry {
  /** ISO 3166-1 numeric code, as used by the world-atlas TopoJSON ("724" = Spain). */
  id: string;
  kind: "work" | "trip";
}

export interface GlobeHover {
  id: string;
  clientX: number;
  clientY: number;
}

export interface GlobeRendererOptions {
  svg: SVGSVGElement;
  projection: GlobeProjection;
  /** Every country of the map, in the projection's drawing order. */
  ids: readonly string[];
  /** The visited ones. */
  countries: readonly GlobeCountry[];
  reducedMotion: boolean;
  onSelect: (id: string) => void;
  onHover: (hover: GlobeHover | null) => void;
  /** Called once the first frame is drawn. */
  onReady?: () => void;
}

interface DragState {
  clientX: number;
  clientY: number;
  start: Rotation;
  moved: boolean;
}

export class GlobeRenderer {
  private readonly graticule: SVGPathElement;
  private readonly paths: SVGPathElement[] = [];
  private readonly visited = new Map<string, SVGPathElement>();
  private readonly disposers: Array<() => void> = [];

  private rotation: Rotation = INITIAL_ROTATION;
  /** The rotation to ask for once the frame being computed arrives (null: none newer). */
  private wanted: Rotation | null = null;
  private computing = false;
  private drawn = false;
  private destroyed = false;
  private frame = 0;
  private hovering = false;
  private onScreen = true;
  private focusing = false;
  private drag: DragState | null = null;
  private suppressClick = false;

  constructor(private readonly options: GlobeRendererOptions) {
    const { svg, ids, countries } = options;
    const kinds = new Map(countries.map((country) => [country.id, country.kind]));

    svg.replaceChildren();
    svg.append(
      this.create("circle", { class: CLASSES.ocean, cx: GLOBE_SIZE / 2, cy: GLOBE_SIZE / 2, r: RADIUS }),
    );
    this.graticule = this.create("path", { class: CLASSES.graticule });
    svg.append(this.graticule);

    const land = this.create("g", {});
    for (const id of ids) {
      const kind = kinds.get(id);
      const element = this.create("path", {
        class: kind ? `${CLASSES.visited} ${CLASSES[kind]}` : CLASSES.land,
        "data-kind": kind ?? "land",
      });
      this.paths.push(element);
      if (kind) {
        this.visited.set(id, element);
        this.bindCountry(element, id);
      }
      land.append(element);
    }
    svg.append(land);

    this.listen(svg, "pointerdown", this.handlePointerDown);
    this.observeVisibility();
    this.setRotation(this.rotation);
    if (!options.reducedMotion) this.startSpinning();
  }

  /** Highlights one visited country (or none). */
  mark(id: string | null): void {
    for (const [countryId, element] of this.visited) element.toggleAttribute("data-on", countryId === id);
  }

  /** Turns the globe so the country faces the viewer. */
  async focus(id: string): Promise<void> {
    if (!this.visited.has(id)) return;
    const target = await this.options.projection.focus(id);
    if (!target || this.destroyed) return;
    const from = this.rotation;

    if (this.options.reducedMotion) {
      this.setRotation(target);
      return;
    }

    this.focusing = true;
    const startedAt = performance.now();
    const step = (now: number) => {
      if (this.destroyed) return;
      const t = Math.min(1, (now - startedAt) / FOCUS_DURATION_MS);
      this.setRotation(interpolateRotation(from, target, easeInOutCubic(t)));
      if (t < 1) requestAnimationFrame(step);
      else this.focusing = false;
    };
    requestAnimationFrame(step);
  }

  /** Stops every animation and listener and empties the SVG. */
  destroy(): void {
    this.destroyed = true;
    cancelAnimationFrame(this.frame);
    this.frame = 0;
    for (const dispose of this.disposers.splice(0)) dispose();
    this.removeDragListeners();
    this.options.svg.replaceChildren();
  }

  /** Turns the globe: its paths are asked for now, or after the frame being computed. */
  private setRotation(rotation: Rotation): void {
    this.rotation = rotation;
    if (this.computing) this.wanted = rotation;
    else void this.draw(rotation);
  }

  private async draw(rotation: Rotation): Promise<void> {
    this.computing = true;
    try {
      const frame = await this.options.projection.frame(rotation);
      if (this.destroyed) return;
      this.graticule.setAttribute("d", frame.graticule);
      frame.countries.forEach((d, i) => this.paths[i]?.setAttribute("d", d));
      if (!this.drawn) {
        this.drawn = true;
        this.options.onReady?.();
      }
    } catch (error) {
      console.error(error);
    } finally {
      this.computing = false;
    }
    const next = this.wanted;
    this.wanted = null;
    if (next && !this.destroyed) void this.draw(next);
  }

  private startSpinning(): void {
    const tick = () => {
      if (!this.hovering && !this.drag && !this.focusing) this.setRotation(spin(this.rotation));
      this.frame = this.onScreen ? requestAnimationFrame(tick) : 0;
    };
    this.frame = requestAnimationFrame(tick);
  }

  /** Pauses the spin while the globe is scrolled out of view. */
  private observeVisibility(): void {
    if (typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => {
      this.onScreen = entry?.isIntersecting ?? true;
      if (this.onScreen && !this.frame && !this.options.reducedMotion) this.startSpinning();
    });
    observer.observe(this.options.svg);
    this.disposers.push(() => observer.disconnect());
  }

  private bindCountry(element: SVGPathElement, id: string): void {
    const hover = (event: PointerEvent) => {
      if (this.drag?.moved) return;
      this.hovering = true;
      this.options.onHover({ id, clientX: event.clientX, clientY: event.clientY });
    };
    this.listen(element, "pointerenter", hover);
    this.listen(element, "pointermove", hover);
    this.listen(element, "pointerleave", () => {
      this.hovering = false;
      this.options.onHover(null);
    });
    this.listen(element, "click", () => {
      if (!this.suppressClick) this.options.onSelect(id);
    });
  }

  private readonly handlePointerDown = (event: PointerEvent) => {
    if (event.button !== 0) return;
    this.drag = { clientX: event.clientX, clientY: event.clientY, start: this.rotation, moved: false };
    window.addEventListener("pointermove", this.handlePointerMove);
    window.addEventListener("pointerup", this.handlePointerUp);
    window.addEventListener("pointercancel", this.handlePointerUp);
  };

  private readonly handlePointerMove = (event: PointerEvent) => {
    const drag = this.drag;
    if (!drag) return;
    // Pointer pixels → SVG units, so the drag feels the same at any rendered size.
    const scale = GLOBE_SIZE / (this.options.svg.getBoundingClientRect().width || GLOBE_SIZE);
    const dx = (event.clientX - drag.clientX) * scale;
    const dy = (event.clientY - drag.clientY) * scale;
    if (!drag.moved && Math.abs(dx) + Math.abs(dy) < CLICK_SLOP) return;
    if (!drag.moved) {
      drag.moved = true;
      this.options.onHover(null);
    }
    this.setRotation(dragRotation(drag.start, dx, dy));
  };

  private readonly handlePointerUp = () => {
    if (this.drag?.moved) {
      // The click that follows a drag must not select the country under the pointer.
      this.suppressClick = true;
      setTimeout(() => (this.suppressClick = false), 0);
    }
    this.drag = null;
    this.removeDragListeners();
  };

  private removeDragListeners(): void {
    window.removeEventListener("pointermove", this.handlePointerMove);
    window.removeEventListener("pointerup", this.handlePointerUp);
    window.removeEventListener("pointercancel", this.handlePointerUp);
  }

  private listen<K extends keyof SVGElementEventMap>(
    target: SVGElement,
    type: K,
    handler: (event: SVGElementEventMap[K]) => void,
  ): void {
    target.addEventListener(type, handler);
    this.disposers.push(() => target.removeEventListener(type, handler));
  }

  private create<K extends keyof SVGElementTagNameMap>(
    tag: K,
    attributes: Record<string, string | number>,
  ): SVGElementTagNameMap[K] {
    const element = document.createElementNS(SVG_NS, tag);
    for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, String(value));
    return element;
  }
}
