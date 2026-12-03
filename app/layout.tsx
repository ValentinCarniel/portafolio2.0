import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { LanguageProvider } from "@/context/LanguageContext"
import Navbar from "@/components/Navbar/Navbar"
import Footer from "@/components/Footer/Footer"
import "./globals.css"

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://valentincarniel.vercel.app"
  ),
  title: {
    default: "Valentín Carniel — Backend Developer | APIs, SQL & AI",
    template: "%s | Valentín Carniel",
  },
  description:
    "Backend Developer especializado en APIs REST escalables, bases de datos SQL e integraciones con IA (Python, FastAPI, Kotlin, TypeScript, React). Disponible para proyectos freelance en Upwork y trabajo remoto.",
  keywords: [
    "Valentín Carniel",
    "Backend Developer",
    "FastAPI",
    "Python",
    "Kotlin",
    "TypeScript",
    "React",
    "API REST",
    "SQL",
    "Freelance Developer",
    "Upwork",
  ],
  openGraph: {
    title: "Valentín Carniel — Backend Developer",
    description:
      "APIs REST escalables, bases de datos SQL e integraciones con IA listas para producción.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <LanguageProvider>
          <Navbar />
          <div className="min-h-[calc(100vh-76px)] flex flex-col">
            <div className="flex-1">{children}</div>
            <Footer />
          </div>
        </LanguageProvider>
      </body>
    </html>
  )
}
