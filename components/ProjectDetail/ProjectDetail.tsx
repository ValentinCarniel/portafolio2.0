"use client"

import Link from "next/link"
import { SiGithub } from "react-icons/si"
import {
  HiArrowLeft,
  HiArrowRight,
  HiArrowTopRightOnSquare,
  HiCheck,
  HiLockClosed,
} from "react-icons/hi2"
import { useLanguage } from "@/context/LanguageContext"
import ProjectGallery from "@/components/ProjectGallery/ProjectGallery"
import ProjectCard from "@/components/ProjectCard/ProjectCard"
import type { Project } from "@/data/projects"

type ProjectDetailProps = {
  project: Project
  otherProjects: Project[]
}

export default function ProjectDetail({
  project,
  otherProjects,
}: ProjectDetailProps) {
  const { lang, t } = useLanguage()
  const categoryLabel = t.projects.categories[project.category]

  return (
    <main className="w-full max-w-[1140px] mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-16 space-y-12 animate-fade-up">
      {/* Breadcrumbs & Back Button */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <nav
          aria-label="Breadcrumb"
          className="flex items-center gap-2 text-xs sm:text-sm font-mono text-zinc-500"
        >
          <Link href="/" className="hover:text-zinc-200 transition-colors">
            {t.caseStudy.home}
          </Link>
          <span>/</span>
          <Link href="/proyectos" className="hover:text-zinc-200 transition-colors">
            {t.caseStudy.projects}
          </Link>
          <span>/</span>
          <span className="text-zinc-200">{project.title}</span>
        </nav>

        <Link
          href="/proyectos"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-400 hover:text-white transition-colors"
        >
          <HiArrowLeft className="w-4 h-4" />
          <span>{t.caseStudy.backToProjects}</span>
        </Link>
      </div>

      {/* Case Study Header */}
      <section className="space-y-6 pb-8 border-b border-white/[0.08]">
        <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-zinc-400">
          <span className="text-red-400">{categoryLabel}</span>
          <span>·</span>
          <span>{project.year}</span>
          <span>·</span>
          <span>{project.role[lang]}</span>
          {project.isPrivate && (
            <>
              <span>·</span>
              <span className="inline-flex items-center gap-1 text-emerald-400">
                <HiLockClosed className="w-3.5 h-3.5" />
                <span>{t.projects.privateBadge}</span>
              </span>
            </>
          )}
        </div>

        <div className="max-w-3xl">
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-4">
            {project.title}
          </h1>
          <p className="text-base sm:text-xl text-zinc-300 leading-relaxed">
            {project.tagline[lang]}
          </p>
        </div>

        {/* Private Production Security Notice */}
        {project.isPrivate && (
          <div className="flex items-start gap-3 rounded-xl border border-emerald-500/25 bg-emerald-500/[0.07] px-4 py-3.5 max-w-3xl">
            <HiLockClosed className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
            <p className="text-xs sm:text-sm text-emerald-200/90 leading-relaxed">
              {t.caseStudy.privateNotice}
            </p>
          </div>
        )}

        {/* Actions */}
        {(project.demoLink || project.repoLink) && (
          <div className="flex flex-wrap items-center gap-3">
            {project.demoLink && (
              <a
                href={project.demoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-medium text-sm sm:text-base transition-colors"
              >
                <span>{t.caseStudy.liveDemo}</span>
                <HiArrowTopRightOnSquare className="w-4 h-4" />
              </a>
            )}
            {project.repoLink && (
              <a
                href={project.repoLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 text-zinc-100 font-medium text-sm sm:text-base transition-colors"
              >
                <SiGithub className="w-4 h-4" />
                <span>{t.caseStudy.sourceCode}</span>
              </a>
            )}
          </div>
        )}

        {/* Key Facts */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4">
          {project.metrics.map((metric) => (
            <div
              key={metric.value}
              className="rounded-xl bg-[#0e0e13] border border-white/[0.08] px-4 py-3.5"
            >
              <p className="text-base sm:text-lg font-mono font-semibold text-white">
                {metric.value}
              </p>
              <p className="text-xs text-zinc-400 mt-0.5">{metric.label[lang]}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive Screenshots Gallery */}
      <section>
        <ProjectGallery
          screenshots={project.screenshots}
          projectTitle={project.title}
        />
      </section>

      {/* Context & Solution */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-white/[0.08]">
        <div>
          <h2 className="text-lg font-semibold text-white mb-2.5">
            {t.caseStudy.problemTitle}
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            {project.problem[lang]}
          </p>
        </div>

        <div>
          <h2 className="text-lg font-semibold text-white mb-2.5">
            {t.caseStudy.solutionTitle}
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            {project.solution[lang]}
          </p>
        </div>
      </section>

      {/* Engineering Decisions & Trade-offs (if present) */}
      {project.decisions && project.decisions.length > 0 && (
        <section className="pt-8 border-t border-white/[0.08]">
          <p className="text-xs font-mono uppercase tracking-wider text-red-400 mb-2">
            Engineering notes
          </p>
          <h2 className="text-xl sm:text-2xl font-semibold text-white mb-6">
            {t.caseStudy.decisionsTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {project.decisions.map((decision, i) => (
              <article
                key={decision.title.es}
                className="rounded-xl border border-white/[0.08] bg-[#0e0e13] p-5 sm:p-6"
              >
                <span className="text-xs font-mono text-zinc-500">0{i + 1}</span>
                <h3 className="text-base font-semibold text-white mt-1.5 mb-2.5">
                  {decision.title[lang]}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed">
                  {decision.detail[lang]}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Architecture + Implementation + Stack */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8 border-t border-white/[0.08]">
        <div className="lg:col-span-7 space-y-6">
          <div>
            <h2 className="text-lg font-semibold text-white mb-2.5">
              {t.caseStudy.architectureTitle}
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {project.architecture[lang]}
            </p>
          </div>

          <div className="pt-5 border-t border-white/[0.07]">
            <h3 className="text-base font-semibold text-white mb-4">
              {t.caseStudy.highlightsTitle}
            </h3>
            <ul className="space-y-2.5">
              {project.highlights[lang].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-zinc-300"
                >
                  <HiCheck className="w-4 h-4 text-red-400 mt-1 shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-xl border border-white/[0.08] bg-[#0e0e13] p-6">
            <h3 className="text-sm font-mono uppercase tracking-wider text-zinc-400 mb-4">
              {t.caseStudy.stackTitle}
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-xs font-mono text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-white/[0.08] bg-[#0e0e13] p-6">
            <h3 className="text-base font-semibold text-white mb-2">
              {t.caseStudy.ctaTitle}
            </h3>
            <p className="text-sm text-zinc-400 leading-relaxed mb-4">
              {t.caseStudy.ctaSubtitle}
            </p>
            <Link
              href="/#contacto"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 hover:bg-red-500 text-white text-sm font-medium transition-colors"
            >
              <span>{t.caseStudy.ctaButton}</span>
              <HiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* More Projects */}
      {otherProjects.length > 0 && (
        <section className="pt-8 border-t border-white/[0.08]">
          <div className="flex items-center justify-between gap-4 mb-6">
            <h2 className="text-xl font-semibold text-white">
              {t.caseStudy.moreProjectsTitle}
            </h2>
            <Link
              href="/proyectos"
              className="text-sm font-medium text-zinc-300 hover:text-white inline-flex items-center gap-1"
            >
              <span>{t.projects.viewAll}</span>
              <HiArrowRight className="w-4 h-4 text-red-400" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherProjects.map((other) => (
              <ProjectCard key={other.slug} project={other} />
            ))}
          </div>
        </section>
      )}
    </main>
  )
}
