"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";
import { HlsVideo } from "@/components/HlsVideo";
import { identity } from "@/lib/portfolio-data";

const videoSource =
  "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

export function ContactFooter() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const marquee = marqueeRef.current;

    if (!marquee) {
      return;
    }

    const tween = gsap.to(marquee, {
      xPercent: -50,
      duration: 40,
      ease: "none",
      repeat: -1,
    });

    return () => {
      tween.kill();
    };
  }, []);

  return (
    <footer
      className="relative overflow-hidden bg-bg px-6 pb-8 pt-16 md:px-10 md:pb-12 md:pt-20 lg:px-16"
      id="contact"
    >
      <HlsVideo
        className="absolute left-1/2 top-1/2 min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 object-cover opacity-60"
        flipped
        src={videoSource}
      />
      <div className="absolute inset-0 bg-black/60" />

      <div className="relative z-10 mb-12 overflow-hidden whitespace-nowrap">
        <div
          className="inline-flex min-w-max gap-8 font-display text-6xl italic text-text-primary/10 md:text-8xl"
          ref={marqueeRef}
        >
          {Array.from({ length: 10 }).map((_, index) => (
            <span key={index}>BUILDING THE FUTURE - </span>
          ))}
        </div>
      </div>

      <div className="relative z-10 mx-auto flex max-w-[1200px] flex-col items-start gap-10">
        <div>
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-muted">
            Contact
          </p>
          <h2 className="max-w-4xl text-5xl leading-[0.95] tracking-tight text-text-primary md:text-7xl">
            Let&apos;s build something{" "}
            <span className="font-display italic">meaningful</span>.
          </h2>
        </div>

        <a
          className="group relative rounded-full p-[2px]"
          href={`mailto:${identity.email}`}
        >
          <span className="absolute inset-0 rounded-full opacity-0 animated-gradient-border transition-opacity group-hover:opacity-100" />
          <span className="relative rounded-full bg-text-primary px-7 py-3.5 text-sm font-medium text-bg">
            {identity.email}
          </span>
        </a>
      </div>

      <div className="relative z-10 mx-auto mt-16 flex max-w-[1200px] flex-col gap-6 border-t border-stroke pt-6 text-sm text-muted md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap gap-5">
          <a
            className="transition-colors hover:text-text-primary"
            href={identity.github}
            rel="noopener noreferrer"
            target="_blank"
          >
            GitHub
          </a>
          <a
            className="transition-colors hover:text-text-primary"
            href={identity.linkedin}
            rel="noopener noreferrer"
            target="_blank"
          >
            LinkedIn
          </a>
          <a
            className="transition-colors hover:text-text-primary"
            href={`mailto:${identity.email}`}
          >
            Email
          </a>
        </div>

        <div className="flex items-center gap-3">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
          </span>
          <span>Available for projects</span>
        </div>
      </div>
    </footer>
  );
}

