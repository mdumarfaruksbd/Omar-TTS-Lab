"""Preview the page with made-up data. Nothing real is read, saved or sent.

    python3 preview/mock_server.py [--port 7889] [--empty]

It runs the app's own, unchanged server code, but:
- the data folder is a new temporary folder that is deleted on exit;
- voices and clips are synthetic tones, and "installing" or "speaking" is acted out;
- the macOS Keychain is never opened: a saved key lives in this program's memory;
- ElevenLabs and Gemini are stand-ins, and any connection off this computer is refused.
  That includes the web fonts of the classic design, which shows system fonts here.

The mock ElevenLabs key is mock-key. --saved-key starts with it already "saved".
--keychain-locked makes the pretend Keychain refuse, and "kill -USR1" locks or unlocks it while running.
--empty starts with no model, voice or clip, to see the first-run screens.
"""

import argparse
import atexit
import io
import json
import math
import os
import random
import shutil
import signal
import socket
import struct
import sys
import tempfile
import time
import wave
from pathlib import Path

ap = argparse.ArgumentParser()
ap.add_argument("--port", type=int, default=int(os.environ.get("PORT") or 7889))
ap.add_argument("--empty", action="store_true")
ap.add_argument("--gpu-offer", action="store_true", help="pretend the model still runs on the processor, to see the switch offer")
ap.add_argument("--saved-key", action="store_true", help="start with the mock ElevenLabs key saved in the pretend Keychain")
ap.add_argument("--keychain-locked", action="store_true", help="the pretend Keychain refuses every request")
ap.add_argument("--web", help="serve another copy of the web folder")
args = ap.parse_args()

DATA = Path(tempfile.mkdtemp(prefix="omar-tts-preview-"))
atexit.register(shutil.rmtree, DATA, ignore_errors=True)
signal.signal(signal.SIGTERM, lambda *_: sys.exit(0))  # so a plain "kill" cleans up too
os.environ["FAHIM_ISLAM_TTS_LAB_DATA"] = str(DATA)
sys.dont_write_bytecode = True
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "app"))

_connect = socket.socket.connect


def _local_only(self, address):
    if isinstance(address, tuple) and address[0] not in ("127.0.0.1", "::1", "localhost"):
        raise OSError("The preview does not connect to other computers.")
    return _connect(self, address)


socket.socket.connect = _local_only

import eleven_keychain  # noqa: E402
import elevenlabs  # noqa: E402
import engines  # noqa: E402
import gemini  # noqa: E402
import hardware  # noqa: E402
import jobs  # noqa: E402
import paths  # noqa: E402
import server  # noqa: E402
import store  # noqa: E402

if args.web:
    paths.WEB = Path(args.web).resolve()
paths.ensure()


def tone(seconds: float, seed: int) -> bytes:
    """Something with the rhythm of speech: syllables of a buzzing tone."""
    rate, rng, out, at = 24000, random.Random(seed), [], 0
    base = rng.uniform(105, 210)
    total = int(seconds * rate)
    while at < total:
        length = int(rng.uniform(0.09, 0.26) * rate)
        loud = 0 if rng.random() < 0.16 else rng.uniform(0.25, 0.9)
        pitch = base * rng.uniform(0.85, 1.25)
        for i in range(length):
            t = i / rate
            shape = math.sin(math.pi * i / length) ** 0.6
            v = sum(math.sin(2 * math.pi * pitch * k * t) / k for k in (1, 2, 3, 5)) / 2
            out.append(int(v * shape * loud * 15000))
        at += length
    buf = io.BytesIO()
    with wave.open(buf, "wb") as w:
        w.setnchannels(1), w.setsampwidth(2), w.setframerate(rate)
        w.writeframes(struct.pack(f"<{total}h", *(max(-32767, min(32767, v)) for v in out[:total])))
    return buf.getvalue()


RUNTIME = "torch-cpu" if args.gpu_offer else "torch-mps"


def fake_install(job, model_id, order):
    for n in range(41):
        if job.cancelled():
            raise jobs.Cancelled()
        job.report(n / 40, f"Downloading {n * 0.08:.1f} of 3.2 GB" if n < 32 else "Testing on this PC")
        time.sleep(0.2)
    store.update(paths.INSTALLED, {}, lambda d: {**d, "models": {**d.get("models", {}), model_id: {"runtime": RUNTIME, "per10": 14.2, "notes": []}}})
    return {}


def fake_speak(rt, model_id, piece, part, voice, language, cancelled, status=None):
    for n in range(12):
        if cancelled():
            raise jobs.Cancelled()
        time.sleep(0.2)
    seconds = max(2.0, min(20.0, len(piece) / 16))
    Path(part).write_bytes(tone(seconds, len(piece)))
    return {"seconds": 2.4}


def fake_elevenlabs(key, path, payload=None, maximum=0):
    if key != "mock-key":
        raise jobs.UserError("ElevenLabs returned HTTP 401. Check your key, plan, quota and selected model. (Preview: the key is mock-key.)")
    if payload is None:
        return json.dumps({"voices": [{"voice_id": "mock1", "name": "Mock voice, calm"}, {"voice_id": "mock2", "name": "Mock voice, lively"}]}).encode()
    time.sleep(0.6)
    return tone(4, 77)


KEYCHAIN = {"key": "mock-key" if args.saved_key else None, "locked": args.keychain_locked}


def no_keychain():
    raise jobs.UserError("The preview does not open the macOS Keychain.")


def unlocked():
    if KEYCHAIN["locked"]:
        raise jobs.UserError("Could not access the macOS Keychain. Unlock it, allow access if asked, and try again. (Preview: pretend Keychain.)")
    return KEYCHAIN


