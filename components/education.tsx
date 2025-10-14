import { Card } from "@/components/ui/card"
import { GraduationCap, Award } from "lucide-react"

const education = [
  {
    degree: "Ingeniería en Sistemas Computacionales",
    institution: "Escuela Superior de Cómputo - ESCOM",
    organization: "Instituto Politécnico Nacional - IPN",
    status: "Activo",
    icon: GraduationCap,
  },
  {
    degree: "Técnico en Programación",
    institution: 'Centro de Estudios Científicos y Tecnológicos No. 9 "Juan de Dios Bátiz"',
    organization: "Instituto Politécnico Nacional - IPN",
    status: "Carta Pasante",
    icon: GraduationCap,
  },
]

const awards = [
  {
    title: "Segundo Lugar - Premio a los Mejores Prototipos de Nivel Medio Superior",
    category: "Desarrollo de Software",
    organization: "Instituto Politécnico Nacional - IPN",
    icon: Award,
  },
  {
    title: "Certificado en Programación Backend",
    organization: "CIC - Centro de Investigación en Computación, IPN",
    icon: Award,
  },
]

export function Education() {
  return (
    <section id="education" className="space-y-8 scroll-mt-24">
      <h2 className="text-sm font-bold uppercase tracking-wider text-foreground/60 sticky top-0 bg-background/80 backdrop-blur-sm py-4 z-10">
        Educación
      </h2>
      <div className="space-y-6">
        {education.map((edu, index) => (
          <Card key={index} className="p-6 bg-card/50 border-border hover:bg-card/80 transition-colors group">
            <div className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <edu.icon className="h-6 w-6 text-primary" />
                </div>
              </div>
              <div className="space-y-2">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">{edu.degree}</h3>
                  <p className="text-primary font-medium">{edu.institution}</p>
                  <p className="text-sm text-muted-foreground">{edu.organization}</p>
                </div>
                <p className="text-sm font-medium text-accent">{edu.status}</p>
              </div>
            </div>
          </Card>
        ))}

        <div className="pt-6 space-y-4">
          <h3 className="text-lg font-semibold text-foreground">Reconocimientos</h3>
          {awards.map((award, index) => (
            <Card key={index} className="p-6 bg-card/50 border-border hover:bg-card/80 transition-colors group">
              <div className="flex gap-4">
                <div className="flex-shrink-0">
                  <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                    <award.icon className="h-6 w-6 text-accent" />
                  </div>
                </div>
                <div className="space-y-1">
                  <h4 className="font-semibold text-foreground">{award.title}</h4>
                  {award.category && <p className="text-sm text-primary">{award.category}</p>}
                  <p className="text-sm text-muted-foreground">{award.organization}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
