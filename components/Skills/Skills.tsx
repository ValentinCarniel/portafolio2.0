"use client"

import {
  SiPython,
  SiFastapi,
  SiKotlin,
  SiSharp,
  SiJavascript,
  SiTypescript,
  SiPostgresql,
  SiSupabase,
  SiMysql,
  SiSqlite,
  SiOpenai,
  SiReact,
  SiNextdotjs,
  SiGit,
  SiGithub,
  SiPostman,
} from "react-icons/si"
import { MdStorage } from "react-icons/md"
import { BiLogoVisualStudio } from "react-icons/bi"
import { HiCodeBracket } from "react-icons/hi2"
import { useLanguage } from "@/context/LanguageContext"
import type { IconType } from "react-icons"

type TechItem = {
  name: string
  icon: IconType
  color: string
}

const stackGroups: { key: "backend" | "data" | "workflow"; items: TechItem[] }[] = [
  {
    key: "backend",
    items: [
      { name: "Python", icon: SiPython, color: "#4ade80" },
      { name: "FastAPI", icon: SiFastapi, color: "#10b981" },
      { name: "Kotlin", icon: SiKotlin, color: "#a855f7" },
      { name: "TypeScript", icon: SiTypescript, color: "#3b82f6" },
      { name: "JavaScript", icon: SiJavascript, color: "#facc15" },
      { name: "C#", icon: SiSharp, color: "#c084fc" },
    ],
  },
  {
    key: "data",
    items: [
      { name: "PostgreSQL", icon: SiPostgresql, color: "#60a5fa" },
      { name: "Supabase", icon: SiSupabase, color: "#3ecf8e" },
      { name: "MySQL", icon: SiMysql, color: "#60a5fa" },
      { name: "SQL Server", icon: MdStorage, color: "#22d3ee" },
      { name: "SQLite", icon: SiSqlite, color: "#38bdf8" },
      { name: "API REST", icon: HiCodeBracket, color: "#f87171" },
      { name: "OpenAI API", icon: SiOpenai, color: "#e4e4e7" },
    ],
  },
  {
    key: "workflow",
    items: [
      { name: "React", icon: SiReact, color: "#38bdf8" },
      { name: "Next.js", icon: SiNextdotjs, color: "#ffffff" },
      { name: "Git", icon: SiGit, color: "#f97316" },
      { name: "GitHub", icon: SiGithub, color: "#e4e4e7" },
      { name: "Postman", icon: SiPostman, color: "#fb923c" },
      { name: "VS Code", icon: BiLogoVisualStudio, color: "#60a5fa" },
    ],
  },
]

export default function Skills() {
  const { t } = useLanguage()

  return (
    <section
      id="habilidades"
      className="w-full max-w-[1140px] mx-auto pt-12 sm:pt-16 border-t border-white/[0.08]"
    >
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-mono uppercase tracking-wider text-red-400 mb-2">
          {t.skills.eyebrow}
        </p>
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white mb-2">
          {t.skills.title}
        </h2>
        <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
          {t.skills.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {stackGroups.map((group) => (
          <div
            key={group.key}
            className="rounded-xl border border-white/[0.08] bg-[#0e0e13] p-5 sm:p-6"
          >
            <h3 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-4 pb-3 border-b border-white/[0.07]">
              {t.skills.groups[group.key]}
            </h3>

            <div className="flex flex-wrap gap-2">
              {group.items.map(({ name, icon: Icon, color }) => (
                <div
                  key={name}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.07] text-xs sm:text-sm text-zinc-200"
                >
                  <Icon className="w-4 h-4 shrink-0" style={{ color }} />
                  <span>{name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
