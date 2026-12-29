# Setting up OmniVoice's Python on a Mac

The app and its OmniVoice model have been run on one Apple silicon Mac, on its GPU. Intel Macs are untested. Only OmniVoice works on a Mac; the audio.cpp engines are Windows builds. OmniVoice's model has a non-commercial licence; see THIRD_PARTY.md.

## Runtime setup

The upstream app uses Windows-only Python and wheels. The Mac port uses Python 3.11 and a private virtual environment in data/runtimes/torch-cpu/python. Install Python 3.11, for instance through Homebrew, then run these in this folder:

    python3.11 -m venv data/runtimes/torch-cpu/python
    data/runtimes/torch-cpu/python/bin/python -m pip install --only-binary=:all: -r app/omni-requirements-mac.txt
    data/runtimes/torch-cpu/python/bin/python -m pip check

The Mac requirements preserve upstream version pins but do not have macOS wheel hashes; they must come from PyPI. If `pip check` reports no problems, tell the app that this Python is ready:

    data/runtimes/torch-cpu/python/bin/python -c "import torch, omnivoice" && touch data/runtimes/torch-cpu/READY

After setup, start using Start-Fahim-TTS-Mac.command. In the app, install OmniVoice; its model files are downloaded to data/models with the upstream checksums. Keep the terminal open while the app runs. Installing from model files already on the Mac, and making a clip, worked on that Mac; the download itself has not been tested there.

## UI branding
Edit the BRAND name and product at the top of web/app.js. Reload the page to see changes. Keep LICENSE and THIRD_PARTY.md intact when redistributing.

## Contact
[Telegram: @umar2208](https://t.me/umar2208)
