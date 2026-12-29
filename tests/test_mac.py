"""What the app does on a Mac: which model it offers, on which device, and what
it says when something is not prepared. The downloads and the model are stand-ins.

Most of this is told it runs on a Mac, so it runs anywhere. RealMac reads the
actual computer and is skipped on any other system.

    python -m unittest discover tests
"""

import re
import sys
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parent))
import platform_sim  # noqa: E402, I001  (sets the import path and a throwaway data folder)

import engines  # noqa: E402
import hardware  # noqa: E402
import omni_engine  # noqa: E402
import paths  # noqa: E402
import recommend  # noqa: E402
import server  # noqa: E402
import store  # noqa: E402
from jobs import Job, UserError  # noqa: E402


def mac(ram=16.0):
    return {"cpu": {"name": "Apple", "threads": 8, "avx2": False, "avx512": False}, "ram_gb": ram, "gpus": [], "disk_free_gb": 200.0, "mac_mps_candidate": True}


class Mac(unittest.TestCase):
    chip = "arm64"

    def setUp(self):
        platform_sim.use(self, "darwin")
        tmp = tempfile.TemporaryDirectory(prefix="fitl-mac-")
        self.addCleanup(tmp.cleanup)
        data = Path(tmp.name)
        self.tested: list[str] = []
        self.works = {"torch-mps": 20.0, "torch-cpu": 90.0}

        def self_test(rt, model_id, cancelled=None):
            self.tested.append(rt)
            return {"ok": True, "per10": self.works[rt]} if rt in self.works else {"ok": False, "error": "it did not start"}

        places = {"DATA": data, "INSTALLED": data / "installed.json", "CONFIG": data / "config.json", "HISTORY": data / "history.json",
                  "VOICE_INDEX": data / "voices.json", "RUNTIMES": data / "runtimes", "MODELS": data / "models", "DOWNLOADS": data / "downloads"}
        patches = [mock.patch.object(paths, n, p) for n, p in places.items()]
        patches += [
            mock.patch.object(recommend, "platform", SimpleNamespace(machine=lambda: self.chip)),
            mock.patch.object(engines, "fetch", side_effect=AssertionError("nothing may be downloaded")),
            mock.patch.object(omni_engine, "fetch", side_effect=AssertionError("nothing may be downloaded")),
            mock.patch.object(engines, "self_test", self_test),
            mock.patch.object(engines.shutil, "disk_usage", lambda p: SimpleNamespace(free=10**12)),
        ]
        for p in patches:
            p.start()
            self.addCleanup(p.stop)
        for folder in ("RUNTIMES", "MODELS", "DOWNLOADS"):
            places[folder].mkdir()

    def prepare(self):
        exe = paths.RUNTIMES / "torch-cpu" / "python" / "bin" / "python"
        exe.parent.mkdir(parents=True)
        exe.write_text("")
        (paths.RUNTIMES / "torch-cpu" / "READY").write_text("ok")
        return exe

    def install(self):
        with mock.patch.object(engines, "_fetch_model"):
            return engines.install_model(Job("install", "t"), "omnivoice", recommend.plan(mac())["torch_runtimes"])

    def test_apple_silicon_uses_its_gpu_and_can_be_told_not_to(self):
        plan = recommend.plan(mac())
        self.assertEqual((plan["device"], plan["pick"], plan["torch_runtimes"]), ("mps", "omnivoice", ["torch-mps", "torch-cpu"]))
        self.assertEqual([m["id"] for m in plan["models"]], ["omnivoice"])
        self.assertIn("Apple GPU", plan["headline"])
        plan = recommend.plan(mac(), "cpu")
        self.assertEqual((plan["device"], plan["torch_runtimes"]), ("cpu", ["torch-cpu"]))

    def test_an_intel_mac_uses_the_processor(self):
        self.chip = "x86_64"
        plan = recommend.plan(mac())
        self.assertEqual((plan["device"], plan["torch_runtimes"]), ("cpu", ["torch-cpu"]))

    def test_too_little_memory_recommends_nothing_and_says_why(self):
        plan = recommend.plan(mac(ram=4.0))
        self.assertIsNone(plan["pick"])
        self.assertTrue(any("memory" in n for n in plan["notes"]), plan["notes"])

    def test_the_windows_engines_are_neither_offered_nor_installed(self):
        with mock.patch.object(server, "_hw", mac()):
            self.assertEqual([m["id"] for m in server.state()["models"]], ["omnivoice"])
        for model in ("chatterbox", "voxcpm2"):
            with self.assertRaisesRegex(UserError, "Windows builds"):
                engines.install_model(Job("install", "t"), model, ["cpu"])

    def test_an_unprepared_mac_is_sent_to_the_guide_before_any_download(self):
        with self.assertRaisesRegex(UserError, "Mac runtime is not prepared. See README-Mac.md"):
            engines.install_model(Job("install", "t"), "omnivoice", ["torch-mps", "torch-cpu"])
        for rt in ("torch-mps", "torch-cpu"):
            with self.assertRaisesRegex(UserError, "Mac runtime is not prepared"):
                omni_engine.install_runtime(rt, Job("install", "t"), 0, 1)
        self.assertEqual(self.tested, [])

    def test_one_python_serves_the_gpu_and_the_processor(self):
        exe = self.prepare()
        for rt in ("torch-mps", "torch-cpu"):
            self.assertEqual(omni_engine.python_exe(rt), exe)
            self.assertTrue(omni_engine.runtime_ready(rt))
        self.assertEqual(engines.best_ready_runtime("omnivoice", "torch-mps"), "torch-mps")
        self.assertEqual(engines.best_ready_runtime("omnivoice", "torch-cpu"), "torch-cpu")

    def test_the_gpu_is_kept_when_it_speaks(self):
        self.prepare()
        self.assertEqual(self.install()["runtime"], "torch-mps")
        self.assertEqual(self.tested, ["torch-mps"])

    def test_a_gpu_that_fails_falls_back_to_the_processor_and_says_so(self):
        exe = self.prepare()
        del self.works["torch-mps"]
        done = self.install()
        self.assertEqual((self.tested, done["runtime"]), (["torch-mps", "torch-cpu"], "torch-cpu"))
        self.assertIn("did not work here", " ".join(done["notes"]))
        self.assertTrue(exe.exists())  # the way that was passed over shares its Python with the one that is kept

    def test_nothing_counts_as_spare_or_is_cleaned_away(self):
        exe = self.prepare()
        store.write(paths.INSTALLED, {})
        self.assertEqual(engines.spare_runtimes(), [])
        engines.drop_spare_runtimes()
        self.assertTrue(exe.exists())


