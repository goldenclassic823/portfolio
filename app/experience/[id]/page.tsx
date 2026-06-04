import Link from "next/link"
import { notFound } from "next/navigation"
import { experiences } from "@/data/experience"
import { Button } from "@/components/ui/button"
import {
  ArrowLeft,
  Briefcase,
  Calendar,
  Building2,
  CheckCircle2,
  Lightbulb,
  TrendingUp,
} from "lucide-react"

interface Props {
  params: Promise<{ id: string }>
}

export async function generateStaticParams() {
  return experiences.map((exp) => ({ id: exp.id }))
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params
  const exp = experiences.find((e) => e.id === id)
  if (!exp) return { title: "Experience Not Found" }
  return {
    title: `${exp.title} at ${exp.company} | Grace`,
    description: exp.description,
  }
}

const detailedBreakdown: Record<string, {
  overview: string
  technologies: string[]
  achievements: { title: string; detail: string }[]
  lessons: string[]
}> = {
  "software-engineer": {
    overview:
      "As a Software Engineer at Tech Company, I architect and build full-stack applications serving thousands of daily active users. Working in a cross-functional team, I drive technical decisions that improve performance, reliability, and developer experience across the platform.",
    technologies: ["NestJS", "Next.js", "TypeScript", "PostgreSQL", "Redis", "Docker", "GraphQL", "AWS"],
    achievements: [
      {
        title: "Microservices Architecture",
        detail:
          "Designed and implemented a microservices architecture that replaced a monolithic backend, reducing API response times by 40% and improving system reliability.",
      },
      {
        title: "GraphQL Migration",
        detail:
          "Led the migration from REST to GraphQL, reducing over-fetching by 60% and enabling frontend teams to query exactly the data they needed.",
      },
      {
        title: "Team Mentorship",
        detail:
          "Mentored 3 junior developers through structured code reviews, pair programming sessions, and weekly knowledge-sharing meetings.",
      },
    ],
    lessons: [
      "Breaking a monolith requires careful boundary identification and incremental migration strategies.",
      "TypeScript in both frontend and backend creates a powerful shared type system that catches bugs at compile time.",
      "Investing in developer experience (CI/CD, documentation, testing) pays exponential dividends.",
    ],
  },
  "full-stack-developer": {
    overview:
      "At Digital Agency, I developed client-facing web applications using modern tech stacks. Working directly with clients, I translated business requirements into technical solutions and delivered 10+ projects on time and within budget.",
    technologies: ["Next.js", "NestJS", "TypeScript", "PostgreSQL", "Tailwind CSS", "Docker", "GitHub Actions"],
    achievements: [
      {
        title: "Client Project Delivery",
        detail:
          "Delivered 10+ client projects on time using Next.js and NestJS, maintaining a 95% client satisfaction rating.",
      },
      {
        title: "Component Library",
        detail:
          "Built a reusable component library with Storybook documentation, reducing new project development time by 30%.",
      },
      {
        title: "CI/CD Pipeline",
        detail:
          "Implemented CI/CD pipelines using Docker and GitHub Actions, automating testing, building, and deployment across staging and production environments.",
      },
    ],
    lessons: [
      "Reusable components are only valuable if they're well-documented and flexible enough to handle edge cases.",
      "Client communication is as important as technical skill — understanding the 'why' behind requirements leads to better solutions.",
      "Automated testing in CI/CD catches regressions before they reach production, saving countless debugging hours.",
    ],
  },
  "junior-developer": {
    overview:
      "Starting my career at Startup Co., I contributed to early-stage product development and feature implementation. This role gave me hands-on experience with the full development lifecycle, from initial concept through deployment and iteration based on user feedback.",
    technologies: ["Node.js", "React", "PostgreSQL", "Chart.js", "REST APIs", "Git"],
    achievements: [
      {
        title: "RESTful API Development",
        detail:
          "Developed RESTful APIs using Node.js and PostgreSQL, implementing authentication, data validation, and comprehensive error handling.",
      },
      {
        title: "Interactive Dashboards",
        detail:
          "Built interactive data visualization dashboards with React and Chart.js, enabling users to explore and understand complex datasets.",
      },
      {
        title: "Test Coverage",
        detail:
          "Wrote comprehensive unit and integration tests, achieving 85% code coverage and significantly reducing production bugs.",
      },
    ],
    lessons: [
      "Writing tests early in a project's lifecycle prevents technical debt accumulation and makes refactoring safe.",
      "Startup environments teach you to wear many hats — from frontend to backend to DevOps.",
      "Building features iteratively and gathering user feedback early prevents building the wrong thing.",
    ],
  },
}

export default async function ExperienceDetail({ params }: Props) {
  const { id } = await params
  const exp = experiences.find((e) => e.id === id)
  if (!exp) notFound()

  const breakdown = detailedBreakdown[id]
  if (!breakdown) notFound()

  return (
    <div className="pt-24">
      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/experience"
            className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to Experience
          </Link>

          <div className="mb-10 rounded-xl border border-border/50 bg-card p-8">
            <div className="mb-1 flex items-center gap-2 text-xs text-muted-foreground">
              <Briefcase className="size-3" />
              <span>{exp.period}</span>
            </div>
            <h1 className="mb-1 text-3xl font-bold sm:text-4xl">{exp.title}</h1>
            <p className="mb-4 flex items-center gap-2 text-lg text-primary">
              <Building2 className="size-5" />
              {exp.company}
            </p>
            <p className="leading-relaxed text-muted-foreground">{breakdown.overview}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {breakdown.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mb-12">
            <h2 className="mb-6 flex items-center gap-2 text-2xl font-bold">
              <TrendingUp className="size-6 text-primary" />
              Key Achievements
            </h2>
            <div className="grid gap-6">
              {breakdown.achievements.map((achievement) => (
                <div
                  key={achievement.title}
                  className="rounded-xl border border-border/50 bg-card p-6 transition-all hover:border-primary/20 hover:shadow-md"
                >
                  <h3 className="mb-2 flex items-center gap-2 font-semibold">
                    <CheckCircle2 className="size-4 text-primary" />
                    {achievement.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {achievement.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-12">
            <h2 className="mb-6 flex items-center gap-2 text-2xl font-bold">
              <Lightbulb className="size-6 text-primary" />
              Lessons Learned
            </h2>
            <div className="space-y-3">
              {breakdown.lessons.map((lesson, i) => (
                <div
                  key={i}
                  className="flex items-start gap-3 rounded-xl border border-border/50 bg-card p-4"
                >
                  <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full gradient-bg text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-muted-foreground">{lesson}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex justify-center gap-4">
            <Link href="/experience">
              <Button variant="outline" className="gap-2">
                <ArrowLeft className="size-4" />
                All Experience
              </Button>
            </Link>
            <Link href="/projects">
              <Button className="gap-2">
                View Projects
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
