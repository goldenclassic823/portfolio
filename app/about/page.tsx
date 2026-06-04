import Link from "next/link"
import SectionReveal from "@/components/section-reveal"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Code, Database, Server, Palette, CheckCircle, ArrowRight } from "lucide-react"
import { ArrowLeft } from "lucide-react"

const stats = [
  { label: "Years Experience", value: "3+" },
  { label: "Projects Built", value: "12+" },
  { label: "Technologies Used", value: "10+" },
  { label: "Happy Clients", value: "8+" },
]

const focusAreas = [
  {
    icon: Code,
    title: "Frontend",
    description: "React, Next.js, TypeScript, Tailwind CSS",
  },
  {
    icon: Server,
    title: "Backend",
    description: "NestJS, Node.js, REST APIs, GraphQL",
  },
  {
    icon: Database,
    title: "Database",
    description: "PostgreSQL, Prisma, TypeORM, Redis",
  },
  {
    icon: Palette,
    title: "Design",
    description: "UI/UX, Responsive Design, System Design",
  },
]

const highlights = [
  "Full-stack TypeScript specialist",
  "Clean architecture advocate",
  "Performance obsessed",
  "Open source contributor",
]

export const metadata = {
  title: "About | Grace",
  description: "Learn more about Grace — a Software Engineer specializing in NestJS, Next.js, and PostgreSQL.",
}

export default function AboutPage() {
  return (
    <div className="pt-16">
      <section className="px-6 py-32">
        <div className="mx-auto max-w-5xl">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to Home
          </Link>

          <div className="mb-14 text-center">
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
              About
            </p>
            <h1 className="text-4xl font-bold sm:text-5xl">
              Passionate about{" "}
              <span className="gradient-text">building great software</span>
            </h1>
          </div>

          <SectionReveal>
            <div className="mb-16 flex flex-col items-center gap-8 sm:flex-row sm:items-start">
              <Avatar className="size-32 shrink-0 ring-2 ring-primary/20 ring-offset-4 ring-offset-background">
                <AvatarFallback className="gradient-bg text-4xl font-bold text-white">
                  G
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="mb-2 text-2xl font-semibold">Hi, I&apos;m Grace</h2>
                <p className="leading-relaxed text-muted-foreground">
                  I&apos;m a software engineer with over 3 years of experience building
                  full-stack applications. My journey started with tinkering on small
                  projects and evolved into architecting production-grade systems
                  used by thousands. I specialize in the TypeScript ecosystem — from
                  NestJS backends to Next.js frontends — with PostgreSQL as my go-to
                  database. I believe in writing clean, maintainable code and
                  creating experiences that users love.
                </p>
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={100}>
            <div className="mb-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-border/50 bg-card p-6 text-center transition-all hover:border-primary/20 hover:shadow-md hover:-translate-y-0.5"
                >
                  <p className="gradient-text text-3xl font-bold">{stat.value}</p>
                  <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
                </div>
              ))}
            </div>
          </SectionReveal>

          <SectionReveal delay={200}>
            <div className="mb-16 grid gap-8 md:grid-cols-2">
              <div className="rounded-xl border border-border/50 bg-card p-8">
                <h3 className="mb-4 text-xl font-semibold">What I Do</h3>
                <p className="mb-4 leading-relaxed text-muted-foreground">
                  I build scalable web applications from concept to deployment.
                  I love turning complex problems into simple, elegant solutions
                  that deliver real value.
                </p>
                <div className="space-y-2">
                  {highlights.map((h) => (
                    <div key={h} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle className="size-4 shrink-0 text-primary" />
                      {h}
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {focusAreas.map((area) => {
                  const Icon = area.icon
                  return (
                    <div
                      key={area.title}
                      className="rounded-xl border border-border/50 bg-card p-5 transition-all hover:border-primary/20 hover:shadow-md"
                    >
                      <div className="mb-3 flex size-10 items-center justify-center rounded-lg gradient-bg text-white">
                        <Icon className="size-5" />
                      </div>
                      <h4 className="mb-0.5 text-sm font-semibold">{area.title}</h4>
                      <p className="text-xs text-muted-foreground">{area.description}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          </SectionReveal>

          <SectionReveal delay={300}>
            <div className="mb-16 rounded-xl border border-border/50 bg-card p-8 text-center">
              <h3 className="mb-2 text-xl font-semibold">
                Want to see my full career timeline?
              </h3>
              <p className="mb-4 text-sm text-muted-foreground">
                View my complete work history, achievements, and lessons learned along the way.
              </p>
              <Link href="/experience">
                <Button variant="outline" className="gap-2">
                  View Experience
                  <ArrowRight className="size-4" />
                </Button>
              </Link>
            </div>
          </SectionReveal>

          <div className="text-center">
            <Link href="/projects">
              <Button size="lg" className="gap-2">
                View My Projects
                <ArrowRight className="size-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

