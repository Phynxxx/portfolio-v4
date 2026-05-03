"use client";

import { motion } from "framer-motion";
import { skillGroups } from "@/lib/portfolio-data";

export function Skills() {
  return (
    <section className="bg-bg px-6 py-16 md:px-10 md:py-20 lg:px-16" id="skills">
      <div className="mx-auto max-w-[1200px]">
        <motion.div
          className="mb-10"
          initial={{ opacity: 0, y: 30 }}
          transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, margin: "-100px" }}
          whileInView={{ opacity: 1, y: 0 }}
        >
          <div className="mb-5 flex items-center gap-4">
            <span className="h-px w-8 bg-stroke" />
            <span className="text-xs uppercase tracking-[0.3em] text-muted">
              Skill map
            </span>
          </div>
          <h2 className="max-w-3xl text-4xl tracking-tight text-text-primary md:text-6xl">
            Engineering across{" "}
            <span className="font-display italic">product systems</span>
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-7 text-muted md:text-base">
            The stack leans into the work Syamantak is strongest in: frontend
            product interfaces, AI document systems, and Flutter app builds,
            with backend/data as supporting infrastructure.
          </p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-6 lg:grid-cols-12">
          {skillGroups.map((skill, index) => (
            <motion.article
              className={`rounded-[2rem] border p-5 ${
                skill.featured
                  ? "border-white/15 bg-surface/80 md:col-span-2 lg:col-span-4"
                  : "border-stroke bg-surface/40 md:col-span-3 lg:col-span-6"
              }`}
              initial={{ opacity: 0, y: 24 }}
              key={skill.label}
              transition={{ duration: 0.7, delay: index * 0.08 }}
              viewport={{ once: true, margin: "-100px" }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <div className="mb-5 flex items-center justify-between gap-4">
                <h3 className="text-lg text-text-primary">{skill.label}</h3>
                <span className="font-display text-2xl italic text-text-primary/70">
                  {skill.value}
                </span>
              </div>

              <div className="mb-5 h-2 overflow-hidden rounded-full bg-stroke">
                <motion.div
                  className="h-full rounded-full accent-gradient"
                  initial={{ width: 0 }}
                  transition={{ duration: 1, delay: index * 0.08 + 0.2 }}
                  viewport={{ once: true }}
                  whileInView={{ width: `${skill.value}%` }}
                />
              </div>

              <div className="mb-5 flex flex-wrap gap-2">
                {skill.tools.map((tool) => (
                  <span
                    className="rounded-full border border-stroke bg-bg px-3 py-1 text-[11px] text-muted"
                    key={tool}
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <p className="text-xs leading-6 text-muted">{skill.note}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