class Guides(unittest.TestCase):
    def test_the_guides_name_the_start_file_that_is_here(self):
        top = Path(__file__).resolve().parents[1]
        here = [f.name for f in top.glob("*.command")]
        self.assertEqual(len(here), 1, here)
        for guide in ("README.md", "README-Mac.md"):
            named = set(re.findall(r"[\w-]+\.command", (top / guide).read_text(encoding="utf-8")))
            self.assertEqual(named, set(here), guide)


@unittest.skipUnless(sys.platform == "darwin", "reads a real Mac")
class RealMac(unittest.TestCase):
    """REAL: asks this computer. No model, key store or user data is touched."""

    def test_the_memory_and_processor_are_read(self):
        hw = hardware.detect()
        self.assertGreaterEqual(hw["ram_gb"], 4)
        self.assertTrue(0 < hardware.free_ram_gb() <= hw["ram_gb"])
        self.assertTrue(hw["cpu"]["name"])
        self.assertFalse(hw["windows"])

    def test_the_start_file_is_valid_and_stops_when_nothing_is_prepared(self):
        import shutil
        import subprocess

        source = Path(__file__).resolve().parents[1] / "Start-Omar-TTS-Mac.command"
        with tempfile.TemporaryDirectory(prefix="a folder ") as tmp:
            out = subprocess.run(["/bin/zsh", shutil.copy(source, tmp)], capture_output=True, text=True, cwd="/")
        self.assertEqual(out.returncode, 1)
        self.assertIn("README-Mac.md", out.stdout)


if __name__ == "__main__":
    unittest.main()
