"use client";

import { motion } from "framer-motion";
import { repoStats } from "@/lib/portfolio-data";

const stats = [
  {
    value: `${repoStats.publicRepos}`,
    label: "Public repos",
    detail: "GitHub projects across web, AI, Flutter, Python, and experiments.",
  },
  {
    value: `${repoStats.githubSince}`,
    label: "GitHub since",
    detail: "Public builder trail from early projects to recent product systems.",
  },
  {
    value: `${repoStats.featuredProjects}`,
    label: "Featured builds",
    detail: "RAG Chatbot, NFTree, and Quiz App Flutter highlighted here.",
  },
  {
    value: `${repoStats.leadershipRoles}`,
    label: "Leadership roles",
    detail: "T&P, Developers' Community KGEC, Binary, and Shutterbug.",
  },
];

export function Stats() {
  return (
    <section className="bg-bg px-6 py-16 md:px-10 md:py-24 lg:px-16" id="stats">
      <div className="mx-auto max-w-[1200px]">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.article
              className="rounded-[2rem] border border-stroke bg-surface/40 p-6 md:p-8"
              initial={{ opacity: 0, y: 24 }}
              key={stat.label}
              transition={{ duration: 0.7, delay: index * 0.08 }}
              viewport={{ once: true, margin: "-100px" }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <p className="font-display text-6xl italic text-text-primary">
                {stat.value}
              </p>
              <h3 className="mt-5 text-lg text-text-primary">{stat.label}</h3>
              <p className="mt-3 text-sm leading-7 text-muted">{stat.detail}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

