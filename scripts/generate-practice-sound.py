#!/usr/bin/env python3
"""Original meadow bed, stingers, and 小島貓 host lines for practice games."""

from __future__ import annotations

import math
import struct
import subprocess
import wave
from pathlib import Path

SR = 44100
OUT = Path("public/audio/practice")
HOST_VOICE = "zh-HK-HiuMaanNeural"

HOST = {
    "enter-0": "嚟玩啦！",
    "enter-1": "一齊識字呀。",
    "enter-2": "小島貓陪你。",
    "match-prompt": "睇圖，揀個字。",
    "match-yes": "叻喎！",
    "match-no": "唔係呢個。",
    "match-next": "再嚟一題。",
    "bingo-start": "撳兩個字，組成一個詞。",
    "bingo-pair": "連到啦！",
    "bingo-miss": "仲未成詞，再試。",
    "bingo-win": "Bingo！全部連到啦。",
    "daily-intro": "今日三個字，加一個詞。",
    "daily-word": "聽呢個詞。",
    "daily-done": "今日做齊啦！",
}


def midi(n: float) -> float:
    return 440.0 * (2 ** ((n - 69) / 12))


def pluck(freq: float, dur: float, brightness: float = 2.4) -> list[float]:
    n = int(SR * dur)
    decay = 6.0 + brightness
    out = [0.0] * n
    for i in range(n):
        t = i / SR
        env = math.exp(-decay * t)
        click = math.exp(-80 * t)
        s = math.sin(2 * math.pi * freq * t)
        s += 0.35 * math.sin(2 * math.pi * freq * 2 * t)
        s += 0.12 * math.sin(2 * math.pi * freq * 3 * t)
        out[i] = (s * env + 0.08 * math.sin(2 * math.pi * freq * t) * click) * 0.22
    return out


def add(buf: list[float], sample: list[float], at: float, gain: float = 1.0) -> None:
    start = int(at * SR)
    for i, v in enumerate(sample):
        j = start + i
        if 0 <= j < len(buf):
            buf[j] += v * gain


def write_wav(path: Path, buf: list[float]) -> None:
    peak = max((abs(x) for x in buf), default=1.0) or 1.0
    scale = 0.88 / peak
    path.parent.mkdir(parents=True, exist_ok=True)
    with wave.open(str(path), "w") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        frames = b"".join(struct.pack("<h", max(-32767, min(32767, int(x * scale * 32767)))) for x in buf)
        w.writeframes(frames)


def to_mp3(wav: Path, mp3: Path) -> None:
    subprocess.run(
        ["ffmpeg", "-y", "-i", str(wav), "-codec:a", "libmp3lame", "-q:a", "4", str(mp3)],
        check=True,
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    wav.unlink(missing_ok=True)


def meadow_bed() -> list[float]:
    bpm = 96
    beat = 60 / bpm
    bars = 16
    buf = [0.0] * int(bars * 4 * beat * SR)
    melody = [72, 76, 79, 76, 74, 79, 81, 79, 76, 72, 74, 72, 67, 69, 72, 67]
    bass = [48, 48, 55, 55, 45, 45, 53, 53]
    for bar in range(bars):
        for i, note in enumerate(melody):
            add(buf, pluck(midi(note), beat * 1.15, 3.2), (bar * 4 + i * 0.25) * beat, 0.9 if i % 4 == 0 else 0.7)
        for i, note in enumerate(bass):
            add(buf, pluck(midi(note), beat * 2.1, 1.4), (bar * 4 + i * 0.5) * beat, 0.55)
        add(buf, pluck(midi(84), beat * 0.4, 8.0), (bar * 4 + 3.5) * beat, 0.18)
    # tiny loop fade so the join is soft
    fade = int(0.04 * SR)
    for i in range(fade):
        buf[i] *= i / fade
        buf[-1 - i] *= i / fade
    return buf


def sting_sun() -> list[float]:
    buf = [0.0] * int(1.05 * SR)
    add(buf, pluck(midi(72), 0.45, 5), 0.0, 1.0)
    add(buf, pluck(midi(76), 0.5, 5), 0.16, 1.0)
    add(buf, pluck(midi(79), 0.7, 4), 0.32, 1.05)
    return buf


def sting_peach() -> list[float]:
    buf = [0.0] * int(0.9 * SR)
    add(buf, pluck(midi(76), 0.4, 4), 0.0, 0.85)
    add(buf, pluck(midi(74), 0.55, 3.2), 0.22, 0.8)
    return buf


def sting_win() -> list[float]:
    buf = [0.0] * int(2.6 * SR)
    notes = [(0.0, 72), (0.28, 76), (0.56, 79), (0.9, 84), (1.3, 79), (1.7, 72)]
    for t, n in notes:
        add(buf, pluck(midi(n), 0.9, 3.5), t, 1.0)
    add(buf, pluck(midi(48), 1.4, 1.2), 1.7, 0.6)
    return buf


def synth_host(text: str) -> list[float]:
    """Fallback tone if edge-tts is missing: short bright blip, never used for words."""
    buf = [0.0] * int(0.4 * SR)
    add(buf, pluck(midi(81), 0.35, 6), 0.0, 0.8)
    return buf


def tts(text: str, dest: Path) -> bool:
    try:
        subprocess.run(
            [
                "python3",
                "-m",
                "edge_tts",
                "--voice",
                HOST_VOICE,
                "--rate",
                "+12%",
                "--pitch",
                "+12Hz",
                "--text",
                text,
                "--write-media",
                str(dest),
            ],
            check=True,
            stdout=subprocess.DEVNULL,
            stderr=subprocess.PIPE,
            timeout=60,
        )
        return dest.exists() and dest.stat().st_size > 500
    except (subprocess.CalledProcessError, subprocess.TimeoutExpired, FileNotFoundError):
        return False


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    pieces = {
        "bed-meadow": meadow_bed(),
        "sting-sun": sting_sun(),
        "sting-peach": sting_peach(),
        "sting-win": sting_win(),
    }
    for name, buf in pieces.items():
        wav = OUT / f"{name}.wav"
        mp3 = OUT / f"{name}.mp3"
        write_wav(wav, buf)
        to_mp3(wav, mp3)
        print("wrote", mp3)

    for hid, text in HOST.items():
        mp3 = OUT / f"host-{hid}.mp3"
        if tts(text, mp3):
            print("host", hid)
        else:
            wav = OUT / f"host-{hid}.wav"
            write_wav(wav, synth_host(text))
            to_mp3(wav, mp3)
            print("host fallback", hid)


if __name__ == "__main__":
    main()
