import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Experience } from "@/components/experience"
import { Education } from "@/components/education"
import { Skills } from "@/components/skills"
import { Contact } from "@/components/contact"
import { Title } from "@/components/title"

export default function Home() {
  return (
    <div className="min-h-screen">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-12">
          {/* Left Column - Fixed */}
          <aside className="lg:col-span-5 lg:sticky lg:top-0 lg:h-screen lg:flex lg:flex-col lg:justify-between lg:py-24">
            <Hero />
          </aside>

          {/* Right Column - Scrollable */}
          <main className="lg:col-span-7 py-12 lg:py-24 space-y-24">
            <Title />
            <About />
            <Experience />
            <Education />
            <Skills />
            <Contact />
          </main>
        </div>
      </div>
    </div>
  )
}
