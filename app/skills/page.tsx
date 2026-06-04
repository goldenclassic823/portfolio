"use client"

import Link from "next/link"
import { useEffect, useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Monitor, Server, Database, Wrench } from "lucide-react"
import { cn } from "@/lib/utils"

interface SkillItem {
  name: string
  level: number
}

const skillGroups: {
  category: string
  icon: typeof Monitor
  color: string
  description: string
  items: SkillItem[]
}[] = [
  {
    category: "Frontend",
    icon: Monitor,
    color: "from-indigo-500 to-purple-600",
    description: "Building responsive, accessible user interfaces with modern frameworks.",
    items: [
      { name: "React", level: 90 },
      { name: "Next.js", level: 88 },
      { name: "TypeScript", level: 92 },
      { name: "Tailwind CSS", level: 85 },
      { name: "HTML/CSS", level: 95 },
    ],
  },
  {
    category: "Backend",
    icon: Server,
    color: "from-emerald-500 to-teal-600",
    description: "Designing scalable APIs and server-side architectures.",
    items: [
      { name: "NestJS", level: 88 },
      { name: "Node.js", level: 85 },
      { name: "REST APIs", level: 90 },
      { name: "GraphQL", level: 75 },
      { name: "JWT", level: 85 },
    ],
  },
  {
    category: "Database",
    icon: Database,
    color: "from-sky-500 to-indigo-600",
    description: "Data modeling, query optimization, and caching strategies.",
    items: [
      { name: "PostgreSQL", level: 88 },
      { name: "Prisma", level: 82 },
      { name: "TypeORM", level: 78 },
      { name: "Redis", level: 70 },
    ],
  },
  {
    category: "DevOps & Tools",
    icon: Wrench,
    color: "from-orange-500 to-pink-600",
    description: "Automating workflows, containerization, and cloud deployments.",
    items: [
      { name: "Git", level: 90 },
      { name: "Docker", level: 78 },
      { name: "CI/CD", level: 80 },
      { name: "AWS", level: 72 },
    ],
  },
]

export default function SkillsPage() {
  const [animated, setAnimated] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const [animatedLevels, setAnimatedLevels] = useState<Record<string, number>>({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimated(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )
    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!animated) return
    const allItems = skillGroups.flatMap(g => g.items)
    const timers: ReturnType<typeof setTimeout>[] = []

    allItems.forEach((item, i) => {
      const timer = setTimeout(() => {
        setAnimatedLevels(prev => ({ ...prev, [item.name]: item.level }))
      }, 200 + i * 100)
      timers.push(timer)
    })

    return () => timers.forEach(clearTimeout)
  }, [animated])

  return (
    <div className="pt-16">
      <section ref={sectionRef} className="px-6 py-32">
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
              Skills
            </p>
            <h1 className="text-4xl font-bold sm:text-5xl">
              Technologies I{" "}
              <span className="gradient-text">work with</span>
            </h1>
            <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
              A comprehensive overview of the tools, frameworks, and technologies
              I use to build production-grade applications.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            {skillGroups.map((group) => {
              const Icon = group.icon
              return (
                <Card key={group.category} className="transition-all hover:shadow-md">
                  <CardHeader>
                    <div className="flex items-center gap-3">
                      <div className={cn(
                        "flex size-10 items-center justify-center rounded-lg bg-gradient-to-br text-white",
                        group.color
                      )}>
                        <Icon className="size-5" />
                      </div>
                      <div>
                        <CardTitle className="text-base">{group.category}</CardTitle>
                        <p className="text-xs text-muted-foreground">{group.description}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {group.items.map((item) => (
                        <div key={item.name}>
                          <div className="mb-1 flex items-center justify-between text-sm">
                            <span className="font-medium">{item.name}</span>
                            <span className="text-xs text-muted-foreground">
                              {animatedLevels[item.name] ?? 0}%
                            </span>
                          </div>
                          <div className="h-2 overflow-hidden rounded-full bg-muted">
                            <div
                              className="h-full rounded-full transition-all duration-1000 ease-out"
                              style={{
                                width: `${animatedLevels[item.name] ?? 0}%`,
                                background: group.color.includes("indigo")
                                  ? "linear-gradient(135deg, #6366f1, #a855f7)"
                                  : group.color.includes("emerald")
                                  ? "linear-gradient(135deg, #10b981, #14b8a6)"
                                  : group.color.includes("sky")
                                  ? "linear-gradient(135deg, #0ea5e9, #6366f1)"
                                  : "linear-gradient(135deg, #f97316, #ec4899)",
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>

          <div className="mt-14 text-center">
            <p className="mb-4 text-muted-foreground">
              Want to see these skills in action?
            </p>
            <Link href="/projects">
              <Button size="lg" className="gap-2">
                View My Projects
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

