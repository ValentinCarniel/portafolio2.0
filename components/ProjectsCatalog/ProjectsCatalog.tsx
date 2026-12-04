"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { HiArrowLeft, HiXMark } from "react-icons/hi2"
import ProjectCard from "@/components/ProjectCard/ProjectCard"
import { useLanguage } from "@/context/LanguageContext"
import { projects, type ProjectCategory } from "@/data/projects"

type CategoryFilter = "all" | ProjectCategory

export default function ProjectsCatalog() {
  const { t } = useLanguage()
  const [category, setCategory] = useState<CategoryFilter>("all")
  const [selectedTech, setSelectedTech] = useState<string | null>(null)

  const allTechs = useMemo(() => {
    const set = new Set<string>()
    projects.forEach((p) => p.stack.forEach((tech) => set.add(tech)))
    return Array.from(set)
  }, [])

  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchesCategory = category === "all" || p.category === category
      const matchesTech = !selectedTech || p.stack.includes(selectedTech)
      return matchesCategory && matchesTech
    })
  }, [category, selectedTech])

  const categories: CategoryFilter[] = ["all", "backend", "fullstack", "mobile"]

  return (
    <main className="w-full max-w-[1140px] mx-auto px-4 sm:px-6 pt-8 sm:pt-12 pb-16 space-y-8 animate-fade-up">
      {/* Header */}
      <div className="space-y-4">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-400 hover:text-white transition-colors"
        >
          <HiArrowLeft className="w-4 h-4" />
          <span>{t.nav.home}</span>
        </Link>

        <div className="max-w-3xl">
          <p className="text-xs font-mono uppercase tracking-widest text-red-400 mb-2">
            {t.projects.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-white mb-3">
            {t.projects.archiveTitle}
          </h1>
          <p className="text-sm sm:text-lg text-zinc-400 leading-relaxed">
            {t.projects.archiveSubtitle}
          </p>
        </div>
      </div>

      {/* Filters Panel */}
      <div className="rounded-2xl border border-white/[0.08] bg-[#0e0e14]/90 p-5 sm:p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2" role="tablist">
            {categories.map((cat) => {
              const active = category === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all cursor-pointer ${
                    active
                      ? "bg-red-600 text-white shadow-[0_6px_18px_rgba(220,38,38,0.35)]"
                      : "bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] text-zinc-300"
                  }`}
                >
                  {t.projects.categories[cat]}
                </button>
              )
            })}
          </div>

          <span className="text-xs font-mono text-zinc-500">
            {t.projects.showingCount(filteredProjects.length, projects.length)}
          </span>
        </div>

        {/* Tech Tag Filter */}
        <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-white/[0.07]">
          <span className="text-xs font-mono text-zinc-500 mr-1">
            {t.projects.filterByTech}
          </span>
          {allTechs.map((tech) => {
            const active = selectedTech === tech
            return (
              <button
                key={tech}
                type="button"
                onClick={() => setSelectedTech(active ? null : tech)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-all cursor-pointer ${
                  active
                    ? "bg-red-600/20 border border-red-500/45 text-red-200"
                    : "bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.08] text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {tech}
              </button>
            )
          })}

          {(selectedTech || category !== "all") && (
            <button
              type="button"
              onClick={() => {
                setCategory("all")
                setSelectedTech(null)
              }}
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono text-red-400 hover:text-red-300 hover:bg-red-600/10 transition-colors cursor-pointer"
            >
              <HiXMark className="w-3.5 h-3.5" />
              <span>{t.projects.clearFilter}</span>
            </button>
          )}
        </div>
      </div>

      {/* Grid */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-white/[0.08] bg-[#0e0e14]/80 p-12 text-center">
          <p className="text-zinc-400 mb-4">{t.projects.emptyState}</p>
          <button
            type="button"
            onClick={() => {
              setCategory("all")
              setSelectedTech(null)
            }}
            className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-sm font-medium transition-colors cursor-pointer"
          >
            {t.projects.clearFilter}
          </button>
        </div>
      )}
    </main>
  )
}
