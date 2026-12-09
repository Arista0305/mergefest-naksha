// Every place in data/places.geojson has one of these categories.
// To add a category, add it here with a label and a colour that reads well on the map.
export const CATEGORIES = {
  academic: { label: 'Academic', color: '#1b435e' },
  bhawan: { label: 'Bhawan', color: '#8a4b2a' },
  'student-life': { label: 'Student life', color: '#b3366b' },
  sports: { label: 'Sports', color: '#2f7d32' },
  health: { label: 'Health', color: '#c62828' },
  services: { label: 'Services', color: '#5e35b1' },
  landmark: { label: 'Landmark', color: '#b8860b' },
} as const;

export type Category = keyof typeof CATEGORIES;

export function isCategory(value: unknown): value is Category {
  return typeof value === 'string' && Object.hasOwn(CATEGORIES, value);
}
