"""The ElevenLabs routes, with a pretend Keychain and a pretend ElevenLabs. Nothing real is opened or called."""
import json
import os
import sys
import tempfile
import threading
import unittest
import urllib.error
import urllib.request
from pathlib import Path
from unittest import mock

os.environ.setdefault("FAHIM_ISLAM_TTS_LAB_DATA", tempfile.mkdtemp())
sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "app"))
import eleven_keychain  # noqa: E402
import elevenlabs  # noqa: E402
import paths  # noqa: E402
import server  # noqa: E402
import store  # noqa: E402
from jobs import UserError  # noqa: E402


class ElevenLabsRoutes(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.saved, self.sent = None, []

        def load():
            if not self.saved:
                raise UserError("No ElevenLabs key is saved in Keychain.")
            return self.saved

        def request(key, path, payload=None, maximum=0):
            self.sent.append((key, path, payload))
            return json.dumps({"voices": [{"voice_id": "v1", "name": "Calm"}]}).encode() if payload is None else b"x" * 200

        def forbidden(*_):
            raise AssertionError("the real Keychain must not be opened in a test")

        for target, name, value in (
            (eleven_keychain, "_libs", forbidden),
            (eleven_keychain, "has_key", lambda: bool(self.saved)),
            (eleven_keychain, "load_key", load),
            (eleven_keychain, "save_key", lambda key: setattr(self, "saved", key)),
            (eleven_keychain, "remove_key", lambda: setattr(self, "saved", None)),
            (elevenlabs, "request", request),
            (paths, "OUTPUTS", Path(tmp.name) / "outputs"),
            (paths, "HISTORY", Path(tmp.name) / "history.json"),
        ):
            patch = mock.patch.object(target, name, value)
            patch.start()
            self.addCleanup(patch.stop)
        self.httpd = server.make_server(0)
        threading.Thread(target=self.httpd.serve_forever, daemon=True).start()
        self.addCleanup(self.httpd.server_close)
        self.addCleanup(self.httpd.shutdown)

    def call(self, path, body=None, token=None):
        req = urllib.request.Request(
            f"http://127.0.0.1:{self.httpd.server_address[1]}{path}", None if body is None else json.dumps(body).encode(),
            {"X-App-Token": server.TOKEN if token is None else token, "Content-Type": "application/json"})  # fmt: skip
        try:
            with urllib.request.urlopen(req) as res:
                return res.status, json.load(res)
        except urllib.error.HTTPError as e:
            with e:
                return e.code, json.load(e)

    def test_key_status_only_says_whether_a_key_is_saved(self):
        self.assertEqual(self.call("/api/elevenlabs/key-status"), (200, {"saved": False}))
        self.call("/api/elevenlabs/key/save", {"key": "fake"})
        self.assertEqual(self.call("/api/elevenlabs/key-status"), (200, {"saved": True}))
        self.call("/api/elevenlabs/key/remove", {})
        self.assertEqual(self.call("/api/elevenlabs/key-status"), (200, {"saved": False}))
        self.assertEqual(self.sent, [])

    def test_key_status_needs_the_app_token(self):
        self.assertEqual(self.call("/api/elevenlabs/key-status", token="wrong")[0], 403)

    def test_saved_key_is_used_only_when_asked_for(self):
        self.saved = "saved-fake"
        self.call("/api/elevenlabs/voices", {"key": "typed-fake"})
        self.call("/api/elevenlabs/voices", {"use_saved": True})
        self.assertEqual([key for key, *_ in self.sent], ["typed-fake", "saved-fake"])

    def test_no_saved_key_sends_nothing(self):
        self.assertGreaterEqual(self.call("/api/elevenlabs/voices", {"use_saved": True})[0], 400)
        self.assertEqual(self.sent, [])

    def test_generate_sends_the_chosen_voice_and_model_and_keeps_no_key(self):
        self.saved = "saved-fake"
        code, out = self.call("/api/elevenlabs/generate", {"use_saved": True, "voice_id": "v1", "voice_name": "Calm", "model": "eleven_v3", "text": "Hello"})
        self.assertEqual(code, 200)
        self.assertEqual(self.sent[0][2], {"text": "Hello", "model_id": "eleven_v3"})
        self.assertIn("/v1/text-to-speech/v1?", self.sent[0][1])
        self.assertEqual((out["clip"]["voice"], out["clip"]["device"]), ("Calm", "cloud"))
        self.assertEqual(store.read(paths.HISTORY, [])[0]["id"], out["clip"]["id"])
        self.assertNotIn("saved-fake", paths.HISTORY.read_text())


if __name__ == "__main__":
    unittest.main()
