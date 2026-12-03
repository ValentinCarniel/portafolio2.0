import type { Metadata } from "next"
import { notFound } from "next/navigation"
import ProjectDetail from "@/components/ProjectDetail/ProjectDetail"
import { getProjectBySlug, projects } from "@/data/projects"

type PageProps = {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    return {
      title: "Proyecto no encontrado",
    }
  }

  return {
    title: project.title,
    description: project.tagline.es,
    openGraph: {
      title: `${project.title} — Valentín Carniel`,
      description: project.tagline.en,
      images: [project.coverImage],
    },
  }
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params
  const project = getProjectBySlug(slug)

  if (!project) {
    notFound()
  }

  const otherProjects = projects.filter((p) => p.slug !== project.slug)

  return <ProjectDetail project={project} otherProjects={otherProjects} />
}
