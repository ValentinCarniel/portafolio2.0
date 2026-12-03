"use client"

import Link from "next/link"
import { SiGithub, SiLinkedin } from "react-icons/si"
import { useLanguage } from "@/context/LanguageContext"
import { profile } from "@/data/profile"

export default function Footer() {
  const currentYear = new Date().getFullYear()
  const { t } = useLanguage()

  return (
    <footer className="w-full border-t border-white/[0.08] mt-16">
      <div className="max-w-[1140px] mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-3 text-center sm:text-left">
          <p>
            © {currentYear} <span className="text-zinc-300 font-medium">{t.footer.rights}</span>
          </p>
          <span className="hidden sm:inline text-zinc-700">·</span>
          <p className="text-xs font-mono text-zinc-500">{t.footer.builtWith}</p>
        </div>

        <div className="flex items-center gap-4">
          <Link href="/proyectos" className="hover:text-zinc-200 transition-colors">
            {t.nav.projects}
          </Link>
          <a
            href={profile.links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="text-zinc-400 hover:text-white transition-colors"
          >
            <SiGithub className="w-4 h-4" />
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-zinc-400 hover:text-blue-400 transition-colors"
          >
            <SiLinkedin className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  )
}
