"""Removing and reinstalling OmniVoice on a Mac, where the app itself runs from
the same Python as the model. Every folder is a throwaway one made for the test,
and nothing is downloaded or started.

    python -m unittest tests.test_mac_removal
"""

import os
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest import mock

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "app"))
os.environ.setdefault("FAHIM_ISLAM_TTS_LAB_DATA", tempfile.mkdtemp(prefix="fitl-test-"))

import engines  # noqa: E402
import omni_engine  # noqa: E402
import paths  # noqa: E402
import recommend  # noqa: E402
import server  # noqa: E402
import store  # noqa: E402
from jobs import Job, UserError  # noqa: E402

LAUNCHER = "Start-Fahim-TTS-Mac.command"
MAC = {"os": "Darwin", "windows": False, "mac_mps_candidate": True, "cpu": {"name": "arm", "threads": 8, "avx2": False, "avx512": False},
       "ram_gb": 16.0, "gpus": [], "disk_free_gb": 100.0}  # fmt: skip
FILE = {"path": "model.bin", "url": "test://model.bin", "size": 5, "sha256": ""}


class Removal(unittest.TestCase):
    platform = "darwin"

    def setUp(self):
        tmp = tempfile.TemporaryDirectory(prefix="fitl-mac-")
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name).resolve()
        data = self.root / "data"
        places = {"DATA": data, "INSTALLED": data / "installed.json", "CONFIG": data / "config.json", "HISTORY": data / "history.json",
                  "VOICE_INDEX": data / "voices.json", "HEARD": data / "heard.json"}  # fmt: skip
        places.update({n: data / n.lower() for n in ("RUNTIMES", "MODELS", "VOICES", "OUTPUTS", "DOWNLOADS", "LOGS")})
        self.fetched: list[str] = []

        def fetch(url, dest, *a, **k):
            self.fetched.append(url)
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(b"model")

        system = SimpleNamespace(platform=self.platform)
        patches = [mock.patch.object(paths, name, place) for name, place in places.items()]
        patches += [mock.patch.object(module, "sys", system) for module in (engines, omni_engine, recommend, server)]
        patches += [
            mock.patch.object(recommend, "platform", SimpleNamespace(machine=lambda: "arm64")),
            mock.patch.object(engines, "model_files", lambda model_id: [FILE]),
            mock.patch.object(engines, "fetch", fetch),
            mock.patch.object(engines, "self_test", lambda rt, model_id, cancelled=None: {"ok": True, "per10": 20.0}),
            mock.patch.object(engines.shutil, "disk_usage", lambda p: SimpleNamespace(free=100 * 1024**3)),
            mock.patch.object(omni_engine, "_worker", None),
            mock.patch.object(omni_engine, "_run", side_effect=AssertionError("setup must not run")),
            mock.patch.object(server, "_hw", MAC),
        ]
        for p in patches:
            p.start()
            self.addCleanup(p.stop)
        paths.ensure()

    def engine(self, name, ready=True):
        exe = omni_engine.python_exe(name) if name.startswith("torch-") else paths.RUNTIMES / name / "audiocpp_cli.exe"
        exe.parent.mkdir(parents=True)
        exe.write_text("#!/bin/sh\necho app-started \"$@\"\n", encoding="utf-8")
        exe.chmod(0o755)
        if ready:
            (paths.RUNTIMES / name / "READY").write_text("ok", encoding="utf-8")

    def model(self, model_id, rt):
        folder = engines.model_dir(model_id)
        folder.mkdir(parents=True)
        (folder / FILE["path"]).write_bytes(b"model")
        data = engines.installed()
        data["models"][model_id] = {"runtime": rt, "per10": 20.0, "notes": []}
        store.write(paths.INSTALLED, data)

    def here(self):
        return sorted(d.name for d in paths.RUNTIMES.iterdir())


