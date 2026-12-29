"use client";

// Home page hero (Dec 2026 design): five slides that take turns, one per kind of customer.
// Slide 1 plays the town banner video full width; the others show a real product screen
// (demo patients) in a tilted window with notes that pop up one after another.
// Every slide's words are in the HTML from the server, so search engines and screen readers
// get them all. Tabs choose a slide; a thin bar fills as the slide's time runs. A pause button
// stops the turning; people who ask for reduced motion start paused.

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Pause, Play, Check, Sparkles, Send, ListOrdered, BedDouble, IndianRupee, Pill, MessageCircle, Star } from "lucide-react";

export type HeroCard = { icon: keyof typeof ICONS; t: string; s: string; x: string; y: string; tone: "blue" | "green" | "amber" };
export type HeroSlide = {
  tab: string;
  eyebrow: string;
  pre: string;
  hl: string;
  post: string;
  sub: string;
  cta: { text: string; href: string };
  note: string;
  dur: number;
  video?: { src: string; poster: string };
  shot?: { src: string; alt: string; w: number; h: number; app: string; glow: string; cards: HeroCard[] };
};

const ICONS = { queue: ListOrdered, bed: BedDouble, rupee: IndianRupee, check: Check, pill: Pill, spark: Sparkles, send: Send, chat: MessageCircle, star: Star };
const TONE = {
  blue: "bg-[#EAF3FC] text-[#0B6FCC]",
  green: "bg-[#EAF5EE] text-[#1B6B3A]",
  amber: "bg-[#FDF3E4] text-[#B0410A]",
};
const ring = "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3CE0A0]";

function Heading({ s, first }: { s: HeroSlide; first: boolean }) {
  const cls = "font-display text-[2.2rem] font-semibold leading-[1.05] tracking-[-0.025em] !text-white sm:text-[2.9rem] lg:text-[3.1rem]";
  const body = (
    <>
      {s.pre}
      <span className="text-[#3CE0A0]">{s.hl}</span>
      {s.post}
    </>
  );
  return first ? <h1 id="hero-title" className={cls}>{body}</h1> : <p className={cls}>{body}</p>;
}

