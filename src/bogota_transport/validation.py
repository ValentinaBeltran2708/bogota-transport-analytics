"""Validation helpers for datasets and configurations."""


def is_valid_weight(weight: float) -> bool:
    """Return True if the weight is between 0 and 1 inclusive."""
    return 0.0 <= weight <= 1.0
