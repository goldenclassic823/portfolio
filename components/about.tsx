"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { Code, Database, Server, Palette, CheckCircle } from "lucide-react"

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

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative px-6 py-32"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            About
          </p>
          <h2 className="text-3xl font-bold sm:text-4xl">
            Passionate about{" "}
            <span className="gradient-text">building great software</span>
          </h2>
        </div>

        <div className="mb-20 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={cn(
                "rounded-xl border border-border/50 bg-card p-6 text-center transition-all hover:border-primary/20 hover:shadow-md hover:-translate-y-0.5",
                visible && "animate-fade-up"
              )}
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <p className="gradient-text text-3xl font-bold">{stat.value}</p>
              <p className="mt-1 text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mb-20 grid gap-12 md:grid-cols-2 md:items-center">
          <div className={cn(visible && "animate-fade-up")}>
            <h3 className="mb-4 text-2xl font-semibold">
              Crafting digital experiences
            </h3>
            <p className="leading-relaxed text-muted-foreground">
              I&apos;m a software engineer passionate about crafting clean, scalable
              applications. I specialize in the TypeScript ecosystem — from
              {" "}<span className="font-medium text-foreground">NestJS</span> backends to
              {" "}<span className="font-medium text-foreground">Next.js</span> frontends — with
              {" "}<span className="font-medium text-foreground">PostgreSQL</span> as my go-to
              database. I love turning complex problems into simple, elegant solutions.
            </p>
            <div className="mt-6 space-y-2">
              {highlights.map((h) => (
                <div key={h} className="flex items-center gap-2 text-sm text-muted-foreground">
                  <CheckCircle className="size-4 shrink-0 text-primary" />
                  {h}
                </div>
              ))}
            </div>
          </div>

          <div className={cn(
            "grid gap-4 sm:grid-cols-2",
            visible && "animate-fade-up"
          )}>
            {focusAreas.map((area) => {
              const Icon = area.icon
              return (
                <div
                  key={area.title}
                  className="group rounded-xl border border-border/50 bg-card p-5 transition-all hover:border-primary/20 hover:shadow-md"
                >
                  <div className="mb-3 flex size-9 items-center justify-center rounded-lg gradient-bg text-white transition-transform group-hover:scale-110">
                    <Icon className="size-4.5" />
                  </div>
                  <h4 className="mb-0.5 text-sm font-semibold">{area.title}</h4>
                  <p className="text-xs text-muted-foreground">{area.description}</p>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
