"use client"

import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Monitor,
  Server,
  Database,
  Wrench,
} from "lucide-react"

interface SkillItem {
  name: string
  level: number
}

const skillGroups: {
  category: string
  icon: typeof Monitor
  color: string
  items: SkillItem[]
}[] = [
  {
    category: "Frontend",
    icon: Monitor,
    color: "from-indigo-500 to-purple-600",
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
    items: [
      { name: "PostgreSQL", level: 88 },
      { name: "Prisma", level: 82 },
      { name: "TypeORM", level: 78 },
      { name: "Redis", level: 70 },
    ],
  },
  {
    category: "Tools",
    icon: Wrench,
    color: "from-orange-500 to-pink-600",
    items: [
      { name: "Git", level: 90 },
      { name: "Docker", level: 78 },
      { name: "CI/CD", level: 80 },
      { name: "AWS", level: 72 },
    ],
  },
]

export default function Skills() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)
  const [animatedLevels, setAnimatedLevels] = useState<Record<string, number>>({})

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

  useEffect(() => {
    if (!visible) return
    const allItems = skillGroups.flatMap(g => g.items)
    const timers: ReturnType<typeof setTimeout>[] = []

    allItems.forEach((item, i) => {
      const timer = setTimeout(() => {
        setAnimatedLevels(prev => ({ ...prev, [item.name]: item.level }))
      }, 200 + i * 100)
      timers.push(timer)
    })

    return () => timers.forEach(clearTimeout)
  }, [visible])

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="bg-muted/50 px-6 py-32"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 text-center">
          <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Skills
          </p>
          <h2 className="text-3xl font-bold sm:text-4xl">
            Technologies I{" "}
            <span className="gradient-text">work with</span>
          </h2>
        </div>

        <div className={cn(
          "grid gap-6 sm:grid-cols-2",
          visible && "animate-fade-up"
        )}>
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
                    <CardTitle className="text-base">{group.category}</CardTitle>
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
                        <div className="h-1.5 overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full gradient-bg transition-all duration-1000 ease-out"
                            style={{
                              width: `${animatedLevels[item.name] ?? 0}%`,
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
      </div>
    </section>
  )
}
