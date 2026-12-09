import type { LngLat } from './campus.ts';
import type { Category } from './categories.ts';

export interface PlaceProperties {
  id: string;
  name: string;
  category: Category;
  osm?: string;
}

export interface Place {
  type: 'Feature';
  properties: PlaceProperties;
  geometry: { type: 'Point'; coordinates: LngLat };
}

export interface PlaceCollection {
  type: 'FeatureCollection';
  features: Place[];
}
