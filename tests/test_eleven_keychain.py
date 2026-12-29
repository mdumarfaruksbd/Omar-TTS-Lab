"""The saved ElevenLabs key: kept in Keychain, used only by this app's own page,
never handed back. Keychain is an in-memory stand-in called through real ctypes
prototypes, and nothing is sent to ElevenLabs.

    python -m unittest discover tests
"""

import contextlib
import ctypes
import http.client
import io
import json
import os
import subprocess
import sys
import tempfile
import threading
import unittest
import urllib.error
from pathlib import Path
from types import SimpleNamespace
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "app"))
os.environ.setdefault("FAHIM_ISLAM_TTS_LAB_DATA", tempfile.mkdtemp(prefix="fitl-test-"))

import eleven_keychain  # noqa: E402
import elevenlabs  # noqa: E402
import paths  # noqa: E402
import server  # noqa: E402
import store  # noqa: E402
from jobs import UserError  # noqa: E402

KEY, OTHER = "fake-key-AAAA1111", "fake-key-BBBB2222"
P, U, C, I = ctypes.c_void_p, ctypes.c_uint32, ctypes.c_char_p, ctypes.c_int32
PP, PU = ctypes.POINTER(P), ctypes.POINTER(U)


class FakeKeychain:
    """Security and CoreFoundation, with one item at most. Counts what is handed out and given back."""

    def __init__(self):
        self.value, self.fail, self.items, self.buffers, self.calls = None, {}, 0, {}, []
        # NULL is allowed for the out parameters, as in the real functions
        self.SecKeychainFindGenericPassword = ctypes.CFUNCTYPE(I, P, U, C, U, C, PU, PP, PP)(self._find)
        self.SecKeychainAddGenericPassword = ctypes.CFUNCTYPE(I, P, U, C, U, C, U, P, PP)(self._add)
        self.SecKeychainItemModifyAttributesAndData = ctypes.CFUNCTYPE(I, P, P, U, P)(self._modify)
        self.SecKeychainItemDelete = ctypes.CFUNCTYPE(I, P)(self._delete)
        self.SecKeychainItemFreeContent = ctypes.CFUNCTYPE(I, P, P)(self._free)
        self.CFRelease = ctypes.CFUNCTYPE(None, P)(self._release)

    def _code(self, name):
        self.calls.append(name)
        return self.fail.get(name, 0)

    def _find(self, _k, sn, service, an, account, size, data, item):
        code = self._code("read" if data else "find")
        if (service[:sn], account[:an]) != (b"com.omar.ttslab.elevenlabs", b"api-key"):
            return -50
        if code or self.value is None:
            return code or -25300
        if data:
            buf = ctypes.create_string_buffer(self.value, len(self.value))
            self.buffers[ctypes.addressof(buf)] = buf
            size[0], data[0] = len(self.value), ctypes.addressof(buf)
        self.items += 1
        item[0] = 0x1234
        return 0

    def _add(self, _k, _sn, _s, _an, _a, n, raw, _item):
        code = self._code("add")
        if not code:
            self.value = ctypes.string_at(raw, n)
        return code

    def _modify(self, _item, _attrs, n, raw):
        code = self._code("modify")
        if not code:
            self.value = ctypes.string_at(raw, n)
        return code

    def _delete(self, _item):
        code = self._code("delete")
        if not code:
            self.value = None
        return code

    def _free(self, _attrs, data):
        del self.buffers[data]
        return 0

    def _release(self, _item):
        self.items -= 1


class Fakes(unittest.TestCase):
    def setUp(self):
        self.chain = FakeKeychain()
        self.asked: list[str] = []

        def cdll(path, *a, **k):
            self.assertIn(path.rsplit("/", 1)[1], ("Security", "CoreFoundation"))
            return self.chain

        for p in (
            mock.patch.object(eleven_keychain.ctypes, "CDLL", cdll),
            mock.patch.object(eleven_keychain, "sys", SimpleNamespace(platform="darwin")),
        ):
            p.start()
            self.addCleanup(p.stop)

    def balanced(self):
        self.assertEqual((self.chain.items, self.chain.buffers), (0, {}))


