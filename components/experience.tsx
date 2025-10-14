import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const experiences = [
  {
    title: "Desarrollador Web Backend",
    project: "Aplicación de Navegación Indoor",
    description:
      "Programador Backend para una aplicación de navegación indoor que busca proporcionar un mapa de los lugares interiores fáciles de leer.",
    tags: ["Backend", "Navegación Indoor", "APIs"],
  },
  {
    title: "Desarrollador Web Backend",
    project: "Sistema de Gestión de Citas Hospitalarias",
    description: "Aplicación para que los pacientes de un hospital puedan agendar citas fácilmente.",
    tags: ["Backend", "Sistema de Citas", "Base de Datos"],
  },
  {
    title: "Hackathon Talent Land Genius Arena",
    project: "Digitalización de Boleto de Autobús - Flecha Amarilla",
    location: "Guadalajara, Jalisco",
    description:
      "Desarrollo de una aplicación web para la digitalización de un boleto de autobús integrado con STRIPE y Google Wallet API.",
    tags: ["Stripe", "Google Wallet API", "Pagos Digitales"],
  },
  {
    title: "Hackathon Solana Etherfuse",
    project: "Sistema de Subastas con Blockchain",
    location: "CDMX, UPIITA IPN",
    description: "Participación para la creación de un sistema de subastas por medio de blockchain con SOLANA API.",
    tags: ["Blockchain", "Solana", "Web3"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="space-y-8 scroll-mt-24">
      <h2 className="text-sm font-bold uppercase tracking-wider text-foreground/60 sticky top-0 bg-background/80 backdrop-blur-sm py-4 z-10">
        Experiencia en Proyectos        
      </h2>
      <div className="space-y-6">
        {experiences.map((exp, index) => (
          <Card key={index} className="p-6 bg-card/50 border-border hover:bg-card/80 transition-colors group">
            <div className="space-y-3">
              <div>
                <h3 className="text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                  {exp.title}
                </h3>
                <p className="text-primary font-medium">{exp.project}</p>
                {exp.location && <p className="text-sm text-muted-foreground">{exp.location}</p>}
              </div>
              <p className="text-muted-foreground leading-relaxed">{exp.description}</p>
              <div className="flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
