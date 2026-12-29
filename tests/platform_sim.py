"""Lets the tests pretend to run on another system.

SIMULATED: the app's modules are told a different sys.platform. The Python,
the file system and every library underneath are still those of the computer
the tests run on, so passing here does not show that the app works there.
"""

import os
import struct
import sys
import tempfile
import wave
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "app"))
os.environ.setdefault("FAHIM_ISLAM_TTS_LAB_DATA", tempfile.mkdtemp(prefix="fitl-test-"))

import engines  # noqa: E402
import hardware  # noqa: E402
import omni_engine  # noqa: E402
import recommend  # noqa: E402
import server  # noqa: E402

MODULES = (engines, hardware, omni_engine, recommend, server)


class _Sys:
    def __init__(self, platform):
        self.platform = platform

    def __getattr__(self, name):
        return getattr(sys, name)


def patches(platform):
    return [mock.patch.object(m, "sys", _Sys(platform)) for m in MODULES]


def use(case, platform):
    """For one test."""
    for p in patches(platform):
        p.start()
        case.addCleanup(p.stop)


def whole_module(platform):
    """setUpModule and tearDownModule for a file written for one system."""
    running = patches(platform)
    return lambda: [p.start() for p in running], lambda: [p.stop() for p in running]


def sample_voice(shipped: Path) -> Path:
    """The app's sample recording, or a silent stand-in where the source came without it."""
    if shipped.exists():
        return shipped
    out = Path(tempfile.mkdtemp(prefix="fitl-voice-")) / "sample-voice.wav"
    with wave.open(str(out), "wb") as w:
        w.setnchannels(1), w.setsampwidth(2), w.setframerate(16000)
        w.writeframes(struct.pack("<h", 0) * 16000 * 4)
    return out