class Keychain(Fakes):
    def test_save_replace_and_remove(self):
        self.assertFalse(eleven_keychain.has_key())
        eleven_keychain.save_key("  " + KEY + "\n")
        self.assertTrue(eleven_keychain.has_key())
        self.assertEqual(eleven_keychain.load_key(), KEY)
        eleven_keychain.save_key(OTHER)
        self.assertEqual(eleven_keychain.load_key(), OTHER)
        self.assertEqual((self.chain.calls.count("add"), self.chain.calls.count("modify")), (1, 1))
        eleven_keychain.remove_key()
        self.assertFalse(eleven_keychain.has_key())
        eleven_keychain.remove_key()  # nothing left to remove is fine
        with self.assertRaises(UserError):
            eleven_keychain.load_key()
        self.balanced()

    def test_asking_whether_a_key_is_saved_never_reads_it(self):
        self.chain.value = KEY.encode()
        eleven_keychain.has_key()
        self.assertEqual(self.chain.calls, ["find"])

    def test_refusals_are_errors_change_nothing_and_do_not_name_the_key(self):
        for step, act in (("read", eleven_keychain.load_key), ("find", eleven_keychain.has_key), ("modify", lambda: eleven_keychain.save_key(OTHER)),
                          ("delete", eleven_keychain.remove_key)):  # fmt: skip
            with self.subTest(step=step):
                self.chain.value, self.chain.fail = KEY.encode(), {step: -128}  # the user pressed Deny
                with self.assertRaises(UserError) as caught:
                    act()
                self.assertNotIn("fake-key", str(caught.exception))
                self.assertEqual(self.chain.value, KEY.encode())
                self.balanced()
        self.chain.value, self.chain.fail = None, {"add": -25308}
        with self.assertRaises(UserError):
            eleven_keychain.save_key(KEY)
        self.chain.value, self.chain.fail = b"\xff\xfe", {}
        with self.assertRaises(UserError):
            eleven_keychain.load_key()
        self.balanced()

    def test_unusable_keys_are_refused_before_keychain_is_opened(self):
        for bad in ("", "   ", "a b", "k\u00e9y", "x" * 513):
            with self.assertRaises(UserError):
                eleven_keychain.save_key(bad)
        self.assertEqual(self.chain.calls, [])

    def test_other_systems_and_a_missing_framework_are_said_plainly(self):
        with mock.patch.object(eleven_keychain, "sys", SimpleNamespace(platform="win32")), self.assertRaises(UserError):
            eleven_keychain.has_key()
        for broken in (mock.Mock(side_effect=OSError), mock.Mock(return_value=object())):
            with mock.patch.object(eleven_keychain.ctypes, "CDLL", broken), self.assertRaises(UserError):
                eleven_keychain.has_key()


class Cloud(unittest.TestCase):
    """What a failing connection or an odd answer turns into."""

    def reply(self, **k):
        opener = mock.Mock()
        opener.open = mock.Mock(**k)
        return mock.patch.object(elevenlabs.urllib.request, "build_opener", return_value=opener)

    def test_every_way_a_connection_can_fail_is_a_message(self):
        failures = [http.client.RemoteDisconnected("gone"), ConnectionResetError(), http.client.IncompleteRead(b""), TimeoutError(),
                    urllib.error.URLError("no route"), urllib.error.HTTPError("u", 302, "", {}, None), urllib.error.HTTPError("u", 401, "", {}, None)]  # fmt: skip
        for failure in failures:
            with self.subTest(failure=repr(failure)), self.reply(side_effect=failure), self.assertRaises(UserError) as caught:
                elevenlabs.list_voices(KEY)
            self.assertNotIn(KEY, str(caught.exception))

    def test_an_answer_of_the_wrong_shape_is_a_message(self):
        for body in (b"[]", b"null", b'{"voices": null}', b'{"voices": [1]}', b"<html>"):
            with self.subTest(body=body), mock.patch.object(elevenlabs, "request", return_value=body):
                with self.assertRaises(UserError):
                    elevenlabs.list_voices(KEY)

    def test_the_key_is_not_carried_along_by_a_redirect(self):
        self.assertIsNone(elevenlabs.NoRedirect().redirect_request(None, None, 302, "", {}, "https://elsewhere.test/"))


