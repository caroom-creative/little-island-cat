"use client";

export type SpeechStatus = {
  supported: boolean;
  cantonese: boolean;
  voiceName: string | null;
};

function voices() {
  if (typeof window === "undefined" || !window.speechSynthesis) return [];
  return window.speechSynthesis.getVoices();
}

export function pickCantoneseVoice() {
  const list = voices();
  const scored = list
    .map((v) => {
      const lang = v.lang.replace("_", "-").toLowerCase();
      const name = v.name.toLowerCase();
      let score = 0;
      if (lang === "zh-hk" || lang === "yue-hk" || lang === "zh-yue") score += 40;
      if (name.includes("粵") || name.includes("粤") || name.includes("cantonese")) score += 30;
      if (name.includes("sinji") || name.includes("hong kong")) score += 20;
      if (lang.startsWith("zh-hk") || lang.startsWith("yue")) score += 15;
      if (lang === "zh-tw") score += 5;
      return { v, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);
  return scored[0]?.v ?? null;
}

export function speechStatus(): SpeechStatus {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return { supported: false, cantonese: false, voiceName: null };
  }
  const voice = pickCantoneseVoice();
  return {
    supported: true,
    cantonese: Boolean(voice),
    voiceName: voice?.name ?? null,
  };
}

export function speakZh(text: string) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  const clean = text.replace(/\{\{|\}\}/g, "");
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(clean);
  const voice = pickCantoneseVoice();
  if (voice) {
    u.voice = voice;
    u.lang = voice.lang;
  } else {
    u.lang = "zh-HK";
  }
  u.rate = 0.88;
  window.speechSynthesis.speak(u);
}

export function stopSpeech() {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  window.speechSynthesis.cancel();
}

export function ensureVoicesLoaded(cb?: () => void) {
  if (typeof window === "undefined" || !window.speechSynthesis) return;
  const ready = () => cb?.();
  const list = window.speechSynthesis.getVoices();
  if (list.length) ready();
  window.speechSynthesis.addEventListener("voiceschanged", ready, { once: true });
}
