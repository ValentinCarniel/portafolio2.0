"use client"

import Link from "next/link"
import { HiArrowRight } from "react-icons/hi2"
import ProjectCard from "@/components/ProjectCard/ProjectCard"
import { useLanguage } from "@/context/LanguageContext"
import { getFeaturedProjects } from "@/data/projects"

export default function Projects() {
  const { t } = useLanguage()
  const featured = getFeaturedProjects()

  return (
    <section
      id="proyectos"
      className="w-full max-w-[1140px] mx-auto pt-12 sm:pt-16 border-t border-white/[0.08]"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div className="max-w-2xl">
          <p className="text-xs font-mono uppercase tracking-wider text-red-400 mb-2">
            {t.projects.eyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white mb-2">
            {t.projects.title}
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
            {t.projects.subtitle}
          </p>
        </div>

        <Link
          href="/proyectos"
          className="inline-flex items-center gap-1.5 self-start sm:self-auto text-sm font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap"
        >
          <span>{t.projects.viewAll}</span>
          <HiArrowRight className="w-4 h-4 text-red-400" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featured.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  )
}
