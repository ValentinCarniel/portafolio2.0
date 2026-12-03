import type { Metadata } from "next"
import ProjectsCatalog from "@/components/ProjectsCatalog/ProjectsCatalog"

export const metadata: Metadata = {
  title: "Proyectos",
  description:
    "Catálogo de proyectos backend, APIs REST, bases de datos e integraciones IA desarrollados por Valentín Carniel.",
}

export default function ProjectsPage() {
  return <ProjectsCatalog />
}