function SlideText({ s, i, on }: { s: HeroSlide; i: number; on: boolean }) {
  return (
    <div
      id={`hero-slide-${i}`}
      role="tabpanel"
      aria-label={s.tab}
      aria-hidden={!on}
      inert={!on ? true : undefined}
      className={`[grid-area:1/1] transition-[opacity,transform] duration-500 ease-out ${on ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
    >
      <p className="text-[0.95rem] font-semibold !text-[#C5DDF5]">{s.eyebrow}</p>
      <div className="mt-4">
        <Heading s={s} first={i === 0} />
      </div>
      <p className="mt-5 max-w-[34rem] text-[1.1rem] leading-relaxed !text-[#D9E4EE]">{s.sub}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/contact" data-track="hero_demo" className={`inline-flex h-14 items-center rounded-full bg-[#3CE0A0] px-7 font-semibold !text-[#0A1A2F] shadow-[0_12px_30px_-10px_rgba(60,224,160,0.6)] hover:bg-white ${ring}`}>
          Book a 30-minute demo
        </Link>
        <Link href={s.cta.href} data-track={`hero_slide_${i}`} className={`inline-flex h-14 items-center rounded-full border border-white/40 bg-white/10 px-6 font-medium !text-white backdrop-blur hover:bg-white/20 ${ring}`}>
          {s.cta.text}
        </Link>
      </div>
      <p className="mt-4 text-sm !text-[#B9C7D6]">{s.note}</p>
    </div>
  );
}

function Shot({ s, on, enter, priority }: { s: NonNullable<HeroSlide["shot"]>; on: boolean; enter: boolean; priority: boolean }) {
  const live = on && enter;
  return (
    <div
      className="absolute right-[3%] top-1/2 w-[50%] transition-transform duration-[1200ms] ease-[cubic-bezier(.2,.8,.2,1)]"
      style={{ transform: `translateY(-50%) perspective(1600px) rotateY(${live ? -10 : -18}deg) rotateX(4deg) scale(${live ? 1 : 0.96})` }}
    >
      <div className="overflow-hidden rounded-[18px] border border-white/20 bg-white shadow-[0_50px_90px_-40px_rgba(0,0,0,0.85)]">
        <div className="flex h-[30px] items-center gap-1.5 bg-[#0E1F3D] px-3">
          <i className="block h-[9px] w-[9px] rounded-full bg-[#2C3E5C]" />
          <i className="block h-[9px] w-[9px] rounded-full bg-[#2C3E5C]" />
          <i className="block h-[9px] w-[9px] rounded-full bg-[#2C3E5C]" />
          <span className="ml-2 text-xs font-semibold !text-[#C5DDF5]">{s.app}</span>
        </div>
        <Image src={s.src} alt={s.alt} width={s.w} height={s.h} priority={priority} sizes="(min-width:1024px) 52vw, 100vw" className="block h-auto w-full" />
      </div>
      {s.cards.map((c, k) => {
        const Icon = ICONS[c.icon];
        return (
          <div
            key={c.t}
            aria-hidden
            className="absolute flex w-[300px] items-center gap-3 rounded-[18px] bg-white/[0.97] px-4 py-3.5 shadow-[0_24px_40px_-20px_rgba(0,0,0,0.6)] transition-[opacity,transform] ease-[cubic-bezier(.2,.8,.2,1)]"
            style={{ left: c.x, top: c.y, opacity: live ? 1 : 0, transform: `translateY(${live ? 0 : 18}px)`, transitionDuration: "600ms", transitionDelay: `${500 + k * 450}ms` }}
          >
            <span className={`flex h-[34px] w-[34px] flex-none items-center justify-center rounded-full ${TONE[c.tone]}`}>
              <Icon className="h-4 w-4" />
            </span>
            <span>
              <span className="block text-[15px] font-bold text-[#0A1A2F]">{c.t}</span>
              <span className="mt-0.5 block text-[12.5px] text-[#55626E]">{c.s}</span>
            </span>
          </div>
        );
      })}
    </div>
  );
}

export function HeroSlides({ slides, stats, customers }: { slides: HeroSlide[]; stats: { value: string; label: string }[]; customers: string[] }) {
  const [hi, setHi] = useState(0);
  const [enter, setEnter] = useState(false);
  const [paused, setPaused] = useState(false);
  const [round, setRound] = useState(0); // restarts the progress bar when the same slide is chosen again
  const vids = useRef<(HTMLVideoElement | null)[]>([]);

  useEffect(() => {
    try {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
    } catch {
      /* older browsers */
    }
  }, []);

  const pick = useCallback((i: number) => {
    setHi(i);
    setEnter(false);
    setRound((r) => r + 1);
  }, []);

  // Let the new slide settle, then play its entrance.
  useEffect(() => {
    const t = setTimeout(() => setEnter(true), 40);
    return () => clearTimeout(t);
  }, [hi, round]);

  // Turn to the next slide when this one's time is up.
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => pick((hi + 1) % slides.length), slides[hi].dur);
    return () => clearTimeout(t);
  }, [hi, round, paused, pick, slides]);

  // Only the slide on screen plays its video.
  useEffect(() => {
    vids.current.forEach((v, i) => {
      if (!v) return;
      if (i === hi && !paused) v.play().catch(() => undefined);
      else v.pause();
    });
  }, [hi, paused]);

  const tabs = (
    <div role="tablist" aria-label="Choose what you run" className="flex flex-wrap gap-2">
      {slides.map((s, i) => {
        const on = i === hi;
        return (
          <button
            key={s.tab}
            type="button"
            role="tab"
            aria-selected={on}
            aria-controls={`hero-slide-${i}`}
            onClick={() => pick(i)}
            className={`relative h-[42px] overflow-hidden rounded-full border px-3.5 text-[13.5px] font-semibold backdrop-blur ${ring} ${on ? "border-white/45 bg-white/[0.16] !text-white" : "border-white/[0.18] bg-white/[0.05] !text-[#C5DDF5] hover:bg-white/10"}`}
          >
            <span
              key={`${i}-${round}`}
              aria-hidden
              className="absolute bottom-0 left-0 h-[3px] bg-[#3CE0A0]"
              style={{
                width: on && (enter || paused) ? "100%" : "0%",
                transition: on && enter && !paused ? `width ${s.dur}ms linear` : "none",
              }}
            />
            {s.tab}
          </button>
        );
      })}
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play the slides" : "Pause the slides"}
        className={`inline-flex h-[42px] min-w-[42px] items-center justify-center rounded-full border border-white/30 bg-white/[0.06] !text-white ${ring}`}
      >
        {paused ? <Play className="h-4 w-4" aria-hidden /> : <Pause className="h-4 w-4" aria-hidden />}
      </button>
    </div>
  );

  const numbers = (
    <div className="flex flex-col gap-3">
      {stats.length > 0 && (
        <dl className="flex flex-wrap gap-x-7 gap-y-2">
          {stats.map((st) => (
            <div key={st.label} className="flex items-baseline gap-2">
              <dd className="whitespace-nowrap font-display text-[1.35rem] font-semibold !text-white">{st.value}</dd>
              <dt className="order-last text-[0.9rem] !text-[#C5DDF5]">{st.label}</dt>
            </div>
          ))}
        </dl>
      )}
      {customers.length > 0 && (
        <p className="text-[0.85rem] !text-[#9FB4CA]">
          <span className="sr-only">Running every day at </span>
          {customers.join(" · ")}
        </p>
      )}
    </div>
  );

  return (
    <section aria-roledescription="carousel" aria-labelledby="hero-title" className="relative isolate -mt-20 overflow-hidden bg-[#0A1A2F] text-white">
      {/* Wide screens: media fills the banner behind the words */}
      <div aria-hidden className="absolute inset-0 -z-10 hidden lg:block">
        {slides.map((s, i) => {
          const on = i === hi;
          return (
            <div key={s.tab} className={`absolute inset-0 transition-opacity duration-700 ease-out ${on ? "opacity-100" : "opacity-0"}`}>
              {s.video && (
                <video
                  ref={(el) => {
                    vids.current[i] = el;
                  }}
                  className="absolute inset-y-0 right-0 h-full w-[64%] object-cover object-right [mask-image:linear-gradient(90deg,transparent_0%,#000_22%)]"
                  muted
                  loop
                  playsInline
                  preload={i === 0 ? "auto" : "none"}
                  poster={s.video.poster}
                >
                  <source src={s.video.src} type="video/mp4" />
                </video>
              )}
              {s.shot && (
                <>
                  <div
                    className="absolute inset-0"
                    style={{ background: `radial-gradient(50% 60% at 72% 45%, ${s.shot.glow}, transparent 70%), radial-gradient(30% 40% at 95% 95%, rgba(60,224,160,.18), transparent 70%), #0A1A2F` }}
                  />
                  <Shot s={s.shot} on={on} enter={enter} priority={false} />
                </>
              )}
            </div>
          );
        })}
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,26,47,0.88)_0%,rgba(10,26,47,0.55)_32%,rgba(10,26,47,0)_50%)]" />
      </div>

      <div className="mx-auto max-w-[1240px] px-5 pb-8 pt-28 sm:px-8 lg:flex lg:min-h-[860px] lg:flex-col lg:justify-between lg:pb-10 lg:pt-32">
        <div className="lg:max-w-[34rem]">
          <div className="grid">
            {slides.map((s, i) => (
              <SlideText key={s.tab} s={s} i={i} on={i === hi} />
            ))}
          </div>

          {/* Phones and tablets: the media sits under the words */}
          <div aria-hidden className="relative mt-8 aspect-[4/3] overflow-hidden rounded-[22px] border border-white/15 bg-[#0A1A2F] lg:hidden">
            {slides.map((s, i) => (
              <div key={s.tab} className={`absolute inset-0 transition-opacity duration-500 ${i === hi ? "opacity-100" : "opacity-0"}`}>
                {s.video && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={s.video.poster} alt="" className="block h-full w-full object-cover [object-position:78%_center]" loading="lazy" />
                )}
                {s.shot && <Image src={s.shot.src} alt="" width={s.shot.w} height={s.shot.h} sizes="100vw" className="block h-full w-full object-cover object-left-top" />}
              </div>
            ))}
          </div>

          <div className="mt-6">{tabs}</div>
        </div>
        <div className="mt-8 lg:mt-12 lg:max-w-[40rem]">{numbers}</div>
      </div>
    </section>
  );
}
