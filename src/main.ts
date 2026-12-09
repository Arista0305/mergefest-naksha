import { Map as MapLibreMap, NavigationControl, ScaleControl, setWorkerUrl } from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import './style.css';
import { CAMPUS_BOUNDS, CAMPUS_CENTER } from './campus.ts';

// OpenFreeMap serves OpenStreetMap as vector tiles, free and without an API key.
const BASEMAP_STYLE = 'https://tiles.openfreemap.org/styles/liberty';

// MapLibre looks for its worker next to its own file, which isn't where Vite puts it.
setWorkerUrl(workerUrl);

// Let people pan a little past the campus edge, but not off to another city.
const MARGIN = 0.01;
const b = CAMPUS_BOUNDS;

const map = new MapLibreMap({
  container: 'map',
  style: BASEMAP_STYLE,
  center: CAMPUS_CENTER,
  zoom: 15.5,
  minZoom: 14,
  maxBounds: [
    [b.west - MARGIN, b.south - MARGIN],
    [b.east + MARGIN, b.north + MARGIN],
  ],
});

map.addControl(new NavigationControl({ showCompass: false }), 'bottom-right');
map.addControl(new ScaleControl({ unit: 'metric' }), 'bottom-left');
