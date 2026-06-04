import Link from "next/link"
import { projects } from "@/data/project"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight, ExternalLink } from "lucide-react"
import { GithubIcon } from "@/components/icons"
import { cn } from "@/lib/utils"

const techColors: Record<string, string> = {
  React: "bg-indigo-100 text-indigo-700 border-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-300 dark:border-indigo-800",
  "Next.js": "bg-indigo-100 text-indigo-700 border-indigo-200 dark:bg-indigo-900/30 dark:text-indigo-300 dark:border-indigo-800",
  TypeScript: "bg-blue-100 text-blue-700 border-blue-200 dark:bg-blue-900/30 dark:text-blue-300 dark:border-blue-800",
  "Tailwind CSS": "bg-cyan-100 text-cyan-700 border-cyan-200 dark:bg-cyan-900/30 dark:text-cyan-300 dark:border-cyan-800",
  NestJS: "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800",
  "Node.js": "bg-emerald-100 text-emerald-700 border-emerald-200 dark:bg-emerald-900/30 dark:text-emerald-300 dark:border-emerald-800",
  PostgreSQL: "bg-sky-100 text-sky-700 border-sky-200 dark:bg-sky-900/30 dark:text-sky-300 dark:border-sky-800",
  Prisma: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-900/30 dark:text-slate-300 dark:border-slate-800",
  TypeORM: "bg-slate-100 text-slate-700 border-slate-200 dark:bg-slate-900/30 dark:text-slate-300 dark:border-slate-800",
  Redis: "bg-red-100 text-red-700 border-red-200 dark:bg-red-900/30 dark:text-red-300 dark:border-red-800",
  JWT: "bg-amber-100 text-amber-700 border-amber-200 dark:bg-amber-900/30 dark:text-amber-300 dark:border-amber-800",
  Docker: "bg-sky-100 text-sky-700 border-sky-200 dark:bg-sky-900/30 dark:text-sky-300 dark:border-sky-800",
  "Chart.js": "bg-rose-100 text-rose-700 border-rose-200 dark:bg-rose-900/30 dark:text-rose-300 dark:border-rose-800",
}

const gradients = [
  "from-indigo-500 to-purple-600",
  "from-emerald-500 to-teal-600",
  "from-orange-500 to-pink-600",
  "from-sky-500 to-indigo-600",
]

export const metadata = {
  title: "Projects | Grace",
  description: "Full-stack projects built by Grace — from NestJS APIs to Next.js applications.",
}

export default function ProjectsPage() {
  return (
    <div className="pt-16">
      <section className="px-6 py-32">
        <div className="mx-auto max-w-5xl">
          <div className="mb-14 text-center">
            <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Projects
            </p>
            <h1 className="text-4xl font-bold sm:text-5xl">
              Things I&apos;ve{" "}
              <span className="gradient-text">built</span>
            </h1>
            <p className="mt-4 text-muted-foreground max-w-lg mx-auto">
              A collection of full-stack applications, APIs, and tools I&apos;ve
              designed and developed.
            </p>
          </div>

          <div className="space-y-24">
            {projects.map((project, index) => (
              <div
                key={project.id}
                className="grid gap-10 md:grid-cols-2 md:items-center"
              >
                <div className={cn(index % 2 === 1 && "md:order-2")}>
                  <Link
                    href={`/projects/${project.id}`}
                    className={cn(
                      "relative flex h-64 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br",
                      gradients[index % gradients.length]
                    )}
                  >
                    <div className="absolute inset-0 bg-black/10" />
                    <h3 className="relative text-3xl font-bold text-white/90 drop-shadow-md">
                      {project.title}
                    </h3>
                  </Link>
                </div>

                <div className={cn(index % 2 === 1 && "md:order-1")}>
                  <p className="mb-1 text-xs font-medium uppercase tracking-widest text-muted-foreground">
                    {project.year}
                  </p>
                  <h2 className="mb-3 text-2xl font-bold">{project.title}</h2>
                  <p className="mb-4 leading-relaxed text-muted-foreground">
                    {project.longDescription}
                  </p>

                  <div className="mb-5 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className={techColors[tech] ?? "bg-gray-100 text-gray-700 border-gray-200"}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-3">
                    <Link href={`/projects/${project.id}`}>
                      <Button variant="default" size="sm" className="gap-1.5">
                        View Details
                        <ArrowRight className="size-3.5" />
                      </Button>
                    </Link>
                    <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="sm" className="gap-1.5">
                        <GithubIcon className="size-3.5" />
                        Code
                      </Button>
                    </a>
                    <a href={project.links.live} target="_blank" rel="noopener noreferrer">
                      <Button variant="outline" size="sm" className="gap-1.5">
                        <ExternalLink className="size-3.5" />
                        Live
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

