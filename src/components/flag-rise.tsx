"use client";

import { useEffect, useRef, useState } from "react";
import { SectionKicker } from "@/components/brand-mark";
import { WavingFlag } from "@/components/waving-flag";

const BEATS = [
  {
    kicker: "Born here",
    title: "Lackland Air Force Base.",
    body: "A lifelong Texan. San Antonio has been home for more than thirty years.",
  },
  {
    kicker: "The work",
    title: "Twenty-five years in court.",
    body: "Felonies and misdemeanors. Prosecutor, private counsel, public defender.",
  },
  {
    kicker: "The standard",
    title: "Swift. Fair. Lawful.",
    body: "Public safety first — and a Constitution that still means something.",
  },
  {
    kicker: "November 3",
    title: "Raise the standard.",
    body: "Bexar County Court at Law No. 12. Vote Dietzmann.",
  },
] as const;

function clamp(n: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, n));
}

export function FlagRise() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [reduce, setReduce] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduce(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (reduce) {
      setProgress(1);
      return;
    }
    let frame = 0;
    const update = () => {
      const el = trackRef.current;
      if (!el) return;
      const total = el.offsetHeight - window.innerHeight;
      if (total <= 0) {
        setProgress(1);
        return;
      }
      const next = clamp(-el.getBoundingClientRect().top / total);
      setProgress(next);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduce]);

  const beatIndex = Math.min(BEATS.length - 1, Math.floor(progress * 0.999 * BEATS.length));
  const beat = BEATS[beatIndex];
  const raise = reduce ? 1 : progress;
  const flagBottom = 6 + raise * 50;

  return (
    <section
      ref={trackRef}
      className="relative h-[320vh] bg-fg"
      aria-label="Texas flag rises as you scroll"
    >
      <div className="sticky top-0 flex h-dvh overflow-hidden">
        <img
          src="/photos/skyline.jpg"
          alt="San Antonio skyline at dusk"
          className="absolute inset-0 size-full object-cover object-[center_35%]"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-fg/88 via-fg/50 to-fg/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-fg/70 via-transparent to-fg/30" />

        <div className="relative z-10 mx-auto flex h-full w-full max-w-6xl flex-col justify-end gap-8 px-4 pb-10 pt-24 sm:px-6 lg:flex-row lg:items-end lg:justify-between lg:pb-16">
          <div className="max-w-xl text-bg">
            <SectionKicker light>{beat.kicker}</SectionKicker>
            <h2 className="display mt-5 text-4xl leading-tight sm:text-5xl lg:text-6xl">
              {beat.title}
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-bg/80 sm:text-lg">
              {beat.body}
            </p>
            <p className="mt-6 text-xs tabular-nums tracking-widest text-gold">
              {String(beatIndex + 1).padStart(2, "0")} / 04
            </p>
          </div>

          <div
            className="relative mx-auto h-[52dvh] w-[min(94vw,22rem)] shrink-0 sm:h-[62dvh] sm:w-[26rem] lg:mx-0 lg:h-[72dvh] lg:w-[30rem]"
            aria-hidden="true"
          >
            <div className="flag-pole absolute bottom-0 left-5 top-3 w-2.5 rounded-full sm:left-6" />
            <div className="flag-finial absolute left-[0.95rem] top-0 size-5 rounded-full sm:left-[1.15rem] sm:size-6" />
            <div
              className="flag-ring absolute left-[1.05rem] size-3.5 rounded-full sm:left-[1.3rem]"
              style={{ bottom: `calc(${flagBottom}% + 2.4rem)` }}
            />
            <div
              className="flag-cloth absolute left-8 right-1 origin-left sm:left-9"
              style={{
                bottom: `${flagBottom}%`,
                transform: "perspective(1100px) rotateY(-7deg)",
              }}
            >
              <WavingFlag waving={!reduce && raise > 0.04} />
            </div>
          </div>
        </div>
        <p className="absolute bottom-3 right-4 z-10 text-[10px] uppercase tracking-[0.22em] text-gold/80">
          San Antonio
        </p>
      </div>
    </section>
  );
}
