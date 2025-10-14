import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail, Phone, Github } from "lucide-react"
import Link from "next/link"

export function Contact() {
  return (
    <section id="contact" className="space-y-8 scroll-mt-24 pb-24">
      <h2 className="text-sm font-bold uppercase tracking-wider text-foreground/60 sticky top-0 bg-background/80 backdrop-blur-sm py-4 z-10">
        Contacto
      </h2>
      <Card className="p-8 bg-card/50 border-border">
        <div className="space-y-6">
          <div className="space-y-2">
            <h3 className="text-2xl font-bold text-foreground">¿Trabajemos juntos?</h3>
            <p className="text-muted-foreground leading-relaxed">
              Estoy siempre abierto a nuevas oportunidades y colaboraciones. No dudes en contactarme.
            </p>
          </div>

          <div className="space-y-4">
            <Link
              href="mailto:sanchez.catarino.edgar2005@gmail.com"
              className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group"
            >
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Mail className="h-5 w-5 text-primary" />
              </div>
              <span className="font-mono text-sm">sanchez.catarino.edgar2005@gmail.com</span>
            </Link>

            <Link
              href="tel:5519691395"
              className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group"
            >
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Phone className="h-5 w-5 text-primary" />
              </div>
              <span className="font-mono text-sm">55 1969 1395</span>
            </Link>

            <Link
              href="https://github.com/Edgarsc0"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group"
            >
              <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                <Github className="h-5 w-5 text-primary" />
              </div>
              <span className="font-mono text-sm">github.com/Edgarsc0</span>
            </Link>
          </div>

          
        </div>
      </Card>

      <div className="text-center text-sm text-muted-foreground pt-8">
        <p>© 2025 Edgar Sánchez Catarino. Desarrollado con Next.js y Tailwind CSS.</p>
      </div>
    </section>
  )
}
