"use client"

import Image from "next/image"
import Link from "next/link"
import { SiGithub, SiLinkedin, SiUpwork } from "react-icons/si"
import {
  HiArrowRight,
  HiArrowTopRightOnSquare,
  HiDocumentText,
} from "react-icons/hi2"
import { useLanguage } from "@/context/LanguageContext"
import { profile } from "@/data/profile"
import { projects } from "@/data/projects"

export default function Hero() {
  const { lang, t } = useLanguage()
  const flagship = projects[0]

  return (
    <section
      id="about"
      className="w-full max-w-[1140px] mx-auto pt-8 sm:pt-14 pb-6 animate-fade-up"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Column: Direct Intro & Links */}
        <div className="lg:col-span-7 flex flex-col items-start">
          {/* Subtle Availability Line */}
          <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-mono text-zinc-300 mb-5">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>{t.hero.availability}</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-white leading-[1.06] mb-3">
            {profile.name}
          </h1>

          <p className="text-base sm:text-lg font-medium text-red-400 mb-5">
            {t.hero.roleLine}
          </p>

          <p className="text-zinc-300 text-base sm:text-[1.0625rem] leading-relaxed max-w-xl mb-8">
            {t.hero.bio}
          </p>

          {/* Primary Actions */}
          <div className="flex flex-wrap items-center gap-3 mb-8">
            <Link
              href="/proyectos"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-medium text-sm sm:text-base transition-colors"
            >
              <span>{t.hero.ctaPrimary}</span>
              <HiArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/#contacto"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/15 text-zinc-100 font-medium text-sm sm:text-base transition-colors"
            >
              <span>{t.hero.ctaSecondary}</span>
            </Link>

            {profile.links.cvUrl && (
              <a
                href={profile.links.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-white/10 hover:border-white/20 text-zinc-300 hover:text-white text-sm font-medium transition-colors"
              >
                <HiDocumentText className="w-4 h-4 text-red-400" />
                <span>{t.hero.ctaCv}</span>
              </a>
            )}

            {profile.links.upwork && (
              <a
                href={profile.links.upwork}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 hover:bg-emerald-500/15 text-emerald-300 text-sm font-medium transition-colors"
              >
                <SiUpwork className="w-4 h-4" />
                <span>{t.hero.ctaUpwork}</span>
              </a>
            )}
          </div>

          {/* Direct Social Links */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-zinc-400 pt-6 border-t border-white/[0.08] w-full">
            <a
              href={profile.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <SiGithub className="w-4 h-4" />
              <span>github.com/{profile.links.githubHandle}</span>
            </a>
            <a
              href={profile.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 hover:text-white transition-colors"
            >
              <SiLinkedin className="w-4 h-4 text-zinc-400" />
              <span>LinkedIn</span>
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="font-mono text-xs sm:text-sm text-zinc-400 hover:text-zinc-200 transition-colors"
            >
              {profile.email}
            </a>
          </div>
        </div>

        {/* Right Column: Authentic Profile Card + Latest Production Project */}
        <div className="lg:col-span-5 space-y-4">
          {/* Profile Facts Card */}
          <div className="rounded-xl border border-white/[0.09] bg-[#0e0e13] p-5">
            <div className="flex items-center gap-4 mb-5">
              <Image
                src={profile.avatar}
                alt={profile.name}
                width={68}
                height={68}
                priority
                className="h-[68px] w-[68px] rounded-full object-cover border border-white/15 bg-zinc-900 shrink-0"
              />
              <div className="min-w-0">
                <p className="text-base font-semibold text-white truncate">
                  {profile.name}
                </p>
                <p className="text-sm text-zinc-400">Backend Developer</p>
              </div>
            </div>

            <dl className="space-y-2.5 text-sm border-t border-white/[0.07] pt-4">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-zinc-500">{t.hero.profileLabels.location}</dt>
                <dd className="text-zinc-200 font-mono text-xs sm:text-sm">
                  {profile.location}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-zinc-500">{t.hero.profileLabels.focus}</dt>
                <dd className="text-zinc-200 text-right">
                  {t.hero.profileLabels.focusValue}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-zinc-500">{t.hero.profileLabels.languages}</dt>
                <dd className="text-zinc-200 text-right">
                  {t.hero.profileLabels.languagesValue}
                </dd>
              </div>
            </dl>
          </div>

          {/* Real Production Proof Card (AplicoCV) */}
          {flagship && (
            <div className="rounded-xl border border-white/[0.09] bg-[#0e0e13] overflow-hidden hover:border-red-500/35 transition-colors">
              <div className="px-4 py-2.5 border-b border-white/[0.07] flex items-center justify-between gap-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400">
                  {t.hero.latestLabel}
                </span>
                {flagship.demoLink && (
                  <a
                    href={flagship.demoLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-mono text-red-400 hover:text-red-300"
                  >
                    <span>aplicocv.vercel.app</span>
                    <HiArrowTopRightOnSquare className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>

              <Link
                href={`/proyectos/${flagship.slug}`}
                className="group block p-4"
              >
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-lg border border-white/[0.07] bg-black mb-3">
                  <Image
                    src={flagship.coverImage}
                    alt={flagship.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 440px"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-white group-hover:text-red-400 transition-colors">
                      {flagship.title}
                    </p>
                    <p className="text-xs text-zinc-400 line-clamp-1 mt-0.5">
                      {flagship.tagline[lang]}
                    </p>
                  </div>
                  <span className="text-xs font-medium text-zinc-300 group-hover:text-white inline-flex items-center gap-1 shrink-0">
                    <span>{t.hero.latestAction}</span>
                    <HiArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
