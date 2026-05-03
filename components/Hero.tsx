"use client";

import gsap from "gsap";
import { useEffect, useState } from "react";
import { HlsVideo } from "@/components/HlsVideo";
import { identity } from "@/lib/portfolio-data";

const videoSource =
  "https://stream.mux.com/Aa02T7oM1wH5Mk5EEVDYhbZ1ChcdhRsS2m1NYyx4Ua1g.m3u8";

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const role = identity.roles[roleIndex];

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setRoleIndex((current) => (current + 1) % identity.roles.length);
    }, 2000);

    return () => {
      window.clearInterval(intervalId);
    };
  }, []);

  useEffect(() => {
    const context = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(
          ".name-reveal",
          { opacity: 0, y: 50 },
          { opacity: 1, y: 0, duration: 1.2, delay: 0.1 },
        )
        .fromTo(
          ".blur-in",
          { opacity: 0, filter: "blur(10px)", y: 20 },
          {
            opacity: 1,
            filter: "blur(0px)",
            y: 0,
            duration: 1,
            stagger: 0.1,
            delay: 0.1,
          },
          "-=0.8",
        );
    });

    return () => {
      context.revert();
    };
  }, []);

  return (
    <section
      className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 text-center"
      id="home"
    >
      <HlsVideo
        className="absolute left-1/2 top-1/2 min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 object-cover"
        src={videoSource}
      />
      <div className="absolute inset-0 bg-black/20" />
      <div className="absolute bottom-0 left-0 right-0 h-48 bg-linear-to-t from-bg to-transparent" />

      <div className="relative z-10 flex max-w-5xl flex-col items-center">
        <p className="blur-in mb-8 text-xs uppercase tracking-[0.3em] text-muted">
          Collection &apos;26
        </p>
        <h1 className="name-reveal mb-6 font-display text-6xl italic leading-[0.9] tracking-tight text-text-primary md:text-8xl lg:text-9xl">
          {identity.name}
        </h1>
        <p className="blur-in mb-6 text-base text-text-primary/85 md:text-xl">
          A{" "}
          <span
            className="inline-block animate-role-fade-in font-display italic text-text-primary"
            key={role}
          >
            {role}
          </span>{" "}
          based in {identity.location}.
        </p>
        <p className="blur-in mb-12 max-w-md text-sm leading-7 text-muted md:text-base">
          {identity.description}
        </p>

        <div className="blur-in inline-flex flex-col gap-4 sm:flex-row">
          <a
            className="group relative rounded-full p-[2px] transition-transform hover:scale-105"
            href="#projects"
          >
            <span className="absolute inset-0 rounded-full opacity-0 animated-gradient-border transition-opacity group-hover:opacity-100" />
            <span className="relative flex rounded-full bg-text-primary px-7 py-3.5 text-sm font-medium text-bg transition-colors group-hover:bg-bg group-hover:text-text-primary">
              View Projects
            </span>
          </a>
          <a
            className="group relative rounded-full p-[2px] transition-transform hover:scale-105"
            href={`mailto:${identity.email}`}
          >
            <span className="absolute inset-0 rounded-full opacity-0 animated-gradient-border transition-opacity group-hover:opacity-100" />
            <span className="relative flex rounded-full border-2 border-stroke bg-bg px-7 py-3.5 text-sm font-medium text-text-primary transition-colors group-hover:border-transparent">
              Get in touch
            </span>
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3">
        <span className="text-xs uppercase tracking-[0.2em] text-muted">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-stroke">
          <span className="absolute left-0 top-0 h-1/2 w-px animate-scroll-down accent-gradient" />
        </span>
      </div>
    </section>
  );
}

