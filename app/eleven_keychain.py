"""macOS Keychain storage for an optional ElevenLabs API key."""
import ctypes
import sys
import threading
from jobs import UserError

SERVICE = b"com.omar.ttslab.elevenlabs"
ACCOUNT = b"api-key"
NOT_FOUND = -25300
LOCK = threading.RLock()

def _libs():
    if sys.platform != "darwin":
        raise UserError("Saved keys are available only on macOS.")
    try:
        sec = ctypes.CDLL("/System/Library/Frameworks/Security.framework/Security")
        cf = ctypes.CDLL("/System/Library/Frameworks/CoreFoundation.framework/CoreFoundation")
        _declare(sec, cf)
    except (OSError, AttributeError):  # not there, or without a function this needs
        raise UserError("macOS Keychain is unavailable.") from None
    return sec, cf

def _declare(sec, cf):
    p, u, c = ctypes.c_void_p, ctypes.c_uint32, ctypes.c_char_p
    sec.SecKeychainFindGenericPassword.argtypes = [p, u, c, u, c, ctypes.POINTER(u), ctypes.POINTER(p), ctypes.POINTER(p)]
    sec.SecKeychainFindGenericPassword.restype = ctypes.c_int32
    sec.SecKeychainAddGenericPassword.argtypes = [p, u, c, u, c, u, p, ctypes.POINTER(p)]
    sec.SecKeychainAddGenericPassword.restype = ctypes.c_int32
    sec.SecKeychainItemModifyAttributesAndData.argtypes = [p, p, u, p]
    sec.SecKeychainItemModifyAttributesAndData.restype = ctypes.c_int32
    sec.SecKeychainItemDelete.argtypes = [p]
    sec.SecKeychainItemDelete.restype = ctypes.c_int32
    sec.SecKeychainItemFreeContent.argtypes = [p, p]
    sec.SecKeychainItemFreeContent.restype = ctypes.c_int32
    cf.CFRelease.argtypes = [p]
    cf.CFRelease.restype = None

def _find(sec, cf, include_value=False):
    size, data, item = ctypes.c_uint32(), ctypes.c_void_p(), ctypes.c_void_p()
    result = sec.SecKeychainFindGenericPassword(None, len(SERVICE), SERVICE, len(ACCOUNT), ACCOUNT,
        ctypes.byref(size) if include_value else None, ctypes.byref(data) if include_value else None, ctypes.byref(item))
    if result == NOT_FOUND:
        return None, None
    if result != 0 or not item.value:
        raise UserError("Could not access the macOS Keychain. Unlock it, allow access if asked, and try again.")
    try:
        value = ctypes.string_at(data, size.value).decode("ascii") if include_value else None
    except (ValueError, UnicodeDecodeError):
        cf.CFRelease(item)
        raise UserError("The saved key could not be read.") from None
    finally:
        if data.value:
            sec.SecKeychainItemFreeContent(None, data)
    return item, value

def has_key():
    with LOCK:
        sec, cf = _libs()
        item, _ = _find(sec, cf)
        if not item:
            return False
        cf.CFRelease(item)
        return True

def load_key():
    with LOCK:
        sec, cf = _libs()
        item, value = _find(sec, cf, True)
        if not item:
            raise UserError("No ElevenLabs key is saved in Keychain.")
        cf.CFRelease(item)
        return value

def save_key(key):
    key = key.strip()
    if not key or len(key) > 512 or not key.isascii() or any(c.isspace() for c in key):
        raise UserError("Enter a valid ElevenLabs API key.")
    raw = key.encode("ascii")
    with LOCK:
        sec, cf = _libs()
        item, _ = _find(sec, cf)
        if item:
            try:
                result = sec.SecKeychainItemModifyAttributesAndData(item, None, len(raw), ctypes.c_char_p(raw))
            finally:
                cf.CFRelease(item)
        else:
            result = sec.SecKeychainAddGenericPassword(None, len(SERVICE), SERVICE, len(ACCOUNT), ACCOUNT, len(raw), ctypes.c_char_p(raw), None)
        if result != 0:
            raise UserError("Could not save the key in macOS Keychain.")

def remove_key():
    with LOCK:
        sec, cf = _libs()
        item, _ = _find(sec, cf)
        if not item:
            return
        try:
            result = sec.SecKeychainItemDelete(item)
        finally:
            cf.CFRelease(item)
        if result != 0:
            raise UserError("Could not remove the saved key from macOS Keychain.")
