import Link from "next/link"
import { Button } from "@/components/ui/button"
import { GithubIcon, LinkedinIcon } from "@/components/icons"
import { experiences } from "@/data/experience"
import { ArrowLeft, Download, Mail, MapPin, Calendar } from "lucide-react"

export const metadata = {
  title: "Resume | Grace",
  description: "Professional resume of Grace — Software Engineer.",
}

const skills = [
  { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS"] },
  { category: "Backend", items: ["NestJS", "Node.js", "REST APIs", "GraphQL", "JWT"] },
  { category: "Database", items: ["PostgreSQL", "Prisma", "TypeORM", "Redis"] },
  { category: "DevOps", items: ["Docker", "AWS", "CI/CD", "Git"] },
]

export default function ResumePage() {
  return (
    <div className="pt-16">
      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            Back to Home
          </Link>

          <div className="mb-8 flex items-start justify-between">
            <div>
              <h1 className="text-4xl font-bold">
                <span className="gradient-text">Grace</span>
              </h1>
              <p className="mt-1 text-lg text-muted-foreground">Software Engineer</p>
              <div className="mt-3 flex flex-wrap gap-3 text-sm text-muted-foreground">
                <span className="flex items-center gap-1.5">
                  <Mail className="size-3.5" />
                  gracechogwu@gmail.com
                </span>
                <span className="flex items-center gap-1.5">
                  <MapPin className="size-3.5" />
                  Remote
                </span>
              </div>
              <div className="mt-2 flex gap-3 text-sm text-muted-foreground">
                <a href="https://github.com/goldenclassic823" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 transition-colors hover:text-primary">
                  <GithubIcon className="size-3.5" />
                  goldenclassic823
                </a>
                <a href="https://www.linkedin.com/in/gracechogwu-undefined-87a986279" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 transition-colors hover:text-primary">
                  <LinkedinIcon className="size-3.5" />
                  Grace Chogwu
                </a>
              </div>
            </div>
            <a
              href="/resume.pdf"
              className={`
                inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2
                text-sm font-medium transition-all hover:border-primary/30 hover:bg-primary/5
              `}
            >
              <Download className="size-4" />
              Download PDF
            </a>
          </div>

          <div className="mb-10 rounded-xl border border-border/50 bg-card p-6">
            <h2 className="mb-3 text-lg font-semibold">Professional Summary</h2>
            <p className="leading-relaxed text-muted-foreground">
              Full-stack software engineer with 3+ years of experience building production-grade
              applications using the TypeScript ecosystem. Specializing in NestJS, Next.js, and
              PostgreSQL, with a strong focus on clean architecture, performance optimization, and
              great user experiences. Proven track record of delivering 10+ client projects and
              architecting systems used by thousands of users.
            </p>
          </div>

          <div className="mb-10">
            <h2 className="mb-5 text-lg font-semibold">Skills</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {skills.map((group) => (
                <div key={group.category} className="rounded-xl border border-border/50 bg-card p-4">
                  <h3 className="mb-2 text-sm font-semibold text-primary">{group.category}</h3>
                  <div className="flex flex-wrap gap-1.5">
                    {group.items.map((item) => (
                      <span
                        key={item}
                        className="rounded-md bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mb-10">
            <h2 className="mb-5 text-lg font-semibold">Experience</h2>
            <div className="space-y-5">
              {experiences.map((exp) => (
                <div key={exp.id} className="rounded-xl border border-border/50 bg-card p-5">
                  <div className="mb-1 flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="size-3" />
                    {exp.period}
                  </div>
                  <h3 className="font-semibold">{exp.title}</h3>
                  <p className="text-sm text-primary">{exp.company}</p>
                  <p className="mt-1.5 text-sm text-muted-foreground">{exp.description}</p>
                  <ul className="mt-2 space-y-1">
                    {exp.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2 text-xs text-muted-foreground">
                        <span className="mt-1.5 size-1 shrink-0 rounded-full bg-primary/60" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-border/50 bg-card p-6">
            <h2 className="mb-3 text-lg font-semibold">Education</h2>
            <div className="flex items-start gap-4">
              <div className="flex size-10 items-center justify-center rounded-lg gradient-bg text-white">
                <span className="text-sm font-bold">PE</span>
              </div>  
              <div>
                <h3 className="font-semibold">Physics/Electronics</h3>
                <p className="text-sm text-muted-foreground">Higher National Diploma</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

