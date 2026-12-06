"use client";

import { useEffect, useRef, useState } from "react";
import HanziWriter from "hanzi-writer";
import { getStrokeData } from "@/data/strokes";
import { Button } from "@/components/ui/button";

type Writer = ReturnType<typeof HanziWriter.create>;

export function Tianzige({
  char,
  onComplete,
}: {
  char: string;
  onComplete: () => void;
}) {
  const host = useRef<HTMLDivElement>(null);
  const writer = useRef<Writer | null>(null);
  const startQuiz = useRef<(w: Writer) => void>(() => {});
  const done = useRef(onComplete);
  const [hintLeft, setHintLeft] = useState(3);
  const [playing, setPlaying] = useState(false);
  const [strokeNo, setStrokeNo] = useState(0);
  const [message, setMessage] = useState("按筆順在米字格裡寫。");
  const data = getStrokeData(char);
  const total = data.strokes.length;

  useEffect(() => {
    done.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    el.innerHTML = "";
    setHintLeft(3);
    setPlaying(false);
    setStrokeNo(0);
    setMessage("按筆順在米字格裡寫。");
    const size = Math.min(320, el.clientWidth || 280);

    function beginQuiz(w: Writer) {
      w.quiz({
        leniency: 1.85,
        showHintAfterMisses: 2,
        onComplete() {
          setMessage("寫好了！");
          setStrokeNo(total);
          done.current();
        },
        onMistake() {
          setMessage("再試一次，慢慢寫。");
        },
        onCorrectStroke(strokeData) {
          const n = strokeData.strokeNum + 1;
          setStrokeNo(n);
          setMessage(n >= total ? "寫好了！" : `第 ${n} 筆對了，還有 ${total - n} 筆。`);
        },
      });
    }
    startQuiz.current = beginQuiz;

    const w = HanziWriter.create(el, char, {
      width: size,
      height: size,
      padding: 16,
      strokeColor: "#134e4a",
      radicalColor: "#0f766e",
      outlineColor: "#99f6e4",
      drawingColor: "#0f766e",
      showCharacter: false,
      showOutline: true,
      showHintAfterMisses: 2,
      strokeAnimationSpeed: 1,
      delayBetweenStrokes: 180,
      charDataLoader: (_c, onLoad) => onLoad(getStrokeData(char)),
    });
    writer.current = w;
    beginQuiz(w);
    return () => {
      el.innerHTML = "";
      writer.current = null;
    };
  }, [char, total]);

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        <svg
          viewBox="0 0 320 320"
          className="pointer-events-none absolute inset-0 size-full text-teal-200"
          aria-hidden
        >
          <rect x="8" y="8" width="304" height="304" fill="transparent" stroke="currentColor" strokeWidth="4" />
          <path d="M8 160 H312 M160 8 V312 M8 8 L312 312 M312 8 L8 312" stroke="currentColor" strokeWidth="2" />
        </svg>
        <div
          ref={host}
          className="relative size-[min(80vw,320px)]"
          role="img"
          aria-label={`米字格寫「${char}」，香港小學筆順，共 ${total} 筆`}
        />
      </div>
      <p className="text-center text-teal-800" aria-live="polite">
        {playing ? "正在播放筆順" : message}
      </p>
      <p className="text-sm font-bold text-teal-700">
        {strokeNo}/{total} 筆
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <Button
          variant="outline"
          className="h-11 rounded-2xl"
          disabled={playing}
          onClick={async () => {
            const w = writer.current;
            if (!w) return;
            setPlaying(true);
            setMessage("正在播放筆順");
            try {
              w.cancelQuiz();
              await w.animateCharacter();
            } finally {
              setPlaying(false);
              setStrokeNo(0);
              setMessage("按筆順在米字格裡寫。");
              startQuiz.current(w);
            }
          }}
        >
          {playing ? "正在播放" : "看筆順"}
        </Button>
        <Button
          variant="outline"
          className="h-11 rounded-2xl"
          disabled={hintLeft <= 0 || playing || strokeNo >= total}
          onClick={() => {
            writer.current?.highlightStroke(strokeNo);
            setHintLeft((n) => Math.max(0, n - 1));
          }}
        >
          提示（剩 {hintLeft}）
        </Button>
      </div>
    </div>
  );
}