class Server(Fakes):
    def setUp(self):
        super().setUp()
        tmp = tempfile.TemporaryDirectory(prefix="fitl-eleven-")
        self.addCleanup(tmp.cleanup)
        self.data = Path(tmp.name)
        self.reply = json.dumps({"voices": [{"voice_id": "v1", "name": "Fake"}]}).encode()

        def request(key, path, payload=None, maximum=0):
            self.asked.append(key)
            if isinstance(self.reply, Exception):
                raise self.reply
            return self.reply

        self.said = io.StringIO()
        for p in (
            mock.patch.object(elevenlabs, "request", request),
            mock.patch.object(paths, "OUTPUTS", self.data / "outputs"),
            mock.patch.object(paths, "HISTORY", self.data / "history.json"),
            mock.patch.object(paths, "CONFIG", self.data / "config.json"),
            mock.patch.object(subprocess, "Popen", side_effect=AssertionError("no program may be started")),
        ):
            p.start()
            self.addCleanup(p.stop)
        for redirect in (contextlib.redirect_stdout(self.said), contextlib.redirect_stderr(self.said)):
            redirect.__enter__()
            self.addCleanup(redirect.__exit__, None, None, None)
        httpd = server.make_server(0)
        self.port = httpd.server_address[1]
        threading.Thread(target=httpd.serve_forever, kwargs={"poll_interval": 0.02}, daemon=True).start()
        self.addCleanup(httpd.server_close)
        self.addCleanup(httpd.shutdown)
        self.seen = b""

    def ask(self, method, path, body=None, **headers):
        c = http.client.HTTPConnection("127.0.0.1", self.port, timeout=5)
        head = {"X-App-Token": server.TOKEN, **{k.replace("_", "-"): v for k, v in headers.items()}}
        c.request(method, path, None if body is None else json.dumps(body), {k: v for k, v in head.items() if v is not None})
        r = c.getresponse()
        raw = r.read()
        c.close()
        self.seen += raw + str(r.getheaders()).encode()
        return r.status, raw, r

    def test_save_refresh_use_and_remove_without_the_key_ever_coming_back(self):
        status = lambda: json.loads(self.ask("GET", "/api/elevenlabs/key-status")[1])  # noqa: E731
        self.assertEqual(status(), {"saved": False})
        self.assertEqual(json.loads(self.ask("POST", "/api/elevenlabs/key/save", {"key": KEY})[1]), {"ok": True})
        self.ask("GET", "/")  # a reload
        self.assertEqual(status(), {"saved": True})
        self.assertEqual(self.ask("POST", "/api/elevenlabs/voices", {"key": "", "use_saved": True})[0], 200)
        self.ask("POST", "/api/elevenlabs/voices", {"key": OTHER, "use_saved": False})  # a temporary key
        self.reply = b"x" * 200
        code, raw, _ = self.ask("POST", "/api/elevenlabs/generate", {"use_saved": True, "voice_id": "v1", "voice_name": "Fake", "model": "eleven_v3", "text": "Hello"})
        self.assertEqual(code, 200)
        self.assertEqual(self.asked, [KEY, OTHER, KEY])
        self.ask("GET", "/api/state")
        self.ask("POST", "/api/elevenlabs/key/remove", {})
        self.assertEqual(status(), {"saved": False})
        self.assertEqual(self.ask("POST", "/api/elevenlabs/voices", {"use_saved": True})[0], 400)
        self.assertEqual(self.asked, [KEY, OTHER, KEY])
        kept = b"".join(f.read_bytes() for f in self.data.rglob("*") if f.is_file())
        for place in (self.seen, kept, self.said.getvalue().encode()):
            self.assertNotIn(b"fake-key", place)
        self.balanced()

    def test_only_a_plain_true_uses_the_saved_key(self):
        self.chain.value = KEY.encode()
        for loose in ("true", 1, None):
            self.ask("POST", "/api/elevenlabs/voices", {"key": OTHER, "use_saved": loose})
        self.assertEqual(set(self.asked), {OTHER})

    def test_nobody_else_can_use_or_change_the_saved_key(self):
        self.chain.value = KEY.encode()
        own = f"http://127.0.0.1:{self.port}"
        strangers = [{"X_App_Token": None}, {"X_App_Token": "wrong"}, {"Host": f"evil.test:{self.port}"}, {"Origin": "https://evil.test"},
                     {"Origin": "null"}, {"Origin": "http://localhost:3000"}, {"Origin": own + ".evil.test"}]  # fmt: skip
        for headers in strangers:
            for method, path, body in (("GET", "/api/elevenlabs/key-status", None), ("POST", "/api/elevenlabs/voices", {"use_saved": True}),
                                       ("POST", "/api/elevenlabs/key/remove", {}), ("POST", "/api/elevenlabs/key/save", {"key": OTHER})):  # fmt: skip
                with self.subTest(headers=headers, path=path):
                    code, _, r = self.ask(method, path, body, **headers)
                    self.assertEqual(code, 403)
                    self.assertIsNone(r.getheader("Access-Control-Allow-Origin"))
        self.assertEqual((self.asked, self.chain.calls, self.chain.value), ([], [], KEY.encode()))
        self.assertGreaterEqual(self.ask("OPTIONS", "/api/elevenlabs/voices", Origin="https://evil.test")[0], 400)  # a preflight gets no yes
        self.assertEqual(self.ask("POST", "/api/elevenlabs/voices", {"use_saved": True}, Origin=own)[0], 200)

    def test_another_site_cannot_put_the_page_in_a_frame(self):
        r = self.ask("GET", "/")[2]
        self.assertEqual(r.getheader("X-Frame-Options"), "DENY")
        self.assertIn("frame-ancestors 'none'", r.getheader("Content-Security-Policy") or "")

    def test_failures_reach_the_page_as_messages_without_the_key(self):
        self.chain.value = KEY.encode()
        self.chain.fail = {"read": -25293}
        code, raw, _ = self.ask("POST", "/api/elevenlabs/voices", {"use_saved": True})
        self.assertEqual((code, self.asked), (400, []))
        self.assertIn("Keychain", json.loads(raw)["error"])
        self.chain.fail = {"find": -25308}
        self.assertEqual(self.ask("GET", "/api/elevenlabs/key-status")[0], 400)
        self.chain.fail = {}
        self.reply = UserError("ElevenLabs returned HTTP 401.")
        self.assertEqual(self.ask("POST", "/api/elevenlabs/voices", {"use_saved": True})[0], 400)
        self.assertNotIn(b"fake-key", self.seen + self.said.getvalue().encode())


if __name__ == "__main__":
    unittest.main()
