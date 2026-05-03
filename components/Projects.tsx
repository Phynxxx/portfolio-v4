"use client";

import { motion } from "framer-motion";
import { featuredProjects } from "@/lib/portfolio-data";

const spans = ["md:col-span-7", "md:col-span-5", "md:col-span-12"];

export function Projects() {
  return (
    <section className="bg-bg px-6 py-12 md:px-10 md:py-16 lg:px-16" id="projects">
      <div className="mx-auto max-w-[1200px]">
        <motion.div
          className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
          initial={{ opacity: 0, y: 30 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: "-100px" }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <div>
            <div className="mb-5 flex items-center gap-4">
              <span className="h-px w-8 bg-stroke" />
              <span className="text-xs uppercase tracking-[0.3em] text-muted">
                Selected Projects
              </span>
            </div>
            <h2 className="text-4xl tracking-tight text-text-primary md:text-6xl">
              Featured <span className="font-display italic">projects</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-muted md:text-base">
              A focused set of builds that show AI systems, web3 product work,
              and cross-platform app engineering.
            </p>
          </div>
          <a
            className="group relative hidden rounded-full p-[2px] md:inline-flex"
            href="https://github.com/Phynxxx"
            rel="noopener noreferrer"
            target="_blank"
          >
            <span className="absolute inset-0 rounded-full opacity-0 animated-gradient-border transition-opacity group-hover:opacity-100" />
            <span className="relative rounded-full bg-bg px-5 py-3 text-sm text-text-primary">
              View GitHub -&gt;
            </span>
          </a>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-12 md:gap-6">
          {featuredProjects.map((project, index) => (
            <motion.article
              className={`group relative overflow-hidden rounded-3xl border border-stroke bg-surface ${spans[index]}`}
              initial={{ opacity: 0, y: 40 }}
              key={project.repo}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              viewport={{ once: true, margin: "-100px" }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <div className="relative min-h-[auto] overflow-hidden p-5 sm:min-h-[420px] sm:p-6 md:p-8">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(137,170,204,0.2),transparent_28rem),linear-gradient(135deg,rgba(255,255,255,0.08),transparent_40%)] transition-transform duration-700 group-hover:scale-105" />
                <div className="halftone absolute inset-0 opacity-20 mix-blend-multiply" />

                <div className="relative flex min-h-[360px] flex-col justify-between gap-8 sm:min-h-[360px]">
                  <div className="max-w-xl">
                    <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <p className="break-words text-[11px] uppercase tracking-[0.18em] text-muted sm:text-xs sm:tracking-[0.3em]">
                        {project.repo}
                      </p>
                      <span className="w-fit shrink-0 rounded-full border border-white/10 bg-bg/60 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-muted backdrop-blur sm:text-xs sm:tracking-[0.2em]">
                        {project.accent}
                      </span>
                    </div>
                    <h3 className="font-display text-4xl italic leading-none text-text-primary sm:text-5xl">
                      {project.title}
                    </h3>
                    <p className="mt-5 max-w-lg text-sm leading-7 text-muted sm:text-base">
                      {project.summary}
                    </p>
                  </div>

                  <div>
                    <div className="mb-5 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <span
                          className="rounded-full border border-stroke bg-bg/80 px-3 py-1 text-xs text-text-primary/75"
                          key={tech}
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {project.metrics.map((metric) => (
                        <span className="text-xs text-muted" key={metric}>
                          / {metric}
                        </span>
                      ))}
                    </div>
                    <div className="mt-6 flex flex-wrap gap-3 sm:hidden">
                      <a
                        className="rounded-full bg-text-primary px-4 py-2 text-xs font-medium text-bg"
                        href={project.githubUrl}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        GitHub
                      </a>
                      {project.liveUrl ? (
                        <a
                          className="rounded-full border border-stroke bg-bg px-4 py-2 text-xs font-medium text-text-primary"
                          href={project.liveUrl}
                          rel="noopener noreferrer"
                          target="_blank"
                        >
                          Live
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>

                <div className="absolute inset-0 hidden items-center justify-center bg-bg/70 opacity-0 backdrop-blur-lg transition-opacity duration-300 group-hover:opacity-100 sm:flex">
                  <div className="flex flex-col gap-3 sm:flex-row">
                    <a
                      className="group/link relative rounded-full p-[2px]"
                      href={project.githubUrl}
                      rel="noopener noreferrer"
                      target="_blank"
                    >
                      <span className="absolute inset-0 rounded-full animated-gradient-border" />
                      <span className="relative rounded-full bg-text-primary px-5 py-3 text-sm text-bg">
                        View GitHub
                      </span>
                    </a>
                    {project.liveUrl ? (
                      <a
                        className="group/link relative rounded-full p-[2px]"
                        href={project.liveUrl}
                        rel="noopener noreferrer"
                        target="_blank"
                      >
                        <span className="absolute inset-0 rounded-full animated-gradient-border" />
                        <span className="relative rounded-full bg-bg px-5 py-3 text-sm text-text-primary">
                          Live project
                        </span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

