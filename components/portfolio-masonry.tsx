"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { SectionTitle } from "./section-title";
import { buttonVariants } from "./neon-button";
import { projectsData, type ProjectType } from "@/config/work";

const platformBadgeLabels: Record<ProjectType, string> = {
  ecommercePlatform: "E-Commerce Platform",
  webApplication: "Web Application",
  saasPlatform: "SaaS Platform",
};

const cardVariants = {
  hidden: { opacity: 0, y: 80, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: "spring", stiffness: 60, damping: 15 },
  },
} as const;

export const PortfolioMasonry = () => {
  return (
    <section id="portfolio" className="py-24 px-6 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto">
        <SectionTitle
          title="Client Projects"
          subtitle="Real-world software systems, web applications, and platforms designed and delivered for our clients."
        />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
          }}
          className="grid grid-cols-2 lg:grid-cols-3 gap-8 auto-rows-[340px]"
        >
          {projectsData.map((project, idx) => {
            const span =
              idx === 0 || idx === projectsData.length - 1
                ? "col-span-2 md:col-span-1 lg:col-span-2"
                : "col-span-2 md:col-span-1 lg:col-span-1";
            const detailsHref = `/our-projects/${project.slug}`;

            return (
              <motion.article
                key={project.slug}
                variants={cardVariants}
                whileHover={{ y: -8 }}
                className={span}
              >
                <div className="relative h-full w-full group bg-background rounded-3xl border border-foreground/10 hover:border-primary/40 hover:shadow-2xl transition-all duration-500 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title.en}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top group-hover:scale-105 transition-all duration-700 opacity-90 group-hover:opacity-100"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/50 to-black/15 p-6 md:p-7 flex flex-col justify-between opacity-95 group-hover:opacity-100 transition-opacity">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-semibold text-white bg-primary/85 backdrop-blur-md border border-white/20 px-2.5 py-1 rounded-full shadow-sm">
                          Client Project
                        </span>
                        <span className="text-[11px] font-medium text-white/95 bg-black/50 backdrop-blur-md border border-white/15 px-2.5 py-1 rounded-full">
                          {platformBadgeLabels[project.projectType]}
                        </span>
                      </div>
                      {project.liveUrl && (
                        <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-emerald-100 bg-emerald-950/80 backdrop-blur-md border border-emerald-400/35 px-2.5 py-1 rounded-full">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                          <span>Live Website</span>
                        </span>
                      )}
                    </div>

                    <div className="space-y-3.5">
                      <div className="space-y-1.5">
                        <span className="text-[11px] font-semibold text-white/75 uppercase tracking-wider block">
                          {project.category.en}
                        </span>
                        <Link href={detailsHref} className="block">
                          <h3 className="text-xl md:text-2xl font-bold text-white drop-shadow-md leading-tight">
                            {project.title.en}
                          </h3>
                        </Link>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {project.tags.en.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="px-2.5 py-0.5 rounded-full bg-white/10 border border-white/20 text-[11px] font-medium text-white/90 backdrop-blur-md"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <div className="flex flex-wrap items-center gap-2.5 pt-1">
                        {project.liveUrl ? (
                          <>
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={buttonVariants({
                                variant: "primary",
                                size: "sm",
                                className: "w-full sm:w-auto",
                              })}
                            >
                              <span>Visit Live Website</span>
                              <ExternalLink size={15} className="shrink-0" />
                            </a>
                            <Link
                              href={detailsHref}
                              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-semibold text-white/90 hover:text-white bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md transition-colors"
                            >
                              <span>View Project Details</span>
                              <ArrowUpRight size={14} className="shrink-0" />
                            </Link>
                          </>
                        ) : (
                          <Link
                            href={detailsHref}
                            className={buttonVariants({
                              variant: "primary",
                              size: "sm",
                              className: "w-full sm:w-auto",
                            })}
                          >
                            <span>View Project Details</span>
                            <ArrowUpRight size={16} className="shrink-0" />
                          </Link>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
