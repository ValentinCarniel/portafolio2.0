"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import {
  HiChevronLeft,
  HiChevronRight,
  HiMagnifyingGlassPlus,
  HiXMark,
} from "react-icons/hi2"
import { useLanguage } from "@/context/LanguageContext"
import type { ProjectScreenshot } from "@/data/projects"

type ProjectGalleryProps = {
  screenshots: ProjectScreenshot[]
  projectTitle: string
}

export default function ProjectGallery({
  screenshots,
  projectTitle,
}: ProjectGalleryProps) {
  const { lang, t } = useLanguage()
  const [activeIndex, setActiveIndex] = useState(0)
  const [isOpen, setIsOpen] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)

  const total = screenshots.length
  const current = screenshots[activeIndex] ?? screenshots[0]

  const openLightbox = (index: number) => {
    setActiveIndex(index)
    setIsOpen(true)
    const dialog = dialogRef.current
    if (dialog && !dialog.open) {
      dialog.showModal()
    }
  }

  const closeLightbox = () => {
    const dialog = dialogRef.current
    if (dialog && dialog.open) {
      dialog.close()
    }
    setIsOpen(false)
  }

  const showPrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }

  const showNext = () => {
    setActiveIndex((prev) => (prev + 1) % total)
  }

  useEffect(() => {
    if (!isOpen) return
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault()
        setActiveIndex((prev) => (prev - 1 + total) % total)
      } else if (e.key === "ArrowRight") {
        e.preventDefault()
        setActiveIndex((prev) => (prev + 1) % total)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [isOpen, total])

  if (!current) return null

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h2 className="text-xl sm:text-2xl font-semibold text-white">
            {t.caseStudy.galleryTitle}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400 mt-1">
            {t.caseStudy.galleryHint}
          </p>
        </div>
        <span className="text-xs font-mono text-zinc-500">
          {activeIndex + 1} / {total}
        </span>
      </div>

      {/* Main Preview Stage */}
      <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b10] shadow-[0_16px_50px_rgba(0,0,0,0.55)]">
        <button
          type="button"
          onClick={() => openLightbox(activeIndex)}
          className="relative block w-full aspect-[16/10] cursor-zoom-in text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
          aria-label={t.caseStudy.zoomLabel}
        >
          <Image
            src={current.src}
            alt={current.alt[lang]}
            fill
            priority
            sizes="(max-width: 1200px) 100vw, 1140px"
            className="object-contain bg-[#09090d] transition-transform duration-500 group-hover:scale-[1.015]"
          />

          <div className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/80 backdrop-blur-md border border-white/15 text-xs font-medium text-zinc-100 opacity-90 group-hover:opacity-100 group-hover:border-red-500/40 transition-all">
            <HiMagnifyingGlassPlus className="w-4 h-4 text-red-400" />
            <span>{t.caseStudy.zoomLabel}</span>
          </div>
        </button>

        {/* Caption Bar */}
        <div className="px-4 sm:px-6 py-3.5 border-t border-white/[0.08] bg-[#0e0e14]/90 flex items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
            {current.caption[lang]}
          </p>
          {total > 1 && (
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={showPrev}
                aria-label={t.caseStudy.prevImage}
                className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 text-zinc-200 transition-colors cursor-pointer"
              >
                <HiChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={showNext}
                aria-label={t.caseStudy.nextImage}
                className="p-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.12] border border-white/10 text-zinc-200 transition-colors cursor-pointer"
              >
                <HiChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Thumbnail Strip */}
      {total > 1 && (
        <div
          className={`grid grid-cols-2 gap-3 ${
            total >= 5 ? "sm:grid-cols-3 md:grid-cols-5" : "sm:grid-cols-4"
          }`}
        >
          {screenshots.map((shot, idx) => {
            const isSelected = idx === activeIndex
            return (
              <button
                key={`${shot.src}-${idx}`}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group/thumb relative aspect-[16/10] overflow-hidden rounded-xl border transition-all cursor-pointer ${
                  isSelected
                    ? "border-red-500 ring-2 ring-red-500/30"
                    : "border-white/10 opacity-70 hover:opacity-100 hover:border-white/25"
                }`}
              >
                <Image
                  src={shot.src}
                  alt={shot.alt[lang]}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover bg-[#0b0b10]"
                />
                <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/75 text-[10px] font-mono text-zinc-200">
                  0{idx + 1}
                </span>
              </button>
            )
          })}
        </div>
      )}

      {/* Native Accessible <dialog> Lightbox */}
      <dialog
        ref={dialogRef}
        onClose={() => setIsOpen(false)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            closeLightbox()
          }
        }}
        aria-label={`${projectTitle} screenshot viewer`}
        className="lightbox-dialog"
      >
        <div className="relative rounded-2xl border border-white/15 bg-[#0c0c12] shadow-2xl overflow-hidden">
          {/* Lightbox Header */}
          <div className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3 border-b border-white/10 bg-[#111118]">
            <div className="flex items-center gap-3 min-w-0">
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-red-600/20 text-red-300 border border-red-500/30">
                {activeIndex + 1} / {total}
              </span>
              <p className="text-sm font-medium text-zinc-200 truncate">
                {current.alt[lang]}
              </p>
            </div>
            <button
              type="button"
              onClick={closeLightbox}
              aria-label={t.caseStudy.closeLightbox}
              className="p-2 rounded-lg bg-white/[0.06] hover:bg-red-600/25 border border-white/10 text-zinc-200 hover:text-white transition-colors cursor-pointer"
            >
              <HiXMark className="w-5 h-5" />
            </button>
          </div>

          {/* Fullscreen Image Container */}
          <div className="relative w-full aspect-[16/10] max-h-[75vh] bg-[#07070a]">
            <Image
              src={current.src}
              alt={current.alt[lang]}
              fill
              sizes="95vw"
              className="object-contain"
            />

            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={showPrev}
                  aria-label={t.caseStudy.prevImage}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/75 hover:bg-red-600 border border-white/15 text-white transition-colors cursor-pointer"
                >
                  <HiChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label={t.caseStudy.nextImage}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/75 hover:bg-red-600 border border-white/15 text-white transition-colors cursor-pointer"
                >
                  <HiChevronRight className="w-5 h-5" />
                </button>
              </>
            )}
          </div>

          {/* Caption */}
          <div className="px-5 py-3.5 border-t border-white/10 bg-[#111118]">
            <p className="text-xs sm:text-sm text-zinc-300">{current.caption[lang]}</p>
          </div>
        </div>
      </dialog>
    </div>
  )
}
