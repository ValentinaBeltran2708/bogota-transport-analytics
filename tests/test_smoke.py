"""Smoke tests to verify the environment is properly set up."""

from bogota_transport.validation import is_valid_weight
from bogota_transport import __version__


def test_valid_weight_true():
    assert is_valid_weight(0.5) is True


def test_valid_weight_false():
    assert is_valid_weight(1.5) is False


def test_valid_weight_boundary():
    assert is_valid_weight(0.0) is True
    assert is_valid_weight(1.0) is True


def test_package_version():
    assert __version__ == "0.1.0"
