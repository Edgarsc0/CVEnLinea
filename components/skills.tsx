import { Badge } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"

const skillCategories = [
  {
    category: "Lenguajes & Frameworks",
    skills: ["JavaScript", "React.js", "Next.js", "Express.js", "Java Servlets", "Java JSP"],
  },
  {
    category: "Bases de Datos",
    skills: ["MongoDB", "MySQL", "SQL Server", "PostgreSQL"],
  },
  {
    category: "Frontend",
    skills: ["Tailwind CSS", "shadcn/ui", "Radix UI"],
  },
  {
    category: "Habilidades Técnicas",
    skills: ["Desarrollo Backend", "Lógica de Programación", "APIs RESTful", "Integración de Pagos", "Blockchain"],
  },
  {
    category: "Idiomas",
    skills: ["Español (Nativo)", "Inglés (B2)"],
  },
  {
    category: "Habilidades Blandas",
    skills: ["Trabajo en Equipo", "Constancia", "Resolución de Problemas", "Excelente Presentación"],
  },
]

export function Skills() {
  return (
    <section id="skills" className="space-y-8 scroll-mt-24">
      <h2 className="text-sm font-bold uppercase tracking-wider text-foreground/60 sticky top-0 bg-background/80 backdrop-blur-sm py-4 z-10">
        Habilidades
      </h2>
      <div className="space-y-6">
        {skillCategories.map((category, index) => (
          <Card key={index} className="p-6 bg-card/50 border-border hover:bg-card/80 transition-colors">
            <h3 className="text-lg font-semibold text-foreground mb-4">{category.category}</h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <Badge
                  key={skill}
                  variant="secondary"
                  className="bg-primary/10 text-primary hover:bg-primary/20 border-primary/20"
                >
                  {skill}
                </Badge>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
