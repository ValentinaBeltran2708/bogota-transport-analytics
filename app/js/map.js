function initMap() {
  const center = window.APP_CONFIG.bogota.center;
  const zoom = window.APP_CONFIG.bogota.zoom;
  const url = window.APP_CONFIG.basemap.url;
  const attribution = window.APP_CONFIG.basemap.attribution;

  const map = L.map("map").setView(center, zoom);

  L.tileLayer(url, {
    attribution: attribution,
    maxZoom: 19
  }).addTo(map);

  return map;
}

window.initMap = initMap;
