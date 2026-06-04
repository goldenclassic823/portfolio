import Link from "next/link"
import Hero from "@/components/hero"
import Experience from "@/components/experience"
import Skills from "@/components/skills"
import SectionReveal from "@/components/section-reveal"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { projects } from "@/data/project"
import { cn } from "@/lib/utils"
import { ArrowRight, ArrowUpRight, CheckCircle } from "lucide-react"

const stats = [
  { label: "Years Experience", value: "3+" },
  { label: "Projects Built", value: "12+" },
  { label: "Technologies", value: "10+" },
  { label: "Happy Clients", value: "8+" },
]

const gradients = [
  "from-indigo-500 to-purple-600",
  "from-emerald-500 to-teal-600",
  "from-orange-500 to-pink-600",
]

export default function Home() {
  return (
    <>
      <Hero />

      <section className="border-y border-border/40 bg-muted/30 px-6 py-12">
        <div className="mx-auto max-w-5xl">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="gradient-text text-3xl font-bold md:text-4xl">{stat.value}</p>
                <p className="mt-1 text-xs text-muted-foreground md:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <SectionReveal>
        <section className="px-6 py-28">
          <div className="mx-auto max-w-5xl">
            <div className="mb-10 text-center">
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                About
              </p>
              <h2 className="text-3xl font-bold sm:text-4xl">
                Hi, I&apos;m{" "}
                <span className="gradient-text">Grace</span>
              </h2>
              <p className="mt-3 text-muted-foreground max-w-lg mx-auto">
                A software engineer specializing in full-stack TypeScript development.
                I build products that are clean, scalable, and loved by users.
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3">
              {[
                "Full-stack TypeScript specialist",
                "Clean architecture advocate",
                "Performance obsessed",
                "Open source contributor",
              ].map((h) => (
                <div key={h} className="flex items-center gap-2 rounded-full border border-border/50 bg-card px-4 py-2 text-sm text-muted-foreground">
                  <CheckCircle className="size-4 shrink-0 text-primary" />
                  {h}
                </div>
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link href="/about">
                <Button className="gap-2">
                  More about me
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </SectionReveal>

      <div className="bg-muted/30">
        <Experience />
      </div>

      <SectionReveal delay={100}>
        <section className="px-6 py-28">
          <div className="mx-auto max-w-5xl">
            <div className="mb-12 text-center">
              <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Projects
              </p>
              <h2 className="text-3xl font-bold sm:text-4xl">
                Featured{" "}
                <span className="gradient-text">work</span>
              </h2>
              <p className="mt-3 text-muted-foreground max-w-md mx-auto">
                A selection of full-stack applications I&apos;ve designed and built.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              {projects.slice(0, 3).map((project, index) => (
                <Link
                  key={project.id}
                  href={`/projects/${project.id}`}
                  className="group block"
                >
                  <div className="h-full rounded-xl border border-border/50 bg-card transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
                    <div className={cn(
                      "flex h-32 items-center justify-center rounded-t-xl bg-gradient-to-br",
                      gradients[index]
                    )}>
                      <h3 className="px-4 text-center text-lg font-bold text-white/90 drop-shadow-md">
                        {project.title}
                      </h3>
                    </div>
                    <div className="p-5">
                      <p className="mb-3 line-clamp-2 text-sm text-muted-foreground">
                        {project.description}
                      </p>
                      <div className="mb-4 flex flex-wrap gap-1">
                        {project.stack.slice(0, 3).map((tech) => (
                          <Badge key={tech} variant="outline" className="text-[10px]">
                            {tech}
                          </Badge>
                        ))}
                        {project.stack.length > 3 && (
                          <Badge variant="outline" className="text-[10px]">
                            +{project.stack.length - 3}
                          </Badge>
                        )}
                      </div>
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-primary transition-all group-hover:gap-1.5">
                        View Details
                        <ArrowUpRight className="size-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
            <div className="mt-10 text-center">
              <Link href="/projects">
                <Button variant="outline" size="lg" className="gap-2">
                  View all projects
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </SectionReveal>

      <div className="bg-muted/30">
        <Skills />
      </div>

      <SectionReveal delay={200}>
        <section className="px-6 py-28">
          <div className="mx-auto max-w-3xl text-center">
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Let&apos;s Connect
            </p>
            <h2 className="mb-4 text-3xl font-bold sm:text-4xl">
              Have a project in{" "}
              <span className="gradient-text">mind?</span>
            </h2>
            <p className="mb-8 text-muted-foreground max-w-md mx-auto">
              Whether you have a project idea, a question, or just want to say hi —
              I&apos;d love to hear from you.
            </p>
            <Link href="/contact">
              <Button size="lg" className="gap-2 shadow-lg shadow-primary/20">
                Get in Touch
                <ArrowRight className="size-4" />
              </Button>
            </Link>
          </div>
        </section>
      </SectionReveal>
    </>
  )
}
