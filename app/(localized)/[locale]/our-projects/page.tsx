import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { ParticleBackground } from "@/components/particle-background";
import { buttonVariants } from "@/components/neon-button";
import { JsonLd } from "@/components/json-ld";
import { projectsData } from "@/config/work";
import { getDictionary, hasLocale } from "@/lib/i18n";
import {
  breadcrumbJsonLd,
  localizedPath,
  pageMetadata,
  webPageJsonLd,
} from "@/lib/seo";

type PageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!hasLocale(locale)) return {};
  const dict = await getDictionary(locale);

  return pageMetadata({
    path: "/our-projects",
    locale,
    title: dict.meta.projectsTitle,
    description: dict.meta.projectsDescription,
  });
}

export default async function LocalizedProjectsPage({ params }: PageProps) {
  const { locale } = await params;
  if (!hasLocale(locale)) notFound();
  const dict = await getDictionary(locale);
  const isArabic = locale === "ar";
  const ForwardArrow = isArabic ? ArrowLeft : ArrowRight;

  return (
    <div className="relative min-h-screen bg-background text-foreground selection:bg-primary/30 overflow-hidden font-sans">
      <JsonLd
        data={[
          webPageJsonLd({
            name: dict.meta.projectsTitle,
            description: dict.meta.projectsDescription,
            path: localizedPath("/our-projects", locale),
            locale,
          }),
          breadcrumbJsonLd([
            { name: dict.meta.breadcrumbHome, path: localizedPath("/", locale) },
            {
              name: dict.meta.breadcrumbProjects,
              path: localizedPath("/our-projects", locale),
            },
          ]),
        ]}
      />
      <ParticleBackground />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-24">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 break-words hyphens-auto">
          {dict.projectsPage.heroTitle1}{" "}
          <span className="text-primary">{dict.projectsPage.heroTitle2}</span>
        </h1>
        <p className="text-lg md:text-xl text-foreground/60 max-w-2xl mb-16 leading-relaxed">
          {dict.projectsPage.heroSubtitle}
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectsData.map((project, index) => {
            const title =
              (project.title as Record<string, string>)[locale] ??
              project.title.en;
            const category =
              (project.category as Record<string, string>)[locale] ??
              project.category.en;
            const solution =
              (project.solution as Record<string, string>)[locale] ??
              project.solution.en;
            const features =
              (project.features as Record<string, string[]>)[locale] ??
              project.features.en;
            const projectHref = localizedPath(
              `/our-projects/${project.slug}`,
              locale
            );
            const platformBadge = dict.projectsPage.badges[project.projectType];

            return (
              <article
                key={project.slug}
                className="group rounded-3xl overflow-hidden border border-foreground/10 bg-background hover:border-primary/40 transition-all duration-500 flex flex-col shadow-sm hover:shadow-2xl hover:-translate-y-1.5"
              >
                <Link
                  href={projectHref}
                  className="aspect-video relative overflow-hidden bg-foreground/5 border-b border-foreground/10 block"
                >
                  <Image
                    src={project.image}
                    alt={title}
                    fill
                    loading={index < 2 ? "eager" : "lazy"}
                    fetchPriority={index === 0 ? "high" : undefined}
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div
                    className={`absolute top-4 ${isArabic ? "right-4" : "left-4"} z-10 flex flex-wrap items-center gap-2`}
                  >
                    <span className="px-3 py-1 text-[11px] font-semibold bg-background/90 backdrop-blur-md text-foreground rounded-full shadow-sm border border-foreground/10">
                      {platformBadge}
                    </span>
                  </div>
                  {project.liveUrl && (
                    <div
                      className={`absolute top-4 ${isArabic ? "left-4" : "right-4"} z-10`}
                    >
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-semibold bg-emerald-950/85 text-emerald-100 backdrop-blur-md rounded-full shadow-sm border border-emerald-400/30">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                        <span>{dict.projectsPage.badges.liveWebsite}</span>
                      </span>
                    </div>
                  )}
                </Link>

                <div className="p-6 md:p-7 flex flex-col flex-1 bg-gradient-to-b from-background to-foreground/[0.02] min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide bg-primary/10 text-primary rounded-full border border-primary/20">
                      {dict.projectsPage.badges.clientProject}
                    </span>
                    <span className="text-xs font-medium text-foreground/55">
                      {category}
                    </span>
                  </div>

                  <Link href={projectHref} className="block">
                    <h2 className="text-xl sm:text-2xl font-bold mb-3 text-foreground group-hover:text-primary transition-colors break-words hyphens-auto">
                      {title}
                    </h2>
                  </Link>
                  <p className="text-sm md:text-base text-foreground/70 mb-5 line-clamp-2 leading-relaxed">
                    {solution}
                  </p>

                  <ul className="space-y-2 mb-7 flex-1">
                    {features.slice(0, 3).map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-foreground/80"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto pt-5 border-t border-foreground/10 flex flex-wrap items-center justify-between gap-3">
                    {project.liveUrl ? (
                      <>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={buttonVariants({
                            variant: "primary",
                            size: "sm",
                            className: "flex-1 sm:flex-initial",
                          })}
                        >
                          <span>{dict.projectsPage.visitLiveWebsite}</span>
                          <ExternalLink
                            size={15}
                            className={isArabic ? "shrink-0 -scale-x-100" : "shrink-0"}
                          />
                        </a>
                        <Link
                          href={projectHref}
                          className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground/75 hover:text-primary transition-colors py-1.5"
                        >
                          <span>{dict.projectsPage.viewCaseStudy}</span>
                          <ForwardArrow size={15} className="shrink-0" />
                        </Link>
                      </>
                    ) : (
                      <Link
                        href={projectHref}
                        className={buttonVariants({
                          variant: "secondary",
                          size: "sm",
                          className: "w-full justify-between",
                        })}
                      >
                        <span>{dict.projectsPage.viewCaseStudy}</span>
                        <ForwardArrow size={16} className="shrink-0" />
                      </Link>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
