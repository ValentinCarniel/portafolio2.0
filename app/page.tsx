import Hero from "@/components/Hero/Hero"
import Projects from "@/components/Projects/Projects"
import Services from "@/components/Services/Services"
import Skills from "@/components/Skills/Skills"
import Contact from "@/components/Contact/Contact"

export default function HomePage() {
  return (
    <main className="px-4 sm:px-6 pb-12 flex flex-col items-center gap-12 sm:gap-16">
      <Hero />
      <Projects />
      <Services />
      <Skills />
      <Contact />
    </main>
  )
}
