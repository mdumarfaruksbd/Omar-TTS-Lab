# Omar TTS Lab

Type a script, choose a voice, and turn it into speech on your own Mac. The app is a small local server with a page that opens in your browser.

**It currently supports macOS only.** It is experimental, and has been tested on one Apple silicon Mac. It does not run on Windows or Linux; work on those systems is separate and not part of this repository.

## A look at the app

[![The Studio page with a short script, a choice of voices, and OmniVoice selected](docs/images/studio-cue.png)](https://mdumarfaruksbd.github.io/Omar-TTS-Lab/)

*Mock data: the voices, clips, hardware and speeds in this picture are made up.*

**[See the guide](https://mdumarfaruksbd.github.io/Omar-TTS-Lab/)** for what each part does. It is only a guide: speech is made by the app on your own Mac, not on that page.

## What you need

- A Mac with Apple silicon. Intel Macs are untested.
- Python 3.11.
- At least 8 GB of memory, and about 8 GB of free disk space: roughly 4.9 GB for the OmniVoice model and 1.2 GB for its Python, with some to spare.
- An internet connection for the first setup.

## Download

```bash
git clone https://github.com/mdumarfaruksbd/Omar-TTS-Lab.git
cd Omar-TTS-Lab
```

Or open [the repository's page](https://github.com/mdumarfaruksbd/Omar-TTS-Lab), choose **Code**, then **Download ZIP**, and unpack it.

## Set up and start

1. Prepare OmniVoice's Python once, by hand: follow [README-Mac.md](README-Mac.md).
2. Open `Start-Omar-TTS-Mac.command`. If macOS blocks it, open Terminal in this folder and run `./Start-Omar-TTS-Mac.command`.
3. The page opens at `http://127.0.0.1:7870`. Keep the Terminal window open while you use it.
4. On the Models page, install OmniVoice. The app downloads the model, checks it, and makes a test clip.
5. In Studio, write a script, pick a voice and make the clip.

## What each page does

- **Studio:** write a script, choose its language, a voice and a model, and make the clip.
- **Voices:** record or add a short recording, trim it on a waveform, and keep it as a voice.
- **History:** play, rename, download, reuse or delete clips, and filter them by date.
- **Models:** see what suits this Mac, and install or remove OmniVoice. The other two engines in the code are Windows builds and are not offered.
- **ElevenLabs:** optional cloud voices with your own key.
- **Settings:** panel language, optional script polishing, and the design: Classic or Cue light. The light or dark look is in the top bar.

## Privacy

- With OmniVoice, scripts, voices and clips stay on your Mac, in the `data` folder. Git ignores that folder.
- **ElevenLabs** receives your text and key when you use it. You can save the key in the macOS Keychain or use it just once.
- **Script polishing** sends the script to Google's Gemini. Google sets its limits and prices, and some use may be charged. Its key is kept as plain text in `data/config.json`.
- The Classic design loads its fonts from Google. Cue light does not.

## Known limits

- Saving a key in the real Keychain has not been tested, only with a stand-in.
- Setting up Python and downloading the model from scratch have not been tested together on a clean Mac.
- There is no speed, emotion or voice-description setting.
- Hindi or Bengali typed in English letters may or may not be read well; it depends on the model.
- Some text stays in English when the panel uses another language.

## Tests

```bash
python3.11 -m unittest discover tests
```

These use stand-ins and download nothing. Some are the original project's Windows tests, run as a simulation.

To look at the page with made-up data, without a model:

```bash
python3.11 preview/mock_server.py
```

## Voices and consent

Copy only your own voice, or one you have clear permission to use. Do not use this to impersonate anyone.

## Licence

The app is under the [MIT License](LICENSE), copyright 2026 Developer Fahim Islam. The models have their own licences, listed in [THIRD_PARTY.md](THIRD_PARTY.md). **OmniVoice's model is CC-BY-NC: non-commercial use only.**