class Mac(Removal):
    def snapshot(self):
        top = paths.RUNTIMES / "torch-cpu"
        return {str(f.relative_to(top)): f.read_bytes() for f in top.rglob("*") if f.is_file()}

    def omni(self):
        return next(m for m in server.state()["models"] if m["id"] == "omnivoice")

    def test_removing_omnivoice_keeps_the_python_the_app_runs_on(self):
        for rt in ("torch-mps", "torch-cpu"):
            with self.subTest(runtime=rt):
                shutil.rmtree(paths.RUNTIMES)
                self.engine("torch-cpu")
                self.model("omnivoice", rt)
                before = self.snapshot()
                engines.remove_model("omnivoice")
                self.assertEqual(self.snapshot(), before)

    def test_a_runtime_still_being_prepared_by_hand_is_kept_too(self):
        self.engine("torch-cpu", ready=False)
        engines.remove_model("omnivoice")
        self.assertTrue(omni_engine.python_exe("torch-cpu").exists())

    def test_the_model_goes_and_the_page_says_so_while_user_files_stay(self):
        self.engine("torch-cpu")
        self.model("omnivoice", "torch-mps")
        voice, clip = paths.VOICES / "v.wav", paths.OUTPUTS / "c.wav"
        voice.write_bytes(b"voice")
        clip.write_bytes(b"clip")
        self.assertTrue(self.omni()["installed"])
        engines.remove_model("omnivoice")
        self.assertFalse(engines.model_dir("omnivoice").exists())
        self.assertNotIn("omnivoice", engines.installed()["models"])
        shown = self.omni()
        self.assertFalse(shown["installed"])
        self.assertIsNone(shown["runtime"])
        self.assertEqual(shown["engine_gb"], 0)  # the engine is still here, so only the model is offered for download
        self.assertEqual((voice.read_bytes(), clip.read_bytes()), (b"voice", b"clip"))

    def test_omnivoice_can_be_installed_again_after_it_was_removed(self):
        self.engine("torch-cpu")
        self.model("omnivoice", "torch-mps")
        engines.remove_model("omnivoice")
        order = recommend.plan(MAC)["torch_runtimes"]
        r = engines.install_model(Job("install", "test"), "omnivoice", order)  # the real runtime check, not a stand-in
        self.assertEqual(r["runtime"], "torch-mps")
        self.assertEqual(self.fetched, [FILE["url"]])
        self.assertTrue(self.omni()["installed"])

    def test_a_mac_without_a_runtime_is_still_told_so(self):
        with self.assertRaises(UserError) as caught:
            engines.install_model(Job("install", "test"), "omnivoice", ["torch-mps", "torch-cpu"])
        self.assertIn("README-Mac.md", str(caught.exception))
        self.assertEqual(self.fetched, [])

    @unittest.skipUnless(shutil.which("zsh"), "the Mac start file needs zsh")
    def test_the_start_file_still_starts_after_a_removal(self):
        shutil.copy2(ROOT / LAUNCHER, self.root / LAUNCHER)
        self.engine("torch-cpu")  # a two-line script stands in for Python
        self.model("omnivoice", "torch-mps")
        engines.remove_model("omnivoice")
        ran = subprocess.run(["zsh", "-f", str(self.root / LAUNCHER)], capture_output=True, text=True, timeout=20)
        self.assertEqual((ran.returncode, ran.stdout.strip()), (0, "app-started app/main.py"), ran.stdout + ran.stderr)


class Windows(Removal):
    platform = "win32"

    def test_removing_omnivoice_still_takes_its_python_and_leaves_the_rest(self):
        self.engine("torch-cu128")
        self.engine("torch-cpu", ready=False)
        self.engine("cuda13")
        self.model("omnivoice", "torch-cu128")
        self.model("chatterbox", "cuda13")
        engines.remove_model("omnivoice")
        self.assertEqual(self.here(), ["cuda13"])
        self.assertFalse(engines.model_dir("omnivoice").exists())
        self.assertTrue(engines.model_ready("chatterbox"))

    def test_removing_another_model_still_leaves_omnivoice_alone(self):
        self.engine("torch-cu128")
        self.engine("cuda13")
        self.model("omnivoice", "torch-cu128")
        self.model("chatterbox", "cuda13")
        engines.remove_model("chatterbox")
        self.assertEqual(self.here(), ["torch-cu128"])
        self.assertTrue(engines.model_ready("omnivoice"))


if __name__ == "__main__":
    unittest.main()
