document.addEventListener("DOMContentLoaded", function () {
  const map = window.initMap();

  fetch("../data/sample/bogota_boundary.geojson")
    .then(function (r) {
      if (r.ok) {
        return r.json();
      }
      return null;
    })
    .then(function (geojson) {
      if (!geojson) {
        return;
      }
      L.geoJSON(geojson, {
        style: {
          color: "#0b3d91",
          weight: 2,
          fillOpacity: 0.05
        }
      }).addTo(map);
    })
    .catch(function () {
      console.info("Boundary file not available yet.");
    });
});
