import { clipUrl, publicBasePath } from "@/lib/audio";
import { ENTER_HOSTS, type HostId, type StingId } from "@/data/practice-cues";

export const SOUND_KEY = "zi-island-sound-v1";

export type SoundPrefs = { music: boolean; cat: boolean };

const DEFAULT_PREFS: SoundPrefs = { music: true, cat: true };
const BED_VOL = 0.28;
const DUCK_VOL = 0.08;
const ENTER_KEY = "zi-island-enter-host";

const listeners = new Set<() => void>();
let prefs: SoundPrefs = DEFAULT_PREFS;
let unlocked = false;
let onPractice = false;
let speechCount = 0;
let bed: HTMLAudioElement | null = null;
let voice: HTMLAudioElement | null = null;
let sting: HTMLAudioElement | null = null;
let fadeTimer = 0;
let intro: (() => void) | null = null;

function emit() {
  listeners.forEach((fn) => fn());
}

function practiceUrl(name: string) {
  return `${publicBasePath()}/audio/practice/${encodeURIComponent(name)}.mp3`;
}

function readPrefs(): SoundPrefs {
  if (typeof window === "undefined") return DEFAULT_PREFS;
  try {
    const raw = window.localStorage.getItem(SOUND_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<SoundPrefs>;
    return {
      music: parsed.music !== false,
      cat: parsed.cat !== false,
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

prefs = typeof window === "undefined" ? DEFAULT_PREFS : readPrefs();

export function getSoundPrefs() {
  return prefs;
}

export function isSoundUnlocked() {
  return unlocked;
}

export function subscribeSound(onChange: () => void) {
  listeners.add(onChange);
  return () => listeners.delete(onChange);
}

export function setSoundPrefs(patch: Partial<SoundPrefs>) {
  prefs = { ...prefs, ...patch };
  try {
    window.localStorage.setItem(SOUND_KEY, JSON.stringify(prefs));
  } catch {
    /* ignore */
  }
  if (!prefs.music) stopBed(true);
  else if (onPractice && unlocked) startBed();
  emit();
}

export function isPracticePath(path: string) {
  return path.startsWith("/play/daily") || path.startsWith("/play/match") || path.startsWith("/play/bingo");
}

export function armPracticeIntro(play: () => void) {
  intro = play;
}

export function unlockPracticeSound(options?: { skipIntro?: boolean }) {
  const first = !unlocked;
  unlocked = true;
  if (first) emit();
  if (onPractice && prefs.music) startBed();
  if (options?.skipIntro) {
    intro = null;
    return;
  }
  if (intro) {
    const play = intro;
    intro = null;
    play();
  }
}

export function enterPractice() {
  onPractice = true;
  if (unlocked && prefs.music) startBed();
}

export function leavePractice() {
  onPractice = false;
  intro = null;
  stopBed(false);
  stopVoice();
  stopSting();
}

function startBed() {
  if (typeof window === "undefined" || !prefs.music) return;
  if (!bed) {
    bed = new Audio(practiceUrl("bed-meadow"));
    bed.loop = true;
    bed.preload = "auto";
  }
  bed.volume = speechCount > 0 ? DUCK_VOL : BED_VOL;
  if (!bed.paused && !bed.ended) return;
  const play = bed.play();
  if (play) play.catch(() => {});
}

function stopBed(immediate: boolean) {
  if (!bed) return;
  window.clearInterval(fadeTimer);
  if (immediate) {
    bed.pause();
    bed.currentTime = 0;
    return;
  }
  const start = bed.volume;
  const t0 = performance.now();
  const tick = () => {
    if (!bed) return;
    const p = Math.min(1, (performance.now() - t0) / 400);
    bed.volume = start * (1 - p);
    if (p < 1) fadeTimer = window.setTimeout(tick, 32);
    else {
      bed.pause();
      bed.currentTime = 0;
      bed.volume = BED_VOL;
    }
  };
  tick();
}

function duck() {
  if (!bed || bed.paused) return;
  bed.volume = DUCK_VOL;
}

function unduck() {
  if (!bed || bed.paused || speechCount > 0) return;
  bed.volume = BED_VOL;
}

export function notifySpeechStart() {
  speechCount += 1;
  duck();
}

export function notifySpeechEnd() {
  speechCount = Math.max(0, speechCount - 1);
  unduck();
}

function stopVoice() {
  if (!voice) return;
  voice.pause();
  voice.onended = null;
  voice.onerror = null;
}

function stopSting() {
  if (!sting) return;
  sting.pause();
}

export function playSting(id: StingId) {
  if (typeof window === "undefined" || !prefs.music) return;
  stopSting();
  sting = new Audio(practiceUrl(`sting-${id}`));
  sting.volume = 0.7;
  const play = sting.play();
  if (play) play.catch(() => {});
}

function playFile(el: HTMLAudioElement): Promise<void> {
  return new Promise((resolve) => {
    const done = () => {
      el.onended = null;
      el.onerror = null;
      notifySpeechEnd();
      resolve();
    };
    notifySpeechStart();
    el.onended = done;
    el.onerror = done;
    const play = el.play();
    if (play) play.catch(done);
  });
}

export async function playHost(id: HostId) {
  if (typeof window === "undefined" || !prefs.cat) return;
  stopVoice();
  voice = new Audio(practiceUrl(`host-${id}`));
  voice.volume = 1;
  await playFile(voice);
}

export async function playRead(clipId: string) {
  if (typeof window === "undefined") return;
  stopVoice();
  voice = new Audio(clipUrl(clipId));
  voice.volume = 1;
  await playFile(voice);
}

export async function playHostThenRead(id: HostId, clipId: string) {
  await playHost(id);
  await playRead(clipId);
}

export function nextEnterHost(): HostId {
  if (typeof window === "undefined") return "enter-0";
  let n = 0;
  try {
    n = Number(window.sessionStorage.getItem(ENTER_KEY) || "0");
  } catch {
    n = 0;
  }
  const id = ENTER_HOSTS[n % ENTER_HOSTS.length];
  try {
    window.sessionStorage.setItem(ENTER_KEY, String(n + 1));
  } catch {
    /* ignore */
  }
  return id;
}
