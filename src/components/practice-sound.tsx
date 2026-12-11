"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { Volume2, VolumeX } from "lucide-react";
import {
  enterPractice,
  getSoundPrefs,
  isPracticePath,
  isSoundUnlocked,
  leavePractice,
  setSoundPrefs,
  subscribeSound,
  unlockPracticeSound,
} from "@/lib/practice-sound";
import { cn } from "@/lib/utils";

function useSound() {
  return useSyncExternalStore(subscribeSound, getSoundPrefs, getSoundPrefs);
}

function useUnlocked() {
  return useSyncExternalStore(subscribeSound, isSoundUnlocked, () => false);
}

export function PracticeSoundController() {
  const path = usePathname();
  const practice = isPracticePath(path);

  useEffect(() => {
    if (practice) enterPractice();
    else leavePractice();
    return () => leavePractice();
  }, [practice]);

  useEffect(() => {
    if (!practice) return;
    const unlock = (event: Event) => {
      const target = event.target instanceof Element ? event.target : null;
      const skipIntro = Boolean(target?.closest("button, a, input, textarea, select, [role='button']"));
      unlockPracticeSound({ skipIntro });
    };
    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
    };
  }, [practice]);

  return null;
}

export function PracticeSpeaker() {
  const path = usePathname();
  const prefs = useSound();
  const unlocked = useUnlocked();
  if (!isPracticePath(path)) return null;

  const on = prefs.music;
  return (
    <button
      type="button"
      aria-label={on ? "關閉練習音樂" : "開啟練習音樂"}
      aria-pressed={on}
      className={cn(
        "flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-water text-ink",
        on && unlocked && "speaker-breathe",
      )}
      onClick={() => {
        if (!unlocked && prefs.music) {
          unlockPracticeSound();
          return;
        }
        unlockPracticeSound();
        setSoundPrefs({ music: !prefs.music });
      }}
    >
      {on ? <Volume2 className="size-5" /> : <VolumeX className="size-5" />}
    </button>
  );
}
