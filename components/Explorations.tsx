"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { explorationCards } from "@/lib/portfolio-data";

gsap.registerPlugin(ScrollTrigger);

export function Explorations() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const cards = cardsRef.current;

    if (!section || !content || !cards) {
      return;
    }

    if (!window.matchMedia("(min-width: 768px)").matches) {
      return;
    }

    const context = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        pin: content,
        pinSpacing: false,
      });

      gsap.fromTo(
        cards.children,
        { y: 120 },
        {
          y: -160,
          ease: "none",
          stagger: 0.08,
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    }, section);

    return () => {
      context.revert();
    };
  }, []);

  return (
    <section
      className="relative overflow-hidden bg-bg py-20 md:min-h-[300vh] md:py-0"
      id="explorations"
      ref={sectionRef}
    >
      <div
        className="relative z-10 flex items-center justify-center px-6 pb-12 text-center md:h-screen md:pb-0"
        ref={contentRef}
      >
        <div className="max-w-2xl">
          <div className="mb-5 flex items-center justify-center gap-4">
            <span className="h-px w-8 bg-stroke" />
            <span className="text-xs uppercase tracking-[0.3em] text-muted">
              Explorations
            </span>
            <span className="h-px w-8 bg-stroke" />
          </div>
          <h2 className="text-4xl tracking-tight text-text-primary md:text-6xl">
            Visual <span className="font-display italic">playground</span>
          </h2>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-7 text-muted md:text-base">
            Interface-like studies inspired by code, systems, AI tooling,
            hackathon operations, and builder communities.
          </p>
          <a
            className="group relative mt-8 inline-flex rounded-full p-[2px]"
            href="https://www.binary.kgec.tech"
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="absolute inset-0 rounded-full opacity-0 animated-gradient-border transition-opacity group-hover:opacity-100" />
            <span className="relative rounded-full bg-surface px-5 py-3 text-sm text-text-primary">
              Binary Hackathon
            </span>
          </a>
        </div>
      </div>

      <div className="relative z-20 mx-auto flex max-w-sm justify-center px-6 pb-4 md:absolute md:inset-0 md:max-w-none md:py-24">
        <div
          className="grid w-full grid-cols-1 gap-6 md:max-w-[1400px] md:grid-cols-2 md:gap-40"
          ref={cardsRef}
        >
          {explorationCards.map((card, index) => (
            <div
              className={`min-h-[300px] w-full max-w-[330px] rounded-4xl border border-stroke bg-surface/80 p-4 shadow-2xl shadow-black/30 backdrop-blur sm:p-5 md:aspect-square ${
                index % 2 === 0
                  ? "justify-self-center md:justify-self-start md:rotate-[-4deg]"
                  : "justify-self-center md:mt-32 md:justify-self-end md:rotate-[4deg]"
              }`}
              key={card.title}
            >
              <div className="flex h-full min-h-[268px] flex-col justify-between overflow-hidden rounded-3xl border border-white/10 bg-bg p-5">
                <ExplorationVisual variant={card.variant} />
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-muted">
                    0{index + 1} / {card.eyebrow}
                  </p>
                  <h3 className="mt-2 text-xl text-text-primary">{card.title}</h3>
                  <p className="mt-2 text-xs leading-5 text-muted">{card.detail}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ExplorationVisual({
  variant,
}: {
  variant:
    | "code"
    | "pipeline"
    | "mobile"
    | "dashboard"
    | "community"
    | "web3";
}) {
  if (variant === "pipeline") {
    return (
      <div className="space-y-4">
        <div className="grid grid-cols-4 gap-2">
          {["PDF", "CHUNK", "VECTOR", "LLM"].map((step, index) => (
            <div
              className="rounded-2xl border border-stroke bg-surface p-2 text-center text-[10px] text-text-primary"
              key={step}
            >
              <span className="mx-auto mb-2 block size-5 rounded-full accent-gradient" />
              {index + 1}. {step}
            </div>
          ))}
        </div>
        <div className="rounded-2xl border border-stroke bg-surface/70 p-3">
          <div className="mb-2 h-2 w-24 rounded-full accent-gradient" />
          <div className="space-y-2">
            <div className="h-2 w-full rounded-full bg-stroke" />
            <div className="h-2 w-4/5 rounded-full bg-stroke" />
            <div className="h-2 w-2/3 rounded-full bg-stroke" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === "mobile") {
    return (
      <div className="mx-auto w-28 rounded-[1.75rem] border border-white/15 bg-surface p-2">
        <div className="rounded-[1.35rem] bg-bg p-3">
          <div className="mx-auto mb-3 h-1 w-8 rounded-full bg-stroke" />
          <div className="mb-3 aspect-square rounded-full border-8 border-stroke p-4">
            <div className="size-full rounded-full accent-gradient" />
          </div>
          <div className="space-y-2">
            <div className="h-3 rounded-full bg-text-primary/80" />
            <div className="h-3 rounded-full bg-stroke" />
            <div className="h-3 rounded-full bg-stroke" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === "dashboard") {
    return (
      <div className="grid grid-cols-5 gap-2">
        <div className="col-span-3 rounded-2xl border border-stroke bg-surface p-3">
          <div className="mb-5 flex items-end gap-2">
            {[40, 70, 52, 90, 64].map((height) => (
              <span
                className="w-full rounded-t-lg accent-gradient"
                key={height}
                style={{ height }}
              />
            ))}
          </div>
          <div className="h-2 w-24 rounded-full bg-stroke" />
        </div>
        <div className="col-span-2 space-y-2">
          <div className="h-16 rounded-2xl border border-stroke bg-surface" />
          <div className="h-16 rounded-2xl border border-stroke bg-surface" />
        </div>
      </div>
    );
  }

  if (variant === "web3") {
    return (
      <div className="relative h-36">
        <div className="absolute left-2 top-4 size-20 rounded-3xl border border-stroke bg-surface p-4">
          <div className="size-full rounded-2xl accent-gradient" />
        </div>
        <div className="absolute right-4 top-0 rounded-full border border-stroke bg-bg px-4 py-2 text-xs text-text-primary">
          wallet
        </div>
        <div className="absolute bottom-2 right-2 size-24 rounded-full border border-white/10 bg-surface/80 p-3">
          <div className="grid size-full grid-cols-2 gap-1">
            {Array.from({ length: 4 }).map((_, index) => (
              <span className="rounded-lg bg-stroke" key={index} />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (variant === "community") {
    return (
      <div className="relative h-36">
        {[
          ["left-2 top-3", "Binary"],
          ["right-2 top-8", "Dev"],
          ["left-16 bottom-2", "KGEC"],
        ].map(([position, label]) => (
          <div
            className={`absolute ${position} rounded-2xl border border-stroke bg-surface px-4 py-3 text-sm text-text-primary`}
            key={label}
          >
            {label}
          </div>
        ))}
        <div className="absolute left-1/2 top-1/2 size-14 -translate-x-1/2 -translate-y-1/2 rounded-full accent-gradient" />
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-stroke bg-surface p-3 font-mono text-[11px] leading-5 text-muted">
      <p className="text-text-primary">const builder = &#123;</p>
      <p className="pl-4">frontend: &quot;Next.js&quot;,</p>
      <p className="pl-4">motion: &quot;GSAP&quot;,</p>
      <p className="pl-4">finish: &quot;ship&quot;</p>
      <p className="text-text-primary">&#125;;</p>
      <div className="mt-3 h-2 w-24 rounded-full accent-gradient" />
    </div>
  );
}