def fake_load_key():
    if not unlocked()["key"]:
        raise jobs.UserError("No ElevenLabs key is saved in Keychain.")
    return KEYCHAIN["key"]


eleven_keychain._libs = no_keychain  # nothing below calls it; if something did, it would fail here
eleven_keychain.has_key = lambda: bool(unlocked()["key"])
eleven_keychain.load_key = fake_load_key
eleven_keychain.save_key = lambda key: unlocked().update(key=key.strip())
eleven_keychain.remove_key = lambda: unlocked().update(key=None)
if hasattr(signal, "SIGUSR1"):
    signal.signal(signal.SIGUSR1, lambda *_: KEYCHAIN.update(locked=not KEYCHAIN["locked"]))


def fake_remove(model_id):
    store.update(paths.INSTALLED, {}, lambda d: {**d, "models": {k: v for k, v in d.get("models", {}).items() if k != model_id}})


engines.model_ready = lambda mid: mid in engines.installed()["models"]
engines.install_model, engines.speak, engines.remove_model = fake_install, fake_speak, fake_remove
elevenlabs.request = fake_elevenlabs
gemini.list_models = lambda key: [{"id": "mock-flash", "name": "Mock Flash", "free": True}, {"id": "mock-pro", "name": "Mock Pro", "free": False}]
gemini.polish = lambda key, model, text, *rest: text.strip().rstrip(".") + "."
hardware.detect = lambda: {
    "os": "Preview", "windows": False, "mac_mps_candidate": True, "ram_gb": 16.0, "gpus": [], "disk_free_gb": 212.0,
    "cpu": {"name": "Example processor", "threads": 8, "avx2": False, "avx512": False},
}  # fmt: skip

if not args.empty:
    made = [("a1a1a1a1a1a1", "Narrator, warm", 8.4), ("b2b2b2b2b2b2", "ঘোষক", 6.1), ("c3c3c3c3c3c3", "Promo read", 9.7)]
    for n, (vid, _, secs) in enumerate(made):
        (paths.VOICES / f"{vid}.wav").write_bytes(tone(secs, n + 1))
    store.write(paths.VOICE_INDEX, [{"id": v, "name": name, "seconds": s, "created": "2026-01-12 10:20"} for v, name, s in made])
    clips = [
        ("Opening line, take 2", "Welcome back to the channel. Today we are building a small radio from parts you can find at home.", "en", "English", "Narrator, warm", 6.2),
        ("", "আজকের পর্বে আমরা শিখব কীভাবে পুরোনো রেডিও আবার চালু করা যায়।", "bn", "Bengali", "ঘোষক", 5.1),
        ("", "Namaste doston, aaj ka video thoda alag hai. Ant tak zaroor dekhiyega.", "hi", "Hindi", "Promo read", 4.8),
        ("Outro", "That is all for this week. Write to us if you try it, and tell us what you heard first.", "en", "English", "Narrator, warm", 5.5),
        ("", "آج کی قسط میں ہم پرانے ریڈیو کی کہانی سنیں گے۔", "ur", "Urdu", "Narrator, warm", 3.9),
    ]
    day = lambda back: time.strftime("%Y-%m-%d", time.localtime(time.time() - back * 86400))  # noqa: E731
    # five clips by hand, then enough old ones to need "Show more", then dates the page cannot place
    when = [f"{day(0)} 09:30", f"{day(0)} 08:10", f"{day(1)} 21:45", f"{day(1)} 18:00", f"{day(3)} 12:00"]
    for n in range(115):
        clips.append((f"Archive clip {n + 1}", f"Synthetic archive line number {n + 1}.", "en", "English", "Narrator, warm", 1.0))
        when.append(f"{day(5 + n // 4)} 1{n % 10}:00")
    for label, created in (("Clip from a wrong clock", f"{day(-3)} 10:00"), ("Clip with a broken date", "2026-02-31 10:00"), ("Clip with no date", "")):
        clips.append((label, label + ".", "en", "English", "Narrator, warm", 1.0))
        when.append(created)
    rows = []
    for n, (name, text, code, language, voice, secs) in enumerate(clips):
        cid = f"20260112-103000-abc{n:03d}"
        (paths.OUTPUTS / f"{cid}.wav").write_bytes(tone(secs, 20 + n))
        rows.append({"id": cid, "name": name, "text": text, "voice": voice, "model": "omnivoice", "model_name": "OmniVoice",
                     "language": code, "language_name": language, "seconds": round(secs * 1.4, 1), "audio": secs, "created": when[n]})  # fmt: skip
    store.write(paths.HISTORY, rows)
    store.write(paths.INSTALLED, {"models": {"omnivoice": {"runtime": RUNTIME, "per10": 14.2, "notes": []}}})

_send = server.Handler._send


def _send_local(self, code, body, ctype, extra=None):
    """The classic design asks Google for its fonts; in the preview the browser may not."""
    own = (extra or {}).get("Content-Security-Policy")  # the app's own rule stays in force
    rules = "; ".join(filter(None, [own, "style-src 'self' 'unsafe-inline'", "font-src 'self'"]))
    _send(self, code, body, ctype, {**(extra or {}), "Content-Security-Policy": rules})


server.Handler._send = _send_local

server._Server.allow_reuse_address = True  # a restart need not wait for the old port
server.scan_hardware()
httpd = server.make_server(args.port)
print(f"Preview with made-up data: http://127.0.0.1:{args.port}/   (Ctrl+C to stop)", flush=True)
try:
    httpd.serve_forever()
except KeyboardInterrupt:
    pass
