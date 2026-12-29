"use client";

// Home page banner video: one demo patient from a WhatsApp chat to discharge.
// Plays muted and looped; a visible pause button (motion over 5 s needs one); for people who ask
// for reduced motion it shows the still and waits for a press. The steps are also in the HTML.

import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export type JourneyStep = { name: string; line: string };

export function HeroVideo({ steps }: { steps: JourneyStep[] }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    let reduce = false;
    try {
      reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    } catch {
      reduce = false;
    }
    if (reduce) return;
    v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
  }, []);

  const toggle = () => {
    const v = ref.current;
    if (!v) return;
    if (v.paused) v.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    else {
      v.pause();
      setPlaying(false);
    }
  };

  return (
    <figure className="relative m-0">
      <div className="relative overflow-hidden rounded-[28px] border border-white/15 bg-[#0A1A2F] shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)]">
        <video
          ref={ref}
          className="block aspect-[16/10] w-full"
          muted
          loop
          playsInline
          preload="metadata"
          poster="/assets/video/nexeagle-journey-poster.webp"
          aria-describedby="journey-steps"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
        >
          <source src="/assets/video/nexeagle-journey.mp4" type="video/mp4" />
        </video>
        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? "Pause the video" : "Play the video"}
          className="absolute bottom-2 right-2 inline-flex h-11 min-w-11 items-center justify-center gap-2 rounded-full bg-[#0A1A2F]/80 px-3 text-sm sm:bottom-4 sm:right-4 sm:px-4 font-semibold !text-white backdrop-blur hover:bg-[#0A1A2F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3CE0A0]"
        >
          {playing ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
          <span className="hidden sm:inline">{playing ? "Pause" : "Play"}</span>
        </button>
      </div>
      <figcaption className="mt-4 text-[0.95rem] !text-[#C5DDF5]">
        One patient, start to finish, on NexEagle. Demo data, not a real patient.
      </figcaption>
      <ol id="journey-steps" className="sr-only">
        {steps.map((s) => (
          <li key={s.name}>
            {s.name}: {s.line}
          </li>
        ))}
      </ol>
    </figure>
  );
}
