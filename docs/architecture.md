# Architecture

## Layers

1. **Data layer** (`data/`): raw and processed geospatial datasets.
2. **Processing layer** (`pipeline/`, `src/bogota_transport/`): Python scripts and modules for cleaning, indicators and exports.
3. **Configuration layer** (`config/`): indicators, weights, layers and scenarios.
4. **Application layer** (`app/`): interactive HTML tool for the transport team.
5. **Output layer** (`outputs/`): reports, maps and tables generated for delivery.

## Data flow

    Raw data -> Python pipeline -> Processed GeoJSON -> HTML app -> Interactive analysis -> Exports

## Coordinate systems

- Storage and web: EPSG:4326.
- Metric calculations in Python: EPSG:3857 or EPSG:9377 depending on need.
- Web calculations in Turf.js: geodesic operations by default.

## Spatial unit

H3 hexagons at resolution 9 for urban Bogota. Complementary aggregation to UPZ / UPL and localities.
