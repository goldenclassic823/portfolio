import { Badge } from "@/components/ui/badge"

const skills = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS"],
  },
  {
    category: "Backend",
    items: ["NestJS", "Node.js", "REST APIs", "GraphQL", "JWT"],
  },
  {
    category: "Database",
    items: ["PostgreSQL", "Prisma", "TypeORM", "Redis"],
  },
  {
    category: "Tools",
    items: ["Git", "Docker", "CI/CD", "AWS"],
  },
]

export default function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-3xl px-6 py-32">
      <h2 className="mb-12 text-center text-3xl font-bold">Skills</h2>
      <div className="grid gap-8 sm:grid-cols-2">
        {skills.map((group) => (
          <div key={group.category}>
            <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <Badge key={item} variant="outline">
                  {item}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
