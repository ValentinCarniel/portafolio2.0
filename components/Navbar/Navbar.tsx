"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { HiEnvelope, HiCheck, HiGlobeAlt } from "react-icons/hi2"
import { useLanguage } from "@/context/LanguageContext"
import { profile } from "@/data/profile"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [copied, setCopied] = useState(false)
  const pathname = usePathname()
  const { lang, setLang, t } = useLanguage()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => {
        setCopied(false)
      }, 2200)
    } catch (err) {
      console.error("Failed to copy email:", err)
    }
  }

  const isProjectsActive = pathname.startsWith("/proyectos")

  const navItems = [
    { href: "/", label: t.nav.home, active: pathname === "/" },
    { href: "/proyectos", label: t.nav.projects, active: isProjectsActive },
    { href: "/#servicios", label: t.nav.services, active: false },
    { href: "/#habilidades", label: t.nav.stack, active: false },
    { href: "/#contacto", label: t.nav.contact, active: false },
  ]

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#09090b]/92 backdrop-blur-xl border-b border-white/10"
          : "bg-[#09090b]/75 backdrop-blur-md border-b border-white/[0.06]"
      }`}
    >
      <nav className="max-w-[1140px] mx-auto px-4 sm:px-6 h-[72px] flex items-center justify-between gap-4">
        {/* Clean Editorial Wordmark */}
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="group inline-flex items-baseline gap-2.5 tracking-tight"
        >
          <span className="text-[1.0625rem] sm:text-lg font-semibold text-zinc-100 group-hover:text-white transition-colors">
            {profile.name}
            <span className="text-red-500">.</span>
          </span>
          <span className="hidden lg:inline-block text-xs font-mono text-zinc-500 group-hover:text-zinc-400 transition-colors">
            / backend
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative px-3.5 py-2 rounded-lg text-sm font-medium transition-colors ${
                item.active
                  ? "text-white"
                  : "text-zinc-400 hover:text-zinc-100"
              }`}
            >
              {item.label}
              {item.active && (
                <span
                  aria-hidden="true"
                  className="absolute left-3.5 right-3.5 bottom-0.5 h-[2px] rounded-full bg-red-500"
                />
              )}
            </Link>
          ))}
        </div>

        {/* Desktop Right Controls */}
        <div className="hidden md:flex items-center gap-2.5">
          {/* Subtle ES / EN Toggle */}
          <div
            className="inline-flex items-center rounded-lg bg-white/[0.03] border border-white/[0.09] p-0.5 text-xs font-mono"
            role="group"
            aria-label="Language switcher"
          >
            <button
              type="button"
              onClick={() => setLang("es")}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                lang === "es"
                  ? "bg-white/[0.12] text-white font-semibold"
                  : "text-zinc-500 hover:text-zinc-200"
              }`}
            >
              ES
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                lang === "en"
                  ? "bg-white/[0.12] text-white font-semibold"
                  : "text-zinc-500 hover:text-zinc-200"
              }`}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopyEmail}
            className={`inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
              copied
                ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-300"
                : "bg-white/[0.03] border-white/[0.1] text-zinc-200 hover:bg-white/[0.08] hover:text-white"
            }`}
          >
            {copied ? (
              <>
                <HiCheck className="w-4 h-4 text-emerald-400" />
                <span>{t.nav.copied}</span>
              </>
            ) : (
              <>
                <HiEnvelope className="w-4 h-4 text-zinc-400" />
                <span>{t.nav.copyEmail}</span>
              </>
            )}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setLang(lang === "es" ? "en" : "es")}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-xs font-mono text-zinc-200"
            aria-label="Switch language"
          >
            <HiGlobeAlt className="w-3.5 h-3.5 text-zinc-400" />
            <span>{lang.toUpperCase()}</span>
          </button>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            className="p-2 rounded-lg text-zinc-200 hover:bg-white/10 border border-white/10 transition-colors"
            aria-label={t.nav.openMenu}
            aria-expanded={open}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {open ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {open && (
        <div className="md:hidden bg-[#0c0c10]/98 backdrop-blur-xl border-t border-white/10 px-4 py-4 space-y-1.5 shadow-2xl">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className={`block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                item.active
                  ? "bg-white/[0.08] text-white"
                  : "text-zinc-300 hover:bg-white/[0.05] hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={handleCopyEmail}
            className="w-full mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-white/[0.05] border border-white/10 text-zinc-100 hover:bg-white/[0.1] transition-colors"
          >
            {copied ? (
              <>
                <HiCheck className="w-4 h-4 text-emerald-400" />
                <span>{t.nav.copied}</span>
              </>
            ) : (
              <>
                <HiEnvelope className="w-4 h-4 text-zinc-400" />
                <span>
                  {t.nav.copyEmail}: {profile.email}
                </span>
              </>
            )}
          </button>
        </div>
      )}
    </header>
  )
}
