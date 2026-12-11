"use client";

import { useRef, useState } from "react";
import { Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { clipUrl } from "@/lib/audio";
import { cn } from "@/lib/utils";

export function SpeakButton({
  text,
  label = "點擊讀音",
  clip,
  compact = false,
}: {
  text: string;
  label?: string;
  clip?: string;
  compact?: boolean;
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
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      const audio = new Audio(url);
      audioRef.current = audio;
      setStatus("playing");
      audio.onended = () => {
        audioRef.current = null;
        setStatus("idle");
      };
      audio.onerror = () => {
        audioRef.current = null;
        setStatus("failed");
      };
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
      className={cn(
        "h-11 min-w-11 shrink-0 rounded-full bg-water font-bold text-ink hover:bg-water/80 disabled:opacity-70",
        compact ? "px-2" : "px-3",
      )}
      onClick={(event) => {
        event.preventDefault();
        event.stopPropagation();
        void play();
      }}
      aria-label={label}
      aria-live="polite"
    >
      <Volume2 className="size-5" />
      {compact ? (
        <span className="sr-only">
          {status === "playing" ? "播放中" : status === "failed" ? "未能播放" : label}
        </span>
      ) : (
        <span className="inline">
          {status === "playing" ? "播放中" : status === "failed" ? "未能播放" : label}
        </span>
      )}
    </Button>
  );
}
