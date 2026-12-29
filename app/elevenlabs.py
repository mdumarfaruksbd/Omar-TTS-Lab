"""Optional ElevenLabs TTS, called only by explicit actions in the local UI."""
import http.client, json, re, secrets, time, urllib.error, urllib.parse, urllib.request
import paths, store
from jobs import UserError

BASE = "https://api.elevenlabs.io"
MAX_AUDIO = 30 * 1024 * 1024
class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None

def request(key, path, payload=None, maximum=MAX_AUDIO):
    key = key.strip()
    if not key or len(key) > 512 or not key.isascii() or any(c.isspace() for c in key):
        raise UserError("Enter an ElevenLabs API key.")
    body = None if payload is None else json.dumps(payload).encode("utf-8")
    headers = {"xi-api-key": key, "Accept": "application/json" if body is None else "audio/mpeg"}
    if body is not None: headers["Content-Type"] = "application/json"
    req = urllib.request.Request(BASE + path, data=body, headers=headers)
    try:
        with urllib.request.build_opener(NoRedirect).open(req, timeout=120) as res:
            if body is not None and res.headers.get_content_type() not in ("audio/mpeg", "application/octet-stream"):
                raise UserError("ElevenLabs did not return MP3 audio.")
            result = res.read(maximum + 1)
            if len(result) > maximum: raise UserError("The ElevenLabs response was too large.")
            return result
    except urllib.error.HTTPError as e:
        raise UserError(f"ElevenLabs returned HTTP {e.code}. Check your key, plan, quota and selected model.") from None
    except (OSError, http.client.HTTPException):  # also a connection that was dropped before or during the answer
        raise UserError("Could not reach ElevenLabs, or the connection was lost. Check the internet connection.") from None

def list_voices(key):
    voices, token = [], None
    for _ in range(10):
        params = {"page_size": 100}
        if token: params["next_page_token"] = token
        try: data = json.loads(request(key, "/v2/voices?" + urllib.parse.urlencode(params), maximum=2*1024*1024))
        except (ValueError, UnicodeDecodeError): raise UserError("Could not read the ElevenLabs voice list.") from None
        if not isinstance(data, dict) or not isinstance(data.get("voices"), list) or not all(isinstance(v, dict) for v in data["voices"]):
            raise UserError("Could not read the ElevenLabs voice list.")
        for v in data["voices"]:
            vid = str(v.get("voice_id") or "")
            if re.fullmatch(r"[A-Za-z0-9_-]{1,128}", vid):
                voices.append({"id": vid, "name": str(v.get("name") or vid)[:120]})
        token = data.get("next_page_token")
        if not data.get("has_more") or not token: break
    return voices

def generate(key, voice_id, voice_name, model, text):
    text = text.strip()
    if not text or len(text) > 5000: raise UserError("Enter between 1 and 5,000 characters.")
    if not re.fullmatch(r"[A-Za-z0-9_-]{1,128}", voice_id): raise UserError("Select an ElevenLabs voice.")
    if model not in ("eleven_v3", "eleven_multilingual_v2", "eleven_flash_v2_5"): raise UserError("Select an ElevenLabs model.")
    started = time.time()
    audio = request(key, "/v1/text-to-speech/" + voice_id + "?output_format=mp3_44100_128", {"text": text, "model_id": model})
    if len(audio) < 128: raise UserError("ElevenLabs returned an empty audio file.")
    clip_id = time.strftime("%Y%m%d-%H%M%S-") + secrets.token_hex(3)
    out = paths.OUTPUTS / (clip_id + ".mp3")
    paths.OUTPUTS.mkdir(parents=True, exist_ok=True)
    with out.open("xb") as f: f.write(audio)
    clip = {"id": clip_id, "format": "mp3", "text": text, "voice_id": voice_id, "voice": str(voice_name)[:120] or voice_id, "model": model, "model_name": "ElevenLabs " + model, "device": "cloud", "language": "", "seconds": round(time.time()-started, 1), "created": time.strftime("%Y-%m-%d %H:%M")}
    try: store.update(paths.HISTORY, [], lambda items: [clip] + items)
    except Exception:
        out.unlink(missing_ok=True)
        raise
    return clip
