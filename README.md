# Bogota Transport Analytics

Modular geospatial analytics platform for Bogota transport planning workflows, inspired by Replica.

## Vision

Provide an interactive, reproducible and open toolkit that helps the transport planning team of Arup Bogota answer recurring questions on accessibility, coverage, prioritization, safety, active mobility and climate resilience, using publicly available and project data.

## Status

Phase 0 - Foundations and architecture.

## Stack

- Frontend: HTML + Leaflet + Turf.js + Leaflet.draw + Chart.js
- Backend / preprocessing: Python 3.11 + GeoPandas + OSMnx + NetworkX
- Data format: GeoJSON (EPSG:4326)
- Spatial unit: H3 hexagons (res 9) for urban Bogota

## Repository structure

See `docs/architecture.md`.

## Getting started

### Frontend

Open `app/index.html` in a modern browser. For local development use:
@'
# Bogota Transport Analytics

Modular geospatial analytics platform for Bogota transport planning workflows, inspired by Replica.

## Vision

Provide an interactive, reproducible and open toolkit that helps the transport planning team of Arup Bogota answer recurring questions on accessibility, coverage, prioritization, safety, active mobility and climate resilience, using publicly available and project data.

## Status

Phase 0 - Foundations and architecture.

## Stack

- Frontend: HTML + Leaflet + Turf.js + Leaflet.draw + Chart.js
- Backend / preprocessing: Python 3.11 + GeoPandas + OSMnx + NetworkX
- Data format: GeoJSON (EPSG:4326)
- Spatial unit: H3 hexagons (res 9) for urban Bogota

## Repository structure

See `docs/architecture.md`.

## Getting started

### Frontend

Open `app/index.html` in a modern browser. For local development use:
@'
# Bogota Transport Analytics

Modular geospatial analytics platform for Bogota transport planning workflows, inspired by Replica.

## Vision

Provide an interactive, reproducible and open toolkit that helps the transport planning team of Arup Bogota answer recurring questions on accessibility, coverage, prioritization, safety, active mobility and climate resilience, using publicly available and project data.

## Status

Phase 0 - Foundations and architecture.

## Stack

- Frontend: HTML + Leaflet + Turf.js + Leaflet.draw + Chart.js
- Backend / preprocessing: Python 3.11 + GeoPandas + OSMnx + NetworkX
- Data format: GeoJSON (EPSG:4326)
- Spatial unit: H3 hexagons (res 9) for urban Bogota

## Repository structure

See docs/architecture.md.

## Getting started

### Frontend

Open app/index.html in a modern browser. For local development run:

    cd app
    python -m http.server 8080

Then open http://localhost:8080 in the browser.

### Backend

Create the Python environment and install dependencies:

    python -m venv .venv
    .venv\Scripts\Activate.ps1
    pip install -r requirements.txt
    pip install -e .
    pytest

## Roadmap

See docs/roadmap.md.

## License

MIT. See LICENSE.
