"use client"

import { useState } from "react"
import { SiGithub, SiLinkedin, SiUpwork } from "react-icons/si"
import {
  HiEnvelope,
  HiCheck,
  HiClipboardDocument,
  HiArrowTopRightOnSquare,
} from "react-icons/hi2"
import { useLanguage } from "@/context/LanguageContext"
import { profile } from "@/data/profile"

export default function Contact() {
  const { t } = useLanguage()
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2200)
    } catch {
      // Ignore clipboard failures
    }
  }

  return (
    <section
      id="contacto"
      className="w-full max-w-[1140px] mx-auto pt-12 sm:pt-16 border-t border-white/[0.08]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-6">
          <p className="text-xs font-mono uppercase tracking-wider text-red-400 mb-2">
            {t.contact.eyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white mb-3">
            {t.contact.title}
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-5 max-w-lg">
            {t.contact.subtitle}
          </p>
          <p className="text-xs font-mono text-zinc-500 mb-6">
            {t.contact.responseBadge}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-medium text-sm transition-colors"
            >
              <HiEnvelope className="w-4 h-4" />
              <span>{t.contact.sendEmailCta}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border text-sm font-medium transition-colors cursor-pointer ${
                copied
                  ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-300"
                  : "bg-white/[0.04] hover:bg-white/[0.08] border-white/15 text-zinc-200"
              }`}
            >
              {copied ? (
                <>
                  <HiCheck className="w-4 h-4 text-emerald-400" />
                  <span>{t.contact.emailCopied}</span>
                </>
              ) : (
                <>
                  <HiClipboardDocument className="w-4 h-4 text-zinc-400" />
                  <span>{t.contact.copyEmailCta}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          <a
            href={`mailto:${profile.email}`}
            className="group flex items-center justify-between gap-4 py-4 hover:bg-white/[0.02] px-2 -mx-2 rounded-lg transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <HiEnvelope className="w-4 h-4 text-red-400 shrink-0" />
              <span className="text-xs font-mono text-zinc-500 w-16 shrink-0">
                Email
              </span>
              <span className="text-sm text-zinc-200 group-hover:text-white truncate">
                {profile.email}
              </span>
            </div>
            <HiArrowTopRightOnSquare className="w-4 h-4 text-zinc-500 group-hover:text-zinc-200 shrink-0" />
          </a>

          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 py-4 hover:bg-white/[0.02] px-2 -mx-2 rounded-lg transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <SiLinkedin className="w-4 h-4 text-zinc-400 group-hover:text-blue-400 shrink-0 transition-colors" />
              <span className="text-xs font-mono text-zinc-500 w-16 shrink-0">
                LinkedIn
              </span>
              <span className="text-sm text-zinc-200 group-hover:text-white truncate">
                /in/{profile.links.linkedinHandle}
              </span>
            </div>
            <HiArrowTopRightOnSquare className="w-4 h-4 text-zinc-500 group-hover:text-zinc-200 shrink-0" />
          </a>

          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-between gap-4 py-4 hover:bg-white/[0.02] px-2 -mx-2 rounded-lg transition-colors"
          >
            <div className="flex items-center gap-3 min-w-0">
              <SiGithub className="w-4 h-4 text-zinc-400 group-hover:text-white shrink-0 transition-colors" />
              <span className="text-xs font-mono text-zinc-500 w-16 shrink-0">
                GitHub
              </span>
              <span className="text-sm text-zinc-200 group-hover:text-white truncate">
                github.com/{profile.links.githubHandle}
              </span>
            </div>
            <HiArrowTopRightOnSquare className="w-4 h-4 text-zinc-500 group-hover:text-zinc-200 shrink-0" />
          </a>

          {profile.links.upwork && (
            <a
              href={profile.links.upwork}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-4 py-4 hover:bg-white/[0.02] px-2 -mx-2 rounded-lg transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <SiUpwork className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-xs font-mono text-zinc-500 w-16 shrink-0">
                  Upwork
                </span>
                <span className="text-sm text-emerald-300 group-hover:text-emerald-200 truncate">
                  {t.contact.upworkLabel}
                </span>
              </div>
              <HiArrowTopRightOnSquare className="w-4 h-4 text-emerald-400 shrink-0" />
            </a>
          )}
        </div>
      </div>
    </section>
  )
}
