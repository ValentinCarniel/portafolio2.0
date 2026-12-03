import Link from "next/link"
import { HiArrowLeft } from "react-icons/hi2"

export default function NotFound() {
  return (
    <main className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 py-24 flex flex-col items-center text-center">
      <p className="text-xs font-mono uppercase tracking-widest text-red-400 mb-3">
        HTTP 404
      </p>
      <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
        Página no encontrada
      </h1>
      <p className="text-zinc-400 max-w-md mb-8">
        El proyecto o la ruta que buscás no existe o fue movida. Podés volver al inicio o explorar todos los proyectos.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-semibold text-sm transition-colors"
        >
          <HiArrowLeft className="w-4 h-4" />
          <span>Volver al inicio</span>
        </Link>
        <Link
          href="/proyectos"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 text-zinc-200 font-medium text-sm transition-colors"
        >
          <span>Ver proyectos</span>
        </Link>
      </div>
    </main>
  )
}
