# Data standards

## File formats

- Geometries: GeoJSON.
- Tables: CSV UTF-8.
- Configuration: YAML.
- Metadata: JSON.

## Attribute naming

- snake_case for all attribute names.
- English names for schema, Spanish labels stored in `label_es` for UI.

## Required attributes for indicators

Each indicator layer must include:

- `hex_id` or spatial id.
- `value` numeric.
- `value_norm` normalized from 0 to 100.
- `year`.
- `source`.
- `direction` positive or negative.

## Quality flags

Each layer must include a `metadata.json` with:

- `source`
- `year`
- `crs`
- `completeness_flag`: high, medium, low.
- `notes`
