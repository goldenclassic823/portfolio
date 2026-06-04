import Link from "next/link"
import { notFound } from "next/navigation"
import { projects } from "@/data/project"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { GithubIcon } from "@/components/icons"
import {
  ArrowLeft,
  ExternalLink,
  CheckCircle2,
  Lightbulb,
  Calendar,
  Monitor,
  Smartphone,
  LayoutDashboard,
  Layers,
} from "lucide-react"
import { cn } from "@/lib/utils"

const gradients = [
  "from-indigo-500 to-purple-600",
  "from-emerald-500 to-teal-600",
  "from-orange-500 to-pink-600",
  "from-sky-500 to-indigo-600",
]

const screenshotGradients = [
  "from-indigo-400/20 to-purple-400/20",
  "from-emerald-400/20 to-teal-400/20",
  "from-orange-400/20 to-pink-400/20",
]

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

const screenshotViews = [
  { icon: Monitor, label: "Desktop View", cols: "md:col-span-2" },
  { icon: Smartphone, label: "Mobile View", cols: "" },
  { icon: LayoutDashboard, label: "Dashboard", cols: "" },
]

interface Props {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return projects.map((project) => ({ id: project.id }))
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params
  const project = projects.find((p) => p.id === id)
  if (!project) return { title: "Project Not Found" }
  return {
    title: `${project.title} | Grace`,
    description: project.description,
  }
}

export default async function ProjectDetail({ params }: Props) {
  const { id } = await params
  const project = projects.find((p) => p.id === id)
  if (!project) notFound()

  const gradientIndex = projects.findIndex((p) => p.id === id) % gradients.length

  return (
    <div className="pt-16">
      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/projects"
            className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to Projects
          </Link>

          <div
            className={cn(
              "relative mb-10 flex h-56 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br sm:h-72",
              gradients[gradientIndex]
            )}
          >
            <div className="absolute inset-0 bg-black/10" />
            <h1 className="relative text-4xl font-bold text-white/90 drop-shadow-md sm:text-5xl">
              {project.title}
            </h1>
          </div>

          <div className="mb-8 flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Calendar className="size-4" />
              {project.year}
            </span>
            <div className="flex flex-wrap gap-1.5">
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
          </div>

          <p className="mb-12 text-lg leading-relaxed text-muted-foreground">
            {project.longDescription}
          </p>

          <div className="mb-14">
            <h2 className="mb-6 flex items-center gap-2 text-xl font-bold">
              <Monitor className="size-5 text-primary" />
              Screenshots
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              {screenshotViews.map((view, i) => {
                const Icon = view.icon
                return (
                  <div
                    key={view.label}
                    className={cn(
                      "flex flex-col items-center justify-center rounded-xl border border-border/50 bg-gradient-to-br p-8 text-center transition-all hover:shadow-md",
                      screenshotGradients[i % screenshotGradients.length],
                      view.cols
                    )}
                  >
                    <div className="mb-3 flex size-14 items-center justify-center rounded-xl bg-background/80 shadow-sm">
                      <Icon className="size-7 text-primary" />
                    </div>
                    <p className="text-sm font-semibold">{view.label}</p>
                    <p className="text-xs text-muted-foreground">Interactive preview</p>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="mb-14">
            <h2 className="mb-6 flex items-center gap-2 text-xl font-bold">
              <Layers className="size-5 text-primary" />
              Tech Stack
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <Badge
                  key={tech}
                  className={cn(
                    "px-4 py-1.5 text-sm",
                    techColors[tech] ?? "bg-gray-100 text-gray-700 border-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:border-gray-700"
                  )}
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          <div className="mb-12 grid gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-border/50 bg-card p-6">
              <h2 className="mb-4 flex items-center gap-2 font-semibold">
                <CheckCircle2 className="size-4 text-primary" />
                Features
              </h2>
              <ul className="space-y-2">
                {project.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary/60" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-border/50 bg-card p-6">
              <h2 className="mb-4 flex items-center gap-2 font-semibold">
                <Lightbulb className="size-4 text-primary" />
                Challenges & Solutions
              </h2>
              <ul className="space-y-2">
                {project.challenges.map((challenge) => (
                  <li
                    key={challenge}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary/60" />
                    {challenge}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="flex flex-wrap gap-4">
            <a href={project.links.github} target="_blank" rel="noopener noreferrer">
              <Button className="gap-2">
                <GithubIcon className="size-4" />
                View Source Code
              </Button>
            </a>
            <a href={project.links.live} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" className="gap-2">
                <ExternalLink className="size-4" />
                Live Demo
              </Button>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
