"use client";

import { motion } from "framer-motion";
import { achievements, experience, responsibilities, thoughts } from "@/lib/portfolio-data";

export function ThoughtsWork() {
  return (
    <section className="bg-bg px-6 py-16 md:px-10 md:py-24 lg:px-16" id="thoughts">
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
                Thoughts & Work
              </span>
            </div>
            <h2 className="text-4xl tracking-tight text-text-primary md:text-6xl">
              Recent <span className="font-display italic">signals</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-muted md:text-base">
              Notes from projects, internship experience, leadership, and
              achievements instead of placeholder journal posts.
            </p>
          </div>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
          <div className="space-y-4">
            {thoughts.map((item, index) => (
              <motion.article
                className="group flex flex-col gap-4 rounded-[40px] border border-stroke bg-surface/30 p-5 transition-colors hover:bg-surface sm:flex-row sm:items-center sm:justify-between sm:rounded-full"
                initial={{ opacity: 0, y: 24 }}
                key={item.title}
                transition={{ duration: 0.6, delay: index * 0.06 }}
                viewport={{ once: true, margin: "-100px" }}
                whileInView={{ opacity: 1, y: 0 }}
              >
                <div>
                  <p className="mb-2 text-xs uppercase tracking-[0.25em] text-muted">
                    {item.tag}
                  </p>
                  <h3 className="text-xl text-text-primary">{item.title}</h3>
                </div>
                <p className="max-w-xl text-sm leading-7 text-muted">
                  {item.detail}
                </p>
              </motion.article>
            ))}
          </div>

          <motion.aside
            className="rounded-[2rem] border border-stroke bg-surface/50 p-6 md:p-8"
            initial={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            viewport={{ once: true, margin: "-100px" }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <div className="mb-8">
              <p className="mb-3 text-xs uppercase tracking-[0.25em] text-muted">
                Experience
              </p>
              {experience.map((item) => (
                <a
                  className="block rounded-3xl border border-stroke bg-bg/70 p-5 transition-colors hover:border-white/20"
                  href={item.url}
                  key={item.organization}
                  rel="noopener noreferrer"
                  target="_blank"
                >
                  <h3 className="text-lg text-text-primary">{item.role}</h3>
                  <p className="mt-1 text-sm text-muted">{item.organization}</p>
                  <p className="mt-4 text-sm leading-7 text-muted">
                    {item.summary}
                  </p>
                </a>
              ))}
            </div>

            <div className="mb-8">
              <p className="mb-3 text-xs uppercase tracking-[0.25em] text-muted">
                Responsibility
              </p>
              <div className="space-y-3">
                {responsibilities.map((item) => (
                  <p
                    className="rounded-2xl border border-stroke bg-bg/60 px-4 py-3 text-sm leading-6 text-text-primary/80"
                    key={item}
                  >
                    {item}
                  </p>
                ))}
              </div>
            </div>

            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.25em] text-muted">
                Achievements
              </p>
              <div className="space-y-3">
                {achievements.map((item) => (
                  <p
                    className="rounded-2xl border border-stroke bg-bg/60 px-4 py-3 text-sm leading-6 text-text-primary/80"
                    key={item}
                  >
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}

