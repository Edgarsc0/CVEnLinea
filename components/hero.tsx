import type React from "react"
import { Github, Mail, Phone } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <div className="space-y-8">
      <div className="mb-8">
        <div className="w-48 h-48 rounded-full bg-muted/20 border-2 border-primary/20 flex items-center justify-center">
          <img src={'cvimage.png'} alt="Edgar Sánchez Catarino" className="w-full h-full rounded-full" /> 
        </div>
      </div>

      <div className="space-y-4">
        <h1 className="text-5xl font-bold tracking-tight text-foreground">Edgar Sánchez Catarino</h1>
        <h2 className="text-2xl font-semibold text-primary">Desarrollador Backend</h2>
        <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
          Estudiante de Ingeniería en Sistemas Computacionales en ESCOM-IPN
        </p>
      </div>

      <nav className="space-y-3">
        <NavLink href="#about">Acerca de mí</NavLink>
        <NavLink href="#experience">Experiencia</NavLink>
        <NavLink href="#education">Educación</NavLink>
        <NavLink href="#skills">Habilidades</NavLink>
        <NavLink href="#contact">Contacto</NavLink>
      </nav>

      <div className="flex items-center gap-6 pt-8">
        <Link
          href="https://github.com/Edgarsc0"
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground hover:text-primary transition-colors"
        >
          <Github className="h-6 w-6" />
          <span className="sr-only">GitHub</span>
        </Link>
        <Link
          href="mailto:sanchez.catarino.edgar2005@gmail.com"
          className="text-muted-foreground hover:text-primary transition-colors"
        >
          <Mail className="h-6 w-6" />
          <span className="sr-only">Email</span>
        </Link>
        <Link href="tel:5519691395" className="text-muted-foreground hover:text-primary transition-colors">
          <Phone className="h-6 w-6" />
          <span className="sr-only">Teléfono</span>
        </Link>
      </div>
    </div>
  )
}

function NavLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      className="group flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
    >
      <span className="h-px w-8 bg-muted-foreground group-hover:w-16 group-hover:bg-primary transition-all" />
      <span className="text-sm font-medium uppercase tracking-wider">{children}</span>
    </a>
  )
}
