"use client"

import { useLanguage } from "@/context/LanguageContext"

export default function Services() {
  const { t } = useLanguage()

  return (
    <section
      id="servicios"
      className="w-full max-w-[1140px] mx-auto pt-12 sm:pt-16 border-t border-white/[0.08]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        {/* Left editorial column */}
        <div className="lg:col-span-5">
          <p className="text-xs font-mono uppercase tracking-wider text-red-400 mb-2">
            {t.services.eyebrow}
          </p>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight text-white mb-4">
            {t.services.title}
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed mb-4">
            {t.services.intro}
          </p>
          <p className="text-xs sm:text-sm font-mono text-zinc-500">
            {t.services.note}
          </p>
        </div>

        {/* Right numbered list (replaces generic 3-card SaaS template) */}
        <div className="lg:col-span-7 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {t.services.items.map((item) => (
            <div key={item.id} className="py-6 first:pt-2 lg:first:pt-0">
              <div className="flex items-baseline gap-4 mb-2">
                <span className="text-xs font-mono text-red-400 shrink-0">
                  {item.num}
                </span>
                <h3 className="text-base sm:text-lg font-semibold text-white">
                  {item.title}
                </h3>
              </div>

              <div className="pl-8">
                <p className="text-sm text-zinc-400 leading-relaxed mb-3">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded bg-white/[0.04] border border-white/[0.07] text-[11px] font-mono text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
