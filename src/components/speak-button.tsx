"use client";

import { useRef, useState } from "react";
import { Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { clipUrl } from "@/lib/audio";

export function SpeakButton({
  text,
  label = "聽粵語",
  clip,
}: {
  text: string;
  label?: string;
  clip?: string;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [status, setStatus] = useState<"idle" | "playing" | "failed">("idle");

  async function play() {
    const url = clip ? clipUrl(clip) : null;
    if (!url) {
      setStatus("failed");
      return;
    }
    try {
      audioRef.current?.pause();
      const audio = new Audio(url);
      audioRef.current = audio;
      setStatus("playing");
      audio.onended = () => setStatus("idle");
      audio.onerror = () => setStatus("failed");
      await audio.play();
    } catch {
      setStatus("failed");
    }
  }

  return (
    <Button
      type="button"
      variant="secondary"
      data-text={text}
      className="h-11 min-w-11 shrink-0 rounded-full bg-amber-200 px-3 text-amber-950 hover:bg-amber-300 disabled:opacity-70"
      onClick={play}
      aria-label={label}
      aria-live="polite"
    >
      <Volume2 className="size-5" />
      <span className="inline">
        {status === "playing" ? "播放中" : status === "failed" ? "未能播放" : label}
      </span>
    </Button>
  );
}
