# Data

## Structure

- `raw/`: original files, not versioned.
- `processed/`: cleaned outputs of the Python pipeline.
- `sample/`: small demo files versioned in Git.

## Rules

- No files larger than 5 MB in Git.
- Use Git LFS or external storage for larger datasets.
- Always include a `metadata.json` per processed layer.
