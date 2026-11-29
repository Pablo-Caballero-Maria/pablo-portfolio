/**
 * The globe's projection: an orthographic projection (d3-geo) of the world's countries, as the SVG
 * path of each country (and of the graticule) for a rotation. Recomputing ~180 paths every frame
 * is the costly part of the globe, so it runs in a Web Worker (globe.worker.ts, globe-api.ts); this
 * module is plain maths, with no DOM, and the tests call it directly.
 */
import { geoCentroid, geoGraticule10, geoOrthographic, geoPath } from "d3-geo";
import type { Feature, GeoJsonProperties, Geometry } from "geojson";
import { feature } from "topojson-client";

import type { Rotation } from "./math";
import type { WorldMap } from "./world-map";

/** The SVG's viewBox is SIZE × SIZE; the globe's radius leaves a small margin. */
export const GLOBE_SIZE = 500;
export const RADIUS = 236;
export const INITIAL_ROTATION: Rotation = [-20, -30, 0];
/** Decimals of the paths' coordinates: a tenth of an SVG unit is invisible and keeps them short. */
const DIGITS = 1;

/** The paths of one rotation: the graticule's, and each country's in the order of `ids`. */
export interface GlobeFrame {
  graticule: string;
  countries: string[];
}

type CountryFeature = Feature<Geometry, GeoJsonProperties>;

export class GlobeProjector {
  /** The countries' ISO 3166-1 numeric codes ("724" = Spain), in drawing order. */
  readonly ids: string[];
  private readonly features: CountryFeature[];
  private readonly projection = geoOrthographic()
    .scale(RADIUS)
    .translate([GLOBE_SIZE / 2, GLOBE_SIZE / 2])
    .clipAngle(90);
  private readonly path = geoPath(this.projection).digits(DIGITS);
  private readonly graticule = geoGraticule10();

  constructor(world: WorldMap) {
    this.features = feature(world, world.objects.countries).features;
    this.ids = this.features.map((country) => String(country.id ?? ""));
  }

  /** Every path for this rotation (a country on the far side has an empty one). */
  frame(rotation: Rotation): GlobeFrame {
    this.projection.rotate(rotation);
    return {
      graticule: this.path(this.graticule) ?? "",
      countries: this.features.map((country) => this.path(country) ?? ""),
    };
  }

  /** A country's centroid, `[longitude, latitude]`, or null for an unknown code. */
  centroid(id: string): [number, number] | null {
    const country = this.features[this.ids.indexOf(id)];
    return country ? geoCentroid(country) : null;
  }
}
