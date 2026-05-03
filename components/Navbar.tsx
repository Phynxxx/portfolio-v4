"use client";

import { identity } from "@/lib/portfolio-data";
import { useEffect, useState } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Projects", href: "#projects" },
  { label: "Resume", href: identity.resume, external: true },
];

export function Navbar() {
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const sections = ["home", "projects", "contact"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);

        if (visible?.target.id === "projects") {
          setActive("Projects");
        } else if (visible?.target.id === "home") {
          setActive("Home");
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 },
    );

    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 flex justify-center px-4 pt-4 md:pt-6">
      <div
        className={`inline-flex items-center rounded-full border border-white/10 bg-surface/90 px-2 py-2 backdrop-blur-md transition-shadow ${
          scrolled ? "shadow-md shadow-black/10" : ""
        }`}
      >
        <a
          aria-label="Go to home"
          className="group relative flex size-9 items-center justify-center rounded-full p-[2px]"
          href="#home"
        >
          <span className="absolute inset-0 rounded-full accent-gradient transition-opacity group-hover:opacity-0" />
          <span className="absolute inset-0 rounded-full opacity-0 accent-gradient-reverse transition-opacity group-hover:opacity-100" />
          <span className="relative flex size-full items-center justify-center rounded-full bg-bg font-display text-[13px] italic text-text-primary transition-transform group-hover:scale-110">
            {identity.initials}
          </span>
        </a>

        <span className="mx-1 hidden h-5 w-px bg-stroke sm:block" />

        <div className="flex items-center">
          {navItems.map((item) => {
            const isActive = active === item.label;

            return (
              <a
                className={`rounded-full px-3 py-1.5 text-xs transition-colors sm:px-4 sm:py-2 sm:text-sm ${
                  isActive && !item.external
                    ? "bg-stroke/50 text-text-primary"
                    : "text-muted hover:bg-stroke/50 hover:text-text-primary"
                }`}
                href={item.href}
                key={item.label}
                rel={item.external ? "noopener noreferrer" : undefined}
                target={item.external ? "_blank" : undefined}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <span className="mx-1 hidden h-5 w-px bg-stroke sm:block" />

        <a
          className="group relative rounded-full p-[2px] text-xs sm:text-sm"
          href={`mailto:${identity.email}`}
        >
          <span className="absolute inset-0 rounded-full opacity-0 animated-gradient-border transition-opacity group-hover:opacity-100" />
          <span className="relative flex items-center gap-1 rounded-full bg-surface px-3 py-1.5 text-text-primary backdrop-blur-md sm:px-4 sm:py-2">
            Contact <span aria-hidden="true">-&gt;</span>
          </span>
        </a>
      </div>
    </nav>
  );
}

