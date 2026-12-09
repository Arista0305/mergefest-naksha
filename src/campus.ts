// [longitude, latitude], as GeoJSON and MapLibre expect.
export type LngLat = [number, number];

// IIT Roorkee's main campus, from its outline in OpenStreetMap (way 52435788),
// with about 200 m of margin so gates and roads on the edge still count.
export const CAMPUS_BOUNDS: { west: number; south: number; east: number; north: number } = {
  west: 77.8875,
  south: 29.858,
  east: 77.905,
  north: 29.875,
};

export const CAMPUS_CENTER: LngLat = [77.8962, 29.8664];

export function isOnCampus([lng, lat]: LngLat): boolean {
  const b = CAMPUS_BOUNDS;
  return lng >= b.west && lng <= b.east && lat >= b.south && lat <= b.north;
}
