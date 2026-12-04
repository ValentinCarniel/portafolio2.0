"use client"

import Image from "next/image"
import Link from "next/link"
import { SiGithub } from "react-icons/si"
import {
  HiArrowRight,
  HiArrowTopRightOnSquare,
  HiLockClosed,
  HiPhoto,
} from "react-icons/hi2"
import { useLanguage } from "@/context/LanguageContext"
import type { Project } from "@/data/projects"

type ProjectCardProps = {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const { lang, t } = useLanguage()
  const categoryLabel = t.projects.categories[project.category]
  const visibleStack = project.stack.slice(0, 4)
  const extraCount = project.stack.length - visibleStack.length

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0b0b10]/90 transition-all duration-300 hover:border-red-500/40 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,0,0,0.55)]">
      {/* Visual Preview Thumbnail */}
      <Link
        href={`/proyectos/${project.slug}`}
        className="relative block aspect-[16/10] w-full overflow-hidden bg-[#0e0e14] border-b border-white/[0.07]"
      >
        <Image
          src={project.coverImage}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0b10] via-transparent to-transparent opacity-60" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
          <span className="px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-white/10 text-[11px] font-mono text-zinc-200">
            {categoryLabel}
          </span>
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-black/75 backdrop-blur-md border border-white/10 text-[11px] font-mono text-zinc-300">
            <HiPhoto className="w-3.5 h-3.5 text-red-400" />
            <span>{t.projects.screenshotsCount(project.screenshots.length)}</span>
          </span>
        </div>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <Link
              href={`/proyectos/${project.slug}`}
              className="text-lg sm:text-xl font-semibold text-white group-hover:text-red-400 transition-colors"
            >
              {project.title}
            </Link>
            <span className="text-xs font-mono text-zinc-500">{project.year}</span>
          </div>

          <p className="text-sm text-zinc-400 leading-relaxed mb-4">
            {project.shortDescription[lang]}
          </p>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-1.5 mb-5">
            {visibleStack.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-[11px] font-mono text-zinc-300"
              >
                {tech}
              </span>
            ))}
            {extraCount > 0 && (
              <span className="px-2 py-1 rounded-md bg-red-600/10 border border-red-500/20 text-[11px] font-mono text-red-300">
                +{extraCount}
              </span>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="flex items-center justify-between gap-2 pt-4 border-t border-white/[0.07]">
          <Link
            href={`/proyectos/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-red-400 hover:text-red-300 transition-colors"
          >
            <span>{t.projects.viewCaseStudy}</span>
            <HiArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </Link>

          <div className="flex items-center gap-1.5">
            {project.isPrivate && !project.demoLink && !project.repoLink && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-mono text-emerald-300">
                <HiLockClosed className="w-3 h-3" />
                <span>{t.projects.privateBadge}</span>
              </span>
            )}
            {project.repoLink && (
              <a
                href={project.repoLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub`}
                title={t.projects.repo}
                className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-white/[0.04] hover:bg-white/[0.1] border border-white/[0.08] text-zinc-300 hover:text-white transition-colors"
              >
                <SiGithub className="w-4 h-4" />
              </a>
            )}
            {project.demoLink && (
              <a
                href={project.demoLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} Live Demo`}
                title={t.projects.demo}
                className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-white/[0.04] hover:bg-red-600/20 border border-white/[0.08] hover:border-red-500/35 text-zinc-300 hover:text-red-300 transition-colors"
              >
                <HiArrowTopRightOnSquare className="w-4 h-4" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  )
}
