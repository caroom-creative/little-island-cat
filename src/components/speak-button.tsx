"use client";

import { Volume2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { speakZh } from "@/lib/speech";

export function SpeakButton({
  text,
  label = "聽粵語",
}: {
  text: string;
  label?: string;
}) {
  return (
    <Button
      type="button"
      variant="secondary"
      className="h-11 shrink-0 rounded-full bg-amber-200 px-3 text-amber-950 hover:bg-amber-300"
      onClick={() => speakZh(text)}
      aria-label={label}
    >
      <Volume2 className="size-5" />
      <span className="hidden sm:inline">{label}</span>
    </Button>
  );
}
